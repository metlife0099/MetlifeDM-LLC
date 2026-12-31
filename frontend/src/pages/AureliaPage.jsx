import { ArrowLeft, ArrowUpRight, ExternalLink, Layers, MoveHorizontal, Sunset } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/seo/Seo.jsx';
import Button from '@/components/ui/Button.jsx';
import { Container, Section } from '@/components/ui/Layout.jsx';

const guide = [
  [Layers, 'Choose a floor', 'Start in the lobby on 01. Floors 02–09 share a furnished two-bedroom layout. Select 10 for the penthouse with a private study and pool terrace.'],
  [MoveHorizontal, 'Step inside', 'Select a numbered spot on the plan to enter one of six room views. Drag to look around or use A and D. The arrow buttons take you to the next room.'],
  [Sunset, 'Change the light', 'Use the slider on the exterior or floor plan to move from sunset to night. Turn on the ocean sound if you’d like to hear the waves as you explore.'],
];

export default function AureliaPage() {
  return (
    <>
      <Seo
        absoluteTitle="Aurelia | Interactive Real Estate Tour | MetlifeDM"
        title="Aurelia"
        canonical="/portfolio/aurelia"
        description="Explore Aurelia, a Miami Beach real estate concept with interactive floor plans, six room views and a penthouse overlooking Biscayne Bay at sunset."
        ogImage="/images/aurelia-1280.webp"
      />
      <Section spacing="sm" divider={false}>
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <Link to="/portfolio" className="inline-flex items-center gap-2 hover:text-ultra">
              <ArrowLeft size={16} /> Portfolio
            </Link>
            <a href="/Aurelia.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ultra hover:underline underline-offset-4">
              Open tour in a new tab <ExternalLink size={15} />
            </a>
          </div>
          <div className="mt-6 mb-7 flex flex-wrap items-end justify-between gap-4">
            <h1 className="text-display-lg">Aurelia <span className="text-italic-fraunces text-ultra">residences</span></h1>
            <p className="max-w-md leading-relaxed text-ink/75">
              An interactive real estate concept for a fictional ten-story building on Biscayne Bay in Miami Beach.
            </p>
          </div>
          <iframe
            title="Aurelia interactive real estate tour"
            src="/Aurelia.html"
            width="100%"
            height="800"
            allowFullScreen
            className="block h-[clamp(580px,80svh,800px)] rounded-2xl border-0 bg-ink"
          />
          <a href="#tour-guide" className="mt-4 inline-block text-sm link-underline">How to explore the building</a>
        </Container>
      </Section>
      <Section id="tour-guide" spacing="md" className="scroll-mt-20">
        <Container>
          <h2 className="text-display-md">Inside the tour</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {guide.map(([Icon, title, text]) => (
              <div key={title} className="border-t border-hairline pt-6">
                <Icon size={24} strokeWidth={1.5} className="text-ultra" aria-hidden="true" />
                <h3 className="mt-4 text-display-sm">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink/70">The AI-generated views, layouts and dimensions are illustrative. Aurelia is a portfolio demonstration.</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Button to="/consultation">Discuss a property tour <ArrowUpRight size={16} /></Button>
            <Link to="/industries/real-estate" className="link-underline">Real estate marketing</Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
