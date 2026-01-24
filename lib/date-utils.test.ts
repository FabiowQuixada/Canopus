import { describe, it, expect } from 'vitest';
import { formatDate, convertToDisplayFormat, convertToISOFormat, isValidDate } from './date-utils';

describe('formatDate', () => {
	it('returns empty string for empty input', () => {
		expect(formatDate('')).toBe('');
	});

	it('formats two digits as day', () => {
		expect(formatDate('23')).toBe('23');
	});

	it('formats three digits as dd/M', () => {
		expect(formatDate('230')).toBe('23/0');
	});

	it('formats four digits as dd/MM', () => {
		expect(formatDate('2301')).toBe('23/01');
	});

	it('formats five digits as dd/MM/y', () => {
		expect(formatDate('23012')).toBe('23/01/2');
	});

	it('formats eight digits as dd/MM/yyyy', () => {
		expect(formatDate('23012026')).toBe('23/01/2026');
	});

	it('removes non-digit characters', () => {
		expect(formatDate('2-3/0-1/2-0-2-6')).toBe('23/01/2026');
	});

	it('ignores extra digits beyond 8', () => {
		expect(formatDate('230120261234')).toBe('23/01/2026');
	});
});

describe('convertToDisplayFormat', () => {
	it('returns empty string for empty input', () => {
		expect(convertToDisplayFormat('')).toBe('');
	});

	it('converts valid ISO date to dd/MM/yyyy', () => {
		expect(convertToDisplayFormat('2026-01-03')).toBe('03/01/2026');
	});
});

describe('convertToISOFormat', () => {
	it('returns empty string for empty input', () => {
		expect(convertToISOFormat('')).toBe('');
	});

	it('converts valid dd/MM/yyyy to ISO', () => {
		expect(convertToISOFormat('23/01/2026')).toBe('2026-01-23');
	});

  it('returns empty string for invalid format', () => {
		expect(convertToISOFormat('2026-01-23')).toBe('');
	});

	it('returns empty string for invalid day', () => {
		expect(convertToISOFormat('32/01/2026')).toBe('');
	});

	it('returns empty string for invalid month', () => {
		expect(convertToISOFormat('23/13/2026')).toBe('');
	});

	it('returns empty string for invalid year (3 digits)', () => {
		expect(convertToISOFormat('23/01/202')).toBe('');
	});
});

describe('isValidDate', () => {
	it('returns true for valid dates', () => {
		expect(isValidDate(new Date('2026-01-24'))).toBe(true);
		expect(isValidDate(new Date('2024-02-29'))).toBe(true);
		expect(isValidDate(new Date(0))).toBe(true); // epoch
	});

	it('returns false for invalid dates', () => {
    expect(isValidDate(new Date('invalid'))).toBe(false);
  })
  
  it('converts invalid date to a valid date: 2026-03-01', () => {
		expect(isValidDate(new Date('2026-02-30'))).toBe(true);
	});
});