"""
Pre-generate static Studio Neural MP3s for standalone hosting (GitHub Pages / iPhone / Laptop)
Generates pure single-syllable Pinyin (23 initials + 24 finals + tones) and all 243 HSK1+ vocab words
in BOTH zh-CN-YunyangNeural (cn-standard) and zh-CN-XiaoxiaoNeural (cn-female), plus manifest.json.
"""
import asyncio
import hashlib
import json
import os
import re
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
os.makedirs(AUDIO_DIR, exist_ok=True)

VOICES = {
    "cn-standard": "zh-CN-YunyangNeural",
    "cn-female": "zh-CN-XiaoxiaoNeural",
}


def extract_texts() -> list[str]:
    texts: set[str] = set()

    # 1. Extract Pinyin pure characters & tone drills from pinyinData.ts
    pinyin_path = os.path.join(ROOT, "src", "data", "pinyinData.ts")
    with open(pinyin_path, "r", encoding="utf-8") as f:
        content = f.read()
    for pat in [r"sampleChar:\s*'([^']+)'", r"char:\s*'([^']+)'", r"sampleText:\s*'([^']+)'"]:
        for m in re.findall(pat, content):
            if m.strip():
                texts.add(m.strip())

    # 2. Extract all 243 HSK 1 + Bonus vocab headwords from vocab files
    for fname in ["hsk1VocabPart1.ts", "hsk1VocabPart2.ts", "bonusVocabPart1.ts", "bonusVocabPart2.ts"]:
        fpath = os.path.join(ROOT, "src", "data", fname)
        if not os.path.exists(fpath):
            continue
        with open(fpath, "r", encoding="utf-8") as f:
            c = f.read()
        # Match top-level vocab item hanzi (supports both single-line and multi-line objects)
        for m in re.findall(r"id:\s*'[^']+',\s*(?:\r?\n\s*)?hanzi:\s*'([^']+)'", c):
            clean = m.strip()
            if clean and "/" not in clean and "vs" not in clean:
                texts.add(clean)

    # 3. Common greeting / test phrases
    for extra in ["你好", "谢谢", "不客气", "对不起", "没关系", "再见", "你好，欢迎来到墨书！"]:
        texts.add(extra)

    return sorted(texts)


async def gen_one(sem: asyncio.Semaphore, profile: str, voice: str, text: str, key: str, out_path: str) -> tuple[str, bool]:
    if os.path.exists(out_path) and os.path.getsize(out_path) > 200:
        return key, True
    async with sem:
        for attempt in range(3):
            try:
                rate = "-12%" if len(text) == 1 else "-4%"
                comm = edge_tts.Communicate(text=text, voice=voice, rate=rate)
                tmp = out_path + ".tmp"
                await comm.save(tmp)
                if os.path.exists(tmp) and os.path.getsize(tmp) > 200:
                    os.replace(tmp, out_path)
                    return key, True
            except Exception:
                await asyncio.sleep(0.5 * (attempt + 1))
    return key, False


async def main() -> None:
    texts = extract_texts()
    print(f"Found {len(texts)} unique texts -> generating {len(texts) * len(VOICES)} Neural MP3s...")
    sem = asyncio.Semaphore(14)
    tasks = []
    manifest: dict[str, str] = {}

    for profile, voice in VOICES.items():
        pdir = os.path.join(AUDIO_DIR, profile)
        os.makedirs(pdir, exist_ok=True)
        for t in texts:
            h = hashlib.sha1(t.encode("utf-8")).hexdigest()[:12]
            rel = f"{profile}/{h}.mp3"
            out_path = os.path.join(AUDIO_DIR, profile, f"{h}.mp3")
            mkey = f"{profile}|{t}"
            tasks.append((mkey, rel, gen_one(sem, profile, voice, t, mkey, out_path)))

    results = await asyncio.gather(*[t[2] for t in tasks])
    ok_count = 0
    for (mkey, rel, _), (_, ok) in zip(tasks, results):
        if ok:
            manifest[mkey] = rel
            ok_count += 1

    with open(os.path.join(AUDIO_DIR, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, separators=(",", ":"))

    total_bytes = sum(
        os.path.getsize(os.path.join(AUDIO_DIR, rel))
        for rel in manifest.values()
        if os.path.exists(os.path.join(AUDIO_DIR, rel))
    )
    print(f"Done! {ok_count}/{len(tasks)} MP3s ready ({total_bytes / 1024 / 1024:.2f} MB total)")


if __name__ == "__main__":
    asyncio.run(main())
