import { stringsFor } from './i18n/strings';

import { streakLine } from './streakLine';

const de = stringsFor('de');
const en = stringsFor('en');

describe('streak line', () => {
  it('explains how the streak starts before anything was done', () => {
    expect(streakLine(de, { weeks: 0, thisWeek: false }, false)).toBe(de.streakFresh);
    expect(streakLine(en, { weeks: 0, thisWeek: false }, false)).toBe(en.streakFresh);
  });

  it('gives a hint instead of «0 weeks» when the streak broke', () => {
    expect(streakLine(de, { weeks: 0, thisWeek: false }, true)).toBe(de.streakNone);
    expect(streakLine(en, { weeks: 0, thisWeek: false }, true)).toBe(en.streakNone);
  });

  it('counts the weeks and says whether this week is done', () => {
    expect(streakLine(de, { weeks: 1, thisWeek: true }, true)).toBe('1 Woche in Folge · diese Woche geschafft');
    expect(streakLine(de, { weeks: 3, thisWeek: false }, true)).toBe('3 Wochen in Folge · diese Woche noch offen');
    expect(streakLine(en, { weeks: 2, thisWeek: true }, true)).toBe('2 weeks in a row · this week done');
  });
});
