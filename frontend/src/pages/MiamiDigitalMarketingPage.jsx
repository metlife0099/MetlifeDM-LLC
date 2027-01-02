import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Code2, MapPin, Search, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/seo/Seo.jsx';
import Button from '@/components/ui/Button.jsx';
import { Container, Eyebrow, Section } from '@/components/ui/Layout.jsx';

const services = [
  {
    icon: Search,
    title: 'Local SEO for Miami businesses',
    description: 'We compare the searches that bring visitors to your site with the services and neighborhoods you cover. Then we improve your service pages and check your Google Business Profile for gaps.',
    href: '/local-seo-services-for-small-business',
  },
  {
    icon: Target,
    title: 'Google Ads management',
    description: 'We review search terms, location settings and the calls each ad brings in. If you sell commercial renovations, residential repair searches are a good place to check for wasted spend.',
    href: '/services/google-ads-analytics-management',
  },
  {
    icon: Users,
    title: 'Social media marketing',
    description: 'Show how a project came together. We turn approved photos and customer questions into short posts that lead to a relevant project page or appointment request.',
    href: '/services/social-media-marketing-advertising',
  },
  {
    icon: Code2,
    title: 'Website design and development',
    description: 'We design for the person comparing providers on a phone. They should be able to see examples, check your service area and request an estimate without hunting for a contact page.',
    href: '/services/professional-website-development-services',
  },
  {
    icon: BarChart3,
    title: 'Lead generation and tracking',
    description: 'A form submission is only the first step. We help your team compare inquiries with appointments and quotes so you can see which channels bring in suitable work.',
    href: '/services/lead-generation',
  },
  {
    icon: Search,
    title: 'Search engine optimization',
    description: 'If a service page never appears in search, we check whether Google can read it, which page Google indexes and whether the content answers the questions buyers ask before they call.',
    href: '/services/search-engine-optimization-seo',
  },
];

const areas = ['Miami', 'Miami Beach', 'Brickell', 'Downtown Miami', 'Wynwood', 'Coral Gables', 'Doral', 'South Florida'];

const faqs = [
  {
    question: 'How do you work with a Miami business remotely?',
    answer: 'We start with a call about the work you want, where you can deliver it and how you handle inquiries. Your team reviews local details, photos and service descriptions before publication. We review progress together online.',
  },
  {
    question: 'Can you help a Miami business appear in local search?',
    answer: 'We can improve the technical site foundation, local service content, internal linking, conversion experience and measurement. Map visibility also depends on an eligible and accurately maintained Google Business Profile, proximity, relevance, prominence and market competition.',
  },
  {
    question: 'Should I run campaigns in both English and Spanish?',
    answer: 'Check which languages customers use in calls and inquiries first. A Spanish ad needs a matching landing page and someone who can answer questions in Spanish. If your team can support both languages, compare qualified inquiries and bookings for each.',
  },
  {
    question: 'How much should I spend on digital marketing in Miami?',
    answer: 'Start with the cost of acquiring a customer that your margins can support. For example, if you can spend $200 to win a job and one in four qualified inquiries becomes a job, your target is $50 per qualified inquiry. Include management fees and ad spend when you compare costs. Your own figures will differ.',
  },
];

export default function MiamiDigitalMarketingPage() {
  return (
    <>
      <Seo
        title="Miami Digital Marketing Agency"
        description="Reach more customers in Miami with local SEO, Google Ads and websites that make it easy to request a quote. Talk to MetlifeDM about your South Florida market."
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
                Digital marketing for <span className="text-italic-fraunces text-ultra-soft">Miami businesses</span>
              </motion.h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">
                MetlifeDM helps Miami businesses reach people looking for their services. We use local SEO, Google Ads
                and website design to make it easier for customers to call, book a visit or request an estimate.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button to="/consultation" size="lg" variant="inverse">
                  Request a 30-minute call <ArrowUpRight size={16} strokeWidth={1.5} />
                </Button>
                <Button to="/case-studies" size="lg" variant="ghost" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">
                  View case studies
                </Button>
              </div>
            </div>
            <aside className="border border-ivory/15 p-8 text-ivory">
              <MapPin size={22} strokeWidth={1.5} className="text-ultra-soft" />
              <h2 className="mt-5 text-display-sm">Where do your best jobs come from?</h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                Bring a few recent inquiries to our first call. We’ll look at the services people asked about,
                the areas you cover and which requests turned into paid work.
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
              Online marketing services in <span className="text-italic-fraunces text-ultra">Miami</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Are too few people finding you, or are the wrong people calling? The answer changes where we start.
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
                How a service area shapes a <span className="text-italic-fraunces text-ultra-soft">campaign</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ivory/70">
                Imagine a remodeler who takes condo projects in Brickell and Miami Beach. A useful project page
                would explain how the crew handles building access, elevator reservations and permitted work hours.
                A quote form could ask for the building location and scope. Those details help both sides decide
                whether a site visit makes sense.
              </p>
              <Link to="/industries/construction" className="mt-5 inline-block link-underline text-ivory">Explore marketing for contractors</Link>
            </div>
            <div>
              <h3 className="text-display-sm text-ivory">A Miami healthcare website</h3>
              <p className="mt-5 leading-relaxed text-ivory/75">
                For Grand Health Institute, the priority was helping patients find the right service and request an appointment.
                See how the team organized the medical services and booking process.
              </p>
              <Link className="mt-5 inline-block link-underline text-ivory" to="/case-studies/transforming-patient-access-through-a-modern-healthcare-digital-platform">Read the Grand Health Institute case study</Link>
              <div className="mt-8 flex flex-wrap gap-3">
                {areas.map((area) => (
                  <span key={area} className="border border-ivory/20 px-4 py-3 text-sm text-ivory/80">{area}</span>
                ))}
              </div>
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
