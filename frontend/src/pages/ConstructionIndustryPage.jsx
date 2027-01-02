import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Container, Section, Eyebrow } from '@/components/ui/Layout.jsx';
import Button from '@/components/ui/Button.jsx';
import { IndustryIntro, IndustryOverview, IndustryTopics } from '@/components/sections/IndustrySections.jsx';
import { industryCover } from '@/content/industries.js';
import Seo from '@/components/seo/Seo.jsx';

const CHALLENGES = [
  {
    title: 'Low-quality project enquiries',
    description: 'Broad messaging and unclear qualification paths can attract enquiries that do not match your project type, location, or commercial goals.',
  },
  {
    title: 'Weak local search visibility',
    description: 'Prospective clients may never find your company when they search for contractors, builders, or remodeling specialists in the areas you serve.',
  },
  {
    title: 'An outdated construction website',
    description: 'A slow or unclear website can make strong work look less credible and leave visitors unsure about capabilities, service areas and the next step.',
  },
  {
    title: 'Inconsistent lead flow',
    description: 'Referrals remain valuable, but relying on them alone can make it difficult to forecast demand and build a repeatable project pipeline.',
  },
];

const SOLUTIONS = [
  {
    title: 'Construction SEO',
    description: 'Build relevant service and project content around the searches qualified prospects use when comparing construction companies.',
    label: 'Explore SEO services for construction companies',
    href: '/services/search-engine-optimization-seo',
  },
  {
    title: 'Google Ads and PPC management',
    description: 'Reach people actively searching for construction services while controlling locations, search terms, landing pages and conversion measurement.',
    label: 'See Google Ads and PPC management',
    href: '/services/google-ads-analytics-management',
  },
  {
    title: 'Construction website development',
    description: 'Present capabilities, completed projects, service areas and enquiry options through a fast, mobile-friendly professional website.',
    label: 'View professional website development services',
    href: '/services/professional-website-development-services',
  },
  {
    title: 'Local SEO',
    description: 'Improve the consistency of location signals, service-area content and local business information that support relevant regional discovery.',
    label: 'Review all digital marketing services',
    href: '/services',
  },
  {
    title: 'Lead generation for contractors',
    description: 'Compare calls and estimate requests with signed projects. A lead source that keeps your phone busy can still cost more per booked job.',
    label: 'Try the contractor lead cost calculator',
    href: '/contractor-lead-cost-calculator',
  },
];

const COMPANY_TYPES = [
  ['General contractors', 'Clarify commercial or residential capabilities and make it easier for suitable prospects to start a project conversation.'],
  ['Home builders', 'Showcase communities, custom-build expertise, completed work and the process prospective homeowners can expect.'],
  ['Remodeling companies', 'Build visibility for high-intent renovation services and present project evidence that supports trust.'],
  ['Specialist construction firms', 'Explain technical capabilities clearly for the industries, project types and geographic markets you serve.'],
];

const FAQS = [
  {
    question: 'How can local SEO help a construction company get inquiries?',
    answer: 'Start with one service you want to sell. For a basement conversion, show a finished project, explain the site constraints and name the area you serve. Give homeowners a way to request a similar project directly from that page.',
  },
  {
    question: 'Do Google Ads work for contractors and construction firms?',
    answer: 'Search ads can reach someone looking for a contractor today. Pick one trade and the area your crew can cover. Track which calls lead to site visits and signed estimates before expanding to more towns.',
  },
  {
    question: 'What should a construction company website include?',
    answer: 'Show what you build, where you work and how to get an estimate. Pair project photos with the original brief and decisions your crew made. Ask for a ZIP code, project type and timeline so the person returning the call can prepare.',
  },
  {
    question: 'How much does construction digital marketing cost?',
    answer: 'Ask for separate figures for website work, monthly management and ad spend. A contractor with clear service pages may only need call tracking and campaign changes. A builder with an outdated portfolio may need project photography and new pages first.',
  },
  {
    question: 'How quickly can construction marketing produce results?',
    answer: 'Ads can start bringing visits once a campaign is approved. Search visibility can take longer to change. Review the fit of early inquiries first and allow for your usual bidding cycle before comparing the cost of signed jobs.',
  },
];

