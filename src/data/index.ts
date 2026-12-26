import { HSK1_VOCAB_PART1 } from './hsk1VocabPart1';
import { HSK1_VOCAB_PART2 } from './hsk1VocabPart2';
import { BONUS_VOCAB } from './bonusVocab';
import { LESSONS_PART1 } from './lessonsPart1';
import { LESSONS_PART2 } from './lessonsPart2';
import { VocabItem, LessonUnit } from '../types';

export const HSK1_VOCAB: VocabItem[] = [...HSK1_VOCAB_PART1, ...HSK1_VOCAB_PART2];
export const ALL_VOCAB: VocabItem[] = [...HSK1_VOCAB, ...BONUS_VOCAB];
export const ALL_LESSONS: LessonUnit[] = [...LESSONS_PART1, ...LESSONS_PART2];

export { BONUS_VOCAB };
export { GRAMMAR_POINTS } from './grammarData';
export { ESSENTIAL_RADICALS, STROKE_ORDER_RULES } from './radicalsData';
export { PINYIN_INITIALS, PINYIN_FINALS, TONE_INFO, TONE_SANDHI_RULES, TONE_DRILL_SETS } from './pinyinData';
export { READING_DIALOGUES } from './readingData';
export { PAUSE_GUESS_EPISODES, REGIONAL_COMPARISONS, VIDEO_LISTENING_PLAYLIST, REAL_VIDEO_SCENES } from './listeningData';
