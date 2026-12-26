import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  GraduationCap,
  Radio,
  BookOpen,
  PenTool,
  Trophy,
  RotateCcw,
} from 'lucide-react';
import { AppTab, MasteryStatus, UserProgress } from './types';
import { ALL_LESSONS, BONUS_VOCAB, HSK1_VOCAB } from './data';
import { computeNextSRS, DEFAULT_PROGRESS, loadProgress, saveProgress } from './utils/storage';
import { Dashboard } from './components/Dashboard';
import { LessonsSection } from './components/LessonsSection';
import { ListeningCinema } from './components/ListeningCinema';
import { VocabSection } from './components/VocabSection';
import { GrammarSection } from './components/GrammarSection';
import { HanziStudio } from './components/HanziStudio';
import { PinyinLab } from './components/PinyinLab';
import { FlashcardsSRS } from './components/FlashcardsSRS';
import { ReadingSection } from './components/ReadingSection';
import { QuizArena } from './components/QuizArena';
import { VoiceControlBar } from './components/VoiceControlBar';

// Clean 5-Pillar App Navigation (No more cluttered 11-tab wall!)
type PillarId = 'home' | 'lessons' | 'listening' | 'knowledge' | 'practice';

const PILLARS: {
  id: PillarId;
  label: string;
  shortLabel: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Trang chủ', shortLabel: 'Trang chủ', desc: 'Tiến độ & Lộ trình', icon: LayoutDashboard },
  { id: 'lessons', label: 'Học Bài 1 → 15', shortLabel: '15 Bài học', desc: 'Chia nhỏ từng bài', icon: GraduationCap },
  { id: 'listening', label: 'Nghe – Nói & Clip Thật', shortLabel: 'Nghe & Clip', desc: '36 Clip cắt + 9 giọng', icon: Radio },
  { id: 'knowledge', label: 'Từ Vựng · Ngữ Pháp', shortLabel: 'Từ & Ngữ pháp', desc: '243 từ · 20 ngữ pháp', icon: BookOpen },
  { id: 'practice', label: 'Viết · Đọc · Ôn Tập', shortLabel: 'Viết · Đọc · Game', desc: 'Chữ Hán · SRS · Quiz', icon: Trophy },
];

