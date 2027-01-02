import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Container, Section, Eyebrow, HeroImage } from '@/components/ui/Layout.jsx';
import { ServicesGrid, CtaBanner } from '@/components/sections/index.jsx';
import { QueryError, Spinner } from '@/components/ui/index.jsx';
import ScrollTabs from '@/components/ui/ScrollTabs.jsx';
import Seo from '@/components/seo/Seo.jsx';
import { contentApi } from '@/api/index.js';
import { SERVICE_CATEGORIES } from '@/utils/constants.js';
import { cn } from '@/utils/format.js';

const SERVICES_FAQS = [
  {
    question: 'What makes a digital marketing service affordable for a small business?',
    answer: 'Affordable should mean the scope matches the commercial priority and available resources. It does not mean choosing the cheapest package. We identify the most important constraint first and explain what is included before work begins.',
  },
  {
    question: 'Do we need SEO, Google Ads and social media at the same time?',
    answer: 'Not always. A local service business may need search visibility and a better enquiry path before adding social campaigns. Another business may use Google Ads to capture existing demand while SEO develops. The recommendation depends on the customer journey and the immediate goal.',
  },
  {
    question: 'Can MetlifeDM work with our existing website or marketing team?',
    answer: 'Yes. A scope can focus on a specific gap such as technical SEO, campaign management, analytics or landing-page improvements. Responsibilities and approval steps are documented so internal staff and external specialists can work from the same plan.',
  },
  {
    question: 'How is a small business marketing scope priced?',
    answer: 'Pricing depends on the channels involved, current condition, target markets, content or development workload and reporting requirements. We review those factors first and provide a written scope instead of using one package for every business.',
  },
];

