import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { Container, Section, Eyebrow } from '@/components/ui/Layout.jsx';
import { QueryError, Spinner } from '@/components/ui/index.jsx';
import Seo from '@/components/seo/Seo.jsx';
import { CtaBanner, ServicesGrid } from '@/components/sections/index.jsx';
import { contentApi } from '@/api/index.js';
import ConstructionIndustryPage from '@/pages/ConstructionIndustryPage.jsx';
import { IndustryIntro, IndustryOverview, IndustryTopics } from '@/components/sections/IndustrySections.jsx';
import AureliaFeature from '@/components/sections/AureliaFeature.jsx';
import { industryCover } from '@/content/industries.js';
import { InteriorQuestions, InteriorServices } from '@/components/sections/InteriorServices.jsx';
import { interiorSchemas } from '@/content/interiorServices.js';

export default function IndustryDetailsPage() {
  const { slug } = useParams();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['industry', slug],
    queryFn: () => contentApi.getIndustryBySlug(slug),
    enabled: !!slug,
  });

  if (isLoading) {
    return <div className="grid place-items-center min-h-[60vh]"><Spinner size={32} className="text-ultra" /></div>;
  }
  if (!data && error && error.response?.status !== 404) {
    return <Section spacing="xl"><Container><QueryError title="This industry could not be loaded." onRetry={refetch} /></Container></Section>;
  }
  if (!data?.industry || error?.response?.status === 404) {
    return (
      <Section spacing="xl">
        <Container>
          <Eyebrow>404 / Not found</Eyebrow>
          <h1 className="text-display-lg mt-4">Industry not found</h1>
          <Link to="/industries" className="mt-8 inline-block link-underline text-ink">← All industries</Link>
        </Container>
      </Section>
    );
  }

  const ind = data.industry;
  if (ind.slug === 'construction') return <ConstructionIndustryPage industry={ind} />;
  const interior = ind.slug === 'interior-design';

  const customTitle = ind.seo?.metaTitle?.replace(/\s*[|·-]\s*MetlifeDM( LLC)?$/i, '').replace(/&/g, 'and').trim();
  const title = customTitle && customTitle.length <= 53 ? customTitle : `${ind.name} Digital Marketing`;
  const relatedCases = data.relatedCaseStudies || ind.caseStudies || [];
  const recommendedServices = data.recommendedServices || ind.recommendedServices || [];

  return (
    <>
      <Seo
        title={title}
        absoluteTitle={`${title} | MetlifeDM`}
        description={ind.seo?.metaDescription || ind.shortDescription}
        keywords={ind.seo?.keywords?.length > 0 ? ind.seo.keywords.join(', ') : undefined}
        ogImage={ind.seo?.ogImage || industryCover(ind).src}
        jsonLd={interior ? interiorSchemas : undefined}
      />

      <IndustryIntro industry={ind} heading={interior && <>Websites, SEO and 3D modeling <span className="text-italic-fraunces text-ultra">for interior designers.</span></>} />
      {interior && <InteriorServices industry={ind} />}
      {ind.slug === 'real-estate' && (
        <Section spacing="md">
          <Container>
            <h2 className="text-display-md mb-8">An interactive property tour</h2>
            <AureliaFeature />
          </Container>
        </Section>
      )}
      <IndustryOverview industry={ind} />
      <IndustryTopics industry={ind} />

      {/* Recommended services */}
      {recommendedServices.length > 0 && (
        <Section tone="ivory" spacing="lg">
          <Container>
            <div className="flex items-end justify-between mb-10 gap-6 flex-wrap">
              <div>
                <Eyebrow number="04">Where the solution starts</Eyebrow>
                <h2 className="text-display-lg mt-4">
                  Recommended services.
                </h2>
              </div>
              <Link to="/services" className="text-mono text-xs uppercase tracking-widest link-underline text-ink">
                All services →
              </Link>
            </div>
            <ServicesGrid services={recommendedServices} showAll={false} />
          </Container>
        </Section>
      )}

      {/* Related case studies */}
      {relatedCases.length > 0 && (
        <Section tone="ivory" spacing="lg">
          <Container>
            <div className="flex items-end justify-between mb-10 gap-6 flex-wrap">
              <div>
                <Eyebrow number="05">Evidence</Eyebrow>
                <h2 className="text-display-lg mt-4">Related case studies</h2>
              </div>
              <Link to="/case-studies" className="text-mono text-xs uppercase tracking-widest link-underline text-ink">
                All case studies →
              </Link>
            </div>
            <div className="divide-editorial border-t border-hairline">
              {relatedCases.map((c, i) => (
                <div key={c._id}>
                  <Link
                    to={`/case-studies/${c.slug}`}
                    className="py-8 grid grid-cols-[auto_1fr_auto] gap-6 items-center group"
                  >
                    <span className="num-plate text-slate text-sm">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-display-sm group-hover:text-ultra transition-colors">{c.title}</h3>
                      {(c.summary || c.tagline) && <p className="text-slate text-sm mt-2 max-w-xl">{c.summary || c.tagline}</p>}
                    </div>
                    <ArrowUpRight size={20} strokeWidth={1.25} className="group-hover:rotate-45 transition-transform duration-300" />
                  </Link>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {interior ? (
        <>
          <InteriorQuestions />
          <CtaBanner
            eyebrow="Talk to MetlifeDM"
            title="What’s next for your studio?"
            subtitle="Bring your website address or a room sketch to the call. We’ll discuss the work you need, what you already have and what to include in your quote."
            secondary={{ label: 'Send a brief', href: '/contact' }}
          />
        </>
      ) : (
        <CtaBanner
          title="What would you like to change?"
          subtitle="Tell us where people find you today and what makes a good inquiry for your team."
        />
      )}
    </>
  );
}
