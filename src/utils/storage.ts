import { SRSRecord, UserProgress } from '../types';

const STORAGE_KEY = 'macthu_hsk1_progress_v1';

const todayStr = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_PROGRESS: UserProgress = {
  mastery: {},
  srs: {},
  grammarDone: [],
  writtenChars: [],
  readingsDone: [],
  lessonsDone: [],
  quizHighScore: 0,
  streakDays: 1,
  lastStudyDate: todayStr(),
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, lastStudyDate: todayStr() };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = todayStr();
    let streak = parsed.streakDays ?? 1;
    const last = parsed.lastStudyDate ?? today;

    if (last !== today) {
      const diffMs = new Date(today).getTime() - new Date(last).getTime();
      const diffDays = Math.round(diffMs / 86400000);
      if (diffDays === 1) streak += 1;
      else if (diffDays > 1) streak = 1;
    }

    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      streakDays: streak,
      lastStudyDate: today,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, lastStudyDate: todayStr() };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

// SM-2 lightweight scheduler: rating 1 (Quên), 2 (Khó), 3 (Tốt), 4 (Dễ)
export function computeNextSRS(prev: SRSRecord | undefined, rating: 1 | 2 | 3 | 4): SRSRecord {
  const now = Date.now();
  const DAY = 86400000;
  if (!prev) {
    if (rating === 1) return { interval: 0, ease: 2.3, repetitions: 0, nextReview: now + 10 * 60000 };
    if (rating === 2) return { interval: 1, ease: 2.36, repetitions: 1, nextReview: now + DAY };
    if (rating === 3) return { interval: 2, ease: 2.5, repetitions: 1, nextReview: now + 2 * DAY };
    return { interval: 4, ease: 2.6, repetitions: 2, nextReview: now + 4 * DAY };
  }

  let ease = prev.ease + (0.1 - (4 - rating) * (0.08 + (4 - rating) * 0.02));
  if (ease < 1.3) ease = 1.3;

  if (rating === 1) {
    return { interval: 0, ease, repetitions: 0, nextReview: now + 10 * 60000 };
  }

  const reps = prev.repetitions + 1;
  let interval = 1;
  if (reps === 1) interval = 1;
  else if (reps === 2) interval = rating === 2 ? 2 : 4;
  else interval = Math.round(prev.interval * ease * (rating === 2 ? 0.8 : rating === 4 ? 1.25 : 1));

  return {
    interval,
    ease,
    repetitions: reps,
    nextReview: now + interval * DAY,
  };
}