export default function ServicesPage() {
  const [search, setSearch] = useSearchParams();
  const category = search.get('category') || '';

  const { data: services = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['services', 'list', category],
    queryFn: () =>
      contentApi
        .listServices({ category: category || undefined, limit: 30, sortBy: 'order', sortOrder: 'asc' })
        .then((r) => r.data),
  });

  const setCategory = (c) => {
    if (c) setSearch({ category: c });
    else setSearch({});
  };

  return (
    <>
      <Seo
        title="Affordable Digital Marketing Services"
        absoluteTitle="Affordable Digital Marketing Services | MetlifeDM"
        description="Affordable digital marketing agency services for small business owners across the US, with clear scopes for SEO, Google Ads, social media and websites."
        keywords="affordable digital marketing agency services for small business owners, small business digital marketing services, SEO services for small businesses, Google Ads management services, social media marketing services"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': 'https://www.metlifedm.com/services#service',
            name: 'Affordable Digital Marketing Agency Services for Small Business Owners',
            serviceType: 'Digital marketing strategy and execution',
            url: 'https://www.metlifedm.com/services',
            provider: { '@id': 'https://www.metlifedm.com/#organization' },
            areaServed: [
              { '@type': 'Country', name: 'United States' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.metlifedm.com/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.metlifedm.com/services' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: SERVICES_FAQS.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]}
      />

      <Section tone="ink" spacing="lg" divider={false} className="relative">
        <HeroImage
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80&auto=format&fit=crop"
          alt="Small business team reviewing affordable digital marketing services and campaign data"
        />
        <Container className="relative z-10">
          <Eyebrow number="00" light>Digital marketing services</Eyebrow>
          <h1 className="text-display-hero mt-8 max-w-4xl text-ivory">
            Affordable Digital Marketing Agency Services for{' '}
            <span className="text-italic-fraunces text-ultra-soft">Small Business Owners</span>
          </h1>
          <p className="text-ivory/75 text-lg mt-8 max-w-xl leading-relaxed">
            Our affordable digital marketing agency services for small business owners are built around a defined
            problem and a practical scope. We begin by understanding the commercial goal, the audience and the point
            where potential customers are being lost. That may lead to SEO, paid advertising, social media, website
            development or a coordinated plan across several channels. Prefer to start with your industry instead?{' '}
            <Link to="/industries" className="link-underline text-ivory">See industry playbooks</Link>.
          </p>
          <p className="text-ivory/75 mt-5 max-w-xl leading-relaxed">
            Looking for a digital marketing partner to help your business grow?{' '}
            <Link to="/" className="link-underline text-ivory">Discover MetlifeDM</Link>{' '}
            and learn how our team plans and delivers digital marketing work.
          </p>
        </Container>
      </Section>

      <Section tone="white" spacing="lg">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <Eyebrow number="02">Practical investment</Eyebrow>
              <h2 className="text-display-lg mt-4">Affordable digital marketing starts with the right scope.</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-slate">
              <p>
                Small business owners often receive proposals that include every available channel. That can create a
                large monthly commitment without explaining which work addresses the immediate problem. We take a
                narrower view first. If customers cannot find the business in search, the initial priority may be{' '}
                <Link to="/services/search-engine-optimization-seo" className="link-underline text-ink">SEO services for small businesses</Link>.
                If demand already exists and the business needs qualified enquiries sooner,{' '}
                <Link to="/services/google-ads-analytics-management" className="link-underline text-ink">Google Ads management services</Link>{' '}
                may deserve attention first.
              </p>
              <p>
                If your site already attracts visitors, check what happens between a search and a sales call.
                For example, a contractor might get dozens of requests outside the crew’s service area.
                Our <Link to="/services/lead-generation" className="link-underline text-ink">lead generation services</Link> focus
                on the jobs you want, the questions you ask and how your team follows up. A small change to a
                quote form can be worth testing before you increase your ad budget.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow number="03">Who we help</Eyebrow>
            <h2 className="text-display-lg mt-4">Digital marketing services for businesses with real operating constraints.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Our work is suited to owner-led companies and growing teams that need experienced execution without
              building a full in-house department. Common challenges include an outdated website, inconsistent lead
              flow, unclear campaign tracking, weak local visibility or several vendors working without shared goals.
            </p>
          </div>
          <div className="mt-12 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
            {[
              ['Local service businesses', 'For contractors, professional services and appointment-based businesses that need stronger local visibility and a clearer route from search to enquiry.'],
              ['Growing small businesses', 'For teams that have proven demand but need better campaign structure, content, measurement or website support before increasing investment.'],
              ['Businesses correcting past work', 'For owners dealing with poor tracking, disconnected vendors, thin content or campaigns that report activity without explaining business impact.'],
            ].map(([title, copy]) => (
              <article key={title} className="bg-ivory p-8">
                <h3 className="text-xl font-medium">{title}</h3>
                <p className="mt-4 leading-relaxed text-slate">{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow number="04">How the work begins</Eyebrow>
            <h2 className="text-display-lg mt-4">A focused plan before ongoing marketing activity.</h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Understand the business', 'We discuss the offer, customers, sales process, geography, current marketing and the outcome the business needs.'],
              ['02', 'Review the customer journey', 'We examine how people discover the company, what they see next and where tracking or conversion problems appear.'],
              ['03', 'Prioritize the work', 'We separate urgent corrections from longer-term opportunities and recommend the channels that fit the current stage.'],
              ['04', 'Deliver and review', 'The approved scope defines responsibilities, deliverables and the review process. Future work is based on evidence from the completed activity.'],
            ].map(([number, title, copy]) => (
              <li key={number} className="border-t border-ink pt-5">
                <span className="text-mono text-xs text-ultra">{number}</span>
                <h3 className="mt-4 text-xl font-medium">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{copy}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl text-lg leading-relaxed text-slate">
            The final mix may include{' '}
            <Link to="/services/social-media-marketing-advertising" className="link-underline text-ink">social media marketing services for small businesses</Link>,{' '}
            <Link to="/services/professional-website-development-services" className="link-underline text-ink">website design and SEO services</Link>{' '}
            or <Link to="/local-seo-services-for-small-business" className="link-underline text-ink">local SEO services</Link>.
            Each recommendation must connect to a specific audience or business problem.
          </p>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Eyebrow number="05">Scope and pricing questions</Eyebrow>
            <h2 className="text-display-lg mt-4">What small business owners should ask before choosing an agency.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Ask what is included, who completes the work, what access is required and how decisions will be
              explained. A useful proposal should distinguish media spend from management fees and one-time setup
              from ongoing delivery. It should also state when additional content, development or creative work is
              outside the scope. Those details make different proposals easier to compare.
            </p>
            <div className="mt-12 divide-y divide-hairline border-y border-hairline">
              {SERVICES_FAQS.map((faq) => (
                <article key={faq.question} className="py-7">
                  <h3 className="text-xl font-medium">{faq.question}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Category filter */}
      <div className="sticky top-20 z-30 bg-ivory border-y border-hairline">
        <Container>
          <ScrollTabs trackClassName="py-4">
            <button
              onClick={() => setCategory('')}
              className={cn(
                'px-4 py-2 text-mono text-xs uppercase tracking-widest border transition-colors whitespace-nowrap',
                !category ? 'bg-ink text-ivory border-ink' : 'border-hairline hover:border-ink'
              )}
            >
              All
            </button>
            {SERVICE_CATEGORIES.map((c) => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={cn(
                  'px-4 py-2 text-mono text-xs uppercase tracking-widest border transition-colors flex items-center gap-2 whitespace-nowrap',
                  category === c.value ? 'bg-ink text-ivory border-ink' : 'border-hairline hover:border-ink'
                )}
              >
                <span>{c.icon}</span>
                {c.label}
              </button>
            ))}
          </ScrollTabs>
        </Container>
      </div>

      <Section tone="ivory" spacing="lg" divider={false}>
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow number="01">Capabilities</Eyebrow>
            <h2 className="text-display-lg mt-4">Choose the capabilities that address the problem.</h2>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-24"><Spinner size={28} className="text-ultra" /></div>
          ) : isError ? (
            <QueryError title="Services are temporarily unavailable." onRetry={refetch} />
          ) : services.length ? (
            <ServicesGrid services={services} showAll={false} />
          ) : (
            <div className="text-center py-24 text-slate">
              No services in this category yet. <button className="link-underline text-ink" onClick={() => setCategory('')}>Reset filter</button>.
            </div>
          )}
        </Container>
      </Section>

      {/* Image band */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden img-zoom">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&q=80&auto=format&fit=crop"
          alt="Strategist team reviewing a campaign roadmap"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-lg"
            >
              <Eyebrow className="text-ivory/60">Coordinated delivery</Eyebrow>
              <p className="text-ivory text-2xl md:text-4xl mt-6 leading-tight text-italic-fraunces">
                Keep strategy, execution and reporting connected.
              </p>
              <p className="text-ivory/70 mt-6 max-w-md leading-relaxed">
                When a project requires more than one discipline, the work is planned around shared priorities and
                reviewed through one reporting process.
              </p>
            </motion.div>
          </Container>
        </div>
      </div>

      <CtaBanner
        title="Not sure where to start?"
        subtitle="Book a 30-minute conversation about your goals, current marketing and the most useful next step. There is no obligation to proceed."
      />
    </>
  );
}
