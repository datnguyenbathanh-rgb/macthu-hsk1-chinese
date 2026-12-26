import React, { useMemo, useState } from 'react';
import {
  Trophy,
  Volume2,
  Turtle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Headphones,
  BookOpen,
  ShieldCheck,
  Grid2X2,
  Eye,
  FileEdit,
  MessageSquare,
  Shuffle,
} from 'lucide-react';
import { ALL_VOCAB, BONUS_VOCAB, HSK1_VOCAB } from '../data';
import {
  GRAMMAR_CLOZE_BANK,
  HANZI_MEMORY_BANK,
  SENTENCE_SCRAMBLE_BANK,
  TRUE_FALSE_BANK,
} from '../data/quizBankData';
import { VocabItem } from '../types';
import { speakChinese } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

type QuizMode =
  | 'hanzi'
  | 'sentence'
  | 'grammar'
  | 'truefalse'
  | 'scramble'
  | 'listen'
  | 'read'
  | 'match';

type VocabPool = 'hsk1' | 'bonus' | 'all';

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

interface Props {
  highScore: number;
  onUpdateHighScore: (score: number) => void;
}

export const QuizArena: React.FC<Props> = ({ highScore, onUpdateHighScore }) => {
  const [mode, setMode] = useState<QuizMode>('hanzi');
  const [vocabPool, setVocabPool] = useState<VocabPool>('all');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answeredTotal, setAnsweredTotal] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [sessionMistakes, setSessionMistakes] = useState<{ label: string; answer: string; note: string }[]>([]);
  const [seed, setSeed] = useState(0);

  // Active vocab pool for dynamic endless questions
  const activeVocab = useMemo(() => {
    const base = vocabPool === 'hsk1' ? HSK1_VOCAB : vocabPool === 'bonus' ? BONUS_VOCAB : ALL_VOCAB;
    return base.filter((v) => !v.hanzi.includes('/') && !v.hanzi.includes('vs'));
  }, [vocabPool]);

  // Dynamic MCQ (Listen / Read / Sentence Meaning)
  const mcq = useMemo(() => {
    const pool = pickRandom(activeVocab, 4);
    const target = pool[Math.floor(Math.random() * pool.length)];
    return { options: pool, target };
  }, [seed, mode, activeVocab]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [showSentencePinyin, setShowSentencePinyin] = useState(false);

  // Mode 1: Hanzi Lookalike Memory
  const [hzIdx, setHzIdx] = useState(0);
  const [hzPicked, setHzPicked] = useState<string | null>(null);
  const curHanzi = HANZI_MEMORY_BANK[hzIdx % HANZI_MEMORY_BANK.length];

  // Mode 3: Grammar Cloze
  const [gcIdx, setGcIdx] = useState(0);
  const [gcPicked, setGcPicked] = useState<string | null>(null);
  const curCloze = GRAMMAR_CLOZE_BANK[gcIdx % GRAMMAR_CLOZE_BANK.length];

  // Mode 4: True / False Grammar Traps
  const [tfIdx, setTfIdx] = useState(0);
  const [tfAnswer, setTfAnswer] = useState<boolean | null>(null);
  const curTF = TRUE_FALSE_BANK[tfIdx % TRUE_FALSE_BANK.length];

  // Mode 5: Sentence Builder Scramble
  const [scIdx, setScIdx] = useState(0);
  const [scUsed, setScUsed] = useState<number[]>([]);
  const [scStatus, setScStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const curScramble = SENTENCE_SCRAMBLE_BANK[scIdx % SENTENCE_SCRAMBLE_BANK.length];

  // Mode 8: Memory Match (6 pairs)
  const matchPairs = useMemo(() => pickRandom(activeVocab, 6), [seed, activeVocab]);
  const matchLeft = useMemo(() => pickRandom(matchPairs, matchPairs.length), [matchPairs]);
  const matchRight = useMemo(() => pickRandom(matchPairs, matchPairs.length), [matchPairs]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);

  const addScore = (pts: number) => {
    const next = score + pts;
    setScore(next);
    setStreak((s) => s + 1);
    setAnsweredTotal((t) => t + 1);
    setCorrectTotal((c) => c + 1);
    if (next > highScore) onUpdateHighScore(next);
  };

  const recordMistake = (label: string, answer: string, note: string) => {
    setStreak(0);
    setAnsweredTotal((t) => t + 1);
    setSessionMistakes((prev) => {
      if (prev.some((m) => m.label === label)) return prev;
      return [{ label, answer, note }, ...prev].slice(0, 8);
    });
  };

  const resetOnSwitch = (m: QuizMode) => {
    setMode(m);
    setPickedId(null);
    setHzPicked(null);
    setGcPicked(null);
    setTfAnswer(null);
    setScUsed([]);
    setScStatus('idle');
    setMatchedIds([]);
    setSelectedLeft(null);
    setSeed((s) => s + 1);
  };

  const handleMcqPick = (item: VocabItem) => {
    if (pickedId) return;
    setPickedId(item.id);
    if (item.id === mcq.target.id) {
      playCorrectSfx();
      addScore(10);
    } else {
      playWrongSfx();
      recordMistake(
        `${mcq.target.hanzi} (${mcq.target.pinyin})`,
        mcq.target.meaning,
        mcq.target.tip
      );
    }
  };

  const handleMatchRight = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      playCorrectSfx();
      const item = matchPairs.find((p) => p.id === rightId);
      if (item) speakChinese(item.hanzi, 0.92);
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      addScore(10);
    } else {
      playWrongSfx();
      setWrongFlash(rightId);
      const targetItem = matchPairs.find((p) => p.id === selectedLeft);
      if (targetItem) {
        recordMistake(
          `${targetItem.hanzi} (${targetItem.pinyin})`,
          targetItem.meaning,
          targetItem.tip
        );
      } else {
        setStreak(0);
      }
      setTimeout(() => setWrongFlash(null), 500);
    }
  };

  const MODES: { id: QuizMode; label: string; tag: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'hanzi', label: 'Nhớ Chữ Hán', tag: `${HANZI_MEMORY_BANK.length} bộ dễ nhầm`, icon: Eye },
    { id: 'sentence', label: 'Hiểu Nghĩa Câu', tag: '240+ câu thật', icon: MessageSquare },
    { id: 'grammar', label: 'Điền Ngữ Pháp', tag: `${GRAMMAR_CLOZE_BANK.length} mẫu HSK 1`, icon: FileEdit },
    { id: 'truefalse', label: 'Đúng / Sai', tag: `${TRUE_FALSE_BANK.length} bẫy kinh điển`, icon: ShieldCheck },
    { id: 'scramble', label: 'Ghép Câu Chuẩn', tag: `${SENTENCE_SCRAMBLE_BANK.length} câu ghép từ`, icon: Shuffle },
    { id: 'listen', label: 'Nghe Chọn Chữ', tag: 'Giọng Neural', icon: Headphones },
    { id: 'read', label: 'Từ Vựng Nhanh', tag: 'Hán → Nghĩa', icon: BookOpen },
    { id: 'match', label: 'Ghép Cặp 6×6', tag: 'Phản xạ mắt', icon: Grid2X2 },
  ];

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header & Scoreboard */}
      <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-1.5">
              <Trophy className="w-3.5 h-3.5" />
              Đấu Trường 8 Chế Độ · 综合练习
            </div>
            <h2 className="text-2xl font-bold text-[#1C1917]">
              Luyện Chữ Hán, Ngữ Pháp, Từ Vựng & Nghĩa Câu Toàn Diện
            </h2>
          </div>

          <div className="flex items-center gap-3 bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl px-4 py-2.5 shrink-0">
            <div>
              <div className="text-[10px] text-[#57534E]">Điểm</div>
              <div className="font-mono-num text-lg font-bold text-[#B91C1C]">{score}</div>
            </div>
            <div className="h-7 w-px bg-[#E7E0D3]" />
            <div>
              <div className="text-[10px] text-[#57534E]">Chuỗi</div>
              <div className="font-mono-num text-lg font-bold text-[#0F766E]">{streak}🔥</div>
            </div>
            <div className="h-7 w-px bg-[#E7E0D3]" />
            <div>
              <div className="text-[10px] text-[#57534E]">Chính xác</div>
              <div className="font-mono-num text-lg font-bold text-[#1C1917]">
                {answeredTotal > 0 ? `${Math.round((correctTotal / answeredTotal) * 100)}%` : '—'}
              </div>
            </div>
            <div className="h-7 w-px bg-[#E7E0D3]" />
            <div>
              <div className="text-[10px] text-[#57534E]">Kỷ lục</div>
              <div className="font-mono-num text-lg font-bold text-[#B45309]">{highScore}</div>
            </div>
          </div>
        </div>

        {/* 8 Clean Practice Modes (4x2 Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => resetOnSwitch(m.id)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-sm'
                    : 'bg-[#FAF8F4] text-[#1C1917] border-[#E7E0D3] hover:bg-white hover:border-[#B91C1C]/40'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#FCA5A5]' : 'text-[#B91C1C]'}`} />
                  <span className="truncate">{m.label}</span>
                </div>
                <div className={`text-[10px] mt-0.5 ${active ? 'text-white/75' : 'text-[#78716C]'}`}>{m.tag}</div>
              </button>
            );
          })}
        </div>

        {/* Pool Selector for Vocab/Sentence modes */}
        {['sentence', 'listen', 'read', 'match'].includes(mode) && (
          <div className="flex items-center gap-2 pt-1 text-xs">
            <span className="text-[#57534E] font-medium">Nguồn từ/câu:</span>
            {[
              { id: 'all' as VocabPool, label: `Tất cả (${ALL_VOCAB.length})` },
              { id: 'hsk1' as VocabPool, label: '150 Từ HSK 1' },
              { id: 'bonus' as VocabPool, label: 'Từ mở rộng' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setVocabPool(p.id);
                  setPickedId(null);
                  setMatchedIds([]);
                  setSeed((s) => s + 1);
                }}
                className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                  vocabPool === p.id ? 'bg-[#B91C1C] text-white' : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MODE 1: HANZI LOOKALIKE MEMORY */}
      {mode === 'hanzi' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs text-[#78716C]">
            <span className="font-bold text-[#B91C1C] uppercase">
              Nhận diện Chữ Hán dễ nhầm · Câu {(hzIdx % HANZI_MEMORY_BANK.length) + 1}/{HANZI_MEMORY_BANK.length}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-bold text-[#1C1917]">{curHanzi.prompt}</h3>
            <p className="text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3">
              💡 {curHanzi.clue}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {curHanzi.options.map((opt) => {
              const isAns = opt.char === curHanzi.answerChar;
              const isPicked = hzPicked === opt.char;
              let cls = 'bg-[#FAF8F4] border-[#E7E0D3] hover:border-[#B91C1C]';
              if (hzPicked) {
                if (isAns) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59]';
                else if (isPicked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
              }
              return (
                <button
                  key={opt.char}
                  type="button"
                  onClick={() => {
                    if (hzPicked) return;
                    setHzPicked(opt.char);
                    speakChinese(opt.char, 0.85);
                    if (isAns) {
                      playCorrectSfx();
                      addScore(15);
                    } else {
                      playWrongSfx();
                      recordMistake(curHanzi.answerChar, curHanzi.prompt, curHanzi.explanation);
                    }
                  }}
                  className={`p-5 rounded-2xl border-2 text-center transition-all cursor-pointer ${cls}`}
                >
                  <div className="font-hanzi text-5xl font-bold">{opt.char}</div>
                  {hzPicked && <div className="text-xs font-semibold mt-2">{opt.detail}</div>}
                </button>
              );
            })}
          </div>

          {hzPicked && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#F3EDE2]">
              <div className={`text-xs sm:text-sm font-semibold ${hzPicked === curHanzi.answerChar ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                {curHanzi.explanation}
              </div>
              <button
                type="button"
                onClick={() => {
                  setHzPicked(null);
                  setHzIdx((i) => i + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Chữ tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: FULL SENTENCE MEANING */}
      {mode === 'sentence' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-bold text-[#0F766E] uppercase">Đọc / Nghe câu sau và chọn đúng nghĩa tiếng Việt</span>
            <button
              type="button"
              onClick={() => setShowSentencePinyin(!showSentencePinyin)}
              className="text-xs font-semibold text-[#57534E] underline cursor-pointer"
            >
              {showSentencePinyin ? 'Ẩn Pinyin' : 'Hiện gợi ý Pinyin'}
            </button>
          </div>

          <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-2xl p-5 text-center space-y-2.5">
            <div className="font-hanzi-sans text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {mcq.target.example.hanzi}
            </div>
            {(showSentencePinyin || pickedId) && (
              <div className="font-mono-num text-sm text-[#B91C1C]">{mcq.target.example.pinyin}</div>
            )}
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => speakChinese(mcq.target.example.hanzi, 0.92)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#B91C1C] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe câu này
              </button>
              <button
                type="button"
                onClick={() => speakChinese(mcq.target.example.hanzi, 0.6)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E7E0D3] text-xs font-semibold text-[#57534E] cursor-pointer"
              >
                <Turtle className="w-3.5 h-3.5" /> Nghe chậm
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mcq.options.map((opt) => {
              const isTarget = opt.id === mcq.target.id;
              const isPicked = pickedId === opt.id;
              let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]';
              if (pickedId) {
                if (isTarget) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                else if (isPicked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleMcqPick(opt)}
                  className={`p-4 rounded-2xl border-2 text-left text-sm transition-all cursor-pointer ${cls}`}
                >
                  {opt.example.vi}
                </button>
              );
            })}
          </div>

          {pickedId && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#F3EDE2]">
              <div className="text-xs text-[#44403C]">
                Từ khóa chính: <strong className="font-hanzi text-sm text-[#B91C1C]">{mcq.target.hanzi}</strong> ({mcq.target.pinyin}) = <strong>{mcq.target.meaning}</strong>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPickedId(null);
                  setSeed((s) => s + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Câu tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: GRAMMAR CLOZE */}
      {mode === 'grammar' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 space-y-5">
          <div className="text-xs font-bold text-[#B91C1C] uppercase">
            Điền từ ngữ pháp HSK 1 · Câu {(gcIdx % GRAMMAR_CLOZE_BANK.length) + 1}/{GRAMMAR_CLOZE_BANK.length}
          </div>

          <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-2xl p-5 text-center space-y-2">
            <div className="font-hanzi-sans text-2xl sm:text-3xl font-bold text-[#1C1917]">
              {curCloze.before}
              <span
                className={`inline-block mx-2 px-3 py-0.5 rounded-xl border-2 ${
                  gcPicked === curCloze.answer
                    ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E]'
                    : gcPicked
                      ? 'bg-[#FEF2F2] border-[#B91C1C] text-[#B91C1C]'
                      : 'bg-white border-dashed border-[#B91C1C] text-[#B91C1C]'
                }`}
              >
                {gcPicked ?? '___'}
              </span>
              {curCloze.after}
            </div>
            <div className="text-sm text-[#57534E]">Nghĩa: "{curCloze.vi}"</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {curCloze.options.map((opt) => {
              const isAns = opt === curCloze.answer;
              const isPicked = gcPicked === opt;
              let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]';
              if (gcPicked) {
                if (isAns) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59]';
                else if (isPicked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (gcPicked) return;
                    setGcPicked(opt);
                    const full = `${curCloze.before}${curCloze.answer}${curCloze.after}`;
                    speakChinese(full, 0.9);
                    if (isAns) {
                      playCorrectSfx();
                      addScore(15);
                    } else {
                      playWrongSfx();
                      recordMistake(
                        `${curCloze.before}${curCloze.answer}${curCloze.after}`,
                        `Điền: ${curCloze.answer} (${curCloze.vi})`,
                        curCloze.explanation
                      );
                    }
                  }}
                  className={`p-4 rounded-2xl border-2 font-hanzi-sans text-2xl font-bold transition-all cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {gcPicked && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#F3EDE2]">
              <div className={`text-xs sm:text-sm font-semibold ${gcPicked === curCloze.answer ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                {curCloze.explanation}
              </div>
              <button
                type="button"
                onClick={() => {
                  setGcPicked(null);
                  setGcIdx((i) => i + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold shrink-0 cursor-pointer"
              >
                Câu tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 4: TRUE / FALSE GRAMMAR TRAP BUSTER */}
      {mode === 'truefalse' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 text-center space-y-5">
          <div className="text-xs font-bold text-[#B45309] uppercase">
            Câu này ĐÚNG hay SAI ngữ pháp HSK 1? ({(tfIdx % TRUE_FALSE_BANK.length) + 1}/{TRUE_FALSE_BANK.length})
          </div>

          <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-2xl p-6 max-w-xl mx-auto">
            <div className="font-hanzi text-3xl font-bold text-[#1C1917]">{curTF.sentence}</div>
            <div className="font-mono-num text-sm text-[#B91C1C] mt-2">{curTF.pinyin}</div>
            <div className="text-sm text-[#57534E] mt-1">Ý định diễn đạt: "{curTF.meaning}"</div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                if (tfAnswer !== null) return;
                setTfAnswer(true);
                if (curTF.isCorrect) {
                  playCorrectSfx();
                  addScore(15);
                } else {
                  playWrongSfx();
                  recordMistake(curTF.sentence, curTF.isCorrect ? 'Câu ĐÚNG' : 'Câu SAI', curTF.fix);
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#F0FDFA] hover:bg-[#CCFBF1] border-2 border-[#0F766E] text-[#115E59] font-bold text-sm cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" /> CÂU ĐÚNG ✓
            </button>
            <button
              type="button"
              onClick={() => {
                if (tfAnswer !== null) return;
                setTfAnswer(false);
                if (!curTF.isCorrect) {
                  playCorrectSfx();
                  addScore(15);
                } else {
                  playWrongSfx();
                  recordMistake(curTF.sentence, curTF.isCorrect ? 'Câu ĐÚNG' : 'Câu SAI', curTF.fix);
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FEF2F2] hover:bg-[#FEE2E2] border-2 border-[#B91C1C] text-[#991B1B] font-bold text-sm cursor-pointer"
            >
              <XCircle className="w-5 h-5" /> CÂU SAI ✗
            </button>
          </div>

          {tfAnswer !== null && (
            <div className="max-w-xl mx-auto space-y-3">
              <div
                className={`p-4 rounded-xl text-sm font-semibold border ${
                  tfAnswer === curTF.isCorrect
                    ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                }`}
              >
                {tfAnswer === curTF.isCorrect ? 'Bắt bài chuẩn xác! ' : 'Dính bẫy rồi! '}
                {curTF.fix}
              </div>
              <button
                type="button"
                onClick={() => {
                  setTfAnswer(null);
                  setTfIdx((i) => i + 1);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
              >
                Câu tiếp theo →
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 5: SENTENCE BUILDER SCRAMBLE */}
      {mode === 'scramble' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0F766E] uppercase">
              Ghép câu hoàn chỉnh · Câu {(scIdx % SENTENCE_SCRAMBLE_BANK.length) + 1}/{SENTENCE_SCRAMBLE_BANK.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setScUsed([]);
                setScStatus('idle');
              }}
              className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Xếp lại
            </button>
          </div>

          <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-2xl p-4">
            <div className="text-xs text-[#78716C]">Dịch câu sau sang tiếng Trung bằng cách bấm đúng thứ tự:</div>
            <div className="text-lg font-bold text-[#1C1917] mt-1">"{curScramble.vi}"</div>
          </div>

          <div className="min-h-[54px] bg-white border-2 border-dashed border-[#D6CCBC] rounded-2xl p-2.5 flex flex-wrap gap-2 items-center">
            {scUsed.length === 0 ? (
              <span className="text-xs text-[#A8A29E] px-2">Bấm vào các thẻ bên dưới...</span>
            ) : (
              scUsed.map((ti, pos) => (
                <button
                  key={`${ti}-${pos}`}
                  type="button"
                  onClick={() => {
                    setScUsed((prev) => prev.filter((_, p) => p !== pos));
                    setScStatus('idle');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#1C1917] text-white font-hanzi-sans text-base font-bold cursor-pointer"
                >
                  {curScramble.tokens[ti]}
                </button>
              ))
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {curScramble.tokens.map((tok, ti) => {
              const used = scUsed.includes(ti);
              return (
                <button
                  key={ti}
                  type="button"
                  disabled={used}
                  onClick={() => {
                    setScUsed((prev) => [...prev, ti]);
                    setScStatus('idle');
                  }}
                  className={`px-4 py-2.5 rounded-xl font-hanzi-sans text-base font-bold border-2 cursor-pointer ${
                    used ? 'opacity-25 bg-[#E7E0D3] border-transparent' : 'bg-[#FAF8F4] border-[#E7E0D3] hover:border-[#B91C1C]'
                  }`}
                >
                  {tok}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F3EDE2]">
            <button
              type="button"
              onClick={() => {
                const built = scUsed.map((ti) => curScramble.tokens[ti]).join('');
                if (!built) return;
                if (built === curScramble.answer) {
                  setScStatus('correct');
                  playCorrectSfx();
                  speakChinese(curScramble.answer, 0.92);
                  addScore(20);
                } else {
                  setScStatus('wrong');
                  playWrongSfx();
                  recordMistake(curScramble.answer, curScramble.vi, curScramble.tip);
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
            >
              Kiểm tra đáp án
            </button>

            {scStatus !== 'idle' && (
              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold ${scStatus === 'correct' ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                  {scStatus === 'correct' ? `✓ Chuẩn xác! (${curScramble.pinyin})` : `Đáp án: ${curScramble.answer} — ${curScramble.tip}`}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setScUsed([]);
                    setScStatus('idle');
                    setScIdx((i) => i + 1);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                >
                  Câu tiếp →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 6 & 7: LISTEN / READ MCQ */}
      {(mode === 'listen' || mode === 'read') && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-6 text-center space-y-5">
          {mode === 'listen' ? (
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#57534E] uppercase">Nghe giọng Neural và chọn đúng chữ Hán</div>
              <button
                type="button"
                onClick={() => speakChinese(mcq.target.hanzi, 0.9)}
                className="mx-auto w-20 h-20 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <Volume2 className="w-9 h-9" />
              </button>
              <button
                type="button"
                onClick={() => speakChinese(mcq.target.hanzi, 0.58)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B91C1C] underline cursor-pointer"
              >
                <Turtle className="w-3.5 h-3.5" /> Nghe chậm 0.6x
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#57534E] uppercase">Từ tiếng Trung này có nghĩa là gì?</div>
              <div className="font-hanzi text-6xl font-bold text-[#1C1917]">{mcq.target.hanzi}</div>
              <button
                type="button"
                onClick={() => speakChinese(mcq.target.hanzi, 0.9)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto">
            {mcq.options.map((opt) => {
              const isTarget = opt.id === mcq.target.id;
              const isPicked = pickedId === opt.id;
              let cls = 'bg-[#FAF8F4] border-[#E7E0D3] hover:border-[#B91C1C]';
              if (pickedId) {
                if (isTarget) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59]';
                else if (isPicked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleMcqPick(opt)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${cls}`}
                >
                  {mode === 'listen' ? (
                    <div className="flex items-center justify-between">
                      <span className="font-hanzi text-3xl font-bold">{opt.hanzi}</span>
                      {pickedId && <span className="text-xs font-semibold">{opt.pinyin} · {opt.meaning}</span>}
                    </div>
                  ) : (
                    <div>
                      <div className="text-sm font-bold">{opt.meaning}</div>
                      {pickedId && <div className="font-mono-num text-xs opacity-80 mt-0.5">{opt.pinyin} ({opt.hanViet})</div>}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {pickedId && (
            <div className="space-y-3 pt-2 border-t border-[#F3EDE2] text-left max-w-2xl mx-auto">
              <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-xl p-3.5 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span>
                    <strong className="font-hanzi text-base text-[#1C1917] mr-1.5">{mcq.target.hanzi}</strong>
                    <span className="font-mono-num font-bold text-[#B91C1C] mr-1.5">{mcq.target.pinyin}</span>
                    <span className="font-bold text-[#78350F]">({mcq.target.hanViet})</span> ={' '}
                    <strong>{mcq.target.meaning}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => speakChinese(mcq.target.example.hanzi, 0.9)}
                    className="p-1.5 rounded-lg bg-white border border-[#E7E0D3] text-[#B91C1C] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="text-[#44403C]">
                  Ví dụ: <span className="font-hanzi-sans font-semibold">{mcq.target.example.hanzi}</span> ({mcq.target.example.vi})
                </div>
                <div className="text-[#78350F]">💡 {mcq.target.tip}</div>
              </div>
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setPickedId(null);
                    setSeed((s) => s + 1);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold cursor-pointer"
                >
                  Câu tiếp theo →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 8: MEMORY MATCH 6 PAIRS */}
      {mode === 'match' && (
        <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#57534E]">
              Chọn 1 chữ Hán bên trái rồi ghép đúng nghĩa bên phải ({matchedIds.length}/6 cặp)
            </span>
            <button
              type="button"
              onClick={() => {
                setMatchedIds([]);
                setSelectedLeft(null);
                setSeed((s) => s + 1);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#B91C1C] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Bàn mới
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2.5">
              {matchLeft.map((item) => {
                const matched = matchedIds.includes(item.id);
                const selected = selectedLeft === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      setSelectedLeft(item.id);
                      speakChinese(item.hanzi, 0.92);
                    }}
                    className={`w-full p-3.5 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      matched
                        ? 'opacity-25 bg-[#F0FDFA] border-[#99F6E4]'
                        : selected
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-[#FAF8F4] border-[#E7E0D3] hover:border-[#B91C1C]'
                    }`}
                  >
                    <div className="font-hanzi text-2xl font-bold">{item.hanzi}</div>
                    <div className={`font-mono-num text-[11px] ${selected ? 'text-white/80' : 'text-[#78716C]'}`}>
                      {item.pinyin}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {matchRight.map((item) => {
                const matched = matchedIds.includes(item.id);
                const isWrong = wrongFlash === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={matched}
                    onClick={() => handleMatchRight(item.id)}
                    className={`w-full min-h-[72px] p-3.5 rounded-xl border-2 text-center text-xs sm:text-sm font-bold flex items-center justify-center transition-all cursor-pointer ${
                      matched
                        ? 'opacity-25 bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
                        : isWrong
                          ? 'bg-[#FEF2F2] border-[#B91C1C] text-[#B91C1C]'
                          : 'bg-white border-[#E7E0D3] hover:border-[#0F766E] text-[#1C1917]'
                    }`}
                  >
                    {item.meaning}
                  </button>
                );
              })}
            </div>
          </div>

          {matchedIds.length === 6 && (
            <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-center space-y-2">
              <div className="text-sm font-bold text-[#0F766E]">Hoàn hảo! Ghép sạch 6/6 cặp từ vựng!</div>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds([]);
                  setSelectedLeft(null);
                  setSeed((s) => s + 1);
                }}
                className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
              >
                Chơi ván mới →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Session Mistake Notebook (Auto-collected for instant review!) */}
      {sessionMistakes.length > 0 && (
        <div className="bg-white border border-[#FECACA] rounded-2xl p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#B91C1C] uppercase">
              Sổ Tay Câu Vừa Nhầm ({sessionMistakes.length} mục — bấm nghe để nhớ ngay!)
            </span>
            <button
              type="button"
              onClick={() => setSessionMistakes([])}
              className="text-xs text-[#78716C] hover:text-[#1C1917] cursor-pointer"
            >
              Xóa danh sách
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {sessionMistakes.map((m, i) => (
              <div
                key={i}
                className="bg-[#FEF2F2]/60 border border-[#FECACA] rounded-xl p-3 flex items-start justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-bold text-[#1C1917]">
                    {m.label} → <span className="text-[#0F766E]">{m.answer}</span>
                  </div>
                  <div className="text-[#57534E] mt-0.5">{m.note}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(m.label.split('(')[0], 0.85)}
                  className="p-1.5 rounded-lg bg-white text-[#B91C1C] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
