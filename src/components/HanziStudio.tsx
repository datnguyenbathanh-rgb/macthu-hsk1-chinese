import React, { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  Play,
  PenTool,
  RotateCcw,
  Volume2,
  Turtle,
  Eye,
  EyeOff,
  Eraser,
  CheckCircle2,
  Sparkles,
  Layers,
  BookOpen,
} from 'lucide-react';
import { ESSENTIAL_RADICALS, STROKE_ORDER_RULES } from '../data/radicalsData';
import { HSK1_VOCAB } from '../data';
import { extractHanziChars, speakChinese } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';
import { PictogramGallery } from './PictogramGallery';

interface Props {
  initialChar: string;
  writtenChars: string[];
  onMarkWritten: (char: string) => void;
}

const QUICK_CHARS = ['我', '你', '好', '学', '汉', '字', '家', '爱', '吃', '喝', '谢', '中', '国', '明', '坐', '看', '书', '猫', '水', '茶'];

export const HanziStudio: React.FC<Props> = ({ initialChar, writtenChars, onMarkWritten }) => {
  const [activeChar, setActiveChar] = useState<string>(initialChar || '好');
  const [customInput, setCustomInput] = useState('');
  const [mode, setMode] = useState<'animate' | 'quiz' | 'freehand'>('animate');
  const [showOutline, setShowOutline] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState<string>('');
  const [mistakes, setMistakes] = useState(0);
  const [studioTab, setStudioTab] = useState<'writer' | 'pictograms' | 'radicals' | 'rules'>('writer');

  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  // Freehand canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  // Sync if parent sends a new character to practice
  useEffect(() => {
    if (initialChar && initialChar !== activeChar) {
      setActiveChar(initialChar);
      setStudioTab('writer');
    }
  }, [initialChar]);

  // Lookup word info for activeChar if present in HSK 1
  const charInfo = HSK1_VOCAB.find((v) => v.hanzi === activeChar || v.hanzi.includes(activeChar));

  // Initialize HanziWriter whenever activeChar, mode (animate/quiz), showOutline, or slowMode changes
  useEffect(() => {
    if (studioTab !== 'writer' || mode === 'freehand') return;
    const el = writerContainerRef.current;
    if (!el) return;
    el.innerHTML = '';
    setQuizFeedback('');
    setMistakes(0);

    try {
      const writer = HanziWriter.create(el, activeChar, {
        width: 260,
        height: 260,
        padding: 16,
        showOutline,
        showCharacter: mode === 'animate',
        strokeAnimationSpeed: slowMode ? 0.5 : 1.1,
        delayBetweenStrokes: slowMode ? 450 : 180,
        strokeColor: '#1C1917',
        radicalColor: '#B91C1C',
        outlineColor: '#D6CCBC',
        drawingColor: '#B91C1C',
        drawingWidth: 18,
        highlightColor: '#0F766E',
        showHintAfterMisses: 2,
      });
      writerRef.current = writer;

      if (mode === 'animate') {
        writer.animateCharacter();
      } else if (mode === 'quiz') {
        writer.quiz({
          onMistake: () => {
            setMistakes((m) => m + 1);
            playWrongSfx();
            setQuizFeedback('Sai nét rồi! Hãy kéo theo đúng chiều bút thuận (sai 2 lần sẽ hiện gợi ý xanh).');
          },
          onCorrectStroke: (data) => {
            setQuizFeedback(`Chuẩn nét ${data.strokeNum + 1}! Còn ${data.strokesRemaining} nét nữa.`);
          },
          onComplete: () => {
            playCorrectSfx();
            speakChinese(activeChar, 0.85);
            setQuizFeedback(`Tuyệt vời! Bạn đã viết chuẩn hoàn hảo chữ 「${activeChar}」!`);
            onMarkWritten(activeChar);
          },
        });
      }
    } catch {
      setQuizFeedback('Không tải được dữ liệu nét vẽ cho ký tự này (hãy thử một chữ Hán đơn khác).');
    }

    return () => {
      writerRef.current = null;
    };
  }, [activeChar, mode, showOutline, slowMode, studioTab]);

  // Freehand canvas handlers
  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    isDrawingRef.current = true;
    const { x, y } = getCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = '#1C1917';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleCustomSelect = (e: React.FormEvent) => {
    e.preventDefault();
    const chars = extractHanziChars(customInput);
    if (chars.length > 0) {
      setActiveChar(chars[0]);
      setCustomInput('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Studio Header & Sub-Tabs */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-2">
              <PenTool className="w-3.5 h-3.5" />
              Xưởng Chữ Hán · 汉字工坊
            </div>
            <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">
              Tập Viết Nét Chuẩn, Chiết Tự Hình Ảnh & 18 Bộ Thủ Vàng
            </h2>
            <p className="text-sm text-[#57534E] mt-1">
              Xem video mô phỏng bút thuận từng nét, tập tô chấm điểm trực tiếp trên ô Điền Tự Cách (田字格) bằng chuột hoặc tay trên điện thoại.
            </p>
          </div>

          <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl px-4 py-2.5 shrink-0">
            <div className="text-xs text-[#57534E]">Đã luyện viết chuẩn</div>
            <div className="font-mono-num text-xl font-bold text-[#0F766E]">
              {writtenChars.length} <span className="text-xs font-normal text-[#78716C]">chữ Hán</span>
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'writer', label: 'Bảng Tập Viết & Bút Thuận', icon: PenTool },
            { id: 'pictograms', label: 'Chiết tự Hình Ảnh (Trực quan)', icon: Sparkles },
            { id: 'radicals', label: '18 Bộ Thủ Cốt Lõi', icon: Layers },
            { id: 'rules', label: '7 Quy Tắc Bút Thuận Vàng', icon: BookOpen },
          ].map((t) => {
            const Icon = t.icon;
            const active = studioTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setStudioTab(t.id as typeof studioTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: INTERACTIVE WRITER */}
      {studioTab === 'writer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Interactive Tianzige Pad */}
          <div className="lg:col-span-7 bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6 flex flex-col items-center">
            {/* Mode Switcher */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-5">
              <div className="inline-flex bg-[#FAF8F4] p-1 rounded-xl border border-[#E7E0D3]">
                {[
                  { id: 'animate', label: 'Xem mô phỏng nét' },
                  { id: 'quiz', label: 'Tập tô chấm nét' },
                  { id: 'freehand', label: 'Viết tự do' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id as typeof mode)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      mode === m.id
                        ? 'bg-[#B91C1C] text-white'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakChinese(activeChar, 0.85)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold hover:bg-[#FEE2E2] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Đọc
                </button>
                <button
                  type="button"
                  onClick={() => setSlowMode(!slowMode)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    slowMode
                      ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#B45309]'
                      : 'bg-[#FAF8F4] border-[#E7E0D3] text-[#57534E]'
                  }`}
                  title="Chậm lại để nhìn rõ nét"
                >
                  <Turtle className="w-3.5 h-3.5" /> Chậm
                </button>
              </div>
            </div>

            {/* Tianzige Writing Box */}
            <div className="relative rounded-2xl border-2 border-[#B91C1C]/40 overflow-hidden shadow-inner tianzige-grid w-[260px] h-[260px] flex items-center justify-center touch-none select-none">
              {mode === 'freehand' ? (
                <>
                  {showOutline && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                      <span className="font-hanzi text-[190px] text-[#1C1917]/10 leading-none">
                        {activeChar}
                      </span>
                    </div>
                  )}
                  <canvas
                    ref={canvasRef}
                    width={260}
                    height={260}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerUp}
                    className="relative z-10 w-full h-full cursor-crosshair touch-none"
                  />
                </>
              ) : (
                <div ref={writerContainerRef} className="w-[260px] h-[260px]" />
              )}
            </div>

            {/* Action Buttons under grid */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {mode === 'animate' && (
                <button
                  type="button"
                  onClick={() => writerRef.current?.animateCharacter()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Chạy lại nét vẽ
                </button>
              )}
              {mode === 'quiz' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('animate');
                    setTimeout(() => setMode('quiz'), 10);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#44403C] text-white text-xs font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Viết lại từ đầu
                </button>
              )}
              {mode === 'freehand' && (
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C1917] hover:bg-[#44403C] text-white text-xs font-semibold cursor-pointer"
                >
                  <Eraser className="w-3.5 h-3.5" /> Xóa bảng mực
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowOutline(!showOutline)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] hover:bg-[#F3EDE2] text-xs font-semibold text-[#1C1917] cursor-pointer"
              >
                {showOutline ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                {showOutline ? 'Đang hiện nét mờ' : 'Ẩn nét mờ (Tự nhớ)'}
              </button>
            </div>

            {/* Live Feedback */}
            {quizFeedback && (
              <div
                className={`mt-4 w-full text-center text-xs font-semibold px-4 py-2.5 rounded-xl border ${
                  quizFeedback.includes('Tuyệt vời')
                    ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]'
                    : quizFeedback.includes('Sai nét')
                      ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                      : 'bg-[#FAF8F4] border-[#E7E0D3] text-[#1C1917]'
                }`}
              >
                {quizFeedback} {mistakes > 0 && mode === 'quiz' ? `(Lỗi: ${mistakes})` : ''}
              </div>
            )}

            <p className="mt-3 text-[11px] text-[#78716C] text-center">
              Nét màu <span className="text-[#B91C1C] font-bold">Đỏ son</span> là bộ thủ chính giúp bạn nhận diện nghĩa của chữ.
            </p>
          </div>

          {/* Right: Character Info & Picker */}
          <div className="lg:col-span-5 space-y-4">
            {/* Active Character Card */}
            <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-hanzi text-5xl font-bold text-[#1C1917]">{activeChar}</span>
                  <div>
                    <div className="font-mono-num text-base font-bold text-[#B91C1C]">
                      {charInfo?.pinyin ?? 'Chữ Hán tự chọn'}
                    </div>
                    {charInfo && (
                      <div className="text-xs font-semibold text-[#78350F]">
                        Hán-Việt: {charInfo.hanViet}
                      </div>
                    )}
                  </div>
                </div>
                {writtenChars.includes(activeChar) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Đã viết
                  </span>
                )}
              </div>

              {charInfo && (
                <div className="mt-3 pt-3 border-t border-[#F3EDE2] space-y-2">
                  <div className="text-sm font-bold text-[#1C1917]">
                    Từ liên quan: {charInfo.hanzi} — {charInfo.meaning}
                  </div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{charInfo.tip}</p>
                </div>
              )}
            </div>

            {/* Custom Character Input */}
            <form onSubmit={handleCustomSelect} className="bg-white border border-[#E7E0D3] rounded-2xl p-4">
              <label className="block text-xs font-bold text-[#1C1917] mb-2">
                Dán bất kỳ chữ Hán nào để xem thứ tự nét:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Nhập 1 chữ Hán (vd: 龙, 爱, 谢谢)..."
                  className="flex-1 px-3 py-2 text-sm bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl focus:outline-none focus:border-[#B91C1C]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1C1917] text-white text-xs font-semibold hover:bg-[#44403C] cursor-pointer"
                >
                  Tập viết
                </button>
              </div>
            </form>

            {/* Quick HSK 1 Character Grid */}
            <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4">
              <div className="text-xs font-bold text-[#1C1917] mb-2.5">
                20 Chữ HSK 1 tiêu biểu luyện nhanh:
              </div>
              <div className="grid grid-cols-5 gap-2">
                {QUICK_CHARS.map((ch) => {
                  const isCurrent = ch === activeChar;
                  const done = writtenChars.includes(ch);
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setActiveChar(ch)}
                      className={`relative h-12 rounded-xl font-hanzi text-xl font-bold border transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                          : done
                            ? 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] hover:border-[#0F766E]'
                            : 'bg-[#FAF8F4] text-[#1C1917] border-[#E7E0D3] hover:border-[#B91C1C]'
                      }`}
                    >
                      {ch}
                      {done && !isCurrent && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#0F766E]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PICTOGRAM VISUAL STORIES */}
      {studioTab === 'pictograms' && (
        <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
          <PictogramGallery
            onPracticeChar={(ch) => {
              setActiveChar(ch);
              setStudioTab('writer');
            }}
          />
        </div>
      )}

      {/* TAB 3: 18 CORE RADICALS */}
      {studioTab === 'radicals' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ESSENTIAL_RADICALS.map((rad) => (
            <div
              key={rad.id}
              className="bg-white border border-[#E7E0D3] rounded-2xl p-5 hover:border-[#B91C1C]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex flex-col items-center justify-center">
                      <span className="font-hanzi text-3xl font-bold text-[#B91C1C] leading-none">
                        {rad.variant ? rad.variant : rad.radical}
                      </span>
                      {rad.variant && (
                        <span className="text-[10px] text-[#78716C] mt-0.5">({rad.radical})</span>
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1C1917]">
                        Bộ {rad.hanViet} — {rad.meaning}
                      </div>
                      <div className="font-mono-num text-xs text-[#B91C1C] font-semibold">
                        {rad.pinyin} · {rad.strokes} nét
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#57534E] mt-3 leading-relaxed bg-[#FAF8F4] rounded-xl p-3 border border-[#EFE9DD]">
                  {rad.mnemonic}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-[#F3EDE2]">
                <div className="text-[11px] font-semibold text-[#78716C] mb-1.5">
                  Bấm chữ để tập viết ngay:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {rad.examples.map((ex) => (
                    <button
                      key={ex.char}
                      type="button"
                      onClick={() => {
                        setActiveChar(ex.char);
                        setStudioTab('writer');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF8F4] hover:bg-[#FEF2F2] border border-[#E7E0D3] hover:border-[#B91C1C]/40 text-xs transition-colors cursor-pointer"
                    >
                      <span className="font-hanzi font-bold text-sm text-[#1C1917]">{ex.char}</span>
                      <span className="text-[#57534E]">{ex.meaning}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: 7 GOLDEN STROKE ORDER RULES */}
      {studioTab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STROKE_ORDER_RULES.map((r) => (
            <div
              key={r.num}
              className="bg-white border border-[#E7E0D3] rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg bg-[#1C1917] text-white">
                    Quy tắc {r.num}
                  </span>
                  <span className="font-hanzi text-sm font-semibold text-[#B91C1C]">{r.zh}</span>
                </div>
                <h3 className="text-base font-bold text-[#1C1917]">{r.name}</h3>
                <p className="text-xs text-[#57534E] mt-1.5 leading-relaxed">{r.desc}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F3EDE2] flex items-center justify-between">
                <span className="text-xs text-[#78716C]">Ví dụ thử viết:</span>
                <div className="flex gap-1.5">
                  {extractHanziChars(r.example).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setActiveChar(ch);
                        setStudioTab('writer');
                      }}
                      className="w-9 h-9 rounded-lg bg-[#FEF2F2] text-[#B91C1C] font-hanzi text-lg font-bold hover:bg-[#B91C1C] hover:text-white transition-colors cursor-pointer"
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
