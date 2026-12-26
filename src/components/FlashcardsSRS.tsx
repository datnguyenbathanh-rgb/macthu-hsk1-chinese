import React, { useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  Turtle,
  Zap,
  RotateCw,
  Layers,
  PenTool,
  Sparkles,
  Shuffle,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import { ALL_VOCAB, BONUS_VOCAB, HSK1_VOCAB } from '../data';
import { MasteryStatus, SRSRecord, VocabItem } from '../types';
import { extractHanziChars, speakChinese } from '../utils/speech';
import { playCorrectSfx, playFlipSfx } from '../utils/sfx';

type CardFrontMode = 'hanzi' | 'audio' | 'vi';

interface Props {
  mastery: Record<string, MasteryStatus>;
  srs: Record<string, SRSRecord>;
  onRateCard: (id: string, rating: 1 | 2 | 3 | 4) => void;
  onPracticeChar: (char: string) => void;
}

export const FlashcardsSRS: React.FC<Props> = ({ mastery, srs, onRateCard, onPracticeChar }) => {
  const [deckType, setDeckType] = useState<'hsk1' | 'bonus' | 'unmastered' | 'due'>('hsk1');
  const [topicFilter, setTopicFilter] = useState<string>('Tất cả');
  const [frontMode, setFrontMode] = useState<CardFrontMode>('hanzi');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [easyCount, setEasyCount] = useState(0);

  const baseDeck: VocabItem[] = useMemo(() => {
    const now = Date.now();
    if (deckType === 'due') {
      const due = ALL_VOCAB.filter((v) => {
        const rec = srs[v.id];
        return !rec || rec.nextReview <= now;
      });
      return due.length > 0 ? due : HSK1_VOCAB;
    }
    if (deckType === 'bonus') return BONUS_VOCAB;
    if (deckType === 'unmastered') {
      const un = ALL_VOCAB.filter((v) => (mastery[v.id] ?? 'new') !== 'mastered');
      return un.length > 0 ? un : HSK1_VOCAB;
    }
    return HSK1_VOCAB;
  }, [deckType, srs, mastery]);

  const topics = useMemo(() => {
    const s = new Set(baseDeck.map((i) => i.category));
    return ['Tất cả', ...Array.from(s)];
  }, [baseDeck]);

  const deck: VocabItem[] = useMemo(() => {
    const list = topicFilter === 'Tất cả' ? baseDeck : baseDeck.filter((i) => i.category === topicFilter);
    const out = list.length > 0 ? [...list] : [...baseDeck];
    if (shuffleSeed > 0) {
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
    }
    return out;
  }, [baseDeck, topicFilter, shuffleSeed]);

  const safeIndex = index % Math.max(1, deck.length);
  const card = deck[safeIndex];
  const cleanSpeak = card ? card.hanzi.replace(/\s*vs\s*/g, '，').replace(/\//g, '，') : '';

  useEffect(() => {
    setTopicFilter('Tất cả');
    setIndex(0);
    setFlipped(false);
  }, [deckType]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [topicFilter, shuffleSeed]);

  // Auto-play audio on card change in Audio-first mode
  useEffect(() => {
    if (frontMode === 'audio' && !flipped && cleanSpeak) {
      speakChinese(cleanSpeak, 0.9);
    }
  }, [safeIndex, frontMode, flipped, cleanSpeak]);

  const handleFlip = () => {
    setFlipped((f) => {
      const next = !f;
      playFlipSfx();
      if (next && autoSpeak && cleanSpeak) {
        speakChinese(cleanSpeak, 0.92);
      }
      return next;
    });
  };

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!card) return;
    onRateCard(card.id, rating);
    if (rating >= 3) {
      playCorrectSfx();
      setEasyCount((c) => c + 1);
    }
    setReviewedCount((c) => c + 1);
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  };

  // Keyboard shortcuts: Space to flip, 1-4 to rate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRate(Number(e.key) as 1 | 2 | 3 | 4);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flipped, card, deck.length]);

  if (!card) return null;
  const chars = extractHanziChars(card.hanzi);
  const srsInfo = srs[card.id];

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Clean Control Header */}
      <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-1">
              <Layers className="w-3.5 h-3.5" /> Flashcard SRS Chi Tiết · Thuật Toán SM-2
            </div>
            <h2 className="text-xl font-bold text-[#1C1917]">
              Lật Thẻ 3 Chiều (Nhìn Hán · Nghe Âm · Dịch Việt)
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] hover:border-[#B91C1C] text-xs font-bold text-[#1C1917] cursor-pointer"
              title="Xáo trộn ngẫu nhiên bộ thẻ"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#B91C1C]" /> Xáo thẻ
            </button>
            <label className="inline-flex items-center gap-1.5 bg-[#FAF8F4] border border-[#E7E0D3] px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
                className="accent-[#B91C1C]"
              />
              Tự đọc
            </label>
          </div>
        </div>

        {/* Row 1: Deck + Topic Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'hsk1', label: '150 Từ HSK 1' },
              { id: 'bonus', label: '93 Từ Mở Rộng' },
              { id: 'unmastered', label: 'Chưa thuộc' },
              { id: 'due', label: 'Đến hạn SRS' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDeckType(d.id as typeof deckType)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  deckType === d.id
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#FAF8F4] text-[#57534E] hover:bg-[#F3EDE2]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="text-xs font-semibold bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl px-3 py-1.5 text-[#1C1917] cursor-pointer"
          >
            {topics.map((t) => (
              <option key={t} value={t}>
                Chủ đề: {t}
              </option>
            ))}
          </select>
        </div>

        {/* Row 2: Front-Side Mode + Live Session Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F3EDE2]">
          <div className="inline-flex bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-0.5">
            {[
              { id: 'hanzi' as CardFrontMode, label: 'Mặt trước: Chữ Hán' },
              { id: 'audio' as CardFrontMode, label: '🎧 Luyện Nghe' },
              { id: 'vi' as CardFrontMode, label: 'Nghĩa Việt → Hán' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setFrontMode(m.id);
                  setFlipped(false);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                  frontMode === m.id ? 'bg-[#B91C1C] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="font-mono-num text-xs text-[#57534E]">
            Thẻ <strong>{safeIndex + 1}</strong>/{deck.length} · Đã ôn{' '}
            <strong className="text-[#0F766E]">{reviewedCount}</strong> (Nhớ tốt: {easyCount})
          </div>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <div
          onClick={handleFlip}
          className={`relative w-full min-h-[370px] sm:min-h-[390px] transition-transform duration-500 preserve-3d cursor-pointer ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden bg-white border-2 border-[#E7E0D3] hover:border-[#B91C1C]/40 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between shadow-sm">
            <div className="w-full flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E7E0D3] text-[#57534E]">
                  {card.category}
                </span>
                {srsInfo && (
                  <span className="font-mono-num text-[11px] font-semibold text-[#0F766E]">
                    Chu kỳ: {srsInfo.interval} ngày
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cleanSpeak, 0.58);
                  }}
                  className="p-2 rounded-xl bg-[#FAF8F4] text-[#57534E] hover:bg-[#F3EDE2] cursor-pointer"
                  title="Nghe chậm 0.6x"
                >
                  <Turtle className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cleanSpeak, 0.92);
                  }}
                  className="p-2.5 rounded-xl bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] cursor-pointer"
                  title="Nghe chuẩn Neural"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="text-center my-4 space-y-3">
              {frontMode === 'hanzi' && (
                <>
                  <div className="font-hanzi text-6xl sm:text-7xl font-bold text-[#1C1917] tracking-tight">
                    {card.hanzi}
                  </div>
                  <p className="text-xs text-[#78716C]">
                    Nhớ to âm Pinyin, âm Hán-Việt & nghĩa tiếng Việt trước khi lật!
                  </p>
                </>
              )}

              {frontMode === 'audio' && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(cleanSpeak, 0.88);
                    }}
                    className="mx-auto w-24 h-24 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <Headphones className="w-11 h-11" />
                  </button>
                  <div className="text-sm font-bold text-[#1C1917]">Nghe âm thanh & đoán chữ Hán + nghĩa!</div>
                  <p className="text-xs text-[#78716C]">(Bấm nút đỏ để nghe lại hoặc bấm rùa 🐢 để nghe chậm)</p>
                </>
              )}

              {frontMode === 'vi' && (
                <>
                  <span className="text-xs font-bold uppercase text-[#0F766E]">{card.pos} · Hán-Việt: {card.hanViet}</span>
                  <div className="text-3xl sm:text-4xl font-bold text-[#1C1917] px-4">{card.meaning}</div>
                  <p className="text-xs text-[#78716C]">
                    Thử nhớ cách đọc tiếng Trung và hình dung nét chữ Hán rồi lật kiểm tra!
                  </p>
                </>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B91C1C]">
              <RotateCw className="w-3.5 h-3.5" /> Chạm thẻ hoặc bấm Space để xem giải thích chi tiết
            </div>
          </div>

          {/* BACK (DETAILED STUDY CARD) */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white border-2 border-[#0F766E]/45 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm overflow-y-auto">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-hanzi text-4xl font-bold text-[#1C1917]">{card.hanzi}</span>
                  <span className="font-mono-num text-lg font-bold text-[#B91C1C]">{card.pinyin}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#F3EDE2] text-[#78350F]">
                    Hán-Việt: {card.hanViet}
                  </span>
                  <span className="text-xs text-[#57534E]">{card.pos}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cleanSpeak, 0.58);
                  }}
                  className="p-2 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] text-[#57534E] cursor-pointer"
                  title="Đọc chậm 0.6x"
                >
                  <Turtle className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cleanSpeak, 0.94);
                  }}
                  className="p-2 rounded-lg bg-[#FEF2F2] text-[#B91C1C] cursor-pointer"
                  title="Đọc chuẩn"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(cleanSpeak, 1.25);
                  }}
                  className="p-2 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309] cursor-pointer"
                  title="Đọc nhanh 1.25x"
                >
                  <Zap className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="my-3 space-y-2.5">
              <div className="text-xl font-bold text-[#0F766E]">{card.meaning}</div>

              {/* Example Sentence with Audio */}
              <div className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-xl p-3 flex items-start justify-between gap-2">
                <div>
                  <div className="font-hanzi-sans text-sm sm:text-base font-bold text-[#1C1917]">{card.example.hanzi}</div>
                  <div className="font-mono-num text-xs text-[#B91C1C] mt-0.5">{card.example.pinyin}</div>
                  <div className="text-xs text-[#44403C] mt-0.5">→ {card.example.vi}</div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(card.example.hanzi, 0.9);
                  }}
                  className="p-2 rounded-lg bg-white border border-[#E7E0D3] text-[#B91C1C] hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                  title="Nghe câu ví dụ"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Mnemonic Tip */}
              <div className="text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3 leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 inline mr-1 text-[#D97706]" />
                <strong>Mẹo nhớ nhanh:</strong> {card.tip}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-[#F3EDE2]">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] text-[#78716C]">Tập viết ngay:</span>
                {chars.slice(0, 4).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPracticeChar(ch);
                    }}
                    className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] hover:border-[#B91C1C] text-xs font-hanzi font-bold cursor-pointer"
                  >
                    {ch} <PenTool className="w-2.5 h-2.5 opacity-60" />
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[#78716C]">Phím tắt: 1–4</span>
            </div>
          </div>
        </div>
      </div>

      {/* SRS Rating Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { rating: 1 as const, label: '1 · Quên rồi', sub: 'Gặp lại sau 10p', cls: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] hover:bg-[#FEE2E2]' },
          { rating: 2 as const, label: '2 · Hơi khó', sub: 'Ôn lại ngày mai', cls: 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] hover:bg-[#FEF3C7]' },
          { rating: 3 as const, label: '3 · Nhớ tốt', sub: 'Ôn sau 2–4 ngày', cls: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] hover:bg-[#CCFBF1]' },
          { rating: 4 as const, label: '4 · Quá dễ', sub: 'Đánh dấu Đã thuộc', cls: 'bg-[#0F766E] text-white border-[#0F766E] hover:bg-[#115E59]' },
        ].map((btn) => (
          <button
            key={btn.rating}
            type="button"
            onClick={() => handleRate(btn.rating)}
            className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${btn.cls}`}
          >
            <div className="text-xs font-bold">{btn.label}</div>
            <div className="text-[11px] opacity-80 mt-0.5">{btn.sub}</div>
          </button>
        ))}
      </div>

      {reviewedCount >= 5 && (
        <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F766E]">
          <CheckCircle2 className="w-4 h-4" /> Tuyệt vời! Bạn đã ôn {reviewedCount} lượt thẻ trong phiên này.
        </div>
      )}
    </div>
  );
};
