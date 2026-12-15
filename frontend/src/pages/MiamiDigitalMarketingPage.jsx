import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Code2, MapPin, Search, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/seo/Seo.jsx';
import Button from '@/components/ui/Button.jsx';
import { Container, Eyebrow, Section } from '@/components/ui/Layout.jsx';

const services = [
  {
    icon: Search,
    title: 'Miami SEO and local search',
    description: 'Technical SEO, service-area content, local intent research and conversion paths built around how Miami customers search.',
    href: '/services/search-engine-optimization-seo',
  },
  {
    icon: Target,
    title: 'Google Ads and paid growth',
    description: 'Search campaigns, landing pages, measurement and lead-quality feedback designed to turn local demand into qualified enquiries.',
    href: '/services/google-ads-analytics-management',
  },
  {
    icon: Users,
    title: 'Social growth',
    description: 'Content and campaign systems that help Miami brands build attention, trust and a clearer path from audience to customer.',
    href: '/services/social-media-marketing-advertising',
  },
  {
    icon: Code2,
    title: 'Web development',
    description: 'Fast, mobile-first websites and landing pages that communicate the offer clearly and make contacting your business simple.',
    href: '/services',
  },
  {
    icon: BarChart3,
    title: 'Analytics and conversion',
    description: 'Consent-aware measurement, lead tracking and reporting that connect marketing activity to business outcomes.',
    href: '/diagnostic',
  },
];

const areas = ['Miami', 'Miami Beach', 'Brickell', 'Downtown Miami', 'Wynwood', 'Coral Gables', 'Doral', 'South Florida'];

const faqs = [
  {
    question: 'Does MetlifeDM have to be physically located in Miami to support a Miami business?',
    answer: 'No. MetlifeDM is a US-based, remote-first team. We support businesses serving Miami and South Florida through structured research, collaborative planning, documented delivery and online reporting.',
  },
  {
    question: 'Can you help a Miami business appear in local search?',
    answer: 'We can improve the technical site foundation, local service content, internal linking, conversion experience and measurement. Map visibility also depends on an eligible and accurately maintained Google Business Profile, proximity, relevance, prominence and market competition.',
  },
  {
    question: 'Which Miami industries do you work with?',
    answer: 'Our approach can support professional services, hospitality, real estate, construction, healthcare, home services, ecommerce and other businesses with a clear offer and a measurable customer journey.',
  },
  {
    question: 'How does a Miami digital marketing engagement begin?',
    answer: 'It starts with your goals, current funnel, target customers, service area and available evidence. We then identify the highest-impact bottlenecks and propose a focused scope before any execution begins.',
  },
];

export default function MiamiDigitalMarketingPage() {
  return (
    <>
      <Seo
        title="Miami Digital Marketing Agency"
        description="SEO, Google Ads, social media, web development and conversion strategy for businesses serving Miami and South Florida. Start with a focused growth consultation."
        keywords="Miami digital marketing agency, digital marketing Miami, Miami SEO agency, Miami Google Ads agency, Miami social media marketing, Miami web development, South Florida digital marketing"
        canonical="/miami-digital-marketing"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': 'https://www.metlifedm.com/miami-digital-marketing#service',
            name: 'Digital Marketing Services for Miami Businesses',
            serviceType: 'Digital marketing strategy and execution',
            description: 'SEO, paid media, social growth, web development, analytics and conversion support for businesses serving Miami and South Florida.',
            url: 'https://www.metlifedm.com/miami-digital-marketing',
            provider: { '@id': 'https://www.metlifedm.com/#organization' },
            areaServed: [
              { '@type': 'City', name: 'Miami', containedInPlace: { '@type': 'State', name: 'Florida' } },
              { '@type': 'AdministrativeArea', name: 'South Florida' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.metlifedm.com/' },
              { '@type': 'ListItem', position: 2, name: 'Miami Digital Marketing', item: 'https://www.metlifedm.com/miami-digital-marketing' },
            ],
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

      <Section tone="ink" spacing="xl" divider={false}>
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <Eyebrow number="00" light>Miami / South Florida</Eyebrow>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-display-hero mt-8 text-ivory"
              >
                Digital marketing for Miami businesses that need
                <span className="text-italic-fraunces text-ultra-soft"> a clearer growth plan.</span>
              </motion.h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">
                MetlifeDM helps businesses serving Miami and South Florida improve search visibility, paid acquisition,
                content, websites and lead measurement—starting with the bottleneck that matters most.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button to="/consultation" size="lg" variant="inverse">
                  Request a growth consultation <ArrowUpRight size={16} strokeWidth={1.5} />
                </Button>
                <Button to="/case-studies" size="lg" variant="ghost" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
                  View case studies
                </Button>
              </div>
            </div>
            <aside className="border border-ivory/15 p-8 text-ivory">
              <MapPin size={22} strokeWidth={1.5} className="text-ultra-soft" />
              <h2 className="mt-5 text-display-sm">Built around your market</h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                Miami is multilingual, mobile, competitive and neighborhood-driven. Strategy must reflect the real
                customer journey—not generic national assumptions.
              </p>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow number="01">Capabilities</Eyebrow>
            <h2 className="text-display-lg mt-4">
              One growth system, <span className="text-italic-fraunces text-ultra">not disconnected tactics.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              We connect discovery, the website experience, conversion and follow-up so each channel supports a
              measurable business objective.
            </p>
          </div>
          <div className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.title} to={service.href} className="group bg-ivory p-8 hover:bg-sand transition-colors">
                <service.icon size={21} strokeWidth={1.5} className="text-ultra" />
                <h3 className="mt-5 text-xl font-medium">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">{service.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-mono text-xs uppercase tracking-widest group-hover:text-ultra">
                  Explore service <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" spacing="lg" divider={false}>
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow number="02" light>Service area</Eyebrow>
              <h2 className="text-display-lg mt-4 text-ivory">
                Strategy for the way <span className="text-italic-fraunces text-ultra-soft">Miami buys.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ivory/70">
                We research the audience, search intent, competition and conversion path relevant to your offer.
                Location terms are used only where they help real customers understand where you operate.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {areas.map((area) => (
                <span key={area} className="border border-ivory/20 px-4 py-3 text-sm text-ivory/80">{area}</span>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Eyebrow number="03">Miami marketing questions</Eyebrow>
            <h2 className="text-display-lg mt-4">Clear answers before you start.</h2>
            <div className="mt-12 divide-y divide-hairline border-y border-hairline">
              {faqs.map((faq) => (
                <article key={faq.question} className="py-7">
                  <h3 className="text-lg font-medium">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{faq.answer}</p>
                </article>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-5">
              <Button to="/contact" size="lg">Tell us about your Miami business</Button>
              <Link to="/services" className="link-underline text-sm text-ink">Explore all services</Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