export default function ConstructionIndustryPage({ industry }) {
  return (
    <>
      <Seo
        absoluteTitle="Digital Marketing for Construction Companies | MetlifeDM"
        title="Digital Marketing for Construction Companies"
        description="Grow your construction business with SEO, Google Ads, website development and lead generation strategies designed to attract more qualified project enquiries."
        canonical="/industries/construction"
        keywords="digital marketing for construction companies, construction digital marketing agency, construction SEO, contractor Google Ads, construction lead generation, construction website development"
        ogImage={industry.seo?.ogImage || industryCover(industry).src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        }}
      />

      <IndustryIntro
        industry={industry}
        heading="Digital Marketing That Helps Construction Companies Generate More Leads"
      />
      <IndustryOverview industry={industry} />
      <IndustryTopics industry={{ ...industry, challenges: industry.challenges ?? CHALLENGES }} />

      <Section tone="ink" spacing="lg" divider={false}>
        <Container>
          <div className="max-w-3xl mb-14">
            <div className="text-eyebrow text-ivory/50">02 / Construction marketing solutions</div>
            <h2 className="text-display-lg text-ivory mt-4">How we help contractors attract the right projects</h2>
            <p className="mt-5 text-ivory/80 leading-relaxed">
              Say your crew takes on whole-home remodels. A search for a drywall patch might bring a call but it takes time away from quoting the work you want.
              We review those searches with you, narrow the ads and show the size of projects you handle before someone requests an estimate.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution) => (
              <article key={solution.title} className="border border-ivory/15 p-7 flex flex-col">
                <CheckCircle2 size={20} strokeWidth={1.5} className="text-ultra-soft" />
                <h3 className="text-display-sm text-ivory mt-5">{solution.title}</h3>
                <p className="text-ivory/70 mt-3 leading-relaxed flex-1">{solution.description}</p>
                <Link to={solution.href} className="text-sm text-ultra-soft link-underline mt-6 w-fit">
                  {solution.label} <ArrowUpRight size={13} strokeWidth={1.5} className="inline" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="max-w-3xl mb-14">
            <Eyebrow number="03">Who we help</Eyebrow>
            <h2 className="text-display-lg mt-4">What should a potential client see first?</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {COMPANY_TYPES.map(([title, description]) => (
              <article key={title} className="border-l-2 border-ultra pl-6 py-3">
                <h3 className="text-display-sm">{title}</h3>
                <p className="text-slate mt-3 leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" spacing="lg" divider={false}>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <div className="text-eyebrow text-ivory/50">04 / Construction client example</div>
              <h2 className="text-display-lg text-ivory mt-4">How Buildcare Interiors shows its work online</h2>
              <p className="text-ivory/70 mt-6 leading-relaxed">
                A referral used to be the main way to learn about Buildcare Interiors. The new site gives potential clients a place to review services on their phone and ask about a project.
              </p>
              <Link
                to="/case-studies/building-a-digital-presence-that-generates-qualified-construction-leads"
                className="inline-flex mt-7 text-ultra-soft link-underline"
              >
                Read the Buildcare Interiors construction case study
              </Link>
            </div>
            <img
              src="https://images.unsplash.com/photo-1541976590-713941681591?w=1200&q=80&auto=format&fit=crop"
              alt="Construction professionals planning a building project on site"
              className="aspect-16/10 w-full object-cover border border-ivory/15"
              loading="lazy"
            />
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="max-w-3xl mb-12">
            <Eyebrow number="05">Construction marketing FAQs</Eyebrow>
            <h2 className="text-display-lg mt-4">Choosing a construction digital marketing agency</h2>
          </div>
          <div className="divide-y divide-hairline border-y border-hairline">
            {FAQS.map(({ question, answer }) => (
              <article key={question} className="py-7 grid gap-4 md:grid-cols-[1fr_1.6fr]">
                <h3 className="text-display-sm">{question}</h3>
                <p className="text-slate leading-relaxed">{answer}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="border border-ink p-10 md:p-16 text-center">
            <Eyebrow className="justify-center">Construction business growth consultation</Eyebrow>
            <h2 className="text-display-lg mt-4">Build a clearer path to qualified construction enquiries.</h2>
            <p className="text-slate mt-6 max-w-2xl mx-auto leading-relaxed">
              Tell us about your services, locations, current marketing and the kinds of projects you want to pursue. We will help identify a practical starting point.
            </p>
            <Button to="/consultation" size="lg" className="mt-9 whitespace-normal max-w-full">
              Book a consultation <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
