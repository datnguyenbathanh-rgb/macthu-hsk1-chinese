import React, { useState } from 'react';
import {
  Film,
  Mic,
  Globe,
  Play,
  Pause,
  Square,
  Volume2,
  Turtle,
  Zap,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  PlayCircle,
  ExternalLink,
} from 'lucide-react';
import {
  PAUSE_GUESS_EPISODES,
  REGIONAL_COMPARISONS,
  VIDEO_LISTENING_PLAYLIST,
} from '../data/listeningData';
import { speakChinese, speakDialogueSequence, stopSpeaking } from '../utils/speech';
import { playCorrectSfx, playWrongSfx } from '../utils/sfx';
import { VoiceControlBar } from './VoiceControlBar';
import { RealClipTheater } from './RealClipTheater';

export const ListeningCinema: React.FC = () => {
  // Clean 3-subtab architecture: only 1 focused studio shown at a time (Zero Clutter!)
  const [subMode, setSubMode] = useState<'clips' | 'dialogue' | 'accents'>('clips');

  // Pause-and-Guess Simulator state
  const [epIdx, setEpIdx] = useState(0);
  const [phase, setPhase] = useState<'ready' | 'playing_setup' | 'paused_guess' | 'revealed'>('ready');
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [playRate, setPlayRate] = useState<number>(0.95);
  const [pacingMode, setPacingMode] = useState<'pause' | 'continuous'>('pause');
  const [showClue, setShowClue] = useState(false);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  // Video reference state
  const [videoCat, setVideoCat] = useState<string>('Tất cả');
  const [activeVideoId, setActiveVideoId] = useState<string>(VIDEO_LISTENING_PLAYLIST[0].id);

  const episode = PAUSE_GUESS_EPISODES[epIdx];
  const activeVideo =
    VIDEO_LISTENING_PLAYLIST.find((v) => v.id === activeVideoId) ?? VIDEO_LISTENING_PLAYLIST[0];
  const filteredVideos =
    videoCat === 'Tất cả'
      ? VIDEO_LISTENING_PLAYLIST
      : VIDEO_LISTENING_PLAYLIST.filter((v) => v.category === videoCat);

  const startPauseGuessScene = () => {
    stopSpeaking();
    setPhase('playing_setup');
    setPickedIdx(null);
    setShowClue(false);

    const sequence = [
      ...episode.setupLines.map((l) => ({ text: l.hanzi, profile: l.profile, rate: playRate })),
      { text: episode.mysteryLine.hanzi, profile: episode.mysteryLine.profile, rate: playRate },
    ];

    speakDialogueSequence(
      sequence,
      (idx) => {
        setActiveLineIdx(idx);
        if (idx === episode.setupLines.length) setPhase('paused_guess');
      },
      () => {
        setActiveLineIdx(null);
        setPhase((cur) => (cur === 'revealed' ? 'revealed' : 'paused_guess'));
      },
      pacingMode === 'pause' ? 1200 : 180
    );
  };

  const handleGuess = (idx: number) => {
    if (phase === 'revealed') return;
    setPickedIdx(idx);
    setPhase('revealed');
    if (episode.options[idx].isCorrect) {
      playCorrectSfx();
      setScore((s) => s + 20);
    } else {
      playWrongSfx();
    }
  };

  const selectEpisode = (idx: number) => {
    stopSpeaking();
    setEpIdx(idx);
    setPhase('ready');
    setActiveLineIdx(null);
    setPickedIdx(null);
    setShowClue(false);
  };

  return (
    <div className="space-y-5">
      {/* Clean Single Segmented Top Bar — 3 Focused Studios */}
      <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917] tracking-tight">
            Phòng Luyện Nghe – Nói Thực Tế
          </h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-0.5">
            Chọn 1 chế độ tập trung — giao diện gọn thoáng giống app tiếng Trung chuyên nghiệp.
          </p>
        </div>

        <div className="inline-flex bg-[#FAF8F4] p-1 rounded-xl border border-[#E7E0D3] self-start md:self-auto shrink-0 gap-1">
          {[
            { id: 'clips', label: 'Cắt Cảnh Thật', icon: Film },
            { id: 'dialogue', label: 'Nghe Dừng & 8 Giọng', icon: Mic },
            { id: 'accents', label: 'Vùng Miền & Bài Giảng', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setSubMode(tab.id as typeof subMode);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active ? 'bg-[#B91C1C] text-white shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* MODE 1: 7 REAL CUT MP4 CLIPS (1-STEP-AT-A-TIME APP FLOW) */}
      {subMode === 'clips' && <RealClipTheater />}

      {/* MODE 2: 8 NEURAL HUMAN VOICES + PAUSE-AND-GUESS DIALOGUE SIMULATOR */}
      {subMode === 'dialogue' && (
        <div className="space-y-5">
          <VoiceControlBar />

          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#1C1917]">
                  {PAUSE_GUESS_EPISODES.length} Tình Huống Đối Đáp Nhiều Tình Tiết — Dừng Đoán Câu
                </h3>
                <p className="text-xs text-[#57534E]">
                  Điểm phiên này: <strong className="text-[#B91C1C] font-mono-num">{score}</strong> · Chọn kiểu đọc Ngắt nghỉ từng câu hoặc Nói liên tục như ngoài đời!
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {/* Pacing Mode: Clear Pause vs Continuous Natural Flow */}
                <div className="inline-flex bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => setPacingMode('pause')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      pacingMode === 'pause' ? 'bg-[#0F766E] text-white' : 'text-[#57534E]'
                    }`}
                    title="Dừng nghỉ 1.2 giây sau mỗi câu để kịp hiểu & nhại lại"
                  >
                    ⏸ Ngắt nghỉ từng câu
                  </button>
                  <button
                    type="button"
                    onClick={() => setPacingMode('continuous')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      pacingMode === 'continuous' ? 'bg-[#B91C1C] text-white' : 'text-[#57534E]'
                    }`}
                    title="Hai nhân vật đối đáp liên tục liền mạch không nghỉ"
                  >
                    ▶ Nói liên tục
                  </button>
                </div>

                <div className="inline-flex bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-1">
                  {[
                    { r: 0.62, label: '🐢 0.6x' },
                    { r: 0.95, label: '1.0x' },
                    { r: 1.25, label: '⚡ 1.25x' },
                  ].map((sp) => (
                    <button
                      key={sp.r}
                      type="button"
                      onClick={() => setPlayRate(sp.r)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                        playRate === sp.r ? 'bg-[#1C1917] text-white' : 'text-[#57534E]'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {PAUSE_GUESS_EPISODES.map((ep, i) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => selectEpisode(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                    i === epIdx
                      ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                      : 'bg-[#FAF8F4] text-[#1C1917] border-[#E7E0D3] hover:bg-white'
                  }`}
                >
                  Tập {i + 1}: {ep.title}
                </button>
              ))}
            </div>

            <div className="bg-[#1C1917] text-[#FAF8F4] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div>
                  <span className="text-xs text-[#FCA5A5] font-semibold">{episode.accentLabel}</span>
                  <h4 className="text-base font-bold mt-0.5">{episode.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={startPauseGuessScene}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" /> {phase === 'ready' ? 'Phát đoạn thoại' : 'Nghe lại'}
                  </button>
                  <button
                    type="button"
                    onClick={stopSpeaking}
                    className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    <Square className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {episode.setupLines.map((line, i) => (
                  <div
                    key={i}
                    className={`rounded-xl p-3 border flex items-start justify-between gap-3 ${
                      activeLineIdx === i ? 'bg-white/15 border-[#FCA5A5]' : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-bold text-[#5EEAD4]">{line.speaker}</div>
                      <div className="font-hanzi-sans text-base font-semibold">{line.hanzi}</div>
                      <div className="text-xs text-[#A8A29E]">{line.pinyin} · {line.vi}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(line.hanzi, playRate, line.profile)}
                      className="p-2 rounded-lg bg-white/10 text-white shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <div
                  className={`rounded-xl p-4 border-2 ${
                    phase === 'paused_guess'
                      ? 'bg-[#B91C1C]/20 border-[#F87171]'
                      : phase === 'revealed'
                        ? 'bg-[#0F766E]/25 border-[#5EEAD4]'
                        : 'bg-white/5 border-dashed border-white/25'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FCA5A5]">
                      <Pause className="w-3.5 h-3.5" /> {episode.mysteryLine.speaker} — CÂU BÍ MẬT
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakChinese(episode.mysteryLine.hanzi, 0.62, episode.mysteryLine.profile)}
                        className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold cursor-pointer"
                      >
                        <Turtle className="w-3 h-3 inline mr-1" />Chậm
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(episode.mysteryLine.hanzi, 0.95, episode.mysteryLine.profile)}
                        className="px-2.5 py-1 rounded-lg bg-[#B91C1C] text-[11px] font-bold cursor-pointer"
                      >
                        🔊 Nghe câu này
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(episode.mysteryLine.hanzi, 1.25, episode.mysteryLine.profile)}
                        className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold cursor-pointer"
                      >
                        <Zap className="w-3 h-3 inline mr-1" />Nhanh
                      </button>
                    </div>
                  </div>

                  {phase === 'revealed' ? (
                    <div className="mt-2.5 space-y-0.5">
                      <div className="font-hanzi-sans text-lg font-bold text-white">{episode.mysteryLine.hanzi}</div>
                      <div className="font-mono-num text-xs text-[#5EEAD4]">{episode.mysteryLine.pinyin}</div>
                      <div className="text-xs text-[#FAF8F4]">→ {episode.mysteryLine.vi}</div>
                    </div>
                  ) : (
                    <div className="mt-2.5">
                      <button
                        type="button"
                        onClick={() => setShowClue(!showClue)}
                        className="inline-flex items-center gap-1 text-xs text-[#FDE68A] hover:underline cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" /> {showClue ? episode.mysteryLine.clue : 'Bấm xem gợi ý nhỏ'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {episode.options.map((opt, idx) => {
                  const picked = pickedIdx === idx;
                  let cls = 'bg-white/10 hover:bg-white/20 border-white/15 text-white';
                  if (phase === 'revealed') {
                    if (opt.isCorrect) cls = 'bg-[#0F766E] border-[#5EEAD4] text-white';
                    else if (picked) cls = 'bg-[#B91C1C] border-[#FCA5A5] text-white';
                    else cls = 'bg-white/5 border-white/10 text-white/45';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleGuess(idx)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${cls}`}
                    >
                      <div className="font-hanzi-sans text-sm font-bold">{opt.hanzi}</div>
                      <div className="text-xs opacity-90">{opt.vi}</div>
                    </button>
                  );
                })}
              </div>

              {phase === 'revealed' && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#FDE68A]">
                    {pickedIdx !== null && episode.options[pickedIdx].isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#5EEAD4]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#FCA5A5]" />
                    )}
                    {episode.regionalNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => selectEpisode((epIdx + 1) % PAUSE_GUESS_EPISODES.length)}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#0F766E] text-white font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Tập tiếp →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: BEIJING VS TAIWAN COMPARISON + CURATED VIDEO LECTURES */}
      {subMode === 'accents' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#1C1917]">
              So sánh trực tiếp Bắc Kinh (Nam Yunxi) vs Đài Loan (Nữ HsiaoChen)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {REGIONAL_COMPARISONS.map((cmp) => (
                <div key={cmp.id} className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-2xl p-3.5 space-y-2.5">
                  <div className="text-xs font-bold text-[#1C1917]">{cmp.meaning}</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(cmp.beijing.hanzi, 0.95, 'cn-male')}
                      className="text-left p-2.5 rounded-xl bg-white border border-[#E7E0D3] hover:border-[#B91C1C] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold text-[#B91C1C]">
                        <span>👨 Bắc Kinh</span>
                        <Volume2 className="w-3 h-3" />
                      </div>
                      <div className="font-hanzi text-lg font-bold text-[#1C1917] mt-0.5">{cmp.beijing.hanzi}</div>
                      <div className="font-mono-num text-[11px] text-[#57534E]">{cmp.beijing.pinyin}</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => speakChinese(cmp.taiwan.hanzi, 0.95, 'tw-female')}
                      className="text-left p-2.5 rounded-xl bg-white border border-[#E7E0D3] hover:border-[#0F766E] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold text-[#0F766E]">
                        <span>👩 Đài Loan</span>
                        <Volume2 className="w-3 h-3" />
                      </div>
                      <div className="font-hanzi text-lg font-bold text-[#1C1917] mt-0.5">{cmp.taiwan.hanzi}</div>
                      <div className="font-mono-num text-[11px] text-[#57534E]">{cmp.taiwan.pinyin}</div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E7E0D3] rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-lg font-bold text-[#1C1917] inline-flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-[#B91C1C]" /> Thư Viện 14 Video Bài Giảng, TikTok & Bilibili
              </h3>
              <div className="flex gap-2">
                <a
                  href="https://www.tiktok.com/search?q=h%E1%BB%8Dc%20ti%E1%BA%BFng%20trung%20hsk%201%20giao%20ti%E1%BA%BFp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold"
                >
                  TikTok HSK 1 <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://search.bilibili.com/all?keyword=HSK1%E5%90%AC%E5%8A%9B%E5%AF%B9%E8%AF%9D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#0F766E] text-white text-xs font-bold"
                >
                  Bilibili <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                'Tất cả',
                'Bài giảng Việt (Ngữ pháp/Pinyin)',
                'Từ vựng & Shadowing',
                'Truyện Chậm & Hội thoại',
                'Đa Vùng Miền',
                'Đường phố & Thi thử',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVideoCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    videoCat === cat ? 'bg-[#B91C1C] text-white' : 'bg-[#FAF8F4] text-[#57534E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="aspect-video rounded-2xl overflow-hidden border border-[#E7E0D3] bg-[#1C1917]">
                  <iframe
                    key={activeVideo.embedId}
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${activeVideo.embedId}`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="text-sm font-bold text-[#1C1917]">{activeVideo.title}</div>
                <div className="text-xs text-[#78350F] bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-3">
                  🎯 {activeVideo.pauseTask}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredVideos.map((vid, idx) => {
                  const playing = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      className={`w-full text-left p-2 rounded-xl border flex items-center gap-2.5 cursor-pointer ${
                        playing ? 'bg-[#FEF2F2] border-[#B91C1C]' : 'bg-[#FAF8F4] border-[#E7E0D3] hover:bg-white'
                      }`}
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${vid.embedId}/mqdefault.jpg`}
                        alt={vid.title}
                        className="w-20 h-12 rounded-lg object-cover shrink-0 bg-[#1C1917]"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <div className={`text-xs font-bold line-clamp-2 ${playing ? 'text-[#B91C1C]' : 'text-[#1C1917]'}`}>
                          #{idx + 1} {vid.title}
                        </div>
                        <div className="text-[10px] text-[#78716C]">{vid.channel}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
