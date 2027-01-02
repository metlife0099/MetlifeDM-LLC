export function contractorCosts({ spend, leads, estimates, jobs }) {
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(spend)) {
    return { error: 'Enter your spend in dollars, including up to two decimal places.' };
  }
  if (![leads, estimates, jobs].every(value => /^\d{1,9}$/.test(value))) {
    return { error: 'Enter a whole number for each count. Use zero if there were none.' };
  }
  const cost = Number(spend);
  const inquiries = Number(leads);
  const quotes = Number(estimates);
  const booked = Number(jobs);
  if (booked > quotes || quotes > inquiries) {
    return { error: 'Count one estimate per inquiry and one booked job per accepted estimate.' };
  }
  return {
    perLead: inquiries ? cost / inquiries : null,
    perEstimate: quotes ? cost / quotes : null,
    perJob: booked ? cost / booked : null,
    bookingRate: inquiries ? booked / inquiries : null,
  };
}
