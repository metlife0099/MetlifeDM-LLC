import { ArrowDown, ArrowUpRight, ArrowLeft, ChartNoAxesCombined, Compass, Layers, Plus, Target, Search, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Eyebrow, Section } from '@/components/ui/Layout.jsx';
import Button from '@/components/ui/Button.jsx';
import { industryCover, industryWorkflow } from '@/content/industries.js';
import { sanitizeRichText } from '@/utils/sanitizeHtml.js';

const icons = [Compass, Layers, ChartNoAxesCombined, Target, Search, PenTool];

export function IndustryIntro({ industry, heading }) {
  const cover = industryCover(industry);
  const interior = industry.slug === 'interior-design';
  const steps = industryWorkflow(industry);
  const { name, shortDescription, stats } = industry;
  return (
    <>
      <section className="relative bg-ivory text-ink border-t border-hairline">
        <Container>
          <div className="py-10 sm:py-14 lg:py-20 lg:min-h-[34rem] lg:w-1/2 lg:pr-12 xl:pr-16 flex flex-col items-start justify-center">
            <Link to="/industries" className="inline-flex items-center gap-3 text-mono uppercase text-xs tracking-[0.14em] text-ultra hover:underline underline-offset-4">
              <ArrowLeft size={15} /> All industries
            </Link>
            <h1 className={`mt-7 font-display tracking-[-0.045em] leading-[1.02] text-balance [overflow-wrap:anywhere] ${heading ? 'text-[clamp(2.25rem,3.8vw,3.7rem)]' : 'text-[clamp(2.75rem,5.6vw,5.6rem)]'}`}>
              {heading || <>{name} <span className="block text-italic-fraunces text-ultra">marketing.</span></>}
            </h1>
            <p className="mt-6 text-ink/75 leading-relaxed md:text-lg max-w-lg">{shortDescription}</p>
            <div className="flex gap-x-7 gap-y-5 flex-wrap items-center mt-8">
              <Button to={industry.ctaPath || '/consultation'} className="whitespace-normal text-left">
                {industry.ctaLabel || 'Book a consultation'} <ArrowUpRight size={16} className="shrink-0" />
              </Button>
              {(interior || steps.length > 0) && <a href="#workflow" className="inline-flex items-center gap-2 text-sm font-medium hover:text-ultra">
                {interior ? 'Explore services' : 'How we work'} <ArrowDown size={15} />
              </a>}
            </div>
            {stats?.length > 0 && (
              <dl className="flex flex-wrap gap-6 border-t border-hairline mt-8 pt-6">
                {stats.map(({ label, value }, i) => <div key={i} className="flex flex-col-reverse">
                  <dt className="text-sm">{label}</dt><dd className="text-display-sm">{value}</dd>
                </div>)}
              </dl>
            )}
          </div>
        </Container>
        <div className="relative aspect-3/2 lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-sand">
          <img src={cover.src} srcSet={cover.srcSet} sizes="(min-width: 1024px) 50vw, 100vw" alt={cover.alt}
            fetchPriority="high" className={`absolute inset-0 size-full ${cover.logo ? 'object-contain p-20' : 'object-cover'}`} />
        </div>
      </section>
      {!interior && <Workflow steps={steps} title={industry.workflowTitle || 'How we work'} />}
    </>
  );
}

export function Workflow({ steps, title, id = 'workflow' }) {
  if (!steps.length) return null;
  return (
    <Section id={id} tone="ink" spacing="sm" divider={false} className="scroll-mt-20">
      <Container>
        <div className="flex items-center gap-6 mb-8">
          <h2 className="text-display-sm text-ivory [overflow-wrap:anywhere]">{title}</h2>
          <span className="flex-1 h-px bg-ivory/20" />
          <span className="text-mono uppercase tracking-widest text-xs text-ultra-tint">{steps.length === 1 ? '01 step' : '0' + steps.length + ' steps'}</span>
        </div>
        <ol className="grid gap-7 md:gap-10 md:grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]">
          {steps.map(({ title, description }, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li key={i} className="flex items-start gap-4 relative min-w-0 [overflow-wrap:anywhere]">
                <span className="shrink-0 size-11 rounded-full grid place-items-center bg-ultra text-white">
                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-medium leading-snug"><span className="text-mono text-xs text-ultra-tint mr-2">0{i + 1}</span>{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/75">{description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}

export function IndustryOverview({ industry }) {
  const { description, heroImage, imageAlt, name } = industry;
  if (!description) return null;
  const secondary = heroImage?.url && heroImage.url !== industryCover(industry).src;
  // Older rich-text entries include their own page title. Keep the hero as the sole H1.
  const html = sanitizeRichText(description.replace(/<(\/?)h1(?=[\s>])/gi, '<$1h2'));
  return (
    <Section spacing="md">
      <Container className="grid gap-8 lg:gap-16 lg:grid-cols-[2fr_3fr] items-start">
        <aside className="lg:sticky lg:top-28">
          <Eyebrow>{name} strategy</Eyebrow>
          {secondary && <img src={heroImage.url} alt={imageAlt || ''} className="mt-6 aspect-4/3 object-cover w-full" loading="lazy" />}
          <Link className="mt-6 inline-flex items-center gap-2 text-ultra link-underline" to="/services">Explore our services <ArrowUpRight size={16} /></Link>
        </aside>
        <div className="prose min-w-0 [overflow-wrap:anywhere] [&_p:empty]:hidden [&_ul]:sm:columns-2 [&_li]:break-inside-avoid [&_li_p]:mb-2 [&_h2_strong]:font-normal"
          dangerouslySetInnerHTML={{ __html: html }} />
      </Container>
    </Section>
  );
}

export function IndustryTopics({ industry }) {
  const groups = [
    ['Common challenges', industry.challenges],
    ['How we can help', industry.solutions],
  ].filter(([, rows]) => rows?.length);
  if (!groups.length) return null;
  return (
    <Section tone="ivorySoft" spacing="md">
      <Container className={`grid gap-12 ${groups.length > 1 ? 'lg:grid-cols-2' : ''}`}>
        {groups.map(([label, rows]) => (
          <div key={label}>
            <h2 className="text-display-md mb-7">{label}</h2>
            {rows.map(({ title, description, icon }, i) => (
              <details key={i} open={i === 0} className="group border-t last:border-b border-hairline py-5">
                <summary className="flex items-center gap-4 cursor-pointer hover:text-ultra list-none [&::-webkit-details-marker]:hidden">
                  <span className="text-ultra text-mono text-xs">{icon || String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-medium">{title || description}</span>
                  <Plus size={18} className="group-open:rotate-45 transition-transform" />
                </summary>
                {title && description && <p className="mt-3 pl-8 pr-5 text-ink/75 leading-relaxed">{description}</p>}
              </details>
            ))}
          </div>
        ))}
      </Container>
    </Section>
  );
}
