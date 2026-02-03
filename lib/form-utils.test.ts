import { describe, it, expect } from 'vitest';
import { getFormattedHomePhone, getFormattedCellphone, isValidEmail } from './form-utils';

describe('getFormattedHomePhone', () => {
	it('formats 10-digit phone number as (XX) XXXX-XXXX', () => {
		expect(getFormattedHomePhone('1234567890')).toBe('(12) 3456-7890');
	});

	it('handles partial input with 3 digits', () => {
		expect(getFormattedHomePhone('123')).toBe('(12) 3');
	});

	it('handles partial input with 6 digits', () => {
		expect(getFormattedHomePhone('123456')).toBe('(12) 3456');
	});

	it('handles partial input with 7 digits', () => {
		expect(getFormattedHomePhone('1234567')).toBe('(12) 3456-7');
	});

	it('removes non-numeric characters', () => {
		expect(getFormattedHomePhone('(12) 3456-7890')).toBe('(12) 3456-7890');
	});

	it('removes non-numeric characters from mixed input', () => {
		expect(getFormattedHomePhone('12abc34def567890')).toBe('(12) 3456-7890');
	});

	it('limits to 10 digits', () => {
		expect(getFormattedHomePhone('12345678901234')).toBe('(12) 3456-7890');
	});

	it('handles empty string', () => {
		expect(getFormattedHomePhone('')).toBe('');
	});

	it('handles single digit', () => {
		expect(getFormattedHomePhone('1')).toBe('1');
	});

	it('handles only non-numeric characters', () => {
		expect(getFormattedHomePhone('abc-def')).toBe('');
	});

	it('preserves formatting when input is already formatted', () => {
		expect(getFormattedHomePhone('(11) 9876-5432')).toBe('(11) 9876-5432');
	});
});

describe('getFormattedCellphone', () => {
	it('formats 11-digit cellphone number as (XX) 9 XXXX-XXXX', () => {
		expect(getFormattedCellphone('11987654321')).toBe('(11) 9 8765-4321');
	});

	it('handles partial input with 3 digits (area code + 9)', () => {
		expect(getFormattedCellphone('129')).toBe('(12) 9');
	});

	it('handles partial input with 4 digits', () => {
		expect(getFormattedCellphone('1298')).toBe('(12) 9 8');
	});

	it('handles partial input with 7 digits', () => {
		expect(getFormattedCellphone('1298765')).toBe('(12) 9 8765');
	});

	it('handles partial input with 8 digits', () => {
		expect(getFormattedCellphone('12987654')).toBe('(12) 9 8765-4');
	});

	it('handles partial input with 10 digits', () => {
		expect(getFormattedCellphone('1298765432')).toBe('(12) 9 8765-432');
	});

	it('formats complete 11-digit cellphone', () => {
		expect(getFormattedCellphone('21987654321')).toBe('(21) 9 8765-4321');
	});

	it('removes non-numeric characters', () => {
		expect(getFormattedCellphone('(11) 9 8765-4321')).toBe('(11) 9 8765-4321');
	});

	it('removes non-numeric characters from mixed input', () => {
		expect(getFormattedCellphone('11abc98def7654321')).toBe('(11) 9 8765-4321');
	});

	it('limits to 11 digits', () => {
		expect(getFormattedCellphone('119876543219999')).toBe('(11) 9 8765-4321');
	});

	it('handles empty string', () => {
		expect(getFormattedCellphone('')).toBe('');
	});

	it('handles single digit', () => {
		expect(getFormattedCellphone('1')).toBe('1');
	});

	it('handles only non-numeric characters', () => {
		expect(getFormattedCellphone('abc-def')).toBe('');
	});

	it('preserves formatting when input is already formatted', () => {
		expect(getFormattedCellphone('(85) 9 1234-5678')).toBe('(85) 9 1234-5678');
	});

	it('formats with spaces and special characters', () => {
		expect(getFormattedCellphone('85 9 1234 5678')).toBe('(85) 9 1234-5678');
	});

	it('adds space after 9 for cellphone', () => {
		expect(getFormattedCellphone('11987654321')).toContain('9 8765');
	});

	it('includes hyphen before last 4 digits', () => {
		expect(getFormattedCellphone('11987654321')).toContain('-4321');
	});
});

describe('isValidEmail', () => {
	it('accepts valid email addresses', () => {
		expect(isValidEmail('user@example.com')).toBe(true);
		expect(isValidEmail('first.last+tag@sub.domain.co')).toBe(true);
	});

	it('rejects missing @ or domain parts', () => {
		expect(isValidEmail('userexample.com')).toBe(false);
		expect(isValidEmail('user@')).toBe(false);
		expect(isValidEmail('@example.com')).toBe(false);
	});

	it('rejects whitespace in email', () => {
		expect(isValidEmail('user name@example.com')).toBe(false);
		expect(isValidEmail('user@example .com')).toBe(false);
	});

	it('rejects missing top-level domain', () => {
		expect(isValidEmail('user@example')).toBe(false);
	});
});
