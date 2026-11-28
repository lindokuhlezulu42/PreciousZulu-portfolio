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
  { top: '12%', left: '20%', delay: 2, repeatDelay: 7 },
  { top: '30%', left: '55%', delay: 6, repeatDelay: 9 },
  { top: '8%', left: '70%', delay: 10, repeatDelay: 11 },
];

export function StarField() {
  const reduceMotion = useReducedMotion();
  return (
    <>
      {stars.map((s, i) => (
        <motion.span
          key={`star-${i}`}
          className="absolute rounded-full bg-primary"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            boxShadow: s.glow ? '0 0 6px 1px hsl(var(--primary) / 0.8)' : undefined,
          }}
          initial={{ opacity: 0.2 }}
          animate={reduceMotion ? { opacity: 0.5 } : { opacity: [0.15, 0.9, 0.15], scale: [0.6, 1.3, 0.6] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {!reduceMotion &&
        shootingStars.map((s, i) => (
          <motion.span
            key={`shoot-${i}`}
            className="absolute h-[2px] w-24 rounded-full origin-left"
            style={{
              top: s.top,
              left: s.left,
              rotate: -30,
              background: 'linear-gradient(90deg, hsl(var(--primary)), transparent)',
              boxShadow: '0 0 6px hsl(var(--primary) / 0.7)',
            }}
            initial={{ opacity: 0, x: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], x: [0, -260], y: [0, 150] }}
            transition={{ duration: 1.2, delay: s.delay, repeat: Infinity, repeatDelay: s.repeatDelay, ease: 'easeOut' }}
          />
        ))}
    </>
  );
}

export function PageBackground() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -inset-16 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 50% at 50% 20%, black 20%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 50% at 50% 20%, black 20%, transparent 100%)',
        }}
        animate={reduceMotion ? undefined : { x: [0, 64], y: [0, 64] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute -top-32 left-1/2 w-[40rem] h-[24rem] rounded-full bg-primary/10 blur-[120px]"
        style={{ x: '-50%' }}
        animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[100px]"
        animate={reduceMotion ? undefined : { x: [0, -80, 0], y: [0, -60, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      {!reduceMotion &&
        particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-primary"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            initial={{ opacity: 0 }}
            animate={{ y: [0, -50, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      <StarField />
    </div>
  );
}

/* ---------- Animated page header ---------- */

export function PageHeader({ badge, title, children }) {
  const words = title.split(' ');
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
          transition={{ duration: 1.2, delay: 0.8, repeat: Infinity, repeatDelay: 4 }}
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
          <motion.div
            className="absolute -inset-full"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 260deg, hsl(var(--primary)) 330deg, transparent 360deg)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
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
