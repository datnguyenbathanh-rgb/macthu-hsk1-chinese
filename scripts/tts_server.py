"""
Blazing-fast Local Neural TTS Server for Mặc Thư (HSK 1 Studio)
Uses Microsoft Edge Neural human voices (edge-tts) with disk MP3 caching.
Supports 8 distinct realistic voices: Beijing, Mainland Male/Female, Dongbei, Shaanxi, Taiwan Male/Female, Hong Kong!
"""
import asyncio
import hashlib
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse
import edge_tts

CACHE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".tts_cache")
os.makedirs(CACHE_DIR, exist_ok=True)

VOICE_MAP = {
    "cn-standard": "zh-CN-YunyangNeural",           # Giọng gốc Phát thanh viên chuẩn CCTV (dễ nghe nhất!)
    "cn-female": "zh-CN-XiaoxiaoNeural",            # Nữ Bắc Kinh / Phổ thông ấm áp
    "cn-male": "zh-CN-YunxiNeural",                 # Nam thanh niên Đại Lục cực tự nhiên
    "cn-male-deep": "zh-CN-YunjianNeural",          # Nam trầm ấm phát thanh viên
    "cn-dongbei": "zh-CN-liaoning-XiaobeiNeural",   # Nữ Đông Bắc (Liêu Ninh) địa phương
    "cn-shaanxi": "zh-CN-shaanxi-XiaoniNeural",     # Nữ Thiểm Tây (Tây Bắc)
    "tw-female": "zh-TW-HsiaoChenNeural",           # Nữ Đài Loan chính gốc ngọt ngào
    "tw-male": "zh-TW-YunJheNeural",                # Nam Đài Loan chính gốc
    "hk-female": "zh-HK-HiuMaanNeural",             # Nữ Hồng Kông (Quảng Đông)
    "slow-clear": "zh-CN-XiaoxiaoNeural",           # Đọc chậm rõ từng âm tiết
}


def rate_to_edge_str(rate: float) -> str:
    # Convert 0.55 -> "-40%", 0.9 -> "-5%", 1.0 -> "+0%", 1.25 -> "+25%"
    pct = int(round((rate - 1.0) * 100))
    pct = max(-50, min(60, pct))
    return f"{pct:+d}%"


async def synthesize_mp3(text: str, voice_name: str, rate_str: str, out_path: str) -> None:
    comm = edge_tts.Communicate(text=text, voice=voice_name, rate=rate_str)
    await comm.save(out_path)


class TTSHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        # Keep console clean
        pass

    def _send_cors(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/health":
            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b'{"status":"ok","engine":"edge-tts-neural"}')
            return

        if parsed.path != "/tts":
            self.send_response(404)
            self.end_headers()
            return

        qs = parse_qs(parsed.query)
        text = (qs.get("text", [""])[0]).strip()
        profile = qs.get("profile", ["cn-female"])[0]
        try:
            rate_val = float(qs.get("rate", ["0.95"])[0])
        except ValueError:
            rate_val = 0.95

        if not text:
            self.send_response(400)
            self.end_headers()
            return

        voice_name = VOICE_MAP.get(profile, VOICE_MAP["cn-female"])
        if profile == "slow-clear" and "rate" not in qs:
            rate_val = 0.58
        rate_str = rate_to_edge_str(rate_val)

        key = hashlib.sha1(f"{voice_name}|{rate_str}|{text}".encode("utf-8")).hexdigest()
        cache_path = os.path.join(CACHE_DIR, f"{key}.mp3")

        try:
            if not os.path.exists(cache_path) or os.path.getsize(cache_path) == 0:
                tmp_path = cache_path + ".tmp"
                asyncio.run(synthesize_mp3(text, voice_name, rate_str, tmp_path))
                os.replace(tmp_path, cache_path)

            with open(cache_path, "rb") as f:
                data = f.read()

            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "public, max-age=86400")
            self.end_headers()
            self.wfile.write(data)
        except Exception as exc:
            self.send_response(500)
            self._send_cors()
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(f"TTS error: {exc}".encode("utf-8"))


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 5174), TTSHandler)
    print("Neural TTS server ready on http://127.0.0.1:5174")
    server.serve_forever()
