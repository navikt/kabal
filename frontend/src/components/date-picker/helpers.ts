/**
 * Expands a two-digit year to the latest year ending in those digits that is not after `toDate`.
 * E.g. `27` becomes 2027 when `toDate` is in 2027, and 1927 when `toDate` is in 2026.
 */
export const getFullYear = (year: string, toDate: Date): string => {
  if (!TWO_DIGITS_REGEX.test(year)) {
    return year;
  }

  const toYear = toDate.getFullYear();
  const fullYear = toYear - (toYear % 100) + Number.parseInt(year, 10);

  return (fullYear > toYear ? fullYear - 100 : fullYear).toString(10);
};

const TWO_DIGITS_REGEX = /^\d{2}$/;

export const isDateParts = (parts: string[]): parts is [string, string, string] => parts.length === 3;

export const isFourChars = (parts: string[]): parts is [string, string, string, string] => parts.length === 4;
export const isSixChars = (parts: string[]): parts is [string, string, string, string, string, string] =>
  parts.length === 6;
export const isEightChars = (
  parts: string[],
): parts is [string, string, string, string, string, string, string, string] => parts.length === 8;
