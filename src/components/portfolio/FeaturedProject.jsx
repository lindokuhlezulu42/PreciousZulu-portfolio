import React from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, Check, Search, Users, ShieldCheck, Phone, Wrench } from 'lucide-react';
import { TiltCard, Shine, EASE, useIsLite } from './motion';

const featuredProject = {
  title: 'LocalLink',
  subtitle: 'Community Services Directory',
  tagline: 'Linking residents with local service providers they can trust',
  description:
    'A full-stack platform that connects residents with local trades, tutors and small businesses. Residents search by service and suburb, compare verified provider profiles with real contact details and indicative prices, then contact the provider directly — while providers create a free listing to get found.',
  highlights: [
    'Search by category & suburb',
    'Verified provider profiles',
    'Indicative pricing & contact details',
    'Free provider listings & accounts',
  ],
  tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'JavaScript'],
  link: 'https://local-link-repo-frontend.vercel.app/',
  year: '2026',
};

const steps = [
  { icon: Search, title: 'Find a service', text: 'Choose a category and see local providers in your area.' },
  { icon: ShieldCheck, title: 'Compare profiles', text: 'Review services, indicative prices and verified contact details.' },
  { icon: Phone, title: 'Contact directly', text: 'Request a quote from the provider who feels right for the job.' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/* Residents ⇄ LocalLink ⇄ Providers, with gold pulses travelling both ways */
function ConnectionDiagram() {
  // On phones the dots sit still (animating `left` re-lays out every frame)
  const lite = useIsLite();
  const node ='flex flex-col items-center gap-2 text-center';
  const bubble = 'w-12 h-12 rounded-2xl flex items-center justify-center border';
  return (
    <div className="flex items-center justify-between gap-2 mb-10">
      <div className={node}>
        <div className={`${bubble} bg-secondary border-border`}>
          <Users className="w-5 h-5 text-foreground" />
        </div>
        <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Residents</span>
      </div>

      {[0, 1].map((side) => (
        <React.Fragment key={side}>
          <div className="relative flex-1 h-px bg-border mb-6">
            <motion.span
              className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
              animate={lite ? { left: '30%' } : { left: side === 0 ? ['0%', '100%'] : ['100%', '0%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: side * 0.9 }}
            />
            <motion.span
              className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-primary/60"
              animate={lite ? { left: '70%' } : { left: side === 0 ? ['100%', '0%'] : ['0%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.45 + side * 0.9 }}
            />
          </div>
          {side === 0 && (
            <div className={node}>
              <motion.div
                className={`${bubble} bg-primary border-primary shadow-lg shadow-primary/30`}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="font-heading font-bold text-primary-foreground text-sm">LL</span>
              </motion.div>
              <span className="text-[11px] text-primary font-semibold uppercase tracking-wider">LocalLink</span>
            </div>
          )}
        </React.Fragment>
      ))}

      <div className={node}>
        <div className={`${bubble} bg-secondary border-border`}>
          <Wrench className="w-5 h-5 text-foreground" />
        </div>
        <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Providers</span>
      </div>
    </div>
  );
}

export default function FeaturedProject() {
  const p = featuredProject;
  const lite = useIsLite();
  return (
    <TiltCard
      as="article"
      variants={cardVariants}
      max={1.5}
      className="bg-gradient-to-br from-card via-card to-primary/5 border border-primary/20 rounded-2xl"
    >
      <div className="grid lg:grid-cols-5">
        {/* ---------- Left: story ---------- */}
        <div className="lg:col-span-3 p-6 sm:p-8 lg:p-10 space-y-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="relative overflow-hidden inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
              <motion.span
                className="flex"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                <Star className="w-3.5 h-3.5 text-primary fill-primary" />
              </motion.span>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Featured Project</span>
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
                initial={{ left: '-50%' }}
                animate={{ left: '150%' }}
                transition={{ duration: 1.5, repeat: lite ? 0 : Infinity, repeatDelay: 3 }}
              />
            </span>
            <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">{p.year}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-green-500/10 text-green-400">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-60 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-green-400" />
              </span>
              Live
            </span>
          </div>

          <div>
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground tracking-tight">{p.title}</h2>
            <p className="text-primary font-medium mt-2 text-lg">{p.subtitle}</p>
            <p className="text-sm text-muted-foreground mt-1 italic">{p.tagline}</p>
          </div>

          <p className="text-muted-foreground leading-relaxed max-w-xl">{p.description}</p>

          {/* Features */}
          <div>
            <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">Key Features</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {p.highlights.map((h, i) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </span>
                  {h}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="flex flex-wrap items-center gap-2">
            {p.tech.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 + i * 0.07 }}
                whileHover={{ y: -2 }}
                className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20 hover:bg-primary/20 transition-colors"
              >
                {t}
              </motion.span>
            ))}
          </div>

          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn relative overflow-hidden inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:-translate-y-0.5 transition-all hover:shadow-lg hover:shadow-primary/30"
          >
            <Shine />
            <span className="relative">View Live Site</span>
            <ExternalLink className="relative w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        </div>

        {/* ---------- Right: how it works ---------- */}
        <div className="lg:col-span-2 border-t lg:border-t-0 lg:border-l border-primary/15 bg-background/40 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">How It Works</h4>
          <p className="text-sm text-muted-foreground mb-8">
            LocalLink sits between residents and the local providers who can help them.
          </p>

          <ConnectionDiagram />

          {/* Steps with a line that draws down between them */}
          <div className="relative space-y-6">
            <motion.span
              aria-hidden="true"
              className="absolute left-5 top-5 bottom-5 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent origin-top"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
            />
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + i * 0.2, duration: 0.6, ease: EASE }}
                whileHover={{ x: 4 }}
                className="relative flex items-start gap-4"
              >
                <div className="relative z-10 w-10 h-10 shrink-0 rounded-xl bg-card border border-primary/30 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    <span className="text-primary mr-1.5">0{i + 1}</span>
                    {s.title}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-0.5">{s.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
