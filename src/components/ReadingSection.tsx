import React, { useState } from 'react';
import {
  BookOpen,
  PenTool,
  Volume2,
  Turtle,
  Zap,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Play,
  Square,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { READING_DIALOGUES, MULTI_PLATFORM_RESOURCES } from '../data/readingData';
import { ALL_VOCAB } from '../data';
import { speakChinese, speakDialogueSequence, stopSpeaking } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';

interface Props {
  readingsDone: string[];
  onMarkDone: (id: string) => void;
}

export const ReadingSection: React.FC<Props> = ({ readingsDone, onMarkDone }) => {
  // Clean 2-tab separation: Read vs Write (Zero cluttered scrolling wall!)
  const [subView, setSubView] = useState<'read' | 'write'>('read');

  // Reading state
  const [selectedId, setSelectedId] = useState(READING_DIALOGUES[0].id);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showVi, setShowVi] = useState(true);
  const [readSpeed, setReadSpeed] = useState<number>(0.92);
  const [playingLineIdx, setPlayingLineIdx] = useState<number | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [lookupWord, setLookupWord] = useState<string | null>(null);

  // Guided Paragraph Builder (Mad-Libs for HSK 1 Beginners!)
  const [myName, setMyName] = useState('阿达');
  const [myAge, setMyAge] = useState('二十');
  const [myCity, setMyCity] = useState('胡志明市');
  const [myJob, setMyJob] = useState('学生');
  const [myHobby, setMyHobby] = useState('喝咖啡和学习汉语');

  // Free Paragraph Draft
  const [customDraft, setCustomDraft] = useState(
    '我家有四口人：爸爸、妈妈、姐姐和我。爸爸在医院工作，妈妈很会做饭，我们都很爱家。'
  );

  const guidedHanzi = `大家好！我叫${myName || '阿达'}，我是越南人，今年${myAge || '二十'}岁。我住在${myCity || '胡志明市'}，我是一个${myJob || '学生'}。周末我喜欢${myHobby || '学习汉语'}！`;
  const guidedVi = `Chào mọi người! Tôi tên ${myName || 'Đạt'}, tôi là người Việt Nam, năm nay ${myAge || '20'} tuổi. Tôi sống ở ${myCity || 'TP.HCM'}, tôi là ${myJob || 'học sinh'}. Cuối tuần tôi thích ${myHobby || 'học tiếng Trung'}!`;

  const story = READING_DIALOGUES.find((r) => r.id === selectedId) ?? READING_DIALOGUES[0];
  const lookupEntry = lookupWord
    ? ALL_VOCAB.find((v) => v.hanzi === lookupWord || v.hanzi.includes(lookupWord))
    : null;

  const playFullDialogue = (rateOverride?: number) => {
    stopSpeaking();
    const rate = rateOverride ?? readSpeed;
    speakDialogueSequence(
      story.lines.map((l) => ({
        text: l.hanzi,
        profile: l.speaker?.includes('Nam') ? 'cn-male' : 'cn-female',
        rate,
      })),
      (idx) => setPlayingLineIdx(idx),
      () => setPlayingLineIdx(null),
      450
    );
  };

  const handleSelectStory = (id: string) => {
    stopSpeaking();
    setPlayingLineIdx(null);
    setSelectedId(id);
    setSelectedOption(null);
    setLookupWord(null);
  };

  const handleAnswer = (idx: number) => {
    setSelectedOption(idx);
    if (idx === story.question.correctIndex) {
      playCorrectSfx();
      onMarkDone(story.id);
    } else {
      playWrongSfx();
    }
  };

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Clean Single Segmented Header: Read vs Write */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Đọc Hiểu Tinh Gọn & Tập Viết Đoạn Văn HSK 1
          </h2>
          <p className="text-xs text-[#57534E] mt-0.5">
            Đã hoàn thành <strong className="text-[#0F766E]">{readingsDone.length}/{READING_DIALOGUES.length}</strong> bài đọc thực tế
          </p>
        </div>

        <div className="inline-flex bg-[#FAF8F4] p-1 rounded-xl border border-[#E7E0D3] shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubView('read')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              subView === 'read' ? 'bg-[#B91C1C] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> 10 Bài Đọc Ngắn
          </button>
          <button
            type="button"
            onClick={() => setSubView('write')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
              subView === 'write' ? 'bg-[#B91C1C] text-white' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" /> Tập Viết Đoạn Văn
          </button>
        </div>
      </div>

      {/* VIEW 1: CLEAN FOCUSED READING */}
      {subView === 'read' && (
        <div className="space-y-5">
          {/* Compact Single-Row Story Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {READING_DIALOGUES.map((r, i) => {
              const active = r.id === story.id;
              const done = readingsDone.includes(r.id);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleSelectStory(r.id)}
                  className={`px-3.5 py-2 rounded-xl text-left text-xs font-semibold border shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                      : done
                        ? 'bg-[#F0FDFA] text-[#115E59] border-[#99F6E4]'
                        : 'bg-white text-[#1C1917] border-[#E7E0D3] hover:border-[#B91C1C]/40'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-num text-[10px] opacity-80">Bài {i + 1}</span>
                    {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-[#0F766E]'}`} />}
                  </div>
                  <div className="mt-0.5 max-w-[140px] truncate">{r.topic}</div>
                </button>
              );
            })}
          </div>

          {/* Focused Reading Card */}
          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F3EDE2]">
              <div>
                <span className="text-[11px] font-bold text-[#0F766E]">{story.levelNote}</span>
                <h3 className="text-lg sm:text-xl font-bold text-[#1C1917]">{story.title}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => playFullDialogue()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" /> Đọc cả bài
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setPlayingLineIdx(null);
                  }}
                  className="p-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-[#57534E] cursor-pointer"
                  title="Dừng"
                >
                  <Square className="w-3.5 h-3.5" />
                </button>

                <div className="inline-flex bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-0.5">
                  {[
                    { r: 0.6, label: '0.6x' },
                    { r: 0.92, label: '1.0x' },
                    { r: 1.25, label: '1.25x' },
                  ].map((sp) => (
                    <button
                      key={sp.r}
                      type="button"
                      onClick={() => setReadSpeed(sp.r)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        readSpeed === sp.r ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPinyin(!showPinyin)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                    showPinyin ? 'bg-white border-[#E7E0D3]' : 'bg-[#1C1917] text-white border-[#1C1917]'
                  }`}
                >
                  {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Pinyin
                </button>
                <button
                  type="button"
                  onClick={() => setShowVi(!showVi)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                    showVi ? 'bg-white border-[#E7E0D3]' : 'bg-[#1C1917] text-white border-[#1C1917]'
                  }`}
                >
                  {showVi ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Dịch
                </button>
              </div>
            </div>

            {/* Clean Dialogue Lines */}
            <div className="space-y-2.5">
              {story.lines.map((line, i) => {
                const isMale = line.speaker?.includes('Nam');
                const isPlaying = playingLineIdx === i;
                return (
                  <div
                    key={i}
                    className={`rounded-2xl p-3.5 border transition-all flex items-start justify-between gap-3 ${
                      isPlaying ? 'bg-[#FEF2F2] border-[#B91C1C]' : 'bg-[#FAF8F4] border-[#EFE9DD]'
                    }`}
                  >
                    <div className="space-y-0.5">
                      {line.speaker && (
                        <span className={`text-[10px] font-bold uppercase ${isMale ? 'text-[#1D4ED8]' : 'text-[#B91C1C]'}`}>
                          {isMale ? '👨' : '👩'} {line.speaker}
                        </span>
                      )}
                      <div className="font-hanzi-sans text-lg font-semibold text-[#1C1917]">{line.hanzi}</div>
                      {showPinyin && <div className="font-mono-num text-xs text-[#B91C1C]">{line.pinyin}</div>}
                      {showVi && <div className="text-xs text-[#57534E]">→ {line.vi}</div>}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, 0.6, isMale ? 'cn-male' : 'cn-female')}
                        className="p-1.5 rounded-lg bg-white border border-[#E7E0D3] text-[#57534E] cursor-pointer"
                        title="Đọc chậm"
                      >
                        <Turtle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(line.hanzi, readSpeed, isMale ? 'cn-male' : 'cn-female')}
                        className="p-2 rounded-lg bg-[#FEF2F2] text-[#B91C1C] cursor-pointer"
                        title="Đọc câu này"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Key Words Tap-to-Lookup */}
            <div className="pt-3 border-t border-[#F3EDE2] space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-[#78716C] mr-1">Chạm từ khóa tra nhanh:</span>
                {story.keyWords.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => {
                      setLookupWord(kw);
                      speakChinese(kw, readSpeed);
                    }}
                    className={`px-2.5 py-1 rounded-lg font-hanzi-sans text-sm font-bold border cursor-pointer ${
                      lookupWord === kw ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-[#FAF8F4] border-[#E7E0D3]'
                    }`}
                  >
                    {kw}
                  </button>
                ))}
              </div>
              {lookupEntry && (
                <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-3 text-xs">
                  <strong className="font-hanzi text-base text-[#115E59] mr-1.5">{lookupEntry.hanzi}</strong>
                  <span className="font-mono-num font-bold text-[#B91C1C] mr-1.5">{lookupEntry.pinyin}</span>
                  <span className="text-[#0F766E] font-bold">({lookupEntry.hanViet})</span>: <strong>{lookupEntry.meaning}</strong> — {lookupEntry.tip}
                </div>
              )}
            </div>

            {/* Clean 1-Question Check */}
            <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-4 space-y-2.5">
              <div className="text-xs font-bold text-[#0F766E] uppercase">Kiểm tra hiểu bài</div>
              <p className="text-sm font-bold text-[#1C1917]">{story.question.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {story.question.options.map((opt, idx) => {
                  const isCorrect = idx === story.question.correctIndex;
                  const isPicked = selectedOption === idx;
                  let cls = 'bg-white border-[#E7E0D3] hover:border-[#B91C1C]';
                  if (selectedOption !== null) {
                    if (isCorrect) cls = 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59] font-bold';
                    else if (isPicked) cls = 'bg-[#FEF2F2] border-[#B91C1C] text-[#991B1B]';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <div className={`text-xs font-semibold flex items-center gap-1.5 ${selectedOption === story.question.correctIndex ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}>
                  {selectedOption === story.question.correctIndex ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {story.question.explanation}
                </div>
              )}
            </div>
          </div>

          {/* Compact External Reading Links Strip */}
          <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#57534E] mr-1">Đọc thêm bên ngoài:</span>
            {MULTI_PLATFORM_RESOURCES.map((res) => (
              <a
                key={res.name}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8F4] hover:bg-[#FEF2F2] border border-[#E7E0D3] text-xs font-semibold text-[#1C1917] hover:text-[#B91C1C]"
              >
                {res.platform} <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: SUPER-EASY GUIDED & FREE PARAGRAPH WRITING STUDIO */}
      {subView === 'write' && (
        <div className="space-y-5">
          {/* Guided Mad-Libs Builder for Beginners */}
          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#0F766E]">
                <Sparkles className="w-3.5 h-3.5" /> Cách 1 · Điền 5 Ô Siêu Dễ → Tự Thành Đoạn Văn Chuẩn HSK 1!
              </span>
              <h3 className="text-lg font-bold text-[#1C1917] mt-0.5">
                Tạo Bài Tự Giới Thiệu Của Riêng Bạn Trong 10 Giây
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#57534E] mb-1">Tên (chữ Hán)</label>
                <input
                  value={myName}
                  onChange={(e) => setMyName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-hanzi-sans font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#57534E] mb-1">Tuổi (vd: 二十)</label>
                <input
                  value={myAge}
                  onChange={(e) => setMyAge(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-hanzi-sans font-bold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#57534E] mb-1">Nơi sống</label>
                <select
                  value={myCity}
                  onChange={(e) => setMyCity(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-hanzi-sans font-bold"
                >
                  <option value="胡志明市">胡志明市 (TP.HCM)</option>
                  <option value="河内">河内 (Hà Nội)</option>
                  <option value="越南">越南 (Việt Nam)</option>
                  <option value="北京">北京 (Bắc Kinh)</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#57534E] mb-1">Nghề nghiệp</label>
                <select
                  value={myJob}
                  onChange={(e) => setMyJob(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-hanzi-sans font-bold"
                >
                  <option value="学生">学生 (Sinh viên)</option>
                  <option value="工程师">工程师 (Kỹ sư)</option>
                  <option value="医生">医生 (Bác sĩ)</option>
                  <option value="老师">老师 (Giáo viên)</option>
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-[11px] font-bold text-[#57534E] mb-1">Sở thích</label>
                <select
                  value={myHobby}
                  onChange={(e) => setMyHobby(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-sm font-hanzi-sans font-bold"
                >
                  <option value="喝咖啡和学习汉语">Uống cà phê & học tiếng Trung</option>
                  <option value="看电影和听音乐">Xem phim & nghe nhạc</option>
                  <option value="吃中国菜和旅游">Ăn món Trung & du lịch</option>
                  <option value="在家看书">Ở nhà đọc sách</option>
                </select>
              </div>
            </div>

            {/* Live Generated Result */}
            <div className="bg-[#1C1917] text-[#FAF8F4] rounded-2xl p-5 space-y-2.5">
              <div className="font-hanzi-sans text-lg sm:text-xl font-bold leading-relaxed text-white">
                {guidedHanzi}
              </div>
              <div className="text-xs text-[#D6D3D1]">→ {guidedVi}</div>
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => speakChinese(guidedHanzi, 0.62, 'cn-female')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                >
                  <Turtle className="w-3.5 h-3.5" /> Chậm 0.6x
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(guidedHanzi, 0.95, 'cn-male')}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#B91C1C] hover:bg-[#DC2626] text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe Nam Bắc Kinh
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(guidedHanzi, 0.95, 'tw-female')}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe Nữ Đài Loan
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(guidedHanzi, 1.25, 'cn-female')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" /> Nhanh 1.25x
                </button>
              </div>
            </div>
          </div>

          {/* Free-Form Paragraph Editor with 3 Clean Templates */}
          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#1C1917]">
                Cách 2 · Tự Chỉnh Sửa & Nghe Đọc Lại Đoạn Văn Của Bạn
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Gia đình', text: '我家有四口人：爸爸、妈妈、姐姐和我。爸爸在医院工作，妈妈很会做饭，我们都很爱家。' },
                  { label: 'Một ngày', text: '我早上七点起床，八点上班。中午我和同事在饭馆吃米饭，晚上回家看书、学汉语。' },
                  { label: 'Cuối tuần', text: '今天天气很好，不冷也不热。下午我想和朋友坐出租车去商店买东西，然后一起看电影！' },
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => setCustomDraft(tpl.text)}
                    className="px-2.5 py-1 rounded-lg bg-[#FAF8F4] border border-[#E7E0D3] hover:border-[#B91C1C] text-xs font-semibold cursor-pointer"
                  >
                    Mẫu: {tpl.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              value={customDraft}
              onChange={(e) => setCustomDraft(e.target.value)}
              rows={3}
              className="w-full p-4 rounded-2xl bg-[#FAF8F4] border border-[#E7E0D3] focus:outline-none focus:border-[#B91C1C] focus:bg-white font-hanzi-sans text-base text-[#1C1917]"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => speakChinese(customDraft, 0.62, 'cn-female')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E7E0D3] text-xs font-bold cursor-pointer"
              >
                <Turtle className="w-3.5 h-3.5" /> Đọc chậm
              </button>
              <button
                type="button"
                onClick={() => speakChinese(customDraft, 0.95, 'cn-male')}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#B91C1C] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Nghe máy đọc lại đoạn bạn viết
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
