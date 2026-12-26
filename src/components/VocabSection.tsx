import React, { useMemo, useState } from 'react';
import {
  Search,
  Volume2,
  Turtle,
  Zap,
  PenTool,
  Eye,
  EyeOff,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { MasteryStatus, VocabItem } from '../types';
import { extractHanziChars, normalizePinyin, speakChinese } from '../utils/speech';

interface Props {
  items: VocabItem[];
  title: string;
  subtitle: string;
  isBonusMode?: boolean;
  mastery: Record<string, MasteryStatus>;
  onChangeMastery: (id: string, status: MasteryStatus) => void;
  onPracticeChar: (char: string) => void;
}

export const VocabSection: React.FC<Props> = ({
  items,
  title,
  subtitle,
  isBonusMode = false,
  mastery,
  onChangeMastery,
  onPracticeChar,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [statusFilter, setStatusFilter] = useState<'all' | MasteryStatus>('all');
  const [hidePinyin, setHidePinyin] = useState(false);
  const [hideMeaning, setHideMeaning] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(items.map((i) => i.category));
    return ['Tất cả', ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qNorm = normalizePinyin(q);

    return items.filter((item) => {
      if (selectedCategory !== 'Tất cả' && item.category !== selectedCategory) return false;
      const st = mastery[item.id] ?? 'new';
      if (statusFilter !== 'all' && st !== statusFilter) return false;

      if (!q) return true;
      return (
        item.hanzi.includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        normalizePinyin(item.pinyin).includes(qNorm) ||
        item.hanViet.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.example.vi.toLowerCase().includes(q)
      );
    });
  }, [items, search, selectedCategory, statusFilter, mastery]);

  const stats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    items.forEach((i) => {
      const st = mastery[i.id] ?? 'new';
      if (st === 'mastered') mastered++;
      else if (st === 'learning') learning++;
    });
    return { total: items.length, mastered, learning, newCount: items.length - mastered - learning };
  }, [items, mastery]);

  const cycleStatus = (id: string) => {
    const cur = mastery[id] ?? 'new';
    const next: MasteryStatus = cur === 'new' ? 'learning' : cur === 'learning' ? 'mastered' : 'new';
    onChangeMastery(id, next);
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-2">
              {isBonusMode ? <Sparkles className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
              {isBonusMode ? 'Mở rộng thực chiến ngoài giáo trình' : 'Chuẩn kỳ thi HSK 1 Quốc tế'}
            </div>
            <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">{title}</h2>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl">{subtitle}</p>
          </div>

          {/* Mastery Progress Pill */}
          <div className="flex items-center gap-3 bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl px-4 py-3 shrink-0">
            <div>
              <div className="text-xs text-[#57534E]">Đã thuộc</div>
              <div className="font-mono-num text-xl font-bold text-[#0F766E]">
                {stats.mastered}
                <span className="text-sm font-normal text-[#78716C]">/{stats.total}</span>
              </div>
            </div>
            <div className="h-8 w-px bg-[#E7E0D3]" />
            <div>
              <div className="text-xs text-[#57534E]">Đang ôn</div>
              <div className="font-mono-num text-xl font-bold text-[#B45309]">{stats.learning}</div>
            </div>
            <div className="h-8 w-px bg-[#E7E0D3]" />
            <div>
              <div className="text-xs text-[#57534E]">Hoàn thành</div>
              <div className="font-mono-num text-xl font-bold text-[#B91C1C]">
                {Math.round((stats.mastered / Math.max(1, stats.total)) * 100)}%
              </div>
            </div>
          </div>
        </div>

        {/* Search & Self-Test Controls */}
        <div className="mt-5 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tra nhanh theo chữ Hán, Pinyin không dấu (vd: xie, hao), Hán-Việt hoặc nghĩa Việt..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl focus:outline-none focus:border-[#B91C1C] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHidePinyin(!hidePinyin)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                hidePinyin
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E0D3] hover:bg-[#FAF8F4]'
              }`}
            >
              {hidePinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {hidePinyin ? 'Đang ẩn Pinyin' : 'Ẩn Pinyin tự dò'}
            </button>
            <button
              type="button"
              onClick={() => setHideMeaning(!hideMeaning)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                hideMeaning
                  ? 'bg-[#1C1917] text-white border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E7E0D3] hover:bg-[#FAF8F4]'
              }`}
            >
              {hideMeaning ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {hideMeaning ? 'Đang ẩn Nghĩa' : 'Ẩn Nghĩa tự dò'}
            </button>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | MasteryStatus)}
              className="px-3 py-2 text-xs font-semibold bg-white border border-[#E7E0D3] rounded-xl text-[#1C1917] focus:outline-none focus:border-[#B91C1C] cursor-pointer"
            >
              <option value="all">Tất cả trạng thái ({stats.total})</option>
              <option value="new">Chưa học ({stats.newCount})</option>
              <option value="learning">Đang ôn ({stats.learning})</option>
              <option value="mastered">Đã thuộc ({stats.mastered})</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-[#FAF8F4] text-[#57534E] hover:bg-[#F3EDE2] hover:text-[#1C1917]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-[#57534E] px-1">
        <span>
          Hiển thị <strong className="text-[#1C1917] font-mono-num">{filtered.length}</strong> từ vựng
        </span>
        <span>Mẹo: Bấm biểu tượng con rùa 🐢 để nghe đọc chậm từng thanh điệu</span>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E7E0D3] rounded-2xl p-10 text-center">
          <div className="font-hanzi text-4xl text-[#D6CCBC] mb-2">空</div>
          <p className="text-sm font-semibold text-[#1C1917]">Không tìm thấy từ vựng phù hợp</p>
          <p className="text-xs text-[#57534E] mt-1">Thử xóa bộ lọc hoặc nhập từ khóa khác xem sao nhé.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('Tất cả');
              setStatusFilter('all');
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-xl bg-[#B91C1C] text-white hover:bg-[#991B1B] cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        /* Vocab Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const st = mastery[item.id] ?? 'new';
            const chars = extractHanziChars(item.hanzi);

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition-all p-5 flex flex-col justify-between ${
                  st === 'mastered'
                    ? 'border-[#0F766E]/40 bg-[#F0FDFA]/25'
                    : st === 'learning'
                      ? 'border-[#B45309]/40 bg-[#FFFBEB]/25'
                      : 'border-[#E7E0D3] hover:border-[#D6CCBC]'
                }`}
              >
                <div>
                  {/* Top Row: Hanzi + Audio + Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-hanzi text-3xl font-bold text-[#1C1917] tracking-tight">
                          {item.hanzi}
                        </span>
                        <span
                          className={`font-mono-num text-sm font-semibold text-[#B91C1C] transition-all ${
                            hidePinyin ? 'blur-sm select-none hover:blur-none' : ''
                          }`}
                        >
                          {item.pinyin}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#F3EDE2] text-[#78350F]">
                          Hán-Việt: {item.hanViet}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E7E0D3] text-[#57534E]">
                          {item.pos}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(item.hanzi.replace(/\s*vs\s*/g, '，').replace(/\//g, '，'), 0.55)}
                        className="p-1.5 rounded-lg bg-[#FAF8F4] text-[#57534E] hover:bg-[#F3EDE2] transition-colors cursor-pointer"
                        title="Nghe đọc chậm 0.55x"
                      >
                        <Turtle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(item.hanzi.replace(/\s*vs\s*/g, '，').replace(/\//g, '，'))}
                        className="p-2 rounded-lg bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                        title="Nghe phát âm chuẩn"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(item.hanzi.replace(/\s*vs\s*/g, '，').replace(/\//g, '，'), 1.25)}
                        className="p-1.5 rounded-lg bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7] transition-colors cursor-pointer"
                        title="Nghe đọc nhanh bản xứ 1.25x"
                      >
                        <Zap className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Meaning */}
                  <div
                    className={`mt-3 text-base font-bold text-[#1C1917] transition-all ${
                      hideMeaning ? 'blur-sm select-none hover:blur-none' : ''
                    }`}
                  >
                    {item.meaning}
                  </div>

                  {/* Example Sentence Box */}
                  <div className="mt-3 p-3 rounded-xl bg-[#FAF8F4] border border-[#EFE9DD] space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-hanzi-sans text-sm font-medium text-[#1C1917] leading-snug">
                        {item.example.hanzi}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakChinese(item.example.hanzi, 0.85)}
                        className="p-1 rounded hover:bg-[#E7E0D3]/60 text-[#B91C1C] shrink-0 cursor-pointer"
                        title="Nghe câu ví dụ"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p
                      className={`font-mono-num text-xs text-[#57534E] ${
                        hidePinyin ? 'blur-sm hover:blur-none' : ''
                      }`}
                    >
                      {item.example.pinyin}
                    </p>
                    <p
                      className={`text-xs text-[#44403C] ${
                        hideMeaning ? 'blur-sm hover:blur-none' : ''
                      }`}
                    >
                      → {item.example.vi}
                    </p>
                  </div>

                  {/* Memory Tip */}
                  <div className="mt-3 flex items-start gap-2 text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A]/70 rounded-xl p-2.5 leading-relaxed">
                    <Lightbulb className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{item.tip}</span>
                  </div>
                </div>

                {/* Bottom Action Bar: Practice Writing Chars + Mastery Toggle */}
                <div className="mt-4 pt-3 border-t border-[#F3EDE2] flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-[11px] text-[#78716C] mr-0.5">Tập viết:</span>
                    {chars.slice(0, 4).map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => onPracticeChar(ch)}
                        className="inline-flex items-center gap-0.5 px-2 py-1 text-xs font-hanzi font-bold rounded-md bg-[#FAF8F4] hover:bg-[#FEF2F2] hover:text-[#B91C1C] border border-[#E7E0D3] transition-colors cursor-pointer"
                        title={`Mở xưởng tập viết chữ ${ch}`}
                      >
                        {ch}
                        <PenTool className="w-2.5 h-2.5 opacity-60" />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => cycleStatus(item.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      st === 'mastered'
                        ? 'bg-[#0F766E] text-white'
                        : st === 'learning'
                          ? 'bg-[#B45309] text-white'
                          : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
                    }`}
                  >
                    {st === 'mastered' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đã thuộc
                      </>
                    ) : st === 'learning' ? (
                      <>
                        <Clock className="w-3.5 h-3.5" /> Đang ôn
                      </>
                    ) : (
                      'Đánh dấu học'
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
