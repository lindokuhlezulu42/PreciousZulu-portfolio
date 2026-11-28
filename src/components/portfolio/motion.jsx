import React from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];

/*
 * True on phones/tablets (small screen or touch-only) and when the visitor
 * asked for reduced motion. Use it to skip effects that are too heavy for
 * mobile GPUs. Matches the media query used for .desktop-anim in index.css.
 */
const LITE_QUERY = '(max-width: 767px), (pointer: coarse), (prefers-reduced-motion: reduce)';

export function useIsLite() {
  const [lite, setLite] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia(LITE_QUERY).matches
  );
  React.useEffect(() => {
    const mq = window.matchMedia(LITE_QUERY);
    const onChange = () => setLite(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return lite;
}

/* Fade-up variants for staggered lists */
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const stagger = (staggerChildren = 0.12, delayChildren = 0.1) => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/* ---------- Animated page background ---------- */

const particles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 61 + 7) % 100}%`,
  top: `${(i * 43 + 13) % 100}%`,
  size: 2 + (i % 3),
  duration: 7 + (i % 4) * 1.5,
  delay: (i % 6) * 0.7,
}));

/* ---------- Twinkling stars + shooting stars ---------- */

// Same size (2–4px) and gold colour as the floating particles
const stars = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 71 + 17) % 100}%`,
  top: `${(i * 29 + 5) % 92}%`,
  size: 2 + (i % 3),
  duration: 2 + (i % 5) * 0.8,
  delay: (i % 9) * 0.45,
  glow: i % 6 === 0, // every 6th star gets a soft halo
}));

const shootingStars = [
  { top: '12%', left: '20%', delay: 2, cycle: 8.2 },
  { top: '30%', left: '55%', delay: 6, cycle: 10.2 },
  { top: '8%', left: '70%', delay: 10, cycle: 12.2 },
];

/*
 * Stars and shooting stars use plain CSS animations (see index.css),
 * which run on the GPU. Phones show every third star only (.star-extra
 * is hidden on small screens).
 */
export function StarField() {
  return (
    <>
      {stars.map((s, i) => (
        <span
          key={`star-${i}`}
          className={`absolute rounded-full bg-primary anim-twinkle ${i % 3 === 0 ? '' : 'star-extra'}`}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            boxShadow: s.glow ? '0 0 6px 1px hsl(var(--primary) / 0.8)' : undefined,
            '--dur': `${s.duration}s`,
            '--delay': `${s.delay}s`,
          }}
        />
      ))}

      {shootingStars.map((s, i) => (
        <span
          key={`shoot-${i}`}
          className="absolute h-[2px] w-24 rounded-full origin-left anim-shooting-star"
          style={{
            top: s.top,
            left: s.left,
            background: 'linear-gradient(90deg, hsl(var(--primary)), transparent)',
            boxShadow: '0 0 6px hsl(var(--primary) / 0.7)',
            '--dur': `${s.cycle}s`,
            '--delay': `${s.delay}s`,
          }}
        />
      ))}
    </>
  );
}

export function PageBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -inset-16 opacity-[0.05] anim-grid-drift desktop-anim"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 50% at 50% 20%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 20%, black 20%, transparent 100%)',
        }}
      />
      {/* Big soft glows: animated on desktop, still on phones */}
      <div className="absolute -top-32 left-1/2 w-[40rem] h-[24rem] rounded-full bg-primary/10 blur-[120px] anim-glow-pulse desktop-anim" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[100px] anim-glow-wander desktop-anim" />
      {particles.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full bg-primary anim-drift-up ${i % 2 ? 'star-extra' : ''}`}
          style={{ left: p.left, top: p.top, width: p.size, height: p.size, '--dur': `${p.duration}s`, '--delay': `${p.delay}s` }}
        />
      ))}
      <StarField />
    </div>
  );
}

/* ---------- Animated page header ---------- */

export function PageHeader({ badge, title, children }) {
  const words = title.split(' ');
  const lite = useIsLite();
  return (
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0, scale: 0.6, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
        className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-5 overflow-hidden"
      >
        <span className="relative flex w-1.5 h-1.5">
          <span className="absolute inline-flex w-full h-full rounded-full bg-primary opacity-60 animate-ping" />
          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-primary" />
        </span>
        {badge}
        {/* shine */}
        <motion.span
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
          initial={{ left: '-50%' }}
          animate={{ left: '150%' }}
          transition={{ duration: 1.2, delay: 0.8, repeat: lite ? 0 : Infinity, repeatDelay: 4 }}
        />
      </motion.span>

      <h2
        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight"
        aria-label={title}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-1 mr-[0.25em] last:mr-0" aria-hidden="true">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', rotate: 6 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>

      <motion.div
        className="mx-auto h-0.5 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent mb-5"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: 120, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
      />

      {children && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

/* ---------- Tilt card with cursor spotlight ---------- */

export function TiltCard({ children, className = '', max = 6, as = 'div', borderGlow = false, ...rest }) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 180, damping: 18 });
  const sy = useSpring(py, { stiffness: 180, damping: 18 });
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const spotX = useTransform(px, (v) => `${v * 100}%`);
  const spotY = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX} ${spotY}, hsl(var(--primary) / 0.12), transparent 70%)`;

  const Comp = as === 'article' ? motion.article : motion.div;

  return (
    <Comp
      {...rest}
      onMouseMove={(e) => {
        if (reduceMotion) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      className={`group relative overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 ${className}`}
    >
      {borderGlow && (
        /* Gold light that travels around the border on hover */
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            padding: 1.5,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
          }}
        >
          {/* CSS spin (GPU) instead of a JS loop that ran even while invisible */}
          <div
            className="absolute -inset-full animate-spin"
            style={{
              animationDuration: '3.5s',
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 260deg, hsl(var(--primary)) 330deg, transparent 360deg)',
            }}
          />
        </div>
      )}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative h-full flex flex-col">{children}</div>
    </Comp>
  );
}

/* ---------- Icon tile that wiggles on card hover ---------- */

export function IconTile({ icon: Icon, className = '' }) {
  return (
    <motion.div
      className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary/20 ${className}`}
      whileHover={{ rotate: [0, -12, 12, -6, 0], scale: 1.1 }}
      transition={{ duration: 0.6 }}
    >
      <Icon className="w-6 h-6 text-primary transition-transform duration-500 group-hover:scale-110" />
    </motion.div>
  );
}

/* ---------- Shine-sweep primary button styles ---------- */

export function Shine() {
  return (
    <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/30 transition-all duration-700 group-hover/btn:left-[150%]" />
  );
}
