import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import Seo from '@/components/seo/Seo.jsx';
import Button from '@/components/ui/Button.jsx';
import { Container, Eyebrow, HeroImage, Section } from '@/components/ui/Layout.jsx';

const steps = [
  {
    title: 'Confirm where and how customers search',
    description: 'We review your service area, priority services, existing visibility and the phrases people use when they are ready to contact a business like yours.',
  },
  {
    title: 'Fix the local search foundation',
    description: 'We check crawlability, mobile usability, page structure, business details, location signals and the path from a search result to an enquiry.',
  },
  {
    title: 'Improve service and location content',
    description: 'We build or improve pages that explain what you provide, who you serve and where you operate. Each page must be useful on its own instead of changing only a city name.',
  },
  {
    title: 'Strengthen business profile signals',
    description: 'For eligible businesses, we review Google Business Profile categories, services, photos, contact details and review workflows. The business remains responsible for profile verification and policy compliance.',
  },
  {
    title: 'Measure enquiries and refine the work',
    description: 'We connect visibility and website activity with calls, forms and other agreed conversion actions. Reviews focus on useful enquiries rather than rankings alone.',
  },
];

const included = [
  'Local search and competitor review',
  'Technical SEO priorities',
  'Service-area and location-page recommendations',
  'Google Business Profile guidance for eligible businesses',
  'Internal linking and on-page improvements',
  'Call and form measurement recommendations',
  'A documented priority list and review schedule',
];

const faqs = [
  {
    question: 'What is local SEO for a small business?',
    answer: 'Local SEO helps a business appear when nearby customers search for a relevant service. It can include website improvements, service and location content, business profile work, local citations, reviews and conversion measurement.',
  },
  {
    question: 'Do I need a physical office to use local SEO?',
    answer: 'Not always. Service-area businesses may be eligible for a Google Business Profile without displaying a home address. Eligibility and visibility depend on Google policies, the business model and the markets served.',
  },
  {
    question: 'How long does local SEO take?',
    answer: 'Technical corrections can be completed quickly but visibility usually develops over time. Competition, website history, proximity, relevance, content quality and profile strength all affect the timeline. We set review points without guaranteeing a ranking date.',
  },
  {
    question: 'How much do local SEO services cost?',
    answer: 'Cost depends on the number of locations, competition, website condition, content needs and whether tracking must be rebuilt. We review those factors before recommending a one-time project or ongoing scope. Current pricing is provided in a written proposal.',
  },
  {
    question: 'Can you guarantee placement in the local map results?',
    answer: 'No responsible provider can guarantee a map position. Google considers relevance, distance and prominence along with other signals. We improve the parts your business can control and report what changes.',
  },
  {
    question: 'Can local SEO support more than one location?',
    answer: 'Yes. Multi-location work requires accurate information for each location, distinct useful pages and a process for managing profiles, reviews and local content without creating duplicates.',
  },
];

