import { WeekStreak } from '../core/progress/habit';
import { format, Strings } from './i18n/strings';

/**
 * The weekly streak as one short sentence, the same wording on the start page
 * and in the passport. Without any activity yet, a friendly text explains how
 * the streak starts; a broken streak gets a hint instead of «0 weeks».
 */
export function streakLine(strings: Strings, streak: WeekStreak, hasActivity: boolean): string {
  if (!hasActivity) return strings.streakFresh;
  if (streak.weeks === 0) return strings.streakNone;
  const weeks = streak.weeks === 1 ? strings.streakOne : format(strings.streakMany, { weeks: streak.weeks });
  return `${weeks} · ${streak.thisWeek ? strings.streakThisWeekDone : strings.streakThisWeekOpen}`;
}
