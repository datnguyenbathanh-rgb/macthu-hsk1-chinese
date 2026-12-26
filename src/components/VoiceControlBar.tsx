import React, { useEffect, useState } from 'react';
import { Volume2, Gauge, Globe, Sparkles } from 'lucide-react';
import {
  getActiveSpeed,
  getActiveVoiceProfile,
  isNeuralEngineReady,
  setActiveSpeed,
  setActiveVoiceProfile,
  speakChinese,
  SPEED_RATES,
  SpeedPreset,
  subscribeVoiceChange,
  VOICE_PROFILES,
  VoiceProfileId,
} from '../utils/speech';

interface Props {
  compact?: boolean;
}

export const VoiceControlBar: React.FC<Props> = ({ compact = false }) => {
  const [profile, setProfile] = useState<VoiceProfileId>(getActiveVoiceProfile());
  const [speed, setSpeed] = useState<SpeedPreset>(getActiveSpeed());
  const [neuralReady, setNeuralReady] = useState<boolean>(isNeuralEngineReady());

  useEffect(() => {
    return subscribeVoiceChange(() => {
      setProfile(getActiveVoiceProfile());
      setSpeed(getActiveSpeed());
      setNeuralReady(isNeuralEngineReady());
    });
  }, []);

  if (compact) {
    return (
      <div className="bg-[#FAF8F4] border border-[#E7E0D3] rounded-xl p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#1C1917]">
          <span className="inline-flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${neuralReady ? 'bg-[#0F766E]' : 'bg-[#D97706]'}`} />
            {neuralReady ? 'Giọng Neural HD' : 'Giọng & Tốc độ'}
          </span>
          <button
            type="button"
            onClick={() => speakChinese('你好！很高兴认识你！')}
            className="text-[#B91C1C] hover:underline inline-flex items-center gap-0.5 cursor-pointer"
            title="Nghe thử giọng người thật đang chọn"
          >
            <Volume2 className="w-3 h-3" /> Thử
          </button>
        </div>

        <select
          value={profile}
          onChange={(e) => {
            const val = e.target.value as VoiceProfileId;
            setActiveVoiceProfile(val);
            speakChinese('你好，很高兴认识你！', undefined, val);
          }}
          className="w-full text-[11px] font-medium bg-white border border-[#E7E0D3] rounded-lg px-2 py-1.5 text-[#1C1917] focus:outline-none focus:border-[#B91C1C] cursor-pointer"
        >
          {VOICE_PROFILES.map((v) => (
            <option key={v.id} value={v.id}>
              {v.gender === 'female' ? '👩' : '👨'} {v.label}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-3 gap-1">
          {(['slow', 'normal', 'fast'] as SpeedPreset[]).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setActiveSpeed(sp)}
              className={`py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                speed === sp
                  ? 'bg-[#1C1917] text-white'
                  : 'bg-white text-[#57534E] border border-[#E7E0D3] hover:bg-[#F3EDE2]'
              }`}
            >
              {sp === 'slow' ? '🐢 Chậm' : sp === 'normal' ? 'Vừa' : '⚡ Nhanh'}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E7E0D3] rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C] inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> Studio 8 Giọng Neural Người Thật Đa Vùng Miền
            </span>
            {neuralReady && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
                <Sparkles className="w-3 h-3" /> Microsoft Neural HD Đang Bật
              </span>
            )}
          </div>
          <p className="text-xs text-[#57534E] mt-0.5">
            Giọng người thật chuẩn phòng thu — tách biệt hoàn toàn Nam / Nữ & 5 vùng miền (Bắc Kinh, Đại Lục, Đài Loan, Đông Bắc, Thiểm Tây, Hồng Kông)! Bấm vào bất kỳ giọng nào để nghe thử ngay.
          </p>
        </div>

        {/* Speed Selector */}
        <div className="inline-flex items-center gap-1 bg-[#FAF8F4] p-1 rounded-xl border border-[#E7E0D3] shrink-0">
          <Gauge className="w-3.5 h-3.5 text-[#57534E] ml-2 mr-1" />
          {(['slow', 'normal', 'fast'] as SpeedPreset[]).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => {
                setActiveSpeed(sp);
                speakChinese('今天天气真好，我们去喝杯奶茶吧！', SPEED_RATES[sp].rate);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                speed === sp
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {SPEED_RATES[sp].short}
            </button>
          ))}
        </div>
      </div>

      {/* 8 Authentic Neural Voice Personas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {VOICE_PROFILES.map((vp) => {
          const active = profile === vp.id;
          return (
            <button
              key={vp.id}
              type="button"
              onClick={() => {
                setActiveVoiceProfile(vp.id);
                speakChinese('你好！很高兴认识你，今天天气很好！', undefined, vp.id);
              }}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                active
                  ? 'bg-[#FEF2F2] border-[#B91C1C] ring-1 ring-[#B91C1C]/30'
                  : 'bg-[#FAF8F4] border-[#E7E0D3] hover:bg-white hover:border-[#B91C1C]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1C1917]">
                  {vp.gender === 'female' ? '👩' : '👨'} {vp.label}
                </span>
                <Volume2 className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-[#B91C1C]' : 'text-[#78716C]'}`} />
              </div>
              <div className="text-[10px] font-bold text-[#0F766E] mt-0.5">{vp.regionTag}</div>
              <p className="text-[11px] text-[#57534E] mt-1 leading-snug">{vp.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
