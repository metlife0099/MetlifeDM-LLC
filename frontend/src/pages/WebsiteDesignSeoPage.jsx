import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import Seo from '@/components/seo/Seo.jsx';
import Button from '@/components/ui/Button.jsx';
import { Container, Eyebrow, HeroImage, Section } from '@/components/ui/Layout.jsx';

const process = [
  ['Discovery and content planning', 'We document the audience, offer, required pages, conversion actions, content ownership and technical constraints before design begins.'],
  ['Information architecture', 'We organize services and supporting information so visitors and search engines can understand the relationship between pages.'],
  ['Design and content', 'Layouts are built around real content, clear calls to action and the questions a potential customer needs answered before making contact.'],
  ['Development and technical SEO', 'We build responsive templates, metadata controls, crawlable links, structured headings and performance-conscious media.'],
  ['Quality review and launch', 'The site is reviewed across common screen sizes and browsers. Forms, analytics, redirects and indexation settings are checked before launch.'],
  ['Post-launch measurement', 'After launch, agreed analytics and search data help identify usability problems, content gaps and practical improvements.'],
];

const deliverables = [
  'Responsive page design and development',
  'Search-friendly page structure and metadata',
  'Clear service and conversion journeys',
  'Accessible navigation and content hierarchy',
  'Form and analytics configuration where included',
  'Redirect planning for an existing website migration',
  'Launch checklist and documented handoff',
];

const faqs = [
  {
    question: 'What are website design and SEO services?',
    answer: 'They combine website planning, design and development with the technical and content foundations search engines need to crawl and understand the site. SEO is considered during the build instead of being added after launch.',
  },
  {
    question: 'Will a new website automatically rank on Google?',
    answer: 'No. A well-built website removes technical barriers and provides a stronger foundation but rankings also depend on relevance, competition, authority, content quality and time. We do not guarantee a position.',
  },
  {
    question: 'How much does a small business website cost?',
    answer: 'Cost depends on page count, content, custom design, ecommerce, integrations, migration work and ongoing support. We provide a written project price after confirming the scope instead of using a range that may not apply to the business.',
  },
  {
    question: 'Can you redesign an existing website without losing SEO visibility?',
    answer: 'A redesign can preserve important URLs, content and metadata when migration planning starts early. We document existing pages, map necessary redirects and check the production site after launch. Search performance can still fluctuate during a migration.',
  },
  {
    question: 'Who writes the website content?',
    answer: 'Content responsibilities are agreed during scoping. MetlifeDM can structure and edit content when included or work with material supplied by the client. Subject-matter claims must be reviewed by the business before publication.',
  },
  {
    question: 'What happens after the website launches?',
    answer: 'The handoff depends on the agreement. It may include documentation, maintenance, analytics review or a separate SEO scope. Hosting, support and third-party costs are identified before launch.',
  },
];

