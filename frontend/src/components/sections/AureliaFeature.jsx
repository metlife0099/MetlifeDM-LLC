import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AureliaFeature() {
  return (
    <Link
      to="/portfolio/aurelia"
      className="group grid overflow-hidden rounded-lg bg-ink text-ivory md:grid-cols-[1.45fr_1fr] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-ultra"
    >
      <div className="overflow-hidden bg-ink-soft">
        <img
          src="/images/aurelia-1280.webp"
          srcSet="/images/aurelia-640.webp 640w, /images/aurelia-1280.webp 1280w"
          sizes="(min-width: 768px) 55vw, 100vw"
          width="1280" height="720" loading="lazy"
          alt="Aurelia’s waterfront tower at sunset with its interactive floor selector"
          className="size-full object-cover object-right motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
        <span className="text-mono text-xs uppercase tracking-widest text-ivory/75">Real estate / Interactive tour</span>
        <span className="text-display-md mt-4">Aurelia</span>
        <p className="mt-4 leading-relaxed text-ivory/80">
          Explore a Miami Beach concept from the lobby to the penthouse. Choose a floor, step inside a room and watch the waterfront turn from sunset to night.
        </p>
        <span className="mt-7 inline-flex items-center gap-3 border-b border-ivory/60 pb-1 font-medium">
          Explore Aurelia <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
        </span>
      </div>
    </Link>
  );
}
