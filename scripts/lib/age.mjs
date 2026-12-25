/**
 * Pure age calculator evaluated strictly in the Asia/Kolkata timezone.
 * Reads YYYY-MM-DD strings only; never logs or prints the birth date.
 */

export function parseBirthDate(birthDateStr) {
  if (typeof birthDateStr !== 'string') return null;
  const match = birthDateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  // Validate calendar date (e.g. reject 2005-02-30)
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function getKolkataToday(nowDate = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(nowDate);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
  };
}

/**
 * Computes age in full years using Asia/Kolkata calendar date.
 * Returns null if birthDateStr is missing, invalid, or in the future.
 */
export function calculateAgeInKolkata(birthDateStr, nowDate = new Date()) {
  const birth = parseBirthDate(birthDateStr);
  if (!birth) return null;

  const today = getKolkataToday(nowDate);
  let age = today.year - birth.year;

  if (
    today.month < birth.month ||
    (today.month === birth.month && today.day < birth.day)
  ) {
    age -= 1;
  }

  return age >= 0 ? age : null;
}