export default function WebsiteDesignSeoPage() {
  return (
    <>
      <Seo
        title="Website Design and SEO Services"
        absoluteTitle="Website Design and SEO Services | MetlifeDM"
        description="Website design and SEO services for US small businesses that need clear content, responsive development and a stronger foundation for search and leads."
        canonical="/services/professional-website-development-services"
        keywords="website design and SEO services, small business website design, SEO website development, responsive website development, website redesign services"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Website Design and SEO Services',
            description: 'Website strategy, design, development and search foundations for small businesses across the United States.',
            provider: { '@id': 'https://www.metlifedm.com/#organization' },
            areaServed: { '@type': 'Country', name: 'United States' },
            url: 'https://www.metlifedm.com/services/professional-website-development-services',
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
          src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1920&q=80&auto=format&fit=crop"
          alt="Website design and SEO services being planned for a small business"
        />
        <Container className="relative z-10">
          <Eyebrow number="00" light>Website design / SEO foundations</Eyebrow>
          <h1 className="text-display-hero mt-8 max-w-4xl text-ivory">
            Website Design and SEO Services <span className="text-italic-fraunces text-ultra-soft">Built to Convert</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/75">
            Website design and SEO services should make it easier for potential customers to understand your offer,
            trust the business and take the next step. MetlifeDM plans and builds responsive websites for US small
            businesses with search structure, useful content and conversion paths considered from the beginning.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/consultation" size="lg" variant="inverse">Discuss your website project <ArrowUpRight size={16} /></Button>
            <Button to="/portfolio" size="lg" variant="ghost" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-ink">View selected website work</Button>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow number="01">Who it is for</Eyebrow>
              <h2 className="text-display-lg mt-4">Small business website design built around the customer journey.</h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-slate">
              <p>
                This service is for businesses whose current website is difficult to use, slow to update or unclear
                about what the company provides. It also supports new businesses that need a credible foundation before
                investing in SEO, Google Ads or content marketing.
              </p>
              <p>
                A visitor should be able to identify the service, decide whether it fits and find a sensible next step.
                Search engines need a similarly clear structure. When pages compete with one another, navigation hides
                important content or every service is compressed into one page, both customers and search systems have
                less context.
              </p>
              <p>
                We address those problems through content planning, information architecture, responsive design and
                technical implementation. The result is a website the business can explain and maintain rather than a
                collection of visual effects with no operating purpose.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivorySoft" spacing="lg">
        <Container>
          <Eyebrow number="02">Website design process</Eyebrow>
          <h2 className="text-display-lg mt-4 max-w-3xl">How website design and search foundations are developed together.</h2>
          <div className="mt-14 grid gap-px border border-hairline bg-hairline md:grid-cols-2">
            {process.map(([title, description], index) => (
              <article key={title} className="bg-ivory p-8 md:p-10">
                <div className="text-mono text-xs text-ultra">0{index + 1}</div>
                <h3 className="mt-4 text-xl font-medium">{title}</h3>
                <p className="mt-4 leading-relaxed text-slate">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow number="03">Project scope</Eyebrow>
              <h2 className="text-display-lg mt-4">What a website design and SEO engagement can include.</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate">
                Not every website needs every feature. The proposal identifies the pages, integrations, content work,
                technical requirements and responsibilities that apply to the project.
              </p>
            </div>
            <ul className="space-y-4 border-t border-hairline pt-6">
              {deliverables.map((item) => (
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
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow number="04" light>Website pricing</Eyebrow>
              <h2 className="text-display-lg mt-4 text-ivory">What determines the cost of a small business website?</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-ivory/70">
              <p>
                The main variables are page count, content readiness, custom design, ecommerce, booking or CRM
                integrations, accessibility requirements and migration risk. A focused service website is a different
                project from a multi-location platform or online store.
              </p>
              <p>
                We confirm those requirements before quoting. The proposal separates the project fee from optional
                maintenance, hosting and third-party software so the ongoing cost is clear. If a business needs search
                work after launch, that is scoped through our
                <Link to="/services/search-engine-optimization-seo" className="mx-1 text-ivory link-underline">SEO services for small business</Link>.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Eyebrow number="05">Buildcare Interiors</Eyebrow>
            <h2 className="text-display-lg mt-4">From referral-only visibility to a professional website and enquiry path.</h2>
            <p className="mt-6 text-lg leading-relaxed text-slate">
              Buildcare Interiors needed a modern website that explained its construction and interior services clearly.
              The delivered work included a responsive website, clearer service information and an online enquiry path.
              No verified ranking, traffic or lead percentage is published for the project, so we do not present one.
            </p>
            <Link
              to="/case-studies/building-a-digital-presence-that-generates-qualified-construction-leads"
              className="mt-7 inline-flex items-center gap-2 link-underline"
            >
              Review the Buildcare Interiors website case study <ArrowUpRight size={15} />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="ivorySoft" spacing="lg">
        <Container>
          <div className="mx-auto max-w-4xl">
            <Eyebrow number="06">Website questions</Eyebrow>
            <h2 className="text-display-lg mt-4">What small businesses ask before a website project.</h2>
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
          <Eyebrow light className="justify-center">Plan the project</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl text-display-lg text-ivory">Build a website around the information your customers need.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ivory/70">
            Tell us what the current website cannot do, which services matter and how customers should contact or buy
            from the business. We will identify the content and technical scope before recommending a build.
          </p>
          <Button to="/consultation" size="lg" variant="inverse" className="mt-9">Book a website consultation</Button>
        </Container>
      </Section>
    </>
  );
}
