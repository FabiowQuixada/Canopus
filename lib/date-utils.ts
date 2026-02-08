// TODO Should be localizable
const DATE_PATTERN = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})$/;

/**
 * Auto-format digits to dd/MM/yyyy even if data is incomplete
 */
export const formatDate = (input: string): string => {
	const digits = input.replace(/\D/g, '');
	
	if (digits.length === 0) return '';
	if (digits.length <= 2) return digits;
	if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
	return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`;
};

/**
 * Converts YYYY-MM-DD to dd/MM/yyyy
*/
export const convertToDisplayFormat = (isoDate: string): string => {
	if (!isoDate) return '';
	const [year, month, day] = isoDate.split('-');
	return `${day}/${month}/${year}`;
};

/**
 * Converts dd/MM/yyyy to yyyy-MM-dd
 */
export const convertToISOFormat = (displayDate: string): string => {
	if (!displayDate) return '';

	const match = displayDate.match(DATE_PATTERN);

	if (!match) return '';

	const [, day, month, year] = match;

	return `${year}-${month}-${day}`;
};

export function isValidDate(date: Date): boolean {
  return date instanceof Date && !isNaN(date.getTime());
}

export const toDate = (display: string): Date | null => {
  const iso = convertToISOFormat(display);
  if (!iso) return null;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
};