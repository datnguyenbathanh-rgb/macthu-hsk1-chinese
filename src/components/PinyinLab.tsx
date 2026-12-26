import React, { useState } from 'react';
import { Volume2, Headphones, CheckCircle2, XCircle, PlayCircle, ExternalLink, Sparkles } from 'lucide-react';
import {
  PINYIN_INITIALS,
  PINYIN_FINALS,
  TONE_INFO,
  TONE_SANDHI_RULES,
  TONE_DRILL_SETS,
} from '../data/pinyinData';
import { speakChinese, VoiceProfileId } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

export const PinyinLab: React.FC = () => {
  const [pinyinVoice, setPinyinVoice] = useState<VoiceProfileId>('cn-standard');
  const [selectedTip, setSelectedTip] = useState<{ symbol: string; purePinyin: string; tip: string; char: string } | null>({
    symbol: 'b',
    purePinyin: 'bō',
    char: '玻',
    tip: 'Bấm bất kỳ ô Thanh mẫu hoặc Vận mẫu nào: hệ thống chỉ đọc THUẦN ĐÚNG 1 ÂM ĐÓ bằng Giọng Gốc Phát Thanh (không thêm từ nối)!',
  });

  // Tone Ear Trainer state
  const [drillSetIdx, setDrillSetIdx] = useState(0);
  const currentSet = TONE_DRILL_SETS[drillSetIdx];
  const [targetIdx, setTargetIdx] = useState(0);
  const [drillResult, setDrillResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [drillScore, setDrillScore] = useState(0);

  const playTargetTone = () => {
    const item = currentSet.items[targetIdx];
    speakChinese(item.char, 0.78);
  };

  const nextToneQuestion = (nextSetIdx?: number) => {
    const sIdx = nextSetIdx ?? Math.floor(Math.random() * TONE_DRILL_SETS.length);
    const set = TONE_DRILL_SETS[sIdx];
    const tIdx = Math.floor(Math.random() * set.items.length);
    setDrillSetIdx(sIdx);
    setTargetIdx(tIdx);
    setDrillResult('idle');
    setTimeout(() => speakChinese(set.items[tIdx].char, 0.78), 150);
  };

  const handleToneGuess = (idx: number) => {
    if (idx === targetIdx) {
      setDrillResult('correct');
      setDrillScore((s) => s + 1);
      playCorrectSfx();
    } else {
      setDrillResult('wrong');
      playWrongSfx();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-2">
          <Headphones className="w-3.5 h-3.5" />
          Phòng Luyện Âm & Video HSK 1 · 拼音实验室
        </div>
        <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">
          Bảng Pinyin Chuẩn, 4 Thanh Điệu, Biến Điệu & Video Nghe Nhìn
        </h2>
        <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
          Phát âm chuẩn ngay từ ngày đầu tiên: bấm từng ô để nghe âm thanh thực tế, luyện tai phân biệt 4 thanh điệu và xem video hướng dẫn trực quan.
        </p>
      </div>

      {/* Section 1: 4 Tones + Neutral Tone Visualizer */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-[#1C1917] mb-3">
          1. Biểu đồ Cao độ 4 Thanh điệu + Thanh nhẹ (Bấm để nghe)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TONE_INFO.map((t) => (
            <button
              key={t.name}
              type="button"
              onClick={() => speakChinese(t.char, 0.75)}
              className="text-left bg-[#FAF8F4] hover:bg-white border border-[#E7E0D3] hover:border-[#B91C1C]/50 rounded-xl p-4 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-num text-2xl font-bold" style={{ color: t.color }}>
                  {t.mark}
                </span>
                <span className="font-mono-num text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E7E0D3] text-[#57534E]">
                  Cao độ {t.contour}
                </span>
              </div>

              {/* Pitch contour SVG */}
              <svg viewBox="0 0 100 95" className="w-full h-16 my-2 bg-white rounded-lg border border-[#EFE9DD]">
                <line x1="8" y1="20" x2="92" y2="20" stroke="#E7E0D3" strokeDasharray="2 2" />
                <line x1="8" y1="50" x2="92" y2="50" stroke="#E7E0D3" strokeDasharray="2 2" />
                <line x1="8" y1="80" x2="92" y2="80" stroke="#E7E0D3" strokeDasharray="2 2" />
                <path d={t.svgPath} stroke={t.color} strokeWidth="5" strokeLinecap="round" fill="none" />
              </svg>

              <div className="text-xs font-bold text-[#1C1917]">{t.name}</div>
              <div className="text-[11px] text-[#57534E] mt-1 leading-relaxed">{t.desc}</div>
              <div className="mt-2 pt-2 border-t border-[#EFE9DD] flex items-center justify-between text-xs font-semibold text-[#B91C1C]">
                <span>{t.example}</span>
                <Volume2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              </div>
            </button>
          ))}
        </div>

        {/* Tone Sandhi Rules */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {TONE_SANDHI_RULES.map((rule) => (
            <div
              key={rule.title}
              className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-bold text-[#92400E]">{rule.title}</div>
                <button
                  type="button"
                  onClick={() => speakChinese(rule.sampleText, 0.8)}
                  className="p-1 rounded bg-white text-[#B45309] hover:bg-[#FEF3C7] cursor-pointer"
                  title="Nghe biến điệu mẫu"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="font-mono-num text-xs font-bold text-[#1C1917]">{rule.example}</div>
              <p className="text-xs text-[#78350F] leading-relaxed">{rule.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Interactive Tone Ear Trainer */}
      <div className="bg-[#1C1917] text-[#FAF8F4] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCA5A5] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Mini-Game Luyện Tai Thanh Điệu
            </div>
            <h3 className="text-lg font-bold mt-1">Nghe âm thanh và chọn đúng thanh điệu!</h3>
            <p className="text-xs text-[#D6D3D1] mt-0.5">
              Điểm liên tiếp: <strong className="font-mono-num text-[#5EEAD4]">{drillScore}</strong> — Bấm nút loa để nghe lại thoải mái.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={playTargetTone}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B91C1C] hover:bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Nghe âm cần đoán
            </button>
            <button
              type="button"
              onClick={() => nextToneQuestion()}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
            >
              Đổi câu mới
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {currentSet.items.map((item, idx) => (
            <button
              key={item.char}
              type="button"
              onClick={() => handleToneGuess(idx)}
              className="p-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-left transition-all cursor-pointer"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono-num text-lg font-bold text-white">{item.pinyin}</span>
                <span className="text-xs text-[#A8A29E]">Thanh {item.tone}</span>
              </div>
              <div className="mt-1 text-xs text-[#D6D3D1]">
                <span className="font-hanzi text-base text-[#FCA5A5] mr-1">{item.char}</span>
                ({item.meaning})
              </div>
            </button>
          ))}
        </div>

        {drillResult !== 'idle' && (
          <div
            className={`mt-3 flex items-center justify-between gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl ${
              drillResult === 'correct'
                ? 'bg-[#0F766E]/30 text-[#99F6E4] border border-[#0F766E]'
                : 'bg-[#B91C1C]/30 text-[#FECACA] border border-[#B91C1C]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              {drillResult === 'correct' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Quá chuẩn! Đó là {currentSet.items[targetIdx].char} ({currentSet.items[targetIdx].pinyin} — {currentSet.items[targetIdx].meaning}).
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" /> Chưa chính xác, bấm nghe lại hoặc thử thanh khác nhé!
                </>
              )}
            </span>
            {drillResult === 'correct' && (
              <button
                type="button"
                onClick={() => nextToneQuestion()}
                className="px-3 py-1 rounded-lg bg-[#0F766E] text-white cursor-pointer"
              >
                Câu tiếp →
              </button>
            )}
          </div>
        )}
      </div>

      {/* Section 3: Interactive Initials & Finals Chart */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6 space-y-5">
        {/* Voice Picker for Pure Pinyin */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F3EDE2]">
          <div className="text-xs font-bold text-[#1C1917]">
            🎙️ Giọng đọc bảng Pinyin (chỉ đọc thuần đúng 1 âm, không kèm từ nối):
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'cn-standard' as VoiceProfileId, label: 'Giọng Gốc Phát Thanh (Vân Dương)' },
              { id: 'cn-female' as VoiceProfileId, label: 'Nữ Bắc Kinh (Hiểu Hiểu)' },
              { id: 'tw-female' as VoiceProfileId, label: 'Nữ Đài Loan' },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setPinyinVoice(v.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  pinyinVoice === v.id
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3] hover:text-[#1C1917]'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Tip Banner */}
        {selectedTip && (
          <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#B91C1C] text-white font-mono-num text-xl font-bold flex items-center justify-center shrink-0">
                {selectedTip.symbol}
              </div>
              <div>
                <div className="text-xs font-bold text-[#B91C1C] uppercase">
                  Âm đọc thuần: {selectedTip.purePinyin} · Mẹo khẩu hình cho người Việt
                </div>
                <p className="text-sm font-medium text-[#1C1917] mt-0.5">{selectedTip.tip}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakChinese(selectedTip.char, 0.78, pinyinVoice)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E7E0D3] hover:border-[#B91C1C] text-xs font-semibold text-[#1C1917] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#B91C1C]" /> Nghe âm "{selectedTip.symbol}"
            </button>
          </div>
        )}

        <div>
          <h3 className="text-sm font-bold text-[#1C1917] mb-2.5">
            2. Bảng 23 Thanh mẫu (Phụ âm đầu — Bấm ô nào chỉ đọc đúng âm đó)
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {PINYIN_INITIALS.map((tile) => (
              <button
                key={tile.symbol}
                type="button"
                onClick={() => {
                  setSelectedTip({ symbol: tile.symbol, purePinyin: tile.purePinyin, tip: tile.tip, char: tile.sampleChar });
                  speakChinese(tile.sampleChar, 0.78, pinyinVoice);
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedTip?.symbol === tile.symbol
                    ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                    : 'bg-[#FAF8F4] hover:bg-white border-[#E7E0D3] hover:border-[#B91C1C]'
                }`}
              >
                <div className="font-mono-num text-lg font-bold">{tile.symbol}</div>
                <div className={`text-[10px] mt-0.5 ${selectedTip?.symbol === tile.symbol ? 'text-white/80' : 'text-[#78716C]'}`}>
                  {tile.group}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#1C1917] mb-2.5">
            3. Bảng 24 Vận mẫu (6 Đơn · 9 Kép · 5 Mũi trước · 4 Mũi sau — Đọc thuần không ghép phụ âm)
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {PINYIN_FINALS.map((tile) => (
              <button
                key={tile.symbol}
                type="button"
                onClick={() => {
                  setSelectedTip({ symbol: tile.symbol, purePinyin: tile.purePinyin, tip: tile.tip, char: tile.sampleChar });
                  speakChinese(tile.sampleChar, 0.78, pinyinVoice);
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  selectedTip?.symbol === tile.symbol
                    ? 'bg-[#0F766E] text-white border-[#0F766E]'
                    : 'bg-[#FAF8F4] hover:bg-white border-[#E7E0D3] hover:border-[#0F766E]'
                }`}
              >
                <div className="font-mono-num text-lg font-bold">{tile.symbol}</div>
                <div className={`text-[10px] mt-0.5 ${selectedTip?.symbol === tile.symbol ? 'text-white/80' : 'text-[#78716C]'}`}>
                  {tile.group}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4: Curated Video Learning Corner */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <PlayCircle className="w-5 h-5 text-[#B91C1C]" />
          <h3 className="text-base font-bold text-[#1C1917]">
            4. Góc Video Thực Tế — Luyện Nghe & Phát Âm Chuẩn Bản Xứ
          </h3>
        </div>
        <p className="text-xs text-[#57534E] mb-4">
          Xem trực tiếp video tổng hợp toàn bộ 150 từ vựng & câu mẫu HSK 1 có phát âm chuẩn bản xứ ngay bên dưới, kèm bộ lọc video YouTube chọn lọc cho từng kỹ năng.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Embedded Verified YouTube Video */}
          <div className="lg:col-span-7">
            <div className="aspect-video rounded-xl overflow-hidden border border-[#E7E0D3] bg-[#1C1917]">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/N7zOGZUtSU0"
                title="HSK 1 Full Vocabulary & Sentences Listening Practice"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-2 text-xs text-[#57534E]">
              Video: <strong className="text-[#1C1917]">Full HSK 1 Vocabulary & Sentences Listening Practice</strong> (Everyday Chinese)
            </div>
          </div>

          {/* Quick Curated Video Topic Links */}
          <div className="lg:col-span-5 space-y-2.5">
            {[
              {
                title: 'Hướng dẫn khẩu hình miệng Pinyin cho người Việt',
                desc: 'Xem giáo viên Việt giải thích trực quan cách bật hơi p/t/k/q/c/ch.',
                url: 'https://www.youtube.com/results?search_query=học+phát+âm+pinyin+tiếng+trung+cho+người+mới+bắt+đầu',
                tag: 'Khẩu hình',
              },
              {
                title: 'Đề thi nghe thử HSK 1 có đáp án chi tiết',
                desc: 'Luyện nghe giọng đọc phòng thi thật để làm quen tốc độ chuẩn.',
                url: 'https://www.youtube.com/results?search_query=HSK+1+listening+test+with+answers',
                tag: 'Luyện nghe',
              },
              {
                title: 'Tập viết 7 quy tắc bút thuận chữ Hán đẹp',
                desc: 'Video cầm bút thực tế giúp nét chữ cân đối trên giấy ô ly.',
                url: 'https://www.youtube.com/results?search_query=7+quy+tắc+viết+chữ+hán+cho+người+mới',
                tag: 'Tập viết',
              },
              {
                title: 'Hội thoại giao tiếp tiếng Trung đời sống HSK 1',
                desc: 'Tình huống gọi món, mua sắm, hỏi đường quay thực tế tại Trung Quốc.',
                url: 'https://www.youtube.com/results?search_query=hội+thoại+tiếng+trung+HSK+1+thực+tế',
                tag: 'Giao tiếp',
              },
            ].map((v) => (
              <a
                key={v.title}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3.5 rounded-xl bg-[#FAF8F4] hover:bg-[#FEF2F2] border border-[#E7E0D3] hover:border-[#B91C1C]/40 transition-all group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white border border-[#E7E0D3] text-[#B91C1C]">
                      {v.tag}
                    </span>
                    <div className="text-xs font-bold text-[#1C1917] group-hover:text-[#B91C1C] mt-1">
                      {v.title}
                    </div>
                    <p className="text-[11px] text-[#57534E] mt-0.5">{v.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#78716C] group-hover:text-[#B91C1C] shrink-0 mt-1" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
