import { formatDuration, formatTime, formatDate, formatPoints, formatCurrency } from '@/lib/utils/format';

describe('Format Utilities', () => {
  test('formatDuration converts minutes to hours and minutes', () => {
    expect(formatDuration(90)).toBe('1h 30m');
    expect(formatDuration(120)).toBe('2h 0m');
    expect(formatDuration(45)).toBe('0h 45m');
  });

  test('formatPoints adds thousand separators', () => {
    expect(formatPoints(50000)).toBe('50,000');
    expect(formatPoints(1234567)).toBe('1,234,567');
    expect(formatPoints(100)).toBe('100');
  });

  test('formatCurrency formats as USD', () => {
    expect(formatCurrency(1234.56)).toBe('$1,234.56');
    expect(formatCurrency(100)).toBe('$100.00');
  });

  test('formatTime formats date string to time', () => {
    const time = formatTime('2025-01-15T14:30:00');
    expect(time).toBe('14:30');
  });

  test('formatDate formats date string', () => {
    const date = formatDate('2025-01-15T14:30:00');
    expect(date).toBe('Jan 15, 2025');
  });
});
