export type MasteryStatus = 'new' | 'learning' | 'mastered';

export type VocabCategory =
  | 'Đại từ & Xưng hô'
  | 'Gia đình & Con người'
  | 'Số đếm & Lượng từ'
  | 'Thời gian & Lịch'
  | 'Động từ thiết yếu'
  | 'Tính từ & Trạng thái'
  | 'Địa điểm & Phương hướng'
  | 'Ăn uống & Mua sắm'
  | 'Giao tiếp & Lễ nghi'
  | 'Đồ vật & Học tập'
  | 'Thời tiết & Thiên nhiên'
  | 'Ngữ pháp & Trợ từ';

export type BonusCategory =
  | 'Cụm cửa miệng giao tiếp'
  | 'Lượng từ thực dụng'
  | 'Tiền tệ & Mua bán'
  | 'Ăn uống & Gọi món'
  | 'Công nghệ & Đời sống'
  | 'Gia đình & Nghề nghiệp'
  | 'Thời gian & Lịch trình'
  | 'Giao thông & Hỏi đường'
  | 'Cảm xúc, Sức khỏe & Màu sắc'
  | 'Bẫy dễ nhầm HSK 1';

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  pos: string; // Part of speech (Danh từ, Động từ, etc.)
  category: VocabCategory | BonusCategory;
  isBonus?: boolean;
  example: {
    hanzi: string;
    pinyin: string;
    vi: string;
  };
  tip: string;
}

export interface GrammarExercise {
  type: 'scramble' | 'choice';
  prompt: string;
  tokens?: string[]; // for scramble
  answer: string;
  options?: string[]; // for choice
  explanation: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  track: 'Cấu trúc cơ bản' | 'Câu hỏi & Phủ định' | 'Thời gian & Trợ từ' | 'Trợ động từ & Định ngữ' | 'Số lượng & Dễ nhầm';
  formula: string;
  summary: string;
  explanation: string;
  easySteps?: string[];
  rightWrong?: { wrong: string; right: string; note: string };
  examples: {
    hanzi: string;
    pinyin: string;
    vi: string;
  }[];
  commonMistake: string;
  exercise: GrammarExercise;
}

export interface RadicalItem {
  id: string;
  radical: string;
  variant?: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  strokes: number;
  mnemonic: string;
  examples: { char: string; pinyin: string; meaning: string }[];
}

export interface ReadingDialogue {
  id: string;
  title: string;
  topic: string;
  levelNote: string;
  lines: {
    speaker?: string;
    hanzi: string;
    pinyin: string;
    vi: string;
  }[];
  keyWords: string[];
  question: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface SRSRecord {
  interval: number; // days
  ease: number;
  repetitions: number;
  nextReview: number; // timestamp ms
}

export interface LessonExercise {
  id: string;
  type: 'choice' | 'truefalse' | 'listen' | 'scramble';
  prompt: string;
  audioText?: string;
  sentence?: string;
  tokens?: string[];
  options?: string[];
  answer: string;
  explanation: string;
}

export interface LessonUnit {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  themeTag: string;
  coreVocabIds: string[];
  bonusVocabIds: string[];
  grammarIds: string[];
  memoryFocus: string;
  rightWrongTip: {
    wrong: string;
    right: string;
    explain: string;
  };
  dialogue: {
    speaker: string;
    hanzi: string;
    pinyin: string;
    vi: string;
  }[];
  exercises: LessonExercise[];
}

export interface UserProgress {
  mastery: Record<string, MasteryStatus>;
  srs: Record<string, SRSRecord>;
  grammarDone: string[];
  writtenChars: string[];
  readingsDone: string[];
  lessonsDone: string[];
  quizHighScore: number;
  streakDays: number;
  lastStudyDate: string;
}

export type AppTab =
  | 'dashboard'
  | 'lessons'
  | 'listening'
  | 'vocab'
  | 'bonus'
  | 'grammar'
  | 'hanzi'
  | 'pinyin'
  | 'flashcards'
  | 'reading'
  | 'quiz';
