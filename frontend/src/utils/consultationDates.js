// Work with calendar days in the requested zone. UTC is only used for day
// arithmetic so the browser's own offset and daylight saving cannot shift a date.
export function consultationDates(timeZone, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: 'numeric', day: 'numeric',
  }).formatToParts(now);
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const cursor = new Date(Date.UTC(year, month - 1, day));
  const dates = [];
  while (dates.length < 10) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay() === 0 || cursor.getUTCDay() === 6) continue;
    // The API currently validates the date at UTC midnight.
    if (cursor <= now) continue;
    dates.push(cursor.toISOString().slice(0, 10));
  }
  return dates;
}

export const formatConsultationDate = (date, options = { dateStyle: 'full' }) =>
  new Date(date).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });
