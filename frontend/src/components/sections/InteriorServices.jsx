import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Box, PanelsTopLeft, Plus } from 'lucide-react';
import { Container, Eyebrow, Section } from '@/components/ui/Layout.jsx';
import { Workflow } from './IndustrySections.jsx';
import { industryWorkflow, modelingWorkflow } from '@/content/industries.js';
import { interiorQuestions, interiorServices } from '@/content/interiorServices.js';

const [website, modeling] = interiorServices;

function StudioExample() {
  return (
    <figure>
      <div className="bg-white shadow-lg border border-hairline overflow-hidden rounded-lg">
        <div aria-hidden="true" className="bg-ivory flex gap-1.5 px-4 py-3 border-b border-hairline">
          {[1, 2, 3].map(i => <span key={i} className="size-2 bg-ink/20 rounded-full" />)}
        </div>
        <div className="p-4 sm:p-7">
          <p className="text-eyebrow mb-4">Selected work / Residential</p>
          <img src="/images/industries/studio-kitchen-1080.webp"
            srcSet="/images/industries/studio-kitchen-540.webp 540w, /images/industries/studio-kitchen-1080.webp 1080w"
            sizes="(min-width: 1024px) 42vw, 90vw" width="1080" height="720"
            alt="Kitchen with walnut cabinets, a marble island and oak stools" loading="lazy" />
          <p className="mt-5 text-display-sm">The walnut kitchen</p>
          <p className="text-sm mt-2 text-ink/75">A family kitchen with room for three at the island. Our brief was to keep the cook connected to the dining area while giving everyday appliances a place out of sight.</p>
        </div>
      </div>
      <figcaption className="mt-4 text-xs text-ink/65">Sample portfolio page with an AI-generated kitchen illustration.</figcaption>
    </figure>
  );
}

function ModelExample() {
  return (
    <figure className="lg:order-first">
      <img src="/images/industries/studio-model-1080.webp"
        srcSet="/images/industries/studio-model-540.webp 540w, /images/industries/studio-model-1080.webp 1080w"
        sizes="(min-width: 1024px) 45vw, 90vw" width="1080" height="1080" loading="lazy"
        alt="Cutaway view showing the space between a kitchen island, dining table and windows" />
      <figcaption className="mt-4 text-xs text-ink/65">AI-generated concept illustration of a kitchen and dining layout.</figcaption>
    </figure>
  );
}

function ServiceLink({ service, children }) {
  return (
    <Link to={`/contact?project=${service.id}`} className="mt-8 inline-flex items-center gap-2 text-ultra font-medium hover:underline underline-offset-4">
      {children} <ArrowUpRight size={18} aria-hidden="true" />
    </Link>
  );
}

function ServiceHeading({ service, number }) {
  return (
    <>
      <Eyebrow number={number}>Interior design services</Eyebrow>
      <h2 className="text-display-md mt-4 text-balance">{service.title}</h2>
      <p className="mt-5 text-lg text-ink/80 leading-relaxed">{service.summary}</p>
    </>
  );
}

export function InteriorServices({ industry }) {
  return (
    <div id="workflow" className="scroll-mt-20">
      <nav aria-label="Interior design services" className="bg-ink text-ivory">
        <Container className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ivory/25">
          {interiorServices.map(({ id, title }, i) => {
            const Icon = i ? Box : PanelsTopLeft;
            return (
              <a key={id} href={`#${id}`} className={`group flex items-center gap-4 py-6 md:py-9 ${i ? 'md:pl-9' : 'md:pr-9'}`}>
                <Icon className="shrink-0 text-ultra-tint" size={26} strokeWidth={1.4} />
                <span className="font-display text-xl xl:text-2xl">{title}</span>
                <ArrowDownRight className="ml-auto shrink-0 group-hover:translate-y-1 transition-transform" size={21} />
              </a>
            );
          })}
        </Container>
      </nav>
      <Section id={website.id} spacing="md" className="scroll-mt-20">
        <Container className="grid gap-10 lg:gap-20 lg:grid-cols-2 items-center">
          <div>
            <ServiceHeading number="01" service={website} />
            <div className="mt-8 space-y-5 text-ink/80 leading-relaxed">
              <p><Link className="text-ultra underline underline-offset-4" to="/services/professional-website-development-services">Portfolio website design</Link> starts with how clients browse. Let them jump from a kitchen to the rest of the home, see which parts your studio handled and ask about a similar project.</p>
              <p>For <Link className="text-ultra underline underline-offset-4" to="/services/search-engine-optimization-seo">SEO</Link>, we organize project pages by service and write useful titles and captions. Our <Link className="text-ultra underline underline-offset-4" to="/local-seo-services-for-small-business">local SEO</Link> work connects your service areas, studio details and Google Business Profile to the right pages.</p>
              <p>We can direct <Link className="text-ultra underline underline-offset-4" to="/services/google-ads-analytics-management">Google Ads</Link> for full-home renovations to a renovation portfolio. A <Link className="text-ultra underline underline-offset-4" to="/services/social-media-marketing-advertising">social campaign</Link> can take someone from a saved room photo to the design story and a consultation request.</p>
            </div>
            <ServiceLink service={website}>Discuss your studio website</ServiceLink>
          </div>
          <StudioExample />
        </Container>
      </Section>
      <Workflow id="website-workflow" title={industry.workflowTitle || 'Website and marketing workflow'} steps={industryWorkflow(industry)} />
      <Section id={modeling.id} spacing="md" tone="ivorySoft" className="scroll-mt-20">
        <Container className="grid gap-10 lg:gap-20 lg:grid-cols-2 items-center">
          <div>
            <ServiceHeading number="02" service={modeling} />
            <dl className="mt-7 divide-y divide-hairline">
              {[
                ['Space planning', 'See how a sofa fits against a window wall or how moving the island changes the path between the kitchen and dining area.'],
                ['Furniture and finishes', 'Compare cabinet colors, materials and furniture sizes from the same angle. Use physical samples to confirm final colors and textures.'],
                ['Presentation files', 'Choose the views your client needs. An overhead view explains the layout while an eye-level rendering shows what they’ll see from the doorway. Agree on editable files, image sizes and revisions before work begins.'],
              ].map(([label, text]) => (
                <div key={label} className="py-4">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-ink/75 leading-relaxed mt-1">{text}</dd>
                </div>
              ))}
            </dl>
            <ServiceLink service={modeling}>Request a 3D modeling quote</ServiceLink>
          </div>
          <ModelExample />
        </Container>
      </Section>
      <Workflow id="modeling-workflow" title="3D modeling workflow" steps={modelingWorkflow(industry)} />
    </div>
  );
}

export function InteriorQuestions() {
  return (
    <Section spacing="md">
      <Container className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <Eyebrow>Project questions</Eyebrow>
          <h2 className="mt-5 text-display-md">Before you request a quote</h2>
        </div>
        <div>
          {interiorQuestions.map(({ question, answer }) => (
            <details key={question} className="group border-t last:border-b border-hairline py-5">
              <summary className="flex items-center justify-between gap-5 cursor-pointer font-medium hover:text-ultra list-none [&::-webkit-details-marker]:hidden">
                {question} <Plus size={18} className="shrink-0 group-open:rotate-45 transition-transform" />
              </summary>
              <p className="mt-3 text-ink/75 leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
