import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download } from 'lucide-react';
import Seo from '@/components/seo/Seo.jsx';
import { Container, Section, Eyebrow } from '@/components/ui/Layout.jsx';
import Button from '@/components/ui/Button.jsx';
import { contractorCosts } from '@/utils/contractorCosts.js';

const example = { spend: '1200', leads: '24', estimates: '12', jobs: '4' };
const fields = [
  ['spend', 'Marketing spend (USD)'],
  ['leads', 'Unique inquiries'],
  ['estimates', 'Estimates sent'],
  ['jobs', 'Jobs booked'],
];
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });

export default function ContractorCalculatorPage() {
  const [values, setValues] = useState(example);
  const result = contractorCosts(values);
  const results = [
    ['Cost per booked job', result.perJob, usd],
    ['Cost per lead', result.perLead, usd],
    ['Cost per estimate', result.perEstimate, usd],
    ['Inquiries that booked', result.bookingRate, percent],
  ];

  return (
    <>
      <Seo
        title="Contractor Lead Cost Calculator"
        absoluteTitle="Contractor Lead Cost Calculator | Cost per Job | MetlifeDM"
        description="Compare contractor marketing costs per lead, estimate and booked job. Use your own numbers or try a remodeling example and download the free worksheet."
      />
      <Section spacing="md">
        <Container>
          <Eyebrow>Free tool for contractors</Eyebrow>
          <h1 className="text-display-lg mt-5 text-balance">Contractor lead cost calculator</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">
            Which ad brought in the jobs your crew actually booked? Pick one lead source and one month.
            Follow those inquiries through to signed work, even if a homeowner said yes a few weeks later.
          </p>
          <div className="mt-10 grid border border-hairline lg:grid-cols-2">
            <div className="bg-ivory-soft p-6 md:p-10">
              <h2 className="text-display-sm">Your numbers</h2>
              <p className="mt-3 text-sm leading-relaxed">Start with the sample or replace it with your totals. Count each project once at each stage. The calculation runs in your browser.</p>
              <div className="grid sm:grid-cols-2 gap-5 mt-7">
                {fields.map(([key, label]) => (
                  <label key={key} className="text-sm font-medium min-w-0">
                    {label}
                    <input
                      type="text"
                      inputMode={key === 'spend' ? 'decimal' : 'numeric'}
                      autoComplete="off"
                      maxLength={key === 'spend' ? 12 : 9}
                      className="mt-2 w-full border border-slate/60 bg-ivory px-3 py-3 text-xl tabular-nums focus:outline-ultra"
                      value={values[key]}
                      onChange={event => setValues({ ...values, [key]: event.target.value })}
                    />
                  </label>
                ))}
              </div>
              <button type="button" className="mt-6 text-ultra underline underline-offset-4" onClick={() => setValues(example)}>Restore sample numbers</button>
              <noscript><p>Enable JavaScript to recalculate or use the worksheet below.</p></noscript>
            </div>
            <div className="bg-ink text-ivory p-6 md:p-10 min-w-0" aria-live="polite" aria-atomic="true">
              <h2 className="text-display-sm">What you spent to win work</h2>
              {result.error ? <p className="mt-6">{result.error}</p> : (
                <dl className="mt-6 divide-y divide-ivory/20">
                  {results.map(([label, value, format]) => (
                    <div className="py-4 flex flex-wrap justify-between gap-2 items-baseline" key={label}>
                      <dt className="text-ivory/80">{label}</dt>
                      <dd className="font-medium text-xl tabular-nums break-all">{value === null ? 'No data' : format.format(value)}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {!result.error && result.perJob === null && <p className="text-sm mt-3">You need at least one booking to calculate a cost per job.</p>}
            </div>
          </div>
          <a className="inline-flex items-center gap-2 mt-6 text-ultra underline underline-offset-4" href="/contractor-lead-worksheet.csv" download>
            <Download className="shrink-0" size={18} /> Download the two-source comparison worksheet (CSV)
          </a>
        </Container>
      </Section>
      <Section tone="ivorySoft" spacing="md">
        <Container className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-5 leading-relaxed">
            <Eyebrow>Remodeling example</Eyebrow>
            <h2 className="text-display-md">When the $50 lead costs less than the $30 lead</h2>
            <p>Suppose a remodeler spends $1,200 on search ads. Of 24 kitchen inquiries, 12 receive estimates and four sign. Divide $1,200 by 24 for a $50 lead. Divide the same spend by four for a $300 booked job.</p>
            <p>A directory brings in 40 inquiries for the same $1,200. Eight get estimates and two sign. That’s $30 per lead but $600 per booked job. These examples illustrate the math. Your costs will depend on the trade, market and jobs you accept.</p>
            <p>Use columns A through G in the worksheet to replace the examples. Open it in a spreadsheet that supports formulas. Compare similar jobs and include the same costs for each source. A kitchen addition and a cabinet repair can have very different margins.</p>
          </div>
          <div className="space-y-5 leading-relaxed">
            <Eyebrow>Before you change the budget</Eyebrow>
            <h2 className="text-display-md">Where did the next job fall through?</h2>
            <p><strong>Few estimates?</strong> Look at the calls you declined. If most were outside your service area, check your ad locations and the towns listed on your website. If callers wanted repairs you don’t offer, show the scope of a typical project beside the estimate button.</p>
            <p><strong>Plenty of open bids?</strong> Give customers time to decide. Separate pending estimates from declined ones and revisit the same group after your usual sales cycle. Check the gross profit on signed work before spending more.</p>
            <p>For help tracing inquiries to the right service page, explore our <Link to="/industries/construction" className="text-ultra underline">digital marketing services for construction companies</Link>.</p>
            <Button to="/consultation">Discuss your lead sources <ArrowUpRight size={16} /></Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
