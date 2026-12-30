import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { industryList, industryCover } from '@/content/industries.js';
import { ArrowUpRight } from 'lucide-react';
import { Container, Section, Eyebrow, HeroImage } from '@/components/ui/Layout.jsx';
import { QueryError, Spinner } from '@/components/ui/index.jsx';
import Seo from '@/components/seo/Seo.jsx';
import { CtaBanner } from '@/components/sections/index.jsx';
import { contentApi } from '@/api/index.js';

export default function IndustriesPage() {
  const { data: industries = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['industries', 'list'],
    queryFn: () => contentApi.listIndustries({ limit: 30 }).then(industryList),
  });

  return (
    <>
      <Seo
        title="Industry-Specific Digital Marketing Solutions"
        description="Explore digital marketing for construction, interior design, real estate, healthcare, law firms, education, hospitality and ecommerce businesses."
        keywords="marketing by industry, industry specific marketing, construction marketing agency, healthcare marketing agency, real estate marketing agency, law firm marketing, ecommerce marketing agency"
      />

      <Section tone="ink" spacing="lg" divider={false} className="relative">
        <HeroImage
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80&auto=format&fit=crop"
          alt="Industry benchmark analytics"
        />
        <Container className="relative z-10">
          <Eyebrow number="00" light>Industries / Specialized playbooks</Eyebrow>
          <h1 className="text-display-hero mt-8 max-w-4xl text-ivory">
            We speak<br />
            <span className="text-italic-fraunces text-ultra-soft">your industry.</span>
          </h1>
          <p className="text-ivory/75 text-lg mt-8 max-w-xl leading-relaxed">
            A hotel needs direct bookings. A design studio needs project briefs. Explore how we plan websites
            and campaigns around the decisions your customers make.
          </p>
        </Container>
      </Section>

      <Section tone="ivory" spacing="lg" divider={false}>
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow number="01">Industry playbooks</Eyebrow>
            <h2 className="text-display-lg mt-4">Different markets need different customer journeys.</h2>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-24"><Spinner size={28} className="text-ultra" /></div>
          ) : isError ? (
            <QueryError title="Industries are temporarily unavailable." onRetry={refetch} />
          ) : industries.length === 0 ? (
            <div className="text-center py-24 text-slate">No industries yet.</div>
          ) : (
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
              {industries.map((industry) => {
                const cover = industryCover(industry);
                return (
                  <Link key={industry._id} to={`/industries/${industry.slug}`} className="group">
                    <div className="aspect-3/2 bg-sand overflow-hidden">
                      <img src={cover.src} srcSet={cover.srcSet} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                        alt="" loading="lazy" className={`size-full motion-safe:transition-transform duration-500 motion-safe:group-hover:scale-105 ${cover.logo ? 'object-contain' : 'object-cover'}`} />
                    </div>
                    <div className="mt-5 flex justify-between gap-3 items-center group-hover:text-ultra">
                      <h3 className="text-2xl">{industry.name}</h3>
                      <ArrowUpRight size={20} className="shrink-0 text-ultra" />
                    </div>
                    <p className="mt-3 text-sm text-ink/75 leading-relaxed">{industry.shortDescription}</p>
                  </Link>
                );
              })}
            </div>
          )}
        </Container>
      </Section>

      <CtaBanner
        title="Don't see your industry?"
        subtitle="We work across most B2B and B2C verticals. Book a call to check if we're the right fit."
      />
    </>
  );
}
