// Studio-Grade Human Neural TTS Engine (Microsoft Edge Neural via local /api/tts MP3 cache)
// Automatically plays real human voices for 8 distinct Chinese accents & Male/Female speakers!
// Falls back to browser speechSynthesis only if the local Neural server is unavailable.

export type VoiceProfileId =
  | 'cn-standard'
  | 'cn-female'
  | 'cn-male'
  | 'cn-male-deep'
  | 'cn-dongbei'
  | 'cn-shaanxi'
  | 'tw-female'
  | 'tw-male'
  | 'hk-female'
  | 'slow-clear';

export type SpeedPreset = 'slow' | 'normal' | 'fast';

export interface VoiceProfile {
  id: VoiceProfileId;
  label: string;
  regionTag: string;
  gender: 'female' | 'male';
  lang: string;
  neuralVoice: string;
  defaultRate: number;
  desc: string;
}

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'cn-standard',
    label: 'Giọng Gốc Phát Thanh (Vân Dương · Yunyang)',
    regionTag: 'Chuẩn Gốc · Phát thanh viên',
    gender: 'male',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-YunyangNeural',
    defaultRate: 0.92,
    desc: 'Giọng đọc gốc chuẩn phổ thông kiểu phát thanh viên CCTV — tròn vành rõ chữ, cực dễ nghe cho người mới!',
  },
  {
    id: 'cn-female',
    label: 'Nữ Bắc Kinh (Hiểu Hiểu · Xiaoxiao)',
    regionTag: 'Đại Lục · Bắc Kinh',
    gender: 'female',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-XiaoxiaoNeural',
    defaultRate: 0.95,
    desc: 'Giọng nữ Bắc Kinh ấm áp, tự nhiên như người thật, chuẩn đề thi HSK.',
  },
  {
    id: 'cn-male',
    label: 'Nam Đại Lục (Vân Hy · Yunxi)',
    regionTag: 'Đại Lục · Phổ thông',
    gender: 'male',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-YunxiNeural',
    defaultRate: 0.95,
    desc: 'Giọng nam thanh niên rõ ràng, tươi trẻ — phân biệt Nam/Nữ 100%!',
  },
  {
    id: 'cn-male-deep',
    label: 'Nam Trầm Ấm (Vân Kiện · Yunjian)',
    regionTag: 'Đại Lục · Nam trầm',
    gender: 'male',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-YunjianNeural',
    defaultRate: 0.94,
    desc: 'Giọng nam trầm nam tính, kiểu phát thanh viên & đối thoại thực tế.',
  },
  {
    id: 'tw-female',
    label: 'Nữ Đài Loan (Hiểu Trân · HsiaoChen)',
    regionTag: 'Đài Loan · Đài Bắc',
    gender: 'female',
    lang: 'zh-TW',
    neuralVoice: 'zh-TW-HsiaoChenNeural',
    defaultRate: 0.94,
    desc: 'Giọng nữ Đài Loan ngọt ngào, mềm mại, ít uốn lưỡi 儿 cực dễ nghe.',
  },
  {
    id: 'tw-male',
    label: 'Nam Đài Loan (Vân Triết · YunJhe)',
    regionTag: 'Đài Loan · Miền Nam',
    gender: 'male',
    lang: 'zh-TW',
    neuralVoice: 'zh-TW-YunJheNeural',
    defaultRate: 0.94,
    desc: 'Giọng nam Đài Loan nhẹ nhàng, chuẩn ngữ điệu miền Nam & Đài Loan.',
  },
  {
    id: 'cn-dongbei',
    label: 'Giọng Đông Bắc (Hiểu Bắc · Xiaobei)',
    regionTag: 'Đông Bắc · Liêu Ninh',
    gender: 'female',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-liaoning-XiaobeiNeural',
    defaultRate: 0.95,
    desc: 'Chất giọng Đông Bắc Trung Quốc hào sảng, luyến láy thực tế ngoài đời!',
  },
  {
    id: 'cn-shaanxi',
    label: 'Giọng Tây Bắc (Hiểu Ni · Xiaoni)',
    regionTag: 'Thiểm Tây · Tây An',
    gender: 'female',
    lang: 'zh-CN',
    neuralVoice: 'zh-CN-shaanxi-XiaoniNeural',
    defaultRate: 0.94,
    desc: 'Giọng địa phương Thiểm Tây giúp luyện tai không bị sốc khi nghe giọng lạ.',
  },
  {
    id: 'hk-female',
    label: 'Nữ Hồng Kông (Hiểu Mạn · HiuMaan)',
    regionTag: 'Hồng Kông · Quảng Đông',
    gender: 'female',
    lang: 'zh-HK',
    neuralVoice: 'zh-HK-HiuMaanNeural',
    defaultRate: 0.92,
    desc: 'Giọng Hồng Kông thực tế (Quảng Đông) cho ai muốn nghe thử ngữ điệu HK.',
  },
];

