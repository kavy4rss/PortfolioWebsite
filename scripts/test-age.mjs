import assert from 'node:assert/strict';
import { calculateAgeInKolkata } from './lib/age.mjs';

// Use a synthetic test date (NOT the user's real birth year) with month=08, day=14
const SYNTHETIC_BIRTH_DATE = '2000-08-14';

// Day before birthday (IST: 2026-08-13 23:59:59) -> UTC: 2026-08-13T18:29:59Z
assert.equal(
  calculateAgeInKolkata(SYNTHETIC_BIRTH_DATE, new Date('2026-08-13T18:29:59Z')),
  25,
  'Day before birthday in IST should still be 25'
);

// Exact start of birthday in IST (2026-08-14 00:00:00 IST) -> UTC: 2026-08-13T18:30:00Z
assert.equal(
  calculateAgeInKolkata(SYNTHETIC_BIRTH_DATE, new Date('2026-08-13T18:30:00Z')),
  26,
  'Midnight IST on birthday should increment age to 26'
);

// Midday on birthday in IST (2026-08-14 12:00:00 IST)
assert.equal(
  calculateAgeInKolkata(SYNTHETIC_BIRTH_DATE, new Date('2026-08-14T06:30:00Z')),
  26,
  'Midday on birthday in IST should be 26'
);

// Day after birthday in IST (2026-08-15 00:05:00 IST)
assert.equal(
  calculateAgeInKolkata(SYNTHETIC_BIRTH_DATE, new Date('2026-08-14T18:35:00Z')),
  26,
  'Day after birthday in IST should remain 26'
);

// New Year's Day (must NOT increment age on 1 January)
assert.equal(
  calculateAgeInKolkata(SYNTHETIC_BIRTH_DATE, new Date('2026-01-01T00:00:00Z')),
  25,
  'Age must NOT increase on 1 January'
);

// Missing / invalid env var handling
assert.equal(calculateAgeInKolkata(undefined), null, 'Missing BIRTH_DATE returns null');
assert.equal(calculateAgeInKolkata(''), null, 'Empty BIRTH_DATE returns null');
assert.equal(calculateAgeInKolkata('not-a-date'), null, 'Invalid format returns null');
assert.equal(calculateAgeInKolkata('2000-02-30'), null, 'Invalid calendar date returns null');

console.log('All Asia/Kolkata age calculation tests passed (day before, birthday IST midnight, day after, Jan 1, invalid/missing).');
