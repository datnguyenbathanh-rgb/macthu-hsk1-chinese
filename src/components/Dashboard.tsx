import React from 'react';
import {
  BookOpen,
  PenTool,
  Trophy,
  Volume2,
  ArrowRight,
  Flame,
  GraduationCap,
  Radio,
} from 'lucide-react';
import { ALL_LESSONS, BONUS_VOCAB, GRAMMAR_POINTS, HSK1_VOCAB, READING_DIALOGUES } from '../data';
import { AppTab, UserProgress } from '../types';
import { extractHanziChars, speakChinese } from '../utils/speech';

interface Props {
  progress: UserProgress;
  onNavigate: (tab: AppTab) => void;
  onPracticeChar: (char: string) => void;
}

export const Dashboard: React.FC<Props> = ({ progress, onNavigate, onPracticeChar }) => {
  const hskMastered = HSK1_VOCAB.filter((v) => progress.mastery[v.id] === 'mastered').length;
  const lessonsDone = progress.lessonsDone?.length ?? 0;
  const lessonsPct = Math.round((lessonsDone / ALL_LESSONS.length) * 100);
  const hskPct = Math.round((hskMastered / HSK1_VOCAB.length) * 100);

  const dayIndex = Math.floor(Date.now() / 86400000) % HSK1_VOCAB.length;
  const wod = HSK1_VOCAB[dayIndex];
  const wodChar = extractHanziChars(wod.hanzi)[0] || '好';

  return (
    <div className="space-y-6">
      {/* Clean Hero + Word of the Day */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white border border-[#E7E0D3] rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
                Mặc Thư · 墨书 HSK 1+
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]">
                <Flame className="w-3.5 h-3.5" /> Chuỗi {progress.streakDays} ngày
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight mt-3">
              Học Tiếng Trung HSK 1 Gọn Gàng & Thực Tế
            </h1>
            <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
              <strong>15 bài học chia nhỏ</strong>, <strong>36 clip cắt thực tế thuộc 8 thể loại</strong> (Tình cảm, Điện ảnh, Kiếm hiệp, Kungfu, Thời sự, Lãnh đạo TV, Doanh nhân, Chợ Đêm) phát xong tự dừng hỏi 5 bước,{' '}
              <strong>9 giọng Neural người thật (kèm Giọng Gốc Phát Thanh)</strong> và <strong>243 từ vựng</strong>.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#FAF8F4] rounded-2xl p-3.5 border border-[#EFE9DD]">
              <div className="text-[11px] text-[#57534E]">Lộ trình bài học</div>
              <div className="font-mono-num text-xl font-bold text-[#B91C1C] mt-0.5">
                {lessonsDone}/{ALL_LESSONS.length}
              </div>
              <div className="mt-2 h-1.5 bg-[#E7E0D3] rounded-full overflow-hidden">
                <div className="h-full bg-[#B91C1C] rounded-full" style={{ width: `${lessonsPct}%` }} />
              </div>
            </div>

            <div className="bg-[#FAF8F4] rounded-2xl p-3.5 border border-[#EFE9DD]">
              <div className="text-[11px] text-[#57534E]">Từ HSK 1 thuộc</div>
              <div className="font-mono-num text-xl font-bold text-[#0F766E] mt-0.5">
                {hskMastered}/{HSK1_VOCAB.length}
              </div>
              <div className="mt-2 h-1.5 bg-[#E7E0D3] rounded-full overflow-hidden">
                <div className="h-full bg-[#0F766E] rounded-full" style={{ width: `${hskPct}%` }} />
              </div>
            </div>

            <div className="bg-[#FAF8F4] rounded-2xl p-3.5 border border-[#EFE9DD]">
              <div className="text-[11px] text-[#57534E]">Ngữ pháp HSK 1</div>
              <div className="font-mono-num text-xl font-bold text-[#B45309] mt-0.5">
                {progress.grammarDone.length}/{GRAMMAR_POINTS.length}
              </div>
              <div className="text-[11px] text-[#78716C] mt-1">+{BONUS_VOCAB.length} từ mở rộng</div>
            </div>

            <div className="bg-[#FAF8F4] rounded-2xl p-3.5 border border-[#EFE9DD]">
              <div className="text-[11px] text-[#57534E]">Đọc & Tập viết</div>
              <div className="font-mono-num text-xl font-bold text-[#1C1917] mt-0.5">
                {progress.writtenChars.length} chữ
              </div>
              <div className="text-[11px] text-[#78716C] mt-1">
                Đọc: {progress.readingsDone.length}/{READING_DIALOGUES.length} bài
              </div>
            </div>
          </div>
        </div>

        {/* Word of the Day */}
        <div className="lg:col-span-4 bg-[#1C1917] text-[#FAF8F4] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FCA5A5]">
                Từ nổi bật hôm nay
              </span>
              <button
                type="button"
                onClick={() => speakChinese(wod.hanzi)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-hanzi text-5xl font-bold text-white">{wod.hanzi}</span>
              <div>
                <div className="font-mono-num text-base font-bold text-[#FCA5A5]">{wod.pinyin}</div>
                <div className="text-xs text-[#A8A29E]">{wod.hanViet}</div>
              </div>
            </div>
            <div className="text-base font-bold text-[#5EEAD4] mt-3">{wod.meaning}</div>
            <p className="text-xs text-[#D6D3D1] mt-2 leading-relaxed">{wod.tip}</p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/10 flex gap-2">
            <button
              type="button"
              onClick={() => onNavigate('lessons')}
              className="flex-1 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
            >
              Vào Bài 1 → 15
            </button>
            <button
              type="button"
              onClick={() => onPracticeChar(wodChar)}
              className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
            >
              Tập viết "{wodChar}"
            </button>
          </div>
        </div>
      </div>

      {/* Clean 4-Card Primary Pillars (Zero visual overload!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            tab: 'lessons' as AppTab,
            badge: 'Khuyên bắt đầu ★',
            title: '1. Giáo Trình Chia Nhỏ (Bài 1 → Bài 15)',
            desc: 'Mỗi bài gồm từ vựng cốt lõi + từ mở rộng ngoài lề + ngữ pháp Đúng/Sai + hội thoại Nam–Nữ + bài tập tự chấm.',
            icon: GraduationCap,
            accent: 'bg-[#B91C1C] text-white',
          },
          {
            tab: 'listening' as AppTab,
            badge: 'Giọng Neural HD + Clip Thật',
            title: '2. Nghe – Nói & 36 Clip Cắt 8 Thể Loại',
            desc: '36 clip cắt từ Phim Tình cảm, Điện ảnh, Kiếm hiệp, Kungfu Lý Liên Kiệt/Diệp Vấn, Thời sự CCTV, Lãnh đạo TV, Doanh nhân (Lôi Quân, Đổng Minh Châu, Jack Ma) — tự dừng hỏi 5 bước.',
            icon: Radio,
            accent: 'bg-[#FEF2F2] text-[#B91C1C]',
          },
          {
            tab: 'vocab' as AppTab,
            badge: '243 Từ · 20 Ngữ Pháp · Pinyin',
            title: '3. Kho Từ Vựng, Ngữ Pháp & Thanh Điệu',
            desc: 'Tra cứu 150 từ HSK 1 + 93 từ bổ sung, 20 công thức ngữ pháp dễ hiểu từng bước và bảng Pinyin 4 thanh điệu.',
            icon: BookOpen,
            accent: 'bg-[#F0FDFA] text-[#0F766E]',
          },
          {
            tab: 'hanzi' as AppTab,
            badge: 'Tập viết · Đọc · SRS · 8 Bài tập',
            title: '4. Xưởng Chữ Hán, Đọc Hiểu & 8 Chế Độ Bài Tập',
            desc: 'Tập tô nét chuẩn trên 田字格, 10 bài đọc thực tế + Xưởng tự viết đoạn văn, Flashcard SRS và Đấu trường 8 chế độ (Chữ Hán, Ngữ pháp, Nghĩa câu, Ghép câu).',
            icon: Trophy,
            accent: 'bg-[#FFFBEB] text-[#B45309]',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.tab}
              type="button"
              onClick={() => onNavigate(card.tab)}
              className="text-left bg-white border border-[#E7E0D3] hover:border-[#B91C1C]/50 hover:shadow-sm rounded-3xl p-6 transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${card.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#78716C] bg-[#FAF8F4] px-2.5 py-1 rounded-full border border-[#EFE9DD]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#1C1917] group-hover:text-[#B91C1C] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534E] mt-1.5 leading-relaxed">{card.desc}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C]">
                Mở ngay <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Quick Jump Row for Power Learners */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-xs font-semibold text-[#78716C] mr-1">Lối tắt nhanh:</span>
        {[
          { tab: 'grammar' as AppTab, label: 'Bảng Ngữ pháp Đúng/Sai' },
          { tab: 'hanzi' as AppTab, label: 'Tập viết chữ Hán 田字格', icon: PenTool },
          { tab: 'reading' as AppTab, label: 'Tự viết đoạn văn HSK 1' },
          { tab: 'flashcards' as AppTab, label: 'Ôn Flashcard SRS' },
          { tab: 'quiz' as AppTab, label: 'Chơi 4 Mini-Game' },
        ].map((q) => (
          <button
            key={q.tab}
            type="button"
            onClick={() => onNavigate(q.tab)}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#E7E0D3] hover:border-[#B91C1C]/40 text-xs font-semibold text-[#44403C] hover:text-[#B91C1C] cursor-pointer"
          >
            {q.label}
          </button>
        ))}
      </div>
    </div>
  );
};
