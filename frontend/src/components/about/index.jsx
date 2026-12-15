import { motion } from 'framer-motion';
import {
  Zap,
  BarChart3,
  Sparkles,
  Rocket,
  Mail,
  ArrowUpRight,
  ArrowRight,
  TriangleAlert,
  Flame,
} from 'lucide-react';
import { Container, Section, Eyebrow } from '@/components/ui/Layout.jsx';
import Button from '@/components/ui/Button.jsx';

/* ================== 1. GROWTH STORY (problem / turn split) ================== */
export const GrowthStory = () => (
  <Section tone="ink" spacing="xl" divider={false} className="relative overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink via-ink/95 to-ink" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-transparent to-ink" />
    </div>

    <Container className="relative z-10">
      <div className="max-w-3xl">
        <Eyebrow number="01" light>How we think</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-display-hero mt-6 text-ivory"
        >
          Marketing built around <span className="text-italic-fraunces text-ultra-soft">real business problems.</span>
        </motion.h2>
        <p className="text-ivory/70 text-lg mt-6 leading-relaxed max-w-xl">
          MetlifeDM helps US businesses understand what is limiting digital growth and decide what to fix first.
          That may be search visibility, paid acquisition, the website experience or the way leads are handled.
        </p>
      </div>

      <div className="mt-16 grid lg:grid-cols-2 gap-px bg-ivory/10 border border-ivory/10 relative">
        {/* The problem */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="bg-ink-soft/95 backdrop-blur-sm p-10 md:p-14 hover-lift"
        >
          <div className="w-12 h-12 grid place-items-center bg-ivory/10 text-ivory/70 mb-6">
            <TriangleAlert size={20} strokeWidth={1.5} />
          </div>
          <div className="text-mono text-xs uppercase tracking-widest text-ivory/40 mb-4">The problem</div>
          <p className="text-ivory/85 text-lg leading-relaxed">
            Marketing activity can look busy without producing useful business information.
          </p>
          <p className="text-ivory/60 mt-5 leading-relaxed">
            A business may be publishing content, paying for clicks and redesigning pages without knowing where
            prospects lose confidence or why enquiries fail to convert. More activity will not solve a problem
            that has not been diagnosed.
          </p>
        </motion.div>

        {/* Center connector — desktop only */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 place-items-center bg-ivory text-ink rounded-full shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)]"
        >
          <ArrowRight size={22} strokeWidth={1.5} />
        </motion.div>

        {/* The turn */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="bg-ultra/95 backdrop-blur-sm p-10 md:p-14 relative overflow-hidden hover-glow"
        >
          <div className="w-12 h-12 grid place-items-center bg-ivory/15 text-ivory mb-6">
            <Flame size={20} strokeWidth={1.5} />
          </div>
          <div className="text-mono text-xs uppercase tracking-widest text-ivory/70 mb-4">The turn</div>
          <p className="text-ivory text-lg leading-relaxed font-medium">
            We begin with the commercial goal, the customer journey and the evidence already available.
          </p>
          <p className="text-ivory/85 mt-5 leading-relaxed">
            Our team reviews the offer, audience, search demand, campaigns, website, measurement and follow-up
            process before recommending a scope of work.
          </p>
          <p className="text-ivory/85 mt-5 leading-relaxed">
            Clients can expect a clear explanation of what we found, which improvements matter most and how the
            work will be measured. We avoid promising outcomes that depend on factors outside our control.
          </p>
        </motion.div>
      </div>
    </Container>
  </Section>
);

/* ================== 2. CAPABILITY STRIP (hover-reveal) ================== */
const CAPABILITIES = [
  { icon: Zap, title: 'Focused strategy', desc: 'Priorities tied to a defined business problem, audience and customer journey.' },
  { icon: BarChart3, title: 'Useful measurement', desc: 'Reporting that connects marketing activity to enquiries, sales feedback and business decisions.' },
  { icon: Sparkles, title: 'Clear creative work', desc: 'Content and design that make the offer easier to understand and trust.' },
  { icon: Rocket, title: 'Structured delivery', desc: 'Documented scopes, review points and practical next steps throughout the engagement.' },
];

export const CapabilityStrip = () => (
  <Section tone="ivory" spacing="lg">
    <Container>
      <div className="max-w-2xl mb-14">
        <Eyebrow number="02">What drives us</Eyebrow>
        <h2 className="text-display-lg mt-4">
          The standards behind <span className="text-italic-fraunces text-ultra">every engagement.</span>
        </h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CAPABILITIES.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden border border-hairline hover:border-ink bg-ivory-soft aspect-square p-8 flex flex-col justify-between transition-colors duration-500 hover-lift"
          >
            <div className="w-12 h-12 grid place-items-center bg-ink text-ivory group-hover:bg-ultra transition-colors duration-500">
              <c.icon size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-display-sm">{c.title}</h3>
              <p className="text-slate text-sm mt-2 leading-relaxed max-h-0 group-hover:max-h-24 overflow-hidden transition-[max-height] duration-500 ease-editorial">
                {c.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
);

/* ================== 3. ABOUT INTRO BAND (split image card) ================== */
export const AboutIntroBand = () => (
  <Section tone="ivory" spacing="lg">
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid lg:grid-cols-2 border border-hairline"
      >
        <div className="p-10 md:p-14 flex flex-col justify-center">
          <Eyebrow number="03">About us</Eyebrow>
          <p className="text-slate mt-3 max-w-md leading-relaxed">
            Senior digital strategy and implementation for businesses that want clearer priorities.
          </p>
          <div className="mt-6 inline-flex w-fit items-center gap-2 bg-ultra-tint text-ultra text-mono text-xs uppercase tracking-widest px-4 py-2">
            Built for practical, sustainable growth
          </div>
          <h2 className="text-display-lg mt-6">
            Welcome to <span className="text-italic-fraunces text-ultra">MetlifeDM LLC.</span>
          </h2>
          <p className="text-slate mt-6 leading-relaxed">
            MetlifeDM LLC is a US-based digital marketing agency working across SEO, paid media, social strategy,
            websites, analytics and customer operations. We bring these disciplines together when the customer
            journey crosses more than one channel.
          </p>
          <p className="text-slate mt-4 leading-relaxed">
            Our work starts with context. A local service business needs a different acquisition system than an
            ecommerce brand or a professional firm with a long sales cycle. We shape the scope around the market,
            internal capacity and evidence available.
          </p>
          <p className="text-slate mt-4 leading-relaxed">
            Clients receive a defined scope, clear review points and reporting that explains what changed. Where
            outcomes depend on competition, budget or sales follow-up, we say so plainly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="mailto:metlifedm4u@gmail.com" size="lg">
              <Mail size={16} strokeWidth={1.5} /> Email us
            </Button>
            <Button to="/consultation" variant="ghost" size="lg">
              Discuss your goals <ArrowUpRight size={14} strokeWidth={1.5} />
            </Button>
          </div>
        </div>
        <div className="relative min-h-80 lg:min-h-full img-zoom">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80&auto=format&fit=crop"
            alt="Marketing team reviewing a digital strategy together"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </motion.div>
    </Container>
  </Section>
);

/* ================== 4. WHY CHOOSE US (emoji badge cards) ================== */
const WHY_CHOOSE = [
  {
    emoji: '🛠️',
    title: 'Strategy before production',
    desc: 'We clarify the problem, audience and desired action before creating campaigns, content or website features.',
  },
  {
    emoji: '👨‍💻',
    title: 'Senior attention to the details',
    desc: 'Structure, messaging, measurement and technical quality are reviewed as parts of one customer experience.',
  },
  {
    emoji: '❤️',
    title: 'Direct and useful communication',
    desc: 'Clients should understand what is being done, why it matters, what we need from them and what happens next.',
  },
  {
    emoji: '⚡',
    title: 'A scope that fits the business',
    desc: 'We consider the market, team, budget and sales process instead of forcing every client into the same package.',
  },
];

export const WhyChooseUs = () => (
  <Section tone="ivorySoft" spacing="lg">
    <Container>
      <div className="max-w-2xl mb-14">
        <Eyebrow number="04">Why choose us</Eyebrow>
        <h2 className="text-display-lg mt-4">
          What clients can expect <span className="text-italic-fraunces text-ultra">from our team.</span>
        </h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {WHY_CHOOSE.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group border border-hairline hover:border-ink bg-ivory p-8 md:p-10 transition-colors duration-500 hover-lift"
          >
            <div className="w-14 h-14 grid place-items-center bg-sand group-hover:bg-ink text-2xl transition-colors duration-500 mb-6">
              {r.emoji}
            </div>
            <h3 className="text-display-sm leading-snug group-hover:text-ultra transition-colors duration-300">
              {r.title}
            </h3>
            <p className="text-slate text-sm mt-3 leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </Container>
  </Section>
);
