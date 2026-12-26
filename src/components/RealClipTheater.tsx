import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Volume2,
  Turtle,
  Mic,
  MicOff,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { ClipGenre, REAL_CUT_CLIPS } from '../data/realClipsData';
import {
  scoreChineseSpeech,
  speakChinese,
  startChineseRecognition,
} from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

const GENRES: ('Tất cả' | ClipGenre)[] = [
  'Tất cả',
  'Phim Tình cảm & Điện ảnh',
  'Kiếm hiệp & Hành động',
  'Ẩm thực & Chợ Đêm',
  'Hài kịch Tình huống',
  'Phỏng vấn Đường phố',
  'Kịch & Vlog Đời thường',
  'Thời sự & Lãnh đạo',
  'Doanh nhân',
];

export const RealClipTheater: React.FC = () => {
  const [genre, setGenre] = useState<'Tất cả' | ClipGenre>('Tất cả');
  const [activeClipId, setActiveClipId] = useState(REAL_CUT_CLIPS[0].id);
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [doneClips, setDoneClips] = useState<string[]>([]);

  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [maskSubs, setMaskSubs] = useState(true);
  const [clipEnded, setClipEnded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Answers for Steps 1..4
  const [picked1, setPicked1] = useState<number | null>(null);
  const [picked2, setPicked2] = useState<number | null>(null);
  const [picked3, setPicked3] = useState<number | null>(null);
  const [picked4, setPicked4] = useState<string | null>(null);

  // Step 5: Scramble + Mic Speaking
  const [usedTokens, setUsedTokens] = useState<number[]>([]);
  const [scrambleStatus, setScrambleStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [speechScore, setSpeechScore] = useState<number | null>(null);
  const [micError, setMicError] = useState('');
  const stopMicRef = useRef<(() => void) | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const filteredClips = useMemo(() => {
    if (genre === 'Tất cả') return REAL_CUT_CLIPS;
    return REAL_CUT_CLIPS.filter((c) => c.category === genre);
  }, [genre]);

  const clip =
    filteredClips.find((c) => c.id === activeClipId) ??
    filteredClips[0] ??
    REAL_CUT_CLIPS[0];
  const currentPos = filteredClips.findIndex((c) => c.id === clip.id);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, clip.id]);

  const resetClipState = (nextId: string) => {
    stopMicRef.current?.();
    setActiveClipId(nextId);
    setStep(1);
    setClipEnded(false);
    setIsPlaying(false);
    setPicked1(null);
    setPicked2(null);
    setPicked3(null);
    setPicked4(null);
    setShowTranscript(false);
    setMaskSubs(true);
    setUsedTokens([]);
    setScrambleStatus('idle');
    setIsListeningMic(false);
    setSpokenText('');
    setSpeechScore(null);
    setMicError('');
  };

  const handleGenreChange = (g: 'Tất cả' | ClipGenre) => {
    setGenre(g);
    const list = g === 'Tất cả' ? REAL_CUT_CLIPS : REAL_CUT_CLIPS.filter((c) => c.category === g);
    if (list.length > 0 && !list.some((c) => c.id === activeClipId)) {
      resetClipState(list[0].id);
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.ended || clipEnded) {
      v.currentTime = 0;
      setClipEnded(false);
    }
    if (v.paused) {
      v.playbackRate = playbackRate;
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const replayClip = (rate?: number) => {
    const v = videoRef.current;
    if (!v) return;
    const nextRate = rate ?? playbackRate;
    setPlaybackRate(nextRate);
    v.playbackRate = nextRate;
    v.currentTime = 0;
    setClipEnded(false);
    v.play().catch(() => {});
    setIsPlaying(true);
  };

  const markDone = () => {
    if (!doneClips.includes(clip.id)) setDoneClips((d) => [...d, clip.id]);
  };

  const checkScramble = () => {
    const built = usedTokens.map((i) => clip.scrambleChallenge.tokens[i]).join('');
    if (built === clip.scrambleChallenge.answer) {
      setScrambleStatus('correct');
      playCorrectSfx();
      speakChinese(clip.scrambleChallenge.answer, 0.94);
      markDone();
    } else {
      setScrambleStatus('wrong');
      playWrongSfx();
    }
  };

  const handleToggleMic = () => {
    if (isListeningMic) {
      stopMicRef.current?.();
      setIsListeningMic(false);
      return;
    }
    setMicError('');
    setSpokenText('');
    setSpeechScore(null);
    setIsListeningMic(true);

    const stopFn = startChineseRecognition(
      (text, isFinal) => {
        setSpokenText(text);
        const sc = scoreChineseSpeech(text, clip.scrambleChallenge.answer);
        setSpeechScore(sc);
        if (isFinal && sc >= 65) {
          playCorrectSfx();
          markDone();
        }
      },
      () => setIsListeningMic(false),
      (err) => {
        setMicError(err);
        setIsListeningMic(false);
      }
    );
    stopMicRef.current = stopFn;
  };

  return (
    <div className="space-y-4">
      {/* Clean Genre Filter Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {GENRES.map((g) => {
            const count = g === 'Tất cả' ? REAL_CUT_CLIPS.length : REAL_CUT_CLIPS.filter((c) => c.category === g).length;
            const active = genre === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => handleGenreChange(g)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-white border border-[#E7E0D3] text-[#57534E] hover:border-[#B91C1C]/40'
                }`}
              >
                {g} ({count})
              </button>
            );
          })}
        </div>
        <span className="font-mono-num text-xs text-[#78716C]">
          Đã chinh phục <strong className="text-[#0F766E]">{doneClips.length}/{REAL_CUT_CLIPS.length}</strong> cảnh
        </span>
      </div>

      {/* Horizontal Scrollable Clip Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filteredClips.map((c, idx) => {
          const active = c.id === clip.id;
          const done = doneClips.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => resetClipState(c.id)}
              className={`px-3.5 py-2 rounded-xl border text-left shrink-0 transition-all cursor-pointer ${
                active
                  ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm'
                  : done
                    ? 'bg-[#F0FDFA] text-[#115E59] border-[#99F6E4]'
                    : 'bg-white text-[#1C1917] border-[#E7E0D3] hover:border-[#B91C1C]/40'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase">
                <span>Cảnh {idx + 1}</span>
                <span className="opacity-75">· {c.durationLabel}</span>
                {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-[#0F766E]'}`} />}
              </div>
              <div className="text-xs font-semibold mt-0.5 max-w-[185px] truncate">
                {done ? c.title : c.sourceName}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Clean 2-Column App Stage */}
      <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Real Cut MP4 Video Player */}
        <div className="lg:col-span-6 space-y-3.5">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FEF2F2] text-[#B91C1C]">
                {clip.category}
              </span>
              <span className="text-xs text-[#78716C] font-medium">{clip.sourceName}</span>
            </div>
            <h3 className="text-lg font-bold text-[#1C1917] mt-1">
              {picked1 !== null || showTranscript
                ? clip.title
                : `Cảnh ${currentPos + 1}: Trong video này họ đang nói gì?`}
            </h3>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-[#E7E0D3]">
            <video
              key={clip.videoSrc}
              ref={videoRef}
              src={
                clip.videoSrc.startsWith('/')
                  ? `${import.meta.env.BASE_URL}${clip.videoSrc.slice(1)}`
                  : clip.videoSrc
              }
              playsInline
              preload="metadata"
              onPlay={() => {
                setIsPlaying(true);
                setClipEnded(false);
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);
                setClipEnded(true);
              }}
              className="w-full h-full object-contain bg-black"
            />

            {maskSubs && !clipEnded && (
              <div className="absolute bottom-0 inset-x-0 h-[24%] bg-[#1C1917]/92 backdrop-blur-md flex items-center justify-center pointer-events-none">
                <span className="text-[11px] font-semibold text-[#FCA5A5]">
                  🎧 Đang che phụ đề gốc để luyện tai
                </span>
              </div>
            )}

            {clipEnded && (
              <div className="absolute inset-0 bg-black/72 flex flex-col items-center justify-center p-4 text-center">
                <span className="px-3 py-1 rounded-full bg-[#B91C1C] text-white text-xs font-bold mb-2">
                  ⏸ ĐÃ DỪNG CẢNH!
                </span>
                <p className="text-sm font-bold text-white max-w-xs">
                  Chinh phục 5 thử thách bên phải (Ý chính · Từ vựng · Ngữ pháp · Điền câu · Nói nhại)!
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => replayClip(0.65)}
                    className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer"
                  >
                    🐢 Chậm 0.65x
                  </button>
                  <button
                    type="button"
                    onClick={() => replayClip(1.0)}
                    className="px-3.5 py-1.5 rounded-xl bg-[#B91C1C] hover:bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                  >
                    ↺ Phát lại
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Minimal Clean Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Dừng' : clipEnded ? 'Phát lại' : 'Phát clip'}
              </button>

              <div className="inline-flex bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-0.5">
                {[
                  { r: 0.65, label: '0.65x' },
                  { r: 1.0, label: '1.0x' },
                  { r: 1.25, label: '1.25x' },
                ].map((sp) => (
                  <button
                    key={sp.r}
                    type="button"
                    onClick={() => setPlaybackRate(sp.r)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                      playbackRate === sp.r ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMaskSubs(!maskSubs)}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-semibold text-[#1C1917] cursor-pointer"
              >
                {maskSubs ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {maskSubs ? 'Che sub' : 'Hiện sub'}
              </button>
              <button
                type="button"
                onClick={() => setShowTranscript(!showTranscript)}
                className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  showTranscript
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF8F4] text-[#1C1917] border-[#E7E0D3]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" /> Kịch bản
              </button>
            </div>
          </div>

          <p className="text-xs text-[#57534E] leading-relaxed">
            {picked1 !== null || showTranscript
              ? clip.accentNote
              : '🎧 Nghe đoạn video rồi chọn đáp án bên phải xem họ nói gì — trả lời xong sẽ tự mở khóa nghĩa, phụ đề & mẹo nghe!'}
          </p>
        </div>

        {/* RIGHT: Focused 1-Step-At-A-Time 5-Challenge App Card */}
        <div className="lg:col-span-6 bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-5 flex flex-col justify-between min-h-[385px]">
          <div className="space-y-4">
            {/* 5-Step Progress Switcher */}
            <div className="flex flex-wrap items-center gap-1">
              {[
                { n: 1 as const, label: '1. Ý chính' },
                { n: 2 as const, label: '2. Từ vựng' },
                { n: 3 as const, label: '3. Ngữ pháp' },
                { n: 4 as const, label: '4. Điền câu' },
                { n: 5 as const, label: '5. Ghép & Nói' },
              ].map((s) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setStep(s.n)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    step === s.n
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-white border border-[#E7E0D3] text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* STEP 1: COMPREHENSION */}
            {step === 1 && (
              <div className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                  🎧 Trong video vừa rồi, họ đang nói gì?
                </div>
                <h4 className="text-base font-bold text-[#1C1917]">{clip.quiz.prompt}</h4>
                <div className="space-y-2">
                  {clip.quiz.options.map((opt, idx) => {
                    const picked = picked1 === idx;
                    const correct = idx === clip.quiz.correctIndex;
                    let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C] text-[#1C1917]';
                    if (picked1 !== null) {
                      if (correct) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                      else if (picked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    const [hanziPart, ...viRest] = opt.split(' — ');
                    const viPart = viRest.join(' — ');
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (picked1 !== null) return;
                          setPicked1(idx);
                          setMaskSubs(false);
                          if (idx === clip.quiz.correctIndex) playCorrectSfx();
                          else playWrongSfx();
                        }}
                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                      >
                        <div className="min-w-0">
                          {viPart ? (
                            <>
                              <div className="font-hanzi-sans text-[15px] font-bold leading-snug">
                                {hanziPart}
                              </div>
                              <div className="text-xs opacity-85 mt-0.5">{viPart}</div>
                            </>
                          ) : (
                            <span className="text-xs sm:text-sm">{opt}</span>
                          )}
                        </div>
                        {picked1 !== null && correct && (
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                        )}
                        {picked1 !== null && picked && !correct && (
                          <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {picked1 !== null && (
                  <div className="p-3 rounded-xl bg-white border border-[#E7E0D3] text-xs text-[#44403C] flex items-start gap-2">
                    {picked1 === clip.quiz.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    )}
                    <span>{clip.quiz.explanation}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: VOCABULARY */}
            {step === 2 && (
              <div className="space-y-3">
                <h4 className="text-base font-bold text-[#1C1917]">{clip.vocabQuiz.prompt}</h4>
                <div className="space-y-2">
                  {clip.vocabQuiz.options.map((opt, idx) => {
                    const picked = picked2 === idx;
                    const correct = idx === clip.vocabQuiz.correctIndex;
                    let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C] text-[#1C1917]';
                    if (picked2 !== null) {
                      if (correct) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                      else if (picked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (picked2 !== null) return;
                          setPicked2(idx);
                          if (idx === clip.vocabQuiz.correctIndex) playCorrectSfx();
                          else playWrongSfx();
                        }}
                        className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked2 !== null && (
                  <div className="p-3 rounded-xl bg-white border border-[#E7E0D3] text-xs text-[#44403C] flex items-start gap-2">
                    {picked2 === clip.vocabQuiz.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    )}
                    <span>{clip.vocabQuiz.explanation}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: GRAMMAR IN THE WILD */}
            {step === 3 && (
              <div className="space-y-3">
                <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                  Điểm ngữ pháp: {clip.grammarQuiz.point}
                </span>
                <h4 className="text-base font-bold text-[#1C1917]">{clip.grammarQuiz.prompt}</h4>
                <div className="space-y-2">
                  {clip.grammarQuiz.options.map((opt, idx) => {
                    const picked = picked3 === idx;
                    const correct = idx === clip.grammarQuiz.correctIndex;
                    let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C] text-[#1C1917]';
                    if (picked3 !== null) {
                      if (correct) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                      else if (picked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (picked3 !== null) return;
                          setPicked3(idx);
                          if (idx === clip.grammarQuiz.correctIndex) playCorrectSfx();
                          else playWrongSfx();
                        }}
                        className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked3 !== null && (
                  <div className="p-3 rounded-xl bg-white border border-[#E7E0D3] text-xs text-[#44403C] flex items-start gap-2">
                    {picked3 === clip.grammarQuiz.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                    )}
                    <span>{clip.grammarQuiz.explanation}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: FULL-SENTENCE FILL-IN-THE-BLANK */}
            {step === 4 && (
              <div className="space-y-3.5">
                <div className="text-xs font-bold text-[#0F766E] uppercase">
                  Nghe lại & chọn đúng chữ hoàn thiện nguyên câu trong cảnh:
                </div>

                <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4 space-y-1.5">
                  <div className="font-hanzi-sans text-xl font-bold text-[#1C1917] leading-relaxed">
                    {clip.fillSentence.before}
                    <span
                      className={`inline-block mx-1.5 px-3 py-0.5 rounded-lg border-2 ${
                        picked4 === clip.fillSentence.answer
                          ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E]'
                          : picked4
                            ? 'bg-[#FEF2F2] border-[#B91C1C] text-[#B91C1C]'
                            : 'bg-[#FAF8F4] border-dashed border-[#B91C1C] text-[#B91C1C]'
                      }`}
                    >
                      {picked4 ?? '____'}
                    </span>
                    {clip.fillSentence.after}
                  </div>
                  <div className="font-mono-num text-xs text-[#57534E]">{clip.fillSentence.pinyinHint}</div>
                  <div className="text-xs text-[#78716C]">Nghĩa: {clip.fillSentence.viMeaning}</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {clip.fillSentence.options.map((opt) => {
                    const isAns = opt === clip.fillSentence.answer;
                    let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C] text-[#1C1917]';
                    if (picked4 !== null) {
                      if (isAns) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                      else if (picked4 === opt) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          if (picked4 !== null) return;
                          setPicked4(opt);
                          const full = `${clip.fillSentence.before}${clip.fillSentence.answer}${clip.fillSentence.after}`;
                          if (opt === clip.fillSentence.answer) {
                            playCorrectSfx();
                            speakChinese(full, 0.9);
                          } else {
                            playWrongSfx();
                          }
                        }}
                        className={`p-3 rounded-xl border font-hanzi-sans text-base font-bold transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 5: SCRAMBLE + MIC SPEAKING */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-[#1C1917]">{clip.scrambleChallenge.prompt}</h4>
                  <div className="min-h-[42px] bg-white border border-dashed border-[#D6CCBC] rounded-xl p-2 flex flex-wrap gap-1.5">
                    {usedTokens.length === 0 ? (
                      <span className="text-xs text-[#A8A29E] px-1">Bấm các mảnh chữ bên dưới để ghép...</span>
                    ) : (
                      usedTokens.map((ti, pos) => (
                        <button
                          key={`${ti}-${pos}`}
                          type="button"
                          onClick={() => {
                            setUsedTokens((prev) => prev.filter((_, p) => p !== pos));
                            setScrambleStatus('idle');
                          }}
                          className="px-3 py-1 rounded-lg bg-[#1C1917] text-white font-hanzi-sans text-sm font-bold cursor-pointer"
                        >
                          {clip.scrambleChallenge.tokens[ti]}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {clip.scrambleChallenge.tokens.map((tok, ti) => {
                      const used = usedTokens.includes(ti);
                      return (
                        <button
                          key={ti}
                          type="button"
                          disabled={used}
                          onClick={() => {
                            setUsedTokens((prev) => [...prev, ti]);
                            setScrambleStatus('idle');
                          }}
                          className={`px-3 py-1.5 rounded-xl font-hanzi-sans text-sm font-semibold border cursor-pointer ${
                            used ? 'opacity-30 bg-[#E7E0D3]' : 'bg-white border-[#D6CCBC] hover:border-[#B91C1C]'
                          }`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={checkScramble}
                      className="px-4 py-1.5 rounded-xl bg-[#B91C1C] text-white text-xs font-bold cursor-pointer"
                    >
                      Kiểm tra
                    </button>
                    {scrambleStatus === 'correct' && <span className="text-xs font-bold text-[#0F766E]">✓ Chuẩn xác!</span>}
                    {scrambleStatus === 'wrong' && (
                      <span className="text-xs font-bold text-[#B91C1C]">Đáp án: {clip.scrambleChallenge.answer}</span>
                    )}
                  </div>
                </div>

                {/* Mic Pronunciation Check */}
                <div className="pt-3 border-t border-[#E7E0D3] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F766E]">🎤 Nói nhại & Chấm phát âm</span>
                    <button
                      type="button"
                      onClick={() => speakChinese(clip.scrambleChallenge.answer, 0.88)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Nghe mẫu
                    </button>
                  </div>
                  <div className="bg-white border border-[#E7E0D3] rounded-xl p-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-hanzi-sans text-base font-bold text-[#1C1917]">{clip.scrambleChallenge.answer}</div>
                      <div className="font-mono-num text-xs text-[#57534E]">{clip.scrambleChallenge.pinyin}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleToggleMic}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 cursor-pointer ${
                        isListeningMic ? 'bg-[#B91C1C] text-white animate-pulse' : 'bg-[#0F766E] hover:bg-[#115E59] text-white'
                      }`}
                    >
                      {isListeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      {isListeningMic ? 'Đang nghe...' : 'Bấm đọc to'}
                    </button>
                  </div>
                  {spokenText && (
                    <div className="text-xs bg-white border border-[#E7E0D3] rounded-xl p-2.5 flex items-center justify-between">
                      <span>
                        Bạn đọc: <strong className="font-hanzi-sans">{spokenText}</strong>
                      </span>
                      {speechScore !== null && (
                        <span
                          className={`font-mono-num font-bold px-2 py-0.5 rounded-full ${
                            speechScore >= 70 ? 'bg-[#F0FDFA] text-[#0F766E]' : 'bg-[#FEF2F2] text-[#B91C1C]'
                          }`}
                        >
                          {speechScore}% chuẩn
                        </span>
                      )}
                    </div>
                  )}
                  {micError && <div className="text-xs text-[#B91C1C]">{micError}</div>}
                </div>
              </div>
            )}
          </div>

          {/* Step Footer */}
          <div className="mt-5 pt-3 border-t border-[#E7E0D3] flex items-center justify-between">
            <button
              type="button"
              onClick={() => replayClip(0.65)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <Turtle className="w-3.5 h-3.5" /> Nghe chậm 0.65x
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#44403C] text-white text-xs font-bold cursor-pointer"
              >
                Bước {step + 1}/5 <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  const nextClip = filteredClips[(currentPos + 1) % filteredClips.length];
                  if (nextClip) resetClipState(nextClip.id);
                }}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold cursor-pointer"
              >
                Sang cảnh tiếp theo <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Full Transcript */}
      {showTranscript && (
        <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-[#1C1917]">Lời thoại bóc tách từ cảnh này ({clip.sourceName})</h4>
            <button
              type="button"
              onClick={() => setShowTranscript(false)}
              className="text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer"
            >
              Thu gọn ✕
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {clip.transcript.map((line, i) => (
              <div key={i} className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-xl p-3 flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-[#0F766E] uppercase">{line.speaker}</span>
                  <div className="font-hanzi-sans text-sm font-bold text-[#1C1917]">{line.hanzi}</div>
                  <div className="font-mono-num text-[11px] text-[#B91C1C]">{line.pinyin}</div>
                  <div className="text-xs text-[#57534E]">→ {line.vi}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(line.hanzi, 0.72)}
                  className="p-2 rounded-lg bg-white border border-[#E7E0D3] text-[#B91C1C] hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                  title="Nghe đọc chậm Neural"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {clip.keyWords.map((kw) => (
              <button
                key={kw.hanzi}
                type="button"
                onClick={() => speakChinese(kw.hanzi, 0.85)}
                className="px-3 py-1 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs cursor-pointer"
              >
                <strong className="font-hanzi text-[#B91C1C]">{kw.hanzi}</strong> ({kw.pinyin}) — {kw.meaning}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
