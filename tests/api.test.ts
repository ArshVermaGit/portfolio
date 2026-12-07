import { describe, expect, it } from 'vitest';
import app, { calculateStreaks } from '../api/index.js';

describe('API server and streak helpers', () => {
  it('exports the Express app instance', () => {
    expect(app).toBeDefined();
    expect(typeof app).toBe('function');
  });

  it('calculates totalActiveDays and currentStreak accurately', () => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0];
    const threeDaysAgo = new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0];

    const weeks = [
      {
        contributionDays: [
          { date: threeDaysAgo, contributionCount: 0 },
          { date: twoDaysAgo, contributionCount: 2 },
          { date: yesterday, contributionCount: 4 },
          { date: today, contributionCount: 1 },
        ],
      },
    ];

    expect(calculateStreaks(weeks)).toEqual({
      currentStreak: 3,
      totalActiveDays: 3,
    });
  });

  it('returns zero streak and zero active days for empty weeks', () => {
    expect(calculateStreaks([])).toEqual({
      currentStreak: 0,
      totalActiveDays: 0,
    });
  });
});
