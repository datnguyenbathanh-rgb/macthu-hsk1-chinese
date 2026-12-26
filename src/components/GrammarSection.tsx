import React, { useMemo, useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  BookMarked,
  ShieldAlert,
} from 'lucide-react';
import { GRAMMAR_POINTS } from '../data/grammarData';
import { GrammarPoint } from '../types';
import { speakChinese } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

interface RightWrongPair {
  id: string;
  topic: string;
  wrong: string;
  wrongPinyin: string;
  right: string;
  rightPinyin: string;
  vi: string;
  reason: string;
}

const RIGHT_WRONG_TRAPS: RightWrongPair[] = [
  {
    id: 'rw-1',
    topic: 'Tính từ không đi với 是',
    wrong: '我是很高兴。',
    wrongPinyin: 'Wǒ shì hěn gāoxìng.',
    right: '我很高兴。',
    rightPinyin: 'Wǒ hěn gāoxìng.',
    vi: 'Tôi rất vui.',
    reason: '是 chỉ nối Danh từ + Danh từ. Trước tính từ dùng 很 (hoặc phó từ mức độ), tuyệt đối bỏ 是!',
  },
  {
    id: 'rw-2',
    topic: 'Phủ định của 有 luôn là 没有',
    wrong: '我不有钱。',
    wrongPinyin: 'Wǒ bù yǒu qián.',
    right: '我没有钱。',
    rightPinyin: 'Wǒ méiyǒu qián.',
    vi: 'Tôi không có tiền.',
    reason: 'Động từ 有 là trường hợp duy nhất LUÔN phủ định bằng 没 (没有), cấm dùng 不有.',
  },
  {
    id: 'rw-3',
    topic: 'Địa điểm đứng TRƯỚC động từ',
    wrong: '我吃饭在饭馆。',
    wrongPinyin: 'Wǒ chīfàn zài fànguǎn.',
    right: '我在饭馆吃饭。',
    rightPinyin: 'Wǒ zài fànguǎn chīfàn.',
    vi: 'Tôi ăn cơm ở quán ăn.',
    reason: 'Thần chú tiếng Trung: Ai → Khi nào → Ở ĐÂU → Làm gì. Đưa 在 + Nơi chốn lên trước động từ!',
  },
  {
    id: 'rw-4',
    topic: '2 trước lượng từ dùng 两, không dùng 二',
    wrong: '二个苹果 / 二点',
    wrongPinyin: 'èr ge píngguǒ / èr diǎn',
    right: '两个苹果 / 两点',
    rightPinyin: 'liǎng ge píngguǒ / liǎng diǎn',
    vi: '2 quả táo / 2 giờ',
    reason: 'Đếm số thứ tự, ngày tháng dùng 二; đứng ngay trước lượng từ (个, 本, 点, 块) phải dùng 两.',
  },
  {
    id: 'rw-5',
    topic: 'Phủ định quá khứ với 没 thì BỎ 了',
    wrong: '昨天我没去了学校。',
    wrongPinyin: 'Zuótiān wǒ méi qù le xuéxiào.',
    right: '昨天我没去学校。',
    rightPinyin: 'Zuótiān wǒ méi qù xuéxiào.',
    vi: 'Hôm qua tôi không đi học.',
    reason: '了 biểu thị đã hoàn thành, còn 没 là chưa xảy ra — hai chữ mâu thuẫn nhau nên không đứng chung!',
  },
  {
    id: 'rw-6',
    topic: 'Không dùng 吗 chung với từ để hỏi',
    wrong: '你叫什么名字吗？',
    wrongPinyin: 'Nǐ jiào shénme míngzi ma?',
    right: '你叫什么名字？',
    rightPinyin: 'Nǐ jiào shénme míngzi?',
    vi: 'Bạn tên là gì?',
    reason: 'Trong câu đã có từ nghi vấn (什么, 谁, 哪儿, 几, 多少) thì KHÔNG bao giờ gắn thêm 吗 ở cuối.',
  },
  {
    id: 'rw-7',
    topic: 'Thứ trong tuần lệch 1 số so với tiếng Việt',
    wrong: '星期二 = Thứ Hai (SAI!)',
    wrongPinyin: 'Xīngqī’èr',
    right: '星期一 = Thứ Hai | 星期二 = Thứ Ba',
    rightPinyin: 'Xīngqīyī | Xīngqī’èr',
    vi: 'Thứ Hai là số 1 (星期一), Chủ nhật là 星期天',
    reason: 'Người Việt hay bị lộn nhất! Chỉ cần nhớ công thức: Thứ tiếng Việt trừ đi 1 = Số tiếng Trung.',
  },
  {
    id: 'rw-8',
    topic: 'Định ngữ + 的 + Danh từ chính (Ngược tiếng Việt)',
    wrong: '书的我 / 菜妈妈做的',
    wrongPinyin: 'shū de wǒ',
    right: '我的书 / 妈妈做的菜',
    rightPinyin: 'wǒ de shū / māma zuò de cài',
    vi: 'Sách của tôi / Món mẹ nấu',
    reason: 'Tiếng Trung luôn đẩy DANH TỪ CHÍNH ra đứng ở cuối cùng sau chữ 的.',
  },
];

