import { formatDate, formatDateTime } from './dates'

const instant = new Date('2026-03-29T00:30:00Z')

it.each([
  ['fr', 'Europe/Paris', '29 mars 2026', '29 mars 2026 à 01:30'],
  ['en', 'Europe/Paris', 'March 29th, 2026', 'March 29th, 2026 at 1:30 AM'],
  ['fr', 'America/New_York', '28 mars 2026', '28 mars 2026 à 20:30'],
  ['en', 'America/New_York', 'March 28th, 2026', 'March 28th, 2026 at 8:30 PM'],
] as const)('formats the same instant in %s for %s', (locale, timeZone, date, dateTime) => {
  expect(formatDate(instant, { locale, timeZone })).toBe(date)
  expect(formatDateTime(instant, { locale, timeZone })).toBe(dateTime)
})

it('skips the missing hour when daylight saving time starts in Paris', () => {
  const timestamp = Date.parse('2026-03-29T01:30:00Z')
  expect(formatDateTime(timestamp, { locale: 'fr', timeZone: 'Europe/Paris' })).toBe('29 mars 2026 à 03:30')
})

it('treats a zero timestamp as midnight at the Unix epoch in UTC', () => {
  expect(formatDateTime(0, { locale: 'fr', timeZone: 'UTC' })).toBe('1 janvier 1970 à 00:00')
})

it.each([
  [new Date(NaN), 'UTC'],
  [instant, 'Invalid/Zone'],
] as const)('returns null for %s in %s', (value, timeZone) => {
  expect(formatDate(value, { locale: 'fr', timeZone })).toBeNull()
  expect(formatDateTime(value, { locale: 'en', timeZone })).toBeNull()
})
