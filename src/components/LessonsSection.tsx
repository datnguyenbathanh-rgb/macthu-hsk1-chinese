import React, { useMemo, useState } from 'react';
import {
  GraduationCap,
  Volume2,
  Turtle,
  Zap,
  PenTool,
  CheckCircle2,
  XCircle,
  BookOpen,
  Sparkles,
  MessageSquare,
  ClipboardCheck,
  Lightbulb,
  AlertTriangle,
  Eye,
  EyeOff,
  Play,
  Square,
  ChevronRight,
  ChevronLeft,
  Shuffle,
  Grid2X2,
  RotateCcw,
} from 'lucide-react';
import { ALL_LESSONS, ALL_VOCAB, GRAMMAR_POINTS } from '../data';
import { LessonExercise, MasteryStatus, VocabItem } from '../types';
import { extractHanziChars, speakChinese, speakDialogueSequence, stopSpeaking } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

interface Props {
  lessonsDone: string[];
  mastery: Record<string, MasteryStatus>;
  onToggleLessonDone: (id: string) => void;
  onChangeMastery: (id: string, status: MasteryStatus) => void;
  onPracticeChar: (char: string) => void;
}

export const LessonsSection: React.FC<Props> = ({
  lessonsDone,
  mastery,
  onToggleLessonDone,
  onChangeMastery,
  onPracticeChar,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState(ALL_LESSONS[0].id);
  const [subTab, setSubTab] = useState<'vocab' | 'grammar' | 'dialogue' | 'exercise'>('vocab');
  const [dialogueSpeed, setDialogueSpeed] = useState<number>(0.88);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);

  const vocabMap = useMemo(() => {
    const m = new Map<string, VocabItem>();
    ALL_VOCAB.forEach((v) => m.set(v.id, v));
    return m;
  }, []);

  const lessonIndex = ALL_LESSONS.findIndex((l) => l.id === selectedLessonId);
  const lesson = ALL_LESSONS[lessonIndex] ?? ALL_LESSONS[0];

  const coreVocab = useMemo(
    () => lesson.coreVocabIds.map((id) => vocabMap.get(id)).filter(Boolean) as VocabItem[],
    [lesson, vocabMap]
  );
  const bonusVocab = useMemo(
    () => lesson.bonusVocabIds.map((id) => vocabMap.get(id)).filter(Boolean) as VocabItem[],
    [lesson, vocabMap]
  );
  const lessonGrammar = useMemo(
    () => GRAMMAR_POINTS.filter((g) => lesson.grammarIds.includes(g.id)),
    [lesson]
  );

  const switchLesson = (id: string) => {
    stopSpeaking();
    setPlayingLineIdx(null);
    setSelectedLessonId(id);
    setSubTab('vocab');
  };

  const playFullLessonDialogue = () => {
    stopSpeaking();
    speakDialogueSequence(
      lesson.dialogue.map((line) => ({
        text: line.hanzi,
        profile: line.speaker.includes('Nam') ? 'cn-male' : 'cn-female',
        rate: dialogueSpeed,
      })),
      (idx) => setPlayingLineIdx(idx),
      () => setPlayingLineIdx(null)
    );
  };

  const isDone = lessonsDone.includes(lesson.id);

  return (
    <div className="space-y-5">
      {/* Top Progress & Lesson Map Strip */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              Giáo Trình Chia Nhỏ · Bài 1 → Bài 15
            </div>
            <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">
              Học Từng Bài Dễ Nhớ — Chuẩn HSK 1 + Từ Mở Rộng Thực Chiến
            </h2>
            <p className="text-sm text-[#57534E] mt-1">
              Mỗi bài chỉ ~10 từ cốt lõi + 5–10 từ mở rộng đi kèm ngay theo ngữ cảnh, có ngữ pháp Đúng/Sai, hội thoại Nam–Nữ đọc Chậm/Nhanh và bài tập kiểm tra riêng!
            </p>
          </div>
          <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl px-4 py-3 shrink-0">
            <div className="text-xs text-[#57534E]">Hoàn thành lộ trình</div>
            <div className="font-mono-num text-xl font-bold text-[#0F766E]">
              {lessonsDone.length}/{ALL_LESSONS.length} <span className="text-xs font-normal text-[#78716C]">bài</span>
            </div>
          </div>
        </div>

        {/* 15 Lesson Pills Grid */}
        <div className="mt-5 grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
          {ALL_LESSONS.map((u) => {
            const active = u.id === lesson.id;
            const done = lessonsDone.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => switchLesson(u.id)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C] shadow-sm'
                    : done
                      ? 'bg-[#F0FDFA] text-[#115E59] border-[#99F6E4] hover:border-[#0F766E]'
                      : 'bg-[#FAF8F4] text-[#1C1917] border-[#E7E0D3] hover:bg-white hover:border-[#B91C1C]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono-num text-[11px] font-bold ${active ? 'text-white/90' : 'text-[#B91C1C]'}`}>
                    Bài {String(u.number).padStart(2, '0')}
                  </span>
                  {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-[#0F766E]'}`} />}
                </div>
                <div className="text-xs font-bold truncate mt-0.5">{u.title}</div>
                <div className={`text-[10px] mt-0.5 ${active ? 'text-white/80' : 'text-[#78716C]'}`}>
                  {u.coreVocabIds.length} chuẩn + {u.bonusVocabIds.length} mở rộng
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Lesson Workspace */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Lesson Title Banner */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg bg-[#1C1917] text-white">
                BÀI {lesson.number} / 15
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                {lesson.themeTag}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#1C1917] mt-2">{lesson.title}</h3>
            <p className="text-sm text-[#57534E] mt-0.5">{lesson.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLessonDone(lesson.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                isDone
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-[#FAF8F4] text-[#1C1917] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone ? 'Đã xong bài này' : 'Đánh dấu xong bài'}
            </button>
          </div>
        </div>

        {/* Memory Anchor Callout */}
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-[#78350F]">
          <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Bí kíp ghi nhớ trọng tâm Bài {lesson.number}: </strong>
            {lesson.memoryFocus}
          </div>
        </div>

        {/* 4 Internal Step Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'vocab', label: `1. Từ vựng (${coreVocab.length}+${bonusVocab.length})`, icon: BookOpen },
            { id: 'grammar', label: '2. Ngữ pháp & Đúng/Sai', icon: Sparkles },
            { id: 'dialogue', label: '3. Hội thoại Nam–Nữ', icon: MessageSquare },
            { id: 'exercise', label: `4. Bài tập & Ghép từ`, icon: ClipboardCheck },
          ].map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id as typeof subTab)}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-[#FAF8F4] text-[#57534E] border-[#E7E0D3] hover:bg-[#F3EDE2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* STEP 1: LESSON VOCAB (CORE + BONUS) */}
        {subTab === 'vocab' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-[#1C1917] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#B91C1C]" />
                Phần A: Từ vựng HSK 1 Cốt lõi của Bài {lesson.number} ({coreVocab.length} từ)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {coreVocab.map((item) => (
                  <LessonVocabCard
                    key={item.id}
                    item={item}
                    status={mastery[item.id] ?? 'new'}
                    onChangeMastery={onChangeMastery}
                    onPracticeChar={onPracticeChar}
                  />
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-[#B45309] mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Phần B: Từ vựng Mở rộng Thực chiến đi kèm Bài {lesson.number} ({bonusVocab.length} từ ngoài HSK 1)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {bonusVocab.map((item) => (
                  <LessonVocabCard
                    key={item.id}
                    item={item}
                    isBonus
                    status={mastery[item.id] ?? 'new'}
                    onChangeMastery={onChangeMastery}
                    onPracticeChar={onPracticeChar}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: GRAMMAR & RIGHT/WRONG */}
        {subTab === 'grammar' && (
          <div className="space-y-4">
            {/* Highlighted Right vs Wrong Trap for this lesson */}
            <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#B91C1C]">
                <AlertTriangle className="w-4 h-4" /> Lỗi Đúng / Sai cần tránh nhất ở Bài {lesson.number}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
                  <div className="text-xs font-bold text-[#B91C1C] mb-1">✗ SAI (Tránh nói)</div>
                  <div className="font-hanzi-sans text-base font-bold text-[#991B1B] line-through">
                    {lesson.rightWrongTip.wrong}
                  </div>
                </div>
                <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-3.5">
                  <div className="text-xs font-bold text-[#0F766E] mb-1">✓ ĐÚNG (Nói chuẩn)</div>
                  <div className="font-hanzi-sans text-base font-bold text-[#115E59]">
                    {lesson.rightWrongTip.right}
                  </div>
                </div>
              </div>
              <p className="text-xs text-[#44403C]">
                <strong>Giải thích:</strong> {lesson.rightWrongTip.explain}
              </p>
            </div>

            {lessonGrammar.map((gp) => (
              <div key={gp.id} className="bg-white border border-[#E7E0D3] rounded-2xl p-5 space-y-3">
                <h4 className="text-base font-bold text-[#1C1917]">{gp.title}</h4>
                <div className="bg-[#1C1917] text-[#FAF8F4] rounded-xl px-4 py-2.5 font-mono-num text-xs sm:text-sm font-semibold">
                  {gp.formula}
                </div>
                <p className="text-sm text-[#44403C] whitespace-pre-line">{gp.explanation}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {gp.examples.map((ex, i) => (
                    <div key={i} className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-xl p-3">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-hanzi-sans text-sm font-semibold text-[#1C1917]">{ex.hanzi}</span>
                        <button
                          type="button"
                          onClick={() => speakChinese(ex.hanzi.split('(')[0])}
                          className="p-1 rounded bg-white text-[#B91C1C] border border-[#E7E0D3] cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="font-mono-num text-[11px] text-[#B91C1C] mt-1">{ex.pinyin}</div>
                      <div className="text-xs text-[#57534E] mt-0.5">→ {ex.vi}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STEP 3: MULTI-SPEAKER DIALOGUE WITH SLOW / NORMAL / FAST */}
        {subTab === 'dialogue' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={playFullLessonDialogue}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Nghe hội thoại Nam–Nữ
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setPlayingLineIdx(null);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-[#E7E0D3] text-xs font-semibold text-[#57534E] cursor-pointer"
                >
                  <Square className="w-3 h-3" /> Dừng
                </button>

                {/* Speed Buttons: Slow / Normal / Fast */}
                <div className="inline-flex bg-white border border-[#E7E0D3] rounded-xl p-0.5">
                  {[
                    { r: 0.55, label: '🐢 Chậm 0.55x' },
                    { r: 0.88, label: 'Vừa 0.9x' },
                    { r: 1.22, label: '⚡ Nhanh 1.2x' },
                  ].map((sp) => (
                    <button
                      key={sp.r}
                      type="button"
                      onClick={() => setDialogueSpeed(sp.r)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        dialogueSpeed === sp.r ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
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
                  onClick={() => setShowPinyin(!showPinyin)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    showPinyin ? 'bg-white border-[#E7E0D3]' : 'bg-[#1C1917] text-white border-[#1C1917]'
                  }`}
                >
                  {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Pinyin
                </button>
                <button
                  type="button"
                  onClick={() => setShowVi(!showVi)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    showVi ? 'bg-white border-[#E7E0D3]' : 'bg-[#1C1917] text-white border-[#1C1917]'
                  }`}
                >
                  {showVi ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Dịch
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {lesson.dialogue.map((line, i) => {
                const isMale = line.speaker.includes('Nam');
                const isPlaying = playingLineIdx === i;
                return (
                  <div
                    key={i}
                    className={`rounded-2xl border p-4 transition-all flex items-start justify-between gap-3 ${
                      isPlaying
                        ? 'bg-[#FEF2F2] border-[#B91C1C] shadow-sm'
                        : 'bg-[#FAF8F4] border-[#EFE9DD]'
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded mb-1 ${
                          isMale ? 'bg-[#EFF6FF] text-[#1D4ED8]' : 'bg-[#FEF2F2] text-[#B91C1C]'
                        }`}
                      >
                        {isMale ? '👨' : '👩'} {line.speaker}
                      </span>
                      <div className="font-hanzi-sans text-lg font-semibold text-[#1C1917]">{line.hanzi}</div>
                      {showPinyin && <div className="font-mono-num text-xs text-[#B91C1C] mt-0.5">{line.pinyin}</div>}
                      {showVi && <div className="text-xs sm:text-sm text-[#57534E] mt-0.5">→ {line.vi}</div>}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, 0.55, isMale ? 'cn-male' : 'cn-female')}
                        className="p-2 rounded-lg bg-white border border-[#E7E0D3] text-[#57534E] hover:text-[#B91C1C] cursor-pointer"
                        title="Đọc chậm 0.55x"
                      >
                        <Turtle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, dialogueSpeed, isMale ? 'cn-male' : 'cn-female')}
                        className="p-2 rounded-lg bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                        title="Đọc câu này"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, 1.25, isMale ? 'cn-male' : 'cn-female')}
                        className="p-2 rounded-lg bg-white border border-[#E7E0D3] text-[#B45309] hover:bg-[#FFFBEB] cursor-pointer"
                        title="Đọc nhanh bản xứ 1.25x"
                      >
                        <Zap className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: LESSON EXERCISES (Curated + Auto Vocab Quiz + Word Scramble + Word Match!) */}
        {subTab === 'exercise' && (
          <LessonExerciseSuite
            key={lesson.id}
            lessonNumber={lesson.number}
            exercises={lesson.exercises}
            lessonVocab={[...coreVocab, ...bonusVocab]}
            onAllPassed={() => {
              if (!isDone) onToggleLessonDone(lesson.id);
            }}
          />
        )}

        {/* Bottom Prev / Next Lesson Nav */}
        <div className="pt-4 border-t border-[#F3EDE2] flex items-center justify-between">
          <button
            type="button"
            disabled={lessonIndex <= 0}
            onClick={() => switchLesson(ALL_LESSONS[lessonIndex - 1].id)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-bold text-[#1C1917] disabled:opacity-35 hover:bg-[#F3EDE2] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Bài trước
          </button>
          <span className="font-mono-num text-xs text-[#78716C]">
            Bài {lesson.number} / {ALL_LESSONS.length}
          </span>
          <button
            type="button"
            disabled={lessonIndex >= ALL_LESSONS.length - 1}
            onClick={() => switchLesson(ALL_LESSONS[lessonIndex + 1].id)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-bold disabled:opacity-35 hover:bg-[#44403C] cursor-pointer"
          >
            Bài tiếp theo <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Compact rich vocab card inside a lesson with Slow / Normal / Fast audio!
const LessonVocabCard: React.FC<{
  item: VocabItem;
  isBonus?: boolean;
  status: MasteryStatus;
  onChangeMastery: (id: string, st: MasteryStatus) => void;
  onPracticeChar: (ch: string) => void;
}> = ({ item, isBonus = false, status, onChangeMastery, onPracticeChar }) => {
  const cleanText = item.hanzi.replace(/\s*vs\s*/g, '，').replace(/\//g, '，');
  const chars = extractHanziChars(item.hanzi);

  return (
    <div
      className={`rounded-2xl border p-4 flex flex-col justify-between transition-colors ${
        status === 'mastered'
          ? 'bg-[#F0FDFA]/40 border-[#0F766E]/40'
          : isBonus
            ? 'bg-[#FFFBEB]/40 border-[#FDE68A]'
            : 'bg-[#FAF8F4]/70 border-[#E7E0D3]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="font-hanzi text-2xl font-bold text-[#1C1917]">{item.hanzi}</span>
              <span className="font-mono-num text-xs font-bold text-[#B91C1C]">{item.pinyin}</span>
            </div>
            <div className="text-[11px] font-bold text-[#78350F] mt-0.5">
              {item.hanViet} · <span className="font-normal text-[#57534E]">{item.pos}</span>
            </div>
          </div>

          {/* 3-Speed Audio Controls: Slow / Normal / Fast */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => speakChinese(cleanText, 0.55)}
              className="p-1.5 rounded-lg bg-white border border-[#E7E0D3] text-[#57534E] hover:text-[#B91C1C] cursor-pointer"
              title="Đọc chậm 0.55x"
            >
              <Turtle className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => speakChinese(cleanText)}
              className="p-1.5 rounded-lg bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
              title="Đọc chuẩn"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => speakChinese(cleanText, 1.25)}
              className="p-1.5 rounded-lg bg-white border border-[#E7E0D3] text-[#B45309] hover:bg-[#FFFBEB] cursor-pointer"
              title="Đọc nhanh bản xứ 1.25x"
            >
              <Zap className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-sm font-bold text-[#1C1917] mt-2">{item.meaning}</div>
        <div className="mt-2 bg-white rounded-xl p-2.5 border border-[#EFE9DD] text-xs space-y-0.5">
          <div className="flex items-start justify-between gap-2">
            <span className="font-hanzi-sans font-semibold text-[#1C1917]">{item.example.hanzi}</span>
            <button
              type="button"
              onClick={() => speakChinese(item.example.hanzi)}
              className="text-[#B91C1C] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="font-mono-num text-[11px] text-[#57534E]">{item.example.pinyin}</div>
          <div className="text-[#44403C]">→ {item.example.vi}</div>
        </div>
        <div className="mt-2 text-[11px] text-[#78350F] leading-snug">💡 {item.tip}</div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E7E0D3]/60 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 flex-wrap">
          {chars.slice(0, 3).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => onPracticeChar(ch)}
              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white border border-[#E7E0D3] hover:border-[#B91C1C] text-xs font-hanzi font-bold cursor-pointer"
            >
              {ch}
              <PenTool className="w-2.5 h-2.5 opacity-60" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onChangeMastery(item.id, status === 'mastered' ? 'new' : 'mastered')}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
            status === 'mastered'
              ? 'bg-[#0F766E] text-white'
              : 'bg-white border border-[#E7E0D3] text-[#57534E] hover:border-[#0F766E]'
          }`}
        >
          {status === 'mastered' ? '✓ Đã thuộc' : 'Đánh dấu thuộc'}
        </button>
      </div>
    </div>
  );
};

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Intelligently split a Chinese sentence into word tiles (keeping multi-char vocab words intact!)
function tokenizeChineseSentence(sentence: string, vocabList: VocabItem[]): string[] {
  const clean = sentence.replace(/[。？！，、；：""''（）()\s]/g, '');
  const dictWords = Array.from(
    new Set([
      ...vocabList.map((v) => v.hanzi.trim()).filter((w) => w.length >= 2 && w.length <= 4 && !w.includes('/')),
      '我们', '你们', '他们', '什么', '怎么', '多少', '今天', '明天', '昨天', '现在', '时候',
      '老师', '学生', '朋友', '中国', '北京', '越南', '汉语', '喜欢', '没有', '不是', '可以',
      '谢谢', '对不起', '没关系', '再见', '医院', '学校', '饭馆', '商店', '苹果', '米饭', '电影',
      '天气', '下雨', '工作', '学习', '说话', '吃饭', '喝茶', '电脑', '手机', '时间', '一点儿',
    ])
  ).sort((a, b) => b.length - a.length);

  const tokens: string[] = [];
  let i = 0;
  while (i < clean.length) {
    let matched = '';
    for (const w of dictWords) {
      if (clean.startsWith(w, i)) {
        matched = w;
        break;
      }
    }
    if (matched) {
      tokens.push(matched);
      i += matched.length;
    } else {
      tokens.push(clean[i]);
      i += 1;
    }
  }
  // If too many single-char tokens (> 6), gently pair remaining adjacent singles into 2-char chunks
  if (tokens.length > 6) {
    const merged: string[] = [];
    for (let k = 0; k < tokens.length; k++) {
      if (tokens[k].length === 1 && k + 1 < tokens.length && tokens[k + 1].length === 1 && merged.length + (tokens.length - k) > 5) {
        merged.push(tokens[k] + tokens[k + 1]);
        k++;
      } else {
        merged.push(tokens[k]);
      }
    }
    return merged;
  }
  return tokens;
}

// Interactive Per-Lesson Exercise Suite (3 Rich Modes per Lesson: Quiz + Scramble + Match!)
const LessonExerciseSuite: React.FC<{
  lessonNumber: number;
  exercises: LessonExercise[];
  lessonVocab: VocabItem[];
  onAllPassed: () => void;
}> = ({ lessonNumber, exercises, lessonVocab, onAllPassed }) => {
  const [practiceMode, setPracticeMode] = useState<'quiz' | 'scramble' | 'match'>('quiz');
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [scrambleState, setScrambleState] = useState<Record<string, number[]>>({});
  const [results, setResults] = useState<Record<string, 'correct' | 'wrong'>>({});

  // Match game state
  const cleanVocab = useMemo(
    () => lessonVocab.filter((v) => !v.hanzi.includes('/') && !v.hanzi.includes('vs')),
    [lessonVocab]
  );

  // Auto-generated extra 4 vocab/listening MCQ questions from THIS lesson's words
  const autoMcqExercises = useMemo<LessonExercise[]>(() => {
    if (cleanVocab.length < 4) return [];
    const targets = shuffleArr(cleanVocab).slice(0, 4);
    return targets.map((t, idx) => {
      const distractors = shuffleArr(cleanVocab.filter((v) => v.id !== t.id)).slice(0, 3);
      const isListen = idx % 2 === 1;
      const options = shuffleArr([t, ...distractors]).map((v) =>
        isListen ? `${v.hanzi} (${v.pinyin})` : `${v.meaning}`
      );
      const ans = isListen ? `${t.hanzi} (${t.pinyin})` : `${t.meaning}`;
      return {
        id: `auto-mcq-${seed}-${t.id}`,
        type: isListen ? 'listen' : 'choice',
        prompt: isListen
          ? `Nghe giọng Neural và chọn đúng chữ Hán thuộc Bài ${lessonNumber}:`
          : `Từ "${t.hanzi}" (${t.pinyin} — ${t.hanViet}) trong Bài ${lessonNumber} có nghĩa là gì?`,
        audioText: t.hanzi,
        options,
        answer: ans,
        explanation: `${t.hanzi} (${t.pinyin} · ${t.hanViet}) = ${t.meaning}. Ví dụ: ${t.example.hanzi} (${t.example.vi})`,
      };
    });
  }, [cleanVocab, lessonNumber, seed]);

  // Auto-generated 4 sentence scrambles from THIS lesson's real example sentences
  const autoScrambleExercises = useMemo<LessonExercise[]>(() => {
    const candidates = cleanVocab.filter((v) => {
      const raw = v.example.hanzi.replace(/[。？！，、；：""''（）()\s]/g, '');
      return raw.length >= 4 && raw.length <= 10;
    });
    const picked = shuffleArr(candidates).slice(0, 4);
    return picked.map((v) => {
      const ordered = tokenizeChineseSentence(v.example.hanzi, cleanVocab);
      const answer = ordered.join('');
      let shuffled = shuffleArr(ordered);
      if (shuffled.join('') === answer && shuffled.length > 1) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }
      return {
        id: `auto-sc-${seed}-${v.id}`,
        type: 'scramble',
        prompt: `Ghép các thẻ từ thành câu hoàn chỉnh: "${v.example.vi}"`,
        audioText: v.example.hanzi,
        tokens: shuffled,
        answer,
        explanation: `Câu chuẩn: ${v.example.hanzi} (${v.example.pinyin}) — ${v.example.vi}`,
      };
    });
  }, [cleanVocab, seed]);

  const curatedMcq = useMemo(() => exercises.filter((e) => e.type !== 'scramble'), [exercises]);
  const curatedScramble = useMemo(() => exercises.filter((e) => e.type === 'scramble'), [exercises]);
  const allQuizItems = useMemo(() => [...curatedMcq, ...autoMcqExercises], [curatedMcq, autoMcqExercises]);
  const allScrambleItems = useMemo(() => [...curatedScramble, ...autoScrambleExercises], [curatedScramble, autoScrambleExercises]);

  // Word Match 5x5 for THIS lesson
  const matchPairs = useMemo(() => shuffleArr(cleanVocab).slice(0, Math.min(5, cleanVocab.length)), [cleanVocab, seed]);
  const matchLeft = useMemo(() => shuffleArr(matchPairs), [matchPairs]);
  const matchRight = useMemo(() => shuffleArr(matchPairs), [matchPairs]);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongRight, setWrongRight] = useState<string | null>(null);

  const checkAnswer = (ex: LessonExercise, chosen: string) => {
    setAnswers((prev) => ({ ...prev, [ex.id]: chosen }));
    const ok = chosen === ex.answer;
    setResults((prev) => {
      const next: Record<string, 'correct' | 'wrong'> = { ...prev, [ex.id]: ok ? 'correct' : 'wrong' };
      const allCuratedDone = exercises.every((e) => next[e.id] === 'correct');
      if (allCuratedDone) onAllPassed();
      return next;
    });
    if (ok) {
      playCorrectSfx();
      if (ex.type === 'scramble') speakChinese(ex.answer, 0.9);
    } else {
      playWrongSfx();
    }
  };

  const handleResetSet = () => {
    setSeed((s) => s + 1);
    setAnswers({});
    setScrambleState({});
    setResults({});
    setSelectedLeft(null);
    setMatchedIds([]);
  };

  const activeList = practiceMode === 'quiz' ? allQuizItems : allScrambleItems;

  return (
    <div className="space-y-4">
      {/* 3 Focused Exercise Sub-Tabs for this Lesson */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setPracticeMode('quiz')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              practiceMode === 'quiz' ? 'bg-[#1C1917] text-white' : 'bg-white text-[#57534E] border border-[#E7E0D3]'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Trắc nghiệm & Nghe ({allQuizItems.length} câu)
          </button>
          <button
            type="button"
            onClick={() => setPracticeMode('scramble')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              practiceMode === 'scramble' ? 'bg-[#B91C1C] text-white' : 'bg-white text-[#57534E] border border-[#E7E0D3]'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            Ghép Từ Thành Câu ({allScrambleItems.length} câu)
          </button>
          <button
            type="button"
            onClick={() => setPracticeMode('match')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              practiceMode === 'match' ? 'bg-[#0F766E] text-white' : 'bg-white text-[#57534E] border border-[#E7E0D3]'
            }`}
          >
            <Grid2X2 className="w-3.5 h-3.5" />
            Ghép Cặp Từ Bài {lessonNumber} ({matchPairs.length} cặp)
          </button>
        </div>

        <button
          type="button"
          onClick={handleResetSet}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#E7E0D3] text-xs font-bold text-[#1C1917] hover:border-[#B91C1C] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Đổi bộ câu mới
        </button>
      </div>

      {/* MODE C: LESSON WORD MATCH (5x5) */}
      {practiceMode === 'match' ? (
        <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F766E] uppercase">
              Ghép đúng Chữ Hán Bài {lessonNumber} với Nghĩa tiếng Việt ({matchedIds.length}/{matchPairs.length})
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              {matchLeft.map((item) => {
                const done = matchedIds.includes(item.id);
                const sel = selectedLeft === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={done}
                    onClick={() => {
                      setSelectedLeft(item.id);
                      speakChinese(item.hanzi, 0.9);
                    }}
                    className={`w-full p-3 rounded-xl border-2 text-center transition-all cursor-pointer ${
                      done
                        ? 'opacity-30 bg-[#F0FDFA] border-[#99F6E4]'
                        : sel
                          ? 'bg-[#FEF2F2] border-[#B91C1C] scale-[1.02]'
                          : 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]/60'
                    }`}
                  >
                    <span className="font-hanzi text-xl font-bold text-[#1C1917]">{item.hanzi}</span>
                    <span className="block font-mono-num text-[11px] text-[#78716C]">{item.pinyin}</span>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {matchRight.map((item) => {
                const done = matchedIds.includes(item.id);
                const wrong = wrongRight === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={done}
                    onClick={() => {
                      if (!selectedLeft || done) return;
                      if (selectedLeft === item.id) {
                        playCorrectSfx();
                        speakChinese(item.hanzi, 0.92);
                        setMatchedIds((prev) => [...prev, item.id]);
                        setSelectedLeft(null);
                      } else {
                        playWrongSfx();
                        setWrongRight(item.id);
                        setTimeout(() => setWrongRight(null), 450);
                      }
                    }}
                    className={`w-full p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-semibold min-h-[64px] transition-all cursor-pointer ${
                      done
                        ? 'opacity-30 bg-[#F0FDFA] border-[#99F6E4]'
                        : wrong
                          ? 'bg-[#FEF2F2] border-[#B91C1C] text-[#B91C1C]'
                          : 'bg-white border-[#E7E0D3] hover:border-[#0F766E]'
                    }`}
                  >
                    {item.meaning}
                  </button>
                );
              })}
            </div>
          </div>
          {matchedIds.length === matchPairs.length && matchPairs.length > 0 && (
            <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-between text-xs font-bold text-[#0F766E]">
              <span>✓ Tuyệt vời! Bạn đã ghép sạch {matchPairs.length}/{matchPairs.length} cặp từ Bài {lessonNumber}!</span>
              <button
                type="button"
                onClick={handleResetSet}
                className="px-3.5 py-1.5 rounded-lg bg-[#0F766E] text-white cursor-pointer"
              >
                Chơi ván khác →
              </button>
            </div>
          )}
        </div>
      ) : (
        activeList.map((ex, i) => {
          const res = results[ex.id];
          const tokensUsed = scrambleState[ex.id] ?? [];

          return (
            <div key={ex.id} className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                  Câu {i + 1} · {ex.type === 'listen' ? 'Luyện nghe' : ex.type === 'scramble' ? 'Ghép từ thành câu' : ex.type === 'truefalse' ? 'Đúng / Sai' : 'Trắc nghiệm'}
                </span>
                {res && (
                  <span className={`text-xs font-bold inline-flex items-center gap-1 ${res === 'correct' ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                    {res === 'correct' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {res === 'correct' ? 'Chuẩn xác!' : 'Thử lại nhé!'}
                  </span>
                )}
              </div>

              <p className="text-sm font-bold text-[#1C1917]">{ex.prompt}</p>

              {ex.audioText && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakChinese(ex.audioText!, 0.85)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B91C1C] text-white text-xs font-bold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Nghe chuẩn
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(ex.audioText!, 0.55)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E7E0D3] text-xs font-semibold text-[#57534E] cursor-pointer"
                  >
                    <Turtle className="w-3.5 h-3.5" /> Nghe chậm
                  </button>
                  <button
                    type="button"
                    onClick={() => speakChinese(ex.audioText!, 1.25)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#E7E0D3] text-xs font-semibold text-[#B45309] cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" /> Nghe nhanh
                  </button>
                </div>
              )}

              {ex.type === 'scramble' && ex.tokens ? (
                <div className="space-y-2.5">
                  <div className="min-h-[44px] bg-white border border-dashed border-[#D6CCBC] rounded-xl p-2 flex flex-wrap gap-1.5">
                    {tokensUsed.length === 0 ? (
                      <span className="text-xs text-[#A8A29E] px-1">Bấm các thẻ chữ bên dưới để ghép câu...</span>
                    ) : (
                      tokensUsed.map((ti, pos) => (
                        <button
                          key={`${ti}-${pos}`}
                          type="button"
                          onClick={() =>
                            setScrambleState((prev) => ({
                              ...prev,
                              [ex.id]: (prev[ex.id] ?? []).filter((_, p) => p !== pos),
                            }))
                          }
                          className="px-3 py-1 rounded-lg bg-[#1C1917] text-white font-hanzi-sans text-sm font-semibold cursor-pointer"
                        >
                          {ex.tokens![ti]}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ex.tokens.map((tok, ti) => {
                      const used = tokensUsed.includes(ti);
                      return (
                        <button
                          key={ti}
                          type="button"
                          disabled={used}
                          onClick={() =>
                            setScrambleState((prev) => ({
                              ...prev,
                              [ex.id]: [...(prev[ex.id] ?? []), ti],
                            }))
                          }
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
                      onClick={() => checkAnswer(ex, tokensUsed.map((ti) => ex.tokens![ti]).join(''))}
                      className="px-4 py-2 rounded-xl bg-[#B91C1C] text-white text-xs font-bold cursor-pointer"
                    >
                      Kiểm tra câu ghép
                    </button>
                    {tokensUsed.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setScrambleState((prev) => ({ ...prev, [ex.id]: [] }))}
                        className="px-3 py-2 rounded-xl bg-white border border-[#E7E0D3] text-xs font-semibold text-[#57534E] cursor-pointer"
                      >
                        Xếp lại
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ex.options?.map((opt) => {
                    const picked = answers[ex.id] === opt;
                    const isCorrect = opt === ex.answer;
                    let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]';
                    if (res) {
                      if (isCorrect) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                      else if (picked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => checkAnswer(ex, opt)}
                        className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {res && (
                <div className="text-xs text-[#44403C] bg-white border border-[#EFE9DD] rounded-xl p-3">
                  <strong>Giải thích:</strong> {ex.explanation}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