export default function LocalSeoServicesPage() {
  return (
    <>
      <Seo
        title="Local SEO Services for Small Business"
        absoluteTitle="Local SEO Services for Small Business | MetlifeDM"
        description="Local SEO services for small businesses that want stronger map and search visibility, clearer location pages and more useful calls and enquiries."
        canonical="/local-seo-services-for-small-business"
        keywords="local SEO services for small business, small business local SEO, local search optimization, Google Business Profile support, multi-location SEO"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Local SEO Services for Small Business',
            description: 'Local search strategy, website optimization and business profile guidance for small businesses serving customers across US markets.',
            provider: { '@id': 'https://www.metlifedm.com/#organization' },
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://www.metlifedm.com/local-seo-services-for-small-business',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]}
      />

      <Section tone="ink" spacing="xl" divider={false} className="relative">
        <HeroImage
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&q=80&auto=format&fit=crop"
          alt="Local SEO services for a small business serving customers in a US market"
        />
        <Container className="relative z-10">
          <Eyebrow number="00" light>Local search / Small business</Eyebrow>
          <h1 className="text-display-hero mt-8 max-w-4xl text-ivory">
            Local SEO Services for <span className="text-italic-fraunces text-ultra-soft">Small Businesses</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">
            Local SEO services for small businesses help the right customers find accurate service information when
            they search in a specific city or service area. MetlifeDM works with US businesses to improve the website,
            local search signals and enquiry path without creating thin pages or promising a map position we cannot control.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/consultation" size="lg" variant="inverse">
              Discuss your local search goals <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
            <Button to="/services/search-engine-optimization-seo" size="lg" variant="ghost" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
              Explore complete SEO services
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow number="01">Who it helps</Eyebrow>
              <h2 className="text-display-lg mt-4">Local search support for businesses that serve a defined market.</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-slate">
              <p>
                This service is designed for contractors, professional firms, clinics, home-service companies,
                retailers and other small businesses that depend on customers in specific US locations. It also
                supports service-area businesses that travel to customers instead of receiving them at an office.
              </p>
              <p>
                Common problems include incorrect business information, weak service pages, duplicate location copy,
                poor mobile experiences and no reliable way to tell which searches lead to calls or forms. A business
                may also rank for its name while remaining hard to find for the services new customers actually need.
              </p>
              <p>
                We start with the market and customer journey. That keeps the work focused on useful visibility rather
                than publishing large numbers of near-identical pages that add little value for visitors.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivorySoft" spacing="lg">
        <Container>
          <Eyebrow number="02">Local SEO process</Eyebrow>
          <h2 className="text-display-lg mt-4 max-w-3xl">How we improve local visibility and the path to an enquiry.</h2>
          <div className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
            {steps.map((step, index) => (
              <article key={step.title} className="bg-ivory p-8 md:p-10">
                <div className="text-mono text-xs text-ultra">0{index + 1}</div>
                <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
                <p className="mt-4 leading-relaxed text-slate">{step.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow number="03">What is included</Eyebrow>
              <h2 className="text-display-lg mt-4">A scope based on your locations, website and competition.</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate">
                The final deliverables depend on the diagnostic. We document what will be completed, what requires
                client access and how progress will be reviewed before the engagement starts.
              </p>
            </div>
            <ul className="space-y-4 border-t border-hairline pt-6">
              {included.map((item) => (
                <li key={item} className="flex gap-3 border-b border-hairline pb-4 text-slate">
                  <Check size={17} className="mt-1 shrink-0 text-ultra" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="ink" spacing="lg" divider={false}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <Eyebrow number="04" light>Local SEO pricing</Eyebrow>
              <h2 className="text-display-lg mt-4 text-ivory">What affects the cost of local SEO services?</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-ivory/70">
              <p>
                A single-location business with a sound website usually needs a different scope from a company serving
                several competitive markets. Cost is shaped by the number of locations, technical condition, content
                gaps, profile issues, competition and the amount of implementation required.
              </p>
              <p>
                MetlifeDM does not publish a made-up universal range. After reviewing those factors, we provide a
                written scope with the fee, timing, responsibilities and reporting schedule. You can also review our
                <Link to="/services/search-engine-optimization-seo" className="mx-1 text-ivory link-underline">SEO services for small business</Link>
                to understand the broader options.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Eyebrow number="05">Related project</Eyebrow>
            <h2 className="text-display-lg mt-4">A clearer digital foundation for Buildcare Interiors.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Buildcare Interiors relied on referrals and needed a professional website that explained its construction
              services on mobile and desktop. The project created clearer service information and an online enquiry
              path. We do not publish unverified traffic, ranking or lead percentages for this work.
            </p>
            <Link
              to="/case-studies/building-a-digital-presence-that-generates-qualified-construction-leads"
              className="mt-7 inline-flex items-center gap-2 link-underline"
            >
              Read the documented Buildcare Interiors case study <ArrowUpRight size={15} />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="ivorySoft" spacing="lg">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Eyebrow number="06">Local SEO questions</Eyebrow>
            <h2 className="text-display-lg mt-4">Questions small business owners ask before starting.</h2>
            <div className="mt-12 divide-y divide-hairline border-y border-hairline">
              {faqs.map((faq) => (
                <article key={faq.question} className="py-7">
                  <h3 className="text-xl font-medium">{faq.question}</h3>
                  <p className="mt-3 leading-relaxed text-slate">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ink" spacing="lg" divider={false}>
        <Container className="text-center">
          <Eyebrow light className="justify-center">Next step</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-display-lg text-ivory">Find the local search work your business actually needs.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">
            Tell us where you operate, which services matter and how customers currently contact you. We will review
            the starting point and recommend a focused scope.
          </p>
          <Button to="/consultation" size="lg" variant="inverse" className="mt-9">Book a local SEO consultation</Button>
        </Container>
      </Section>
    </>
  );
}
