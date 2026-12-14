import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Container, Section, Eyebrow, HeroImage } from '@/components/ui/Layout.jsx';
import Button from '@/components/ui/Button.jsx';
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
    description: 'A slow or unclear website can make strong work look less credible and leave visitors unsure about capabilities, service areas, and the next step.',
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
    description: 'Reach people actively searching for construction services while controlling locations, search terms, landing pages, and conversion measurement.',
    label: 'See Google Ads and PPC management',
    href: '/services/pay-per-click-ppc-advertising',
  },
  {
    title: 'Construction website development',
    description: 'Present capabilities, completed projects, service areas, and enquiry options through a fast, mobile-friendly professional website.',
    label: 'View professional website development services',
    href: '/services/professional-website-development-services',
  },
  {
    title: 'Local SEO',
    description: 'Improve the consistency of location signals, service-area content, and local business information that support relevant regional discovery.',
    label: 'Review all digital marketing services',
    href: '/services',
  },
  {
    title: 'Lead generation journeys',
    description: 'Connect campaigns and organic visibility to focused pages, clear calls to action, and enquiry forms that collect useful project details.',
    label: 'Discuss a construction lead generation strategy',
    href: '/consultation',
  },
];

const PROCESS = [
  ['Understand the business', 'We learn your project types, service areas, capacity, ideal clients, sales process, and current sources of work.'],
  ['Identify growth opportunities', 'We review search visibility, campaigns, competitors, website journeys, tracking, and the quality of current enquiries.'],
  ['Build a focused strategy', 'We prioritize the channels and improvements most relevant to your goals instead of prescribing a generic package.'],
  ['Implement the plan', 'Our team creates the agreed campaigns, content, landing pages, website improvements, and measurement foundations.'],
  ['Measure and improve', 'We review visibility, enquiry quality, conversion activity, and sales feedback to guide practical refinements.'],
];

const COMPANY_TYPES = [
  ['General contractors', 'Clarify commercial or residential capabilities and make it easier for suitable prospects to start a project conversation.'],
  ['Home builders', 'Showcase communities, custom-build expertise, completed work, and the process prospective homeowners can expect.'],
  ['Remodeling companies', 'Build visibility for high-intent renovation services and present project evidence that supports trust.'],
  ['Specialist construction firms', 'Explain technical capabilities clearly for the industries, project types, and geographic markets you serve.'],
];

