import React from 'react';
import { Volume2, PenTool } from 'lucide-react';
import { speakChinese } from '../utils/speech';

interface PictogramStory {
  char: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  formula: string;
  story: string;
  svg: React.ReactNode;
}

const PICTOGRAMS: PictogramStory[] = [
  {
    char: '人',
    pinyin: 'rén',
    hanViet: 'NHÂN',
    meaning: 'Người',
    formula: 'Tượng hình 2 chân bước đi',
    story: 'Nhìn nghiêng một người đang bước đi bằng hai chân vững chãi.',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="42" cy="18" r="7" fill="#B91C1C" opacity="0.18" />
        <path d="M42 18 Q40 44 22 66" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M38 38 Q48 52 60 66" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    char: '日',
    pinyin: 'rì',
    hanViet: 'NHẬT',
    meaning: 'Mặt trời / Ngày',
    formula: 'Mặt trời tròn → Vuông hóa',
    story: 'Vòng tròn mặt trời có điểm sáng ở giữa, viết bằng bút lông dần vuông lại thành chữ 日.',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="40" r="24" fill="#F59E0B" opacity="0.2" stroke="#D97706" strokeWidth="3" />
        <line x1="24" y1="40" x2="56" y2="40" stroke="#B45309" strokeWidth="4" strokeLinecap="round" />
        <circle cx="40" cy="40" r="3" fill="#B91C1C" />
      </svg>
    ),
  },
  {
    char: '月',
    pinyin: 'yuè',
    hanViet: 'NGUYỆT',
    meaning: 'Mặt trăng / Tháng',
    formula: 'Vầng trăng khuyết',
    story: 'Hình trăng lưỡi liềm trên bầu trời đêm kèm hai dải mây ngang.',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <path d="M46 14 A26 26 0 1 0 58 60 A20 20 0 1 1 46 14 Z" fill="#0F766E" opacity="0.25" stroke="#0F766E" strokeWidth="3" />
        <line x1="30" y1="34" x2="46" y2="34" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
        <line x1="28" y1="46" x2="46" y2="46" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    char: '明',
    pinyin: 'míng',
    hanViet: 'MINH',
    meaning: 'Sáng / Ngày mai',
    formula: '日 (Mặt trời) + 月 (Mặt trăng)',
    story: 'Mặt trời ban ngày cộng với mặt trăng ban đêm → chiếu sáng rực rỡ, mở ra ngày mai!',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="26" cy="40" r="14" fill="#F59E0B" opacity="0.3" stroke="#D97706" strokeWidth="3" />
        <path d="M56 22 A18 18 0 1 0 64 56 A14 14 0 1 1 56 22 Z" fill="#0F766E" opacity="0.3" stroke="#0F766E" strokeWidth="3" />
      </svg>
    ),
  },
  {
    char: '木',
    pinyin: 'mù',
    hanViet: 'MỘC',
    meaning: 'Cây / Gỗ',
    formula: 'Thân + Cành + Rễ cây',
    story: 'Một nét sổ làm thân, nét ngang làm cành lá, hai nét phẩy mác tỏa ra làm bộ rễ.',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="40" cy="24" r="16" fill="#15803D" opacity="0.18" />
        <line x1="40" y1="14" x2="40" y2="68" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
        <line x1="18" y1="34" x2="62" y2="34" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 36 L20 62 M40 36 L60 62" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    char: '水',
    pinyin: 'shuǐ',
    hanViet: 'THỦY',
    meaning: 'Nước',
    formula: 'Dòng suối chảy & tia nước',
    story: 'Dòng nước chính chảy ở giữa cùng các gợn sóng bắn sang hai bên.',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <path d="M40 12 Q38 40 40 68" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M18 32 Q28 40 20 58" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M62 32 Q52 40 60 58" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
      </svg>
    ),
  },
  {
    char: '好',
    pinyin: 'hǎo',
    hanViet: 'HẢO',
    meaning: 'Tốt / Đẹp / Khỏe',
    formula: '女 (Mẹ/Vợ) + 子 (Con nhỏ)',
    story: 'Người mẹ ôm đứa con nhỏ trong lòng — hình ảnh hạnh phúc nhất thời xưa → TỐT ĐẸP!',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <circle cx="28" cy="24" r="9" fill="#B91C1C" opacity="0.22" />
        <path d="M28 34 L20 62 M28 34 L36 62" stroke="#B91C1C" strokeWidth="4" strokeLinecap="round" />
        <circle cx="54" cy="30" r="7" fill="#0F766E" opacity="0.25" />
        <path d="M54 38 L54 62 M45 46 L63 46" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    char: '坐',
    pinyin: 'zuò',
    hanViet: 'TỌA',
    meaning: 'Ngồi',
    formula: '人 + 人 (2 người) trên 土 (Đất)',
    story: 'Hai người ngồi trò chuyện trên gò đất (土) — nhìn 1 lần nhớ cả đời!',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <path d="M26 20 L20 44 M26 30 L32 44" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M54 20 L48 44 M54 30 L60 44" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="40" y1="16" x2="40" y2="62" stroke="#B45309" strokeWidth="4.5" strokeLinecap="round" />
        <line x1="16" y1="62" x2="64" y2="62" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    char: '看',
    pinyin: 'kàn',
    hanViet: 'KHÁN',
    meaning: 'Nhìn / Xem',
    formula: '手 (Bàn tay) trên 目 (Con mắt)',
    story: 'Đưa bàn tay lên che nắng trên trán để nheo mắt nhìn ra xa!',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <path d="M22 22 L58 18 M20 32 L60 28" stroke="#B91C1C" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="40" cy="54" rx="18" ry="11" fill="#0F766E" opacity="0.18" stroke="#1C1917" strokeWidth="3.5" />
        <circle cx="40" cy="54" r="5" fill="#1C1917" />
      </svg>
    ),
  },
  {
    char: '家',
    pinyin: 'jiā',
    hanViet: 'GIA',
    meaning: 'Nhà / Gia đình',
    formula: '宀 (Mái nhà) + 豕 (Con lợn)',
    story: 'Thời nông nghiệp cổ đại, dưới mái nhà có nuôi lợn thì mới là tổ ấm đầy đủ ấm no!',
    svg: (
      <svg viewBox="0 0 80 80" className="w-16 h-16">
        <path d="M14 34 L40 14 L66 34" stroke="#B91C1C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="24" y="38" width="32" height="24" rx="8" fill="#B45309" opacity="0.2" stroke="#78350F" strokeWidth="3" />
        <circle cx="34" cy="48" r="2.5" fill="#78350F" />
        <circle cx="46" cy="48" r="2.5" fill="#78350F" />
      </svg>
    ),
  },
];