interface Props {
  grammarDone: string[];
  onToggleDone: (id: string) => void;
}

export const GrammarSection: React.FC<Props> = ({ grammarDone, onToggleDone }) => {
  const [selectedTrack, setSelectedTrack] = useState<string>('Tất cả');
  const [showTrapsView, setShowTrapsView] = useState(false);

  const tracks = useMemo(() => {
    const set = new Set(GRAMMAR_POINTS.map((g) => g.track));
    return ['Tất cả', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (selectedTrack === 'Tất cả') return GRAMMAR_POINTS;
    return GRAMMAR_POINTS.filter((g) => g.track === selectedTrack);
  }, [selectedTrack]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C] mb-2">
              <BookMarked className="w-3.5 h-3.5" />
              Ngữ pháp HSK 1 Hệ thống & Sửa lỗi
            </div>
            <h2 className="text-2xl font-bold text-[#1C1917] tracking-tight">
              20 Điểm Ngữ Pháp Chuẩn HSK 1 Siêu Dễ Hiểu & Bảng Đúng / Sai
            </h2>
            <p className="text-sm text-[#57534E] mt-1 max-w-2xl">
              Bám sát trọn vẹn khuôn khổ HSK 1, giải thích từng bước đặt câu dễ làm, ví dụ Đúng ✓ / Sai ✗ ngay trong mỗi bài và bài tập ghép câu thực hành ngay.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowTrapsView(false)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                !showTrapsView
                  ? 'bg-[#1C1917] text-white'
                  : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
              }`}
            >
              20 Công thức ({grammarDone.length}/{GRAMMAR_POINTS.length})
            </button>
            <button
              type="button"
              onClick={() => setShowTrapsView(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                showTrapsView
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] hover:bg-[#FEE2E2]'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              Bảng Đúng ✓ vs Sai ✗
            </button>
          </div>
        </div>

        {!showTrapsView && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tracks.map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => setSelectedTrack(tr)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedTrack === tr
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-[#FAF8F4] text-[#57534E] hover:bg-[#F3EDE2]'
                }`}
              >
                {tr}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* View A: Right vs Wrong Visual Traps Comparison */}
      {showTrapsView ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RIGHT_WRONG_TRAPS.map((pair) => (
            <div
              key={pair.id}
              className="bg-white border border-[#E7E0D3] rounded-2xl p-5 space-y-3 hover:border-[#D6CCBC] transition-colors"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-[#B45309] bg-[#FFFBEB] inline-block px-2.5 py-1 rounded-md border border-[#FDE68A]">
                {pair.topic}
              </div>

              {/* Wrong vs Right boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#B91C1C] mb-1">
                    <XCircle className="w-4 h-4" /> SAI (Đừng nói)
                  </div>
                  <div className="font-hanzi text-lg font-bold text-[#991B1B] line-through decoration-2">
                    {pair.wrong}
                  </div>
                  <div className="font-mono-num text-[11px] text-[#B91C1C]/80 mt-0.5">
                    {pair.wrongPinyin}
                  </div>
                </div>

                <div className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-3">
                  <div className="flex items-center justify-between gap-1 text-xs font-bold text-[#0F766E] mb-1">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> ĐÚNG (Nói chuẩn)
                    </span>
                    <button
                      type="button"
                      onClick={() => speakChinese(pair.right.split('|')[0], 0.85)}
                      className="p-1 rounded hover:bg-[#CCFBF1] text-[#0F766E] cursor-pointer"
                      title="Nghe câu đúng"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="font-hanzi text-lg font-bold text-[#115E59]">{pair.right}</div>
                  <div className="font-mono-num text-[11px] text-[#0F766E]/80 mt-0.5">
                    {pair.rightPinyin}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[#44403C] bg-[#FAF8F4] rounded-xl p-3 border border-[#EFE9DD]">
                <span className="font-bold text-[#1C1917]">Nghĩa:</span> {pair.vi}
                <div className="mt-1 text-[#57534E]">
                  <strong className="text-[#B91C1C]">Vì sao?</strong> {pair.reason}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* View B: 17 Grammar Blueprints with Interactive Mini-Exercises */
        <div className="space-y-4">
          {filtered.map((gp, idx) => (
            <GrammarCard
              key={gp.id}
              gp={gp}
              index={idx + 1}
              isDone={grammarDone.includes(gp.id)}
              onToggleDone={() => onToggleDone(gp.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface CardProps {
  gp: GrammarPoint;
  index: number;
  isDone: boolean;
  onToggleDone: () => void;
}

const GrammarCard: React.FC<CardProps> = ({ gp, index, isDone, onToggleDone }) => {
  // Interactive exercise state
  const [selectedTokens, setSelectedTokens] = useState<number[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [checked, setChecked] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const ex = gp.exercise;
  const builtSentence =
    ex.type === 'scramble' && ex.tokens
      ? selectedTokens.map((i) => ex.tokens![i]).join('')
      : '';

  const handleCheck = () => {
    const userAns = ex.type === 'scramble' ? builtSentence : selectedChoice || '';
    if (!userAns) return;
    if (userAns === ex.answer) {
      setChecked('correct');
      playCorrectSfx();
      speakChinese(ex.answer, 0.85);
      if (!isDone) onToggleDone();
    } else {
      setChecked('wrong');
      playWrongSfx();
    }
  };

  const resetExercise = () => {
    setSelectedTokens([]);
    setSelectedChoice(null);
    setChecked('idle');
  };

  return (
    <div
      className={`bg-white border rounded-2xl p-5 sm:p-6 transition-colors ${
        isDone ? 'border-[#0F766E]/40' : 'border-[#E7E0D3]'
      }`}
    >
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded bg-[#FAF8F4] border border-[#E7E0D3] text-[#57534E]">
              #{String(index).padStart(2, '0')}
            </span>
            <span className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] px-2.5 py-0.5 rounded-full">
              {gp.track}
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#1C1917] mt-2">{gp.title}</h3>
          <p className="text-sm text-[#57534E] mt-0.5">{gp.summary}</p>
        </div>

        <button
          type="button"
          onClick={onToggleDone}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
            isDone
              ? 'bg-[#0F766E] text-white'
              : 'bg-[#FAF8F4] text-[#57534E] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {isDone ? 'Đã nắm vững' : 'Đánh dấu đã học'}
        </button>
      </div>

      {/* Formula Highlight */}
      <div className="mt-4 bg-[#1C1917] text-[#FAF8F4] rounded-xl px-4 py-3 font-mono-num text-sm font-semibold tracking-tight flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] uppercase tracking-wider bg-[#B91C1C] text-white px-2 py-0.5 rounded shrink-0">
          Công thức
        </span>
        <span>{gp.formula}</span>
      </div>

      {/* Explanation */}
      <p className="mt-3 text-sm text-[#44403C] leading-relaxed whitespace-pre-line">
        {gp.explanation}
      </p>

      {/* Easy Step-by-Step Recipe */}
      {gp.easySteps && gp.easySteps.length > 0 && (
        <div className="mt-3 bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl p-3.5 space-y-1.5">
          <div className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
            Cách đặt câu siêu dễ theo từng bước:
          </div>
          <ul className="space-y-1 text-xs text-[#115E59]">
            {gp.easySteps.map((st, idx) => (
              <li key={idx} className="leading-relaxed">
                • {st}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Inline Right vs Wrong Box inside each grammar card */}
      {gp.rightWrong && (
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#FEF2F2] border border-[#FECACA] p-3">
            <div className="text-[11px] font-bold text-[#B91C1C]">✗ SAI (Tránh nói)</div>
            <div className="font-hanzi-sans text-sm font-bold text-[#991B1B] line-through mt-0.5">
              {gp.rightWrong.wrong}
            </div>
          </div>
          <div className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-3">
            <div className="text-[11px] font-bold text-[#0F766E]">✓ ĐÚNG (Nói chuẩn)</div>
            <div className="font-hanzi-sans text-sm font-bold text-[#115E59] mt-0.5">
              {gp.rightWrong.right}
            </div>
            <div className="text-[11px] text-[#0F766E] mt-1">{gp.rightWrong.note}</div>
          </div>
        </div>
      )}

      {/* Examples */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {gp.examples.map((exItem, i) => (
          <div
            key={i}
            className="bg-[#FAF8F4] border border-[#EFE9DD] rounded-xl p-3 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-hanzi-sans text-base font-semibold text-[#1C1917]">
                {exItem.hanzi}
              </div>
              <button
                type="button"
                onClick={() => speakChinese(exItem.hanzi.split('(')[0], 0.85)}
                className="p-1.5 rounded-lg bg-white border border-[#E7E0D3] text-[#B91C1C] hover:bg-[#FEF2F2] shrink-0 cursor-pointer"
                title="Nghe ví dụ"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="font-mono-num text-xs text-[#B91C1C] mt-1">{exItem.pinyin}</div>
            <div className="text-xs text-[#57534E] mt-1">→ {exItem.vi}</div>
          </div>
        ))}
      </div>

      {/* Common Mistake Warning */}
      <div className="mt-4 flex items-start gap-2.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 text-xs text-[#991B1B]">
        <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">Cảnh báo lỗi sai hay gặp: </strong>
          {gp.commonMistake}
        </div>
      </div>

      {/* Interactive Mini-Exercise */}
      <div className="mt-4 bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Bài tập thực hành nhanh
          </div>
          <button
            type="button"
            onClick={resetExercise}
            className="inline-flex items-center gap-1 text-xs text-[#57534E] hover:text-[#1C1917] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Làm lại
          </button>
        </div>

        <p className="text-sm font-semibold text-[#1C1917] mb-3">{ex.prompt}</p>

        {ex.type === 'scramble' && ex.tokens ? (
          <div className="space-y-3">
            {/* Drop zone */}
            <div className="min-h-[46px] bg-white border border-dashed border-[#D6CCBC] rounded-xl p-2 flex flex-wrap gap-1.5 items-center">
              {selectedTokens.length === 0 ? (
                <span className="text-xs text-[#A8A29E] px-2">
                  Bấm vào các thẻ chữ bên dưới theo đúng thứ tự...
                </span>
              ) : (
                selectedTokens.map((tokIdx, pos) => (
                  <button
                    key={`${tokIdx}-${pos}`}
                    type="button"
                    onClick={() => {
                      setSelectedTokens((prev) => prev.filter((_, p) => p !== pos));
                      setChecked('idle');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#1C1917] text-white font-hanzi-sans text-sm font-medium hover:bg-[#44403C] cursor-pointer"
                  >
                    {ex.tokens![tokIdx]}
                  </button>
                ))
              )}
            </div>

            {/* Available tokens */}
            <div className="flex flex-wrap gap-2">
              {ex.tokens.map((tok, i) => {
                const used = selectedTokens.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={used}
                    onClick={() => {
                      setSelectedTokens((prev) => [...prev, i]);
                      setChecked('idle');
                    }}
                    className={`px-3.5 py-2 rounded-xl font-hanzi-sans text-sm font-semibold border transition-all cursor-pointer ${
                      used
                        ? 'opacity-30 bg-[#E7E0D3] border-transparent cursor-not-allowed'
                        : 'bg-white border-[#D6CCBC] hover:border-[#B91C1C] hover:text-[#B91C1C]'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {ex.options?.map((opt) => {
              const active = selectedChoice === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setSelectedChoice(opt);
                    setChecked('idle');
                  }}
                  className={`p-3 rounded-xl border text-left font-hanzi-sans text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Kiểm tra đáp án
          </button>

          {checked === 'correct' && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Chính xác! {ex.explanation}</span>
            </div>
          )}
          {checked === 'wrong' && (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Chưa đúng rồi! Gợi ý đáp án chuẩn: {ex.answer} ({ex.explanation})</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