export const SPEED_RATES: Record<SpeedPreset, { rate: number; label: string; short: string }> = {
  slow: { rate: 0.62, label: 'Chậm rõ (0.6x)', short: 'Chậm 0.6x' },
  normal: { rate: 0.96, label: 'Vừa tự nhiên (1.0x)', short: 'Vừa 1.0x' },
  fast: { rate: 1.24, label: 'Nhanh bản xứ (1.25x)', short: 'Nhanh 1.25x' },
};

let activeProfileId: VoiceProfileId = 'cn-female';
let activeSpeed: SpeedPreset = 'normal';
let neuralEngineAvailable = false;
let staticAudioManifest: Record<string, string> = {};
let currentAudio: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();

export function getActiveVoiceProfile(): VoiceProfileId {
  return activeProfileId;
}

export function getActiveSpeed(): SpeedPreset {
  return activeSpeed;
}

export function isNeuralEngineReady(): boolean {
  return neuralEngineAvailable || Object.keys(staticAudioManifest).length > 0;
}

export function setActiveSpeed(speed: SpeedPreset): void {
  activeSpeed = speed;
  listeners.forEach((fn) => fn());
}

export function setActiveVoiceProfile(id: VoiceProfileId): void {
  activeProfileId = id;
  listeners.forEach((fn) => fn());
}