const FAQS = [
  {
    question: 'How can SEO help a construction company generate enquiries?',
    answer: 'Construction SEO helps search engines and prospective clients understand your services, locations, expertise, and completed work. A useful strategy combines technical foundations, focused service pages, local visibility, project content, and clear enquiry paths.',
  },
  {
    question: 'Do Google Ads work for contractors and construction firms?',
    answer: 'Google Ads can support construction lead generation when campaigns target relevant services and locations, exclude unsuitable searches, use focused landing pages, and measure meaningful enquiries. Results depend on the market, budget, offer, website, and sales follow-up.',
  },
  {
    question: 'What should a construction company website include?',
    answer: 'A strong construction website should explain services and service areas, show genuine project examples, establish credibility, work well on mobile devices, load quickly, and provide a clear way for prospective clients to share project requirements.',
  },
  {
    question: 'How much does construction digital marketing cost?',
    answer: 'Cost depends on the selected channels, geographic reach, competition, website condition, content requirements, advertising budget, and implementation scope. MetlifeDM recommends priorities after understanding the business rather than publishing a one-size-fits-all package.',
  },
  {
    question: 'How quickly can construction marketing produce results?',
    answer: 'Timelines vary by channel and starting position. Paid campaigns may begin collecting data sooner, while SEO and content generally require sustained implementation. We set realistic measurement points and do not guarantee rankings, enquiries, or revenue.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

export default function ConstructionIndustryPage({ industry }) {
  const heroImage = industry?.heroImage?.url || 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80&auto=format&fit=crop';

  return (
    <>
      <Seo
        absoluteTitle="Digital Marketing for Construction Companies | MetlifeDM"
        title="Digital Marketing for Construction Companies"
        description="Grow your construction business with SEO, Google Ads, website development and lead generation strategies designed to attract more qualified project enquiries."
        canonical="/industries/construction"
        keywords="digital marketing for construction companies, construction digital marketing agency, construction SEO, contractor Google Ads, construction lead generation, construction website development"
        ogImage={industry?.seo?.ogImage || industry?.heroImage?.url}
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

      <Section tone="ink" spacing="lg" divider={false} className="relative">
        <HeroImage src={heroImage} alt="Construction professionals planning a building project on site" />
        <Container className="relative z-10">
          <Link to="/industries" className="text-mono text-xs uppercase tracking-widest text-ivory/60 hover:text-ivory link-underline">
            ← All industries
          </Link>
          <Eyebrow number="00" light className="mt-8">Construction digital marketing</Eyebrow>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-display-hero mt-8 max-w-5xl text-ivory"
          >
            Digital Marketing That Helps Construction Companies Generate More Leads
          </motion.h1>
          <p className="text-ivory/75 text-lg mt-8 max-w-2xl leading-relaxed">
            MetlifeDM helps construction businesses improve search visibility, present their work professionally,
            and build clearer paths from initial interest to a qualified project enquiry.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/consultation" variant="inverse" size="lg">
              Request a construction growth consultation <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
            <Button to="/services" variant="ghost" size="lg" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
              Explore all digital marketing services
            </Button>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <motion.div {...fadeUp} className="max-w-3xl mb-14">
            <Eyebrow number="01">Construction marketing challenges</Eyebrow>
            <h2 className="text-display-lg mt-4">Why strong construction companies can still struggle to generate consistent leads.</h2>
            <p className="text-slate text-lg mt-6 leading-relaxed">
              Good work does not automatically create online visibility. These are common problems we investigate before recommending a channel or campaign.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {CHALLENGES.map((item, index) => (
              <motion.article key={item.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: index * 0.06 }} className="border border-hairline bg-white p-7 md:p-9">
                <span className="num-plate text-xs text-slate">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="text-display-sm mt-4">{item.title}</h3>
                <p className="text-slate mt-3 leading-relaxed">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" spacing="lg" divider={false}>
        <Container>
          <motion.div {...fadeUp} className="max-w-3xl mb-14">
            <div className="text-eyebrow text-ivory/50">02 / Construction marketing solutions</div>
            <h2 className="text-display-lg text-ivory mt-4">Services designed around visibility, trust, and qualified project enquiries.</h2>
          </motion.div>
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
          <motion.div {...fadeUp} className="max-w-3xl mb-14">
            <Eyebrow number="03">How we work</Eyebrow>
            <h2 className="text-display-lg mt-4">A practical process built around your construction business.</h2>
          </motion.div>
          <ol className="border-t border-hairline">
            {PROCESS.map(([title, description], index) => (
              <li key={title} className="grid gap-4 border-b border-hairline py-7 md:grid-cols-[5rem_1fr_2fr] md:items-start">
                <span className="num-plate text-slate">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="text-display-sm">{title}</h3>
                <p className="text-slate leading-relaxed">{description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <motion.div {...fadeUp} className="max-w-3xl mb-14">
            <Eyebrow number="04">Who we help</Eyebrow>
            <h2 className="text-display-lg mt-4">Digital growth support for construction companies with clear commercial goals.</h2>
          </motion.div>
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
              <div className="text-eyebrow text-ivory/50">05 / Construction client example</div>
              <h2 className="text-display-lg text-ivory mt-4">Buildcare Interiors: building a professional digital foundation.</h2>
              <p className="text-ivory/70 mt-6 leading-relaxed">
                Buildcare Interiors moved from referral-led visibility to a modern responsive website with clearer service information and an online enquiry path. The case study documents the work without inventing rankings or lead guarantees.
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
              alt="Construction team reviewing plans beside an active building project"
              className="aspect-16/10 w-full object-cover border border-ivory/15"
              loading="lazy"
            />
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <motion.div {...fadeUp} className="max-w-3xl mb-12">
            <Eyebrow number="06">Construction marketing FAQs</Eyebrow>
            <h2 className="text-display-lg mt-4">Questions construction companies ask before investing in digital marketing.</h2>
          </motion.div>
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
              Tell us about your services, locations, current marketing, and the kinds of projects you want to pursue. We will help identify a practical starting point.
            </p>
            <Button to="/consultation" size="lg" className="mt-9">
              Request a construction business growth consultation <ArrowUpRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