interface Props {
  onPracticeChar: (char: string) => void;
}

export const PictogramGallery: React.FC<Props> = ({ onPracticeChar }) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
            Trực quan hóa chữ Hán · 象形记忆
          </span>
          <h3 className="text-lg font-bold text-[#1C1917] mt-0.5">
            Học chữ qua Hình ảnh & Câu chuyện Chiết tự
          </h3>
          <p className="text-sm text-[#57534E]">
            Chữ Hán không phải là những nét vẽ ngẫu nhiên — hãy nhìn bức tranh ẩn giấu bên trong từng chữ để nhớ vĩnh viễn!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PICTOGRAMS.map((item) => (
          <div
            key={item.char}
            className="group bg-white border border-[#E7E0D3] rounded-xl p-4 hover:border-[#B91C1C]/40 hover:shadow-sm transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="bg-[#FAF8F4] rounded-lg p-1.5 border border-[#EFE9DD] flex items-center justify-center">
                  {item.svg}
                </div>
                <div className="text-right">
                  <div className="font-hanzi text-4xl font-bold text-[#1C1917] leading-none">
                    {item.char}
                  </div>
                  <div className="font-mono-num text-xs text-[#B91C1C] font-semibold mt-1">
                    {item.pinyin}
                  </div>
                  <div className="text-[11px] font-semibold text-[#57534E]">{item.hanViet}</div>
                </div>
              </div>

              <div className="text-sm font-bold text-[#1C1917] mt-2">{item.meaning}</div>
              <div className="text-xs font-medium text-[#0F766E] bg-[#F0FDFA] border border-[#CCFBF1] rounded-md px-2 py-1 mt-1.5">
                {item.formula}
              </div>
              <p className="text-xs text-[#57534E] mt-2 leading-relaxed">{item.story}</p>
            </div>

            <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-[#F3EDE2]">
              <button
                type="button"
                onClick={() => speakChinese(item.char, 0.8)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-lg bg-[#FAF8F4] hover:bg-[#F3EDE2] text-[#1C1917] transition-colors cursor-pointer"
                title="Nghe phát âm"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#B91C1C]" />
                Nghe
              </button>
              <button
                type="button"
                onClick={() => onPracticeChar(item.char)}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-medium rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#B91C1C] transition-colors cursor-pointer"
                title="Tập viết chữ này"
              >
                <PenTool className="w-3.5 h-3.5" />
                Tập viết
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