export function subscribeVoiceChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Startup: detect local Neural TTS server (only on localhost) + load static pre-generated Neural MP3 manifest (for GitHub Pages / mobile!)
if (typeof window !== 'undefined') {
  const isLocal =
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === 'localhost';

  if (isLocal) {
    fetch('/api/health')
      .then((r) => r.ok)
      .then((ok) => {
        neuralEngineAvailable = ok;
        listeners.forEach((fn) => fn());
      })
      .catch(() => {
        neuralEngineAvailable = false;
      });
  }

  fetch(`${import.meta.env.BASE_URL}audio/manifest.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .then((data: Record<string, string>) => {
      staticAudioManifest = data || {};
      listeners.forEach((fn) => fn());
    })
    .catch(() => {
      staticAudioManifest = {};
    });
}

export function stopSpeaking(): void {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.src = '';
    } catch {
      // ignore
    }
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function fallbackBrowserSpeak(text: string, rate: number, lang: string, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const exact =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    if (exact) u.voice = exact;
    if (onEnd) {
      u.onend = onEnd;
      u.onerror = onEnd;
    }
    window.speechSynthesis.speak(u);
  } catch {
    onEnd?.();
  }
}

function findStaticAudioPath(text: string, profileId: VoiceProfileId): string | null {
  const direct = staticAudioManifest[`${profileId}|${text}`];
  if (direct) return direct;
  const fallbackStandard = staticAudioManifest[`cn-standard|${text}`];
  if (fallbackStandard) return fallbackStandard;
  const fallbackFemale = staticAudioManifest[`cn-female|${text}`];
  if (fallbackFemale) return fallbackFemale;
  return null;
}

export function speakChinese(
  text: string,
  rateOverride?: number,
  profileOverride?: VoiceProfileId,
  onEnd?: () => void
): void {
  const clean = text.trim();
  if (!clean) {
    onEnd?.();
    return;
  }

  stopSpeaking();

  const profileId = profileOverride ?? activeProfileId;
  const profile = VOICE_PROFILES.find((p) => p.id === profileId) ?? VOICE_PROFILES[0];
  const finalRate = rateOverride ?? (profileId === 'slow-clear' ? 0.6 : SPEED_RATES[activeSpeed].rate);

  if (typeof window !== 'undefined') {
    let url: string | null = null;
    let applyPlaybackRate = false;

    if (neuralEngineAvailable) {
      url = `/api/tts?text=${encodeURIComponent(clean)}&profile=${encodeURIComponent(profileId)}&rate=${finalRate.toFixed(2)}`;
    } else {
      const staticRel = findStaticAudioPath(clean, profileId);
      if (staticRel) {
        url = `${import.meta.env.BASE_URL}audio/${staticRel}`;
        applyPlaybackRate = true;
      }
    }

    if (url) {
      const audio = new Audio(url);
      if (applyPlaybackRate) {
        audio.playbackRate = Math.max(0.55, Math.min(1.4, finalRate));
      }
      currentAudio = audio;

      let handled = false;
      const finish = () => {
        if (handled) return;
        handled = true;
        onEnd?.();
      };

      audio.onended = finish;
      audio.onerror = () => {
        if (currentAudio === audio) {
          currentAudio = null;
          fallbackBrowserSpeak(clean, finalRate, profile.lang, finish);
        }
      };

      audio.play().catch(() => {
        if (currentAudio === audio) {
          currentAudio = null;
          fallbackBrowserSpeak(clean, finalRate, profile.lang, finish);
        }
      });
      return;
    }

    fallbackBrowserSpeak(clean, finalRate, profile.lang, onEnd);
    return;
  }

  onEnd?.();
}

// Play multi-line dialogue sequentially, automatically alternating true Male & Female Neural voices!
// Supports configurable pauseBetweenMs: 180ms (continuous natural flow) vs 1200ms (clear pause for processing/shadowing)
export function speakDialogueSequence(
  lines: { text: string; profile?: VoiceProfileId; rate?: number }[],
  onLineStart?: (index: number) => void,
  onAllDone?: () => void,
  pauseBetweenMs: number = 320
): () => void {
  let cancelled = false;

  const playNext = (idx: number) => {
    if (cancelled || idx >= lines.length) {
      if (!cancelled) onAllDone?.();
      return;
    }
    onLineStart?.(idx);
    const line = lines[idx];
    speakChinese(line.text, line.rate, line.profile, () => {
      if (!cancelled) {
        setTimeout(() => playNext(idx + 1), pauseBetweenMs);
      }
    });
  };

  playNext(0);

  return () => {
    cancelled = true;
    stopSpeaking();
  };
}

// Strip tone marks from Pinyin for effortless Vietnamese keyboard searching
export function normalizePinyin(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'u')
    .replace(/\s+/g, '');
}

// Extract unique CJK Chinese characters from any string
export function extractHanziChars(text: string): string[] {
  const matches = text.match(/[\u4e00-\u9fff]/g) || [];
  return Array.from(new Set(matches));
}

// Mandarin Speech Recognition (Web Speech API zh-CN) for App-Style Speaking Practice
export function startChineseRecognition(
  onResult: (transcript: string, isFinal: boolean) => void,
  onEnd: () => void,
  onError: (msg: string) => void
): (() => void) | null {
  if (typeof window === 'undefined') return null;
  const SpeechRec =
    (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

  if (!SpeechRec) {
    onError('Trình duyệt này chưa hỗ trợ nhận diện giọng nói Micro (hãy mở bằng Chrome/Edge).');
    return null;
  }

  try {
    const rec = new SpeechRec();
    rec.lang = 'zh-CN';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    rec.onresult = (e: SpeechRecEvent) => {
      const res = e.results[e.results.length - 1];
      if (res && res[0]) {
        onResult(res[0].transcript, res.isFinal);
      }
    };
    rec.onerror = (e: { error?: string }) => {
      onError(e.error === 'not-allowed' ? 'Bạn chưa cấp quyền Micro cho trình duyệt.' : 'Không nghe rõ giọng, thử nói to và rõ hơn nhé!');
      onEnd();
    };
    rec.onend = onEnd;
    rec.start();
    return () => {
      try {
        rec.stop();
      } catch {
        // ignore
      }
    };
  } catch {
    onError('Không khởi động được Micro.');
    return null;
  }
}

interface SpeechRecEvent {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: (e: SpeechRecEvent) => void;
  onerror: (e: { error?: string }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

// Compute simple character overlap accuracy (0 - 100%) between spoken Chinese and target sentence
export function scoreChineseSpeech(spoken: string, target: string): number {
  const cleanSpoken = (spoken.match(/[\u4e00-\u9fff]/g) || []).join('');
  const cleanTarget = (target.match(/[\u4e00-\u9fff]/g) || []).join('');
  if (!cleanTarget) return 0;
  let hits = 0;
  for (const ch of cleanTarget) {
    if (cleanSpoken.includes(ch)) hits++;
  }
  return Math.round((hits / cleanTarget.length) * 100);
}