export function App() {
  const [pillar, setPillar] = useState<PillarId>('home');
  const [knowledgeSub, setKnowledgeSub] = useState<'vocab' | 'bonus' | 'grammar' | 'pinyin'>('vocab');
  const [practiceSub, setPracticeSub] = useState<'hanzi' | 'reading' | 'flashcards' | 'quiz'>('hanzi');

  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [practiceChar, setPracticeChar] = useState<string>('好');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Unified router so Dashboard cards & Write buttons still jump straight to the exact sub-view
  const handleNavigate = (tab: AppTab) => {
    if (tab === 'dashboard') setPillar('home');
    else if (tab === 'lessons') setPillar('lessons');
    else if (tab === 'listening') setPillar('listening');
    else if (tab === 'vocab' || tab === 'bonus' || tab === 'grammar' || tab === 'pinyin') {
      setPillar('knowledge');
      setKnowledgeSub(tab);
    } else {
      setPillar('practice');
      setPracticeSub(tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeMastery = (id: string, status: MasteryStatus) => {
    setProgress((prev) => ({ ...prev, mastery: { ...prev.mastery, [id]: status } }));
  };

  const handleRateCard = (id: string, rating: 1 | 2 | 3 | 4) => {
    setProgress((prev) => {
      const nextSRS = computeNextSRS(prev.srs[id], rating);
      const nextMastery: MasteryStatus = rating === 4 ? 'mastered' : rating >= 2 ? 'learning' : 'new';
      return {
        ...prev,
        srs: { ...prev.srs, [id]: nextSRS },
        mastery: { ...prev.mastery, [id]: nextMastery },
      };
    });
  };

  const handleToggleLessonDone = (id: string) => {
    setProgress((prev) => {
      const list = prev.lessonsDone ?? [];
      return {
        ...prev,
        lessonsDone: list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
      };
    });
  };

  const handleToggleGrammar = (id: string) => {
    setProgress((prev) => {
      const exists = prev.grammarDone.includes(id);
      return {
        ...prev,
        grammarDone: exists ? prev.grammarDone.filter((g) => g !== id) : [...prev.grammarDone, id],
      };
    });
  };

  const handleMarkWritten = (char: string) => {
    setProgress((prev) =>
      prev.writtenChars.includes(char) ? prev : { ...prev, writtenChars: [...prev.writtenChars, char] }
    );
  };

  const handleMarkReading = (id: string) => {
    setProgress((prev) =>
      prev.readingsDone.includes(id) ? prev : { ...prev, readingsDone: [...prev.readingsDone, id] }
    );
  };

  const handlePracticeChar = (char: string) => {
    setPracticeChar(char);
    setPillar('practice');
    setPracticeSub('hanzi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ tiến độ học không?')) {
      setProgress({ ...DEFAULT_PROGRESS });
    }
  };

  const lessonsCompleted = progress.lessonsDone?.length ?? 0;

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1917] flex flex-col lg:flex-row">
      {/* Clean Airy Left Sidebar (Only 5 Primary Pillars!) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-white border-r border-[#E7E0D3] z-30">
        <div className="p-5 border-b border-[#F3EDE2] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#B91C1C] text-white font-hanzi text-xl font-bold flex items-center justify-center shadow-sm">
            墨
          </div>
          <div>
            <div className="font-bold text-base tracking-tight text-[#1C1917]">
              Mặc Thư <span className="font-hanzi text-[#B91C1C]">墨书</span>
            </div>
            <div className="text-[11px] text-[#78716C]">HSK 1+ Studio</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1.5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            const active = pillar === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPillar(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]'
                    : 'text-[#44403C] hover:bg-[#FAF8F4] border border-transparent'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight">{item.label}</div>
                  <div className={`text-[10px] mt-0.5 ${active ? 'text-[#B91C1C]/80' : 'text-[#78716C]'}`}>
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-[#F3EDE2] space-y-2.5">
          <VoiceControlBar compact />
          <div className="flex items-center justify-between text-[11px] px-1">
            <span className="text-[#57534E]">
              Đã xong <strong className="text-[#0F766E]">{lessonsCompleted}/{ALL_LESSONS.length}</strong> bài
            </span>
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1 text-[#78716C] hover:text-[#B91C1C] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>
      </aside>

      {/* Clean Mobile Top Bar (5 Compact Pills — Fits Cleanly!) */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E7E0D3]">
        <div className="px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#B91C1C] text-white font-hanzi text-base font-bold flex items-center justify-center">
              墨
            </div>
            <div className="font-bold text-sm text-[#1C1917]">
              Mặc Thư <span className="font-hanzi text-[#B91C1C]">墨书</span>
            </div>
          </div>
          <span className="font-mono-num text-xs font-bold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-1 rounded-full">
            {lessonsCompleted}/{ALL_LESSONS.length} bài
          </span>
        </div>
        <div className="px-3 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            const active = pillar === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setPillar(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-[#B91C1C] text-white' : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </header>

      {/* Calm, Generously Spaced Main Workspace */}
      <main className="flex-1 lg:pl-60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
          {pillar === 'home' && (
            <Dashboard
              progress={progress}
              onNavigate={handleNavigate}
              onPracticeChar={handlePracticeChar}
            />
          )}

          {pillar === 'lessons' && (
            <LessonsSection
              lessonsDone={progress.lessonsDone ?? []}
              mastery={progress.mastery}
              onToggleLessonDone={handleToggleLessonDone}
              onChangeMastery={handleChangeMastery}
              onPracticeChar={handlePracticeChar}
            />
          )}

          {pillar === 'listening' && <ListeningCinema />}

          {/* PILLAR 4: KNOWLEDGE HUB (Clean 4-Tab Switcher) */}
          {pillar === 'knowledge' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#E7E0D3] rounded-2xl p-2 flex flex-wrap gap-1.5">
                {[
                  { id: 'vocab', label: '150 Từ HSK 1 Chuẩn' },
                  { id: 'bonus', label: `Từ Mở Rộng (${BONUS_VOCAB.length})` },
                  { id: 'grammar', label: '20 Ngữ Pháp & Đúng/Sai' },
                  { id: 'pinyin', label: 'Pinyin & 4 Thanh Điệu' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setKnowledgeSub(sub.id as typeof knowledgeSub)}
                    className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      knowledgeSub === sub.id
                        ? 'bg-[#1C1917] text-white shadow-sm'
                        : 'text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#1C1917]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {knowledgeSub === 'vocab' && (
                <VocabSection
                  items={HSK1_VOCAB}
                  title="Trọn Bộ 150 Từ Vựng HSK 1 Chuẩn"
                  subtitle="Đầy đủ Pinyin, âm Hán-Việt, giọng Neural 3 tốc độ (Chậm / Chuẩn / Nhanh), ví dụ và mẹo nhớ."
                  mastery={progress.mastery}
                  onChangeMastery={handleChangeMastery}
                  onPracticeChar={handlePracticeChar}
                />
              )}

              {knowledgeSub === 'bonus' && (
                <VocabSection
                  items={BONUS_VOCAB}
                  title={`Kho ${BONUS_VOCAB.length} Từ Mở Rộng Thực Chiến HSK 1+`}
                  subtitle="Cụm cửa miệng bản xứ, lượng từ, gia đình, gọi món, chỉ đường, Taobao/WeChat và bẫy dễ nhầm."
                  isBonusMode
                  mastery={progress.mastery}
                  onChangeMastery={handleChangeMastery}
                  onPracticeChar={handlePracticeChar}
                />
              )}

              {knowledgeSub === 'grammar' && (
                <GrammarSection
                  grammarDone={progress.grammarDone}
                  onToggleDone={handleToggleGrammar}
                />
              )}

              {knowledgeSub === 'pinyin' && <PinyinLab />}
            </div>
          )}

          {/* PILLAR 5: PRACTICE HUB (Clean 4-Tab Switcher) */}
          {pillar === 'practice' && (
            <div className="space-y-5">
              <div className="bg-white border border-[#E7E0D3] rounded-2xl p-2 flex flex-wrap gap-1.5">
                {[
                  { id: 'hanzi', label: 'Tập Viết & Bộ Thủ', icon: PenTool },
                  { id: 'reading', label: '10 Bài Đọc & Tự Viết' },
                  { id: 'flashcards', label: 'Flashcard SRS' },
                  { id: 'quiz', label: 'Đấu Trường 8 Chế Độ' },
                ].map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setPracticeSub(sub.id as typeof practiceSub)}
                    className={`flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      practiceSub === sub.id
                        ? 'bg-[#1C1917] text-white shadow-sm'
                        : 'text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#1C1917]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {practiceSub === 'hanzi' && (
                <HanziStudio
                  initialChar={practiceChar}
                  writtenChars={progress.writtenChars}
                  onMarkWritten={handleMarkWritten}
                />
              )}

              {practiceSub === 'reading' && (
                <ReadingSection
                  readingsDone={progress.readingsDone}
                  onMarkDone={handleMarkReading}
                />
              )}

              {practiceSub === 'flashcards' && (
                <FlashcardsSRS
                  mastery={progress.mastery}
                  srs={progress.srs}
                  onRateCard={handleRateCard}
                  onPracticeChar={handlePracticeChar}
                />
              )}

              {practiceSub === 'quiz' && (
                <QuizArena
                  highScore={progress.quizHighScore}
                  onUpdateHighScore={(score) =>
                    setProgress((prev) => ({ ...prev, quizHighScore: score }))
                  }
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
