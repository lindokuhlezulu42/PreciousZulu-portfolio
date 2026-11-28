import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, MapPin, Download, Code2, Briefcase, Sparkles, Database, Globe, Cpu } from 'lucide-react';
import { StarField } from '../components/portfolio/motion';

const PROFILE_IMG = "/Lindo.jpg";
const BG_IMG = "https://media.base44.com/images/public/user_691b54e14653d92192f8e259/c9e7277dc_image.jpg";
const CV_URL = encodeURI("/LINDOKUHLEPRECIOUS CV.pdf");

const EASE = [0.22, 1, 0.36, 1];

const roles = ['Web Developer', 'Software Developer', 'Problem Solver', 'Lifelong Learner'];

const stats = [
  { to: 3, from: 0, suffix: '+', label: 'Projects Delivered' },
  { to: 12, from: 0, suffix: '', label: 'Technologies' },
  { to: 2026, from: 2000, suffix: '', label: 'Graduating' },
];

const stack = ['React', 'Node.js', 'JavaScript', 'PostgreSQL'];

const marqueeItems = [
  'React', 'JavaScript', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS',
  'PostgreSQL', 'Git', 'REST APIs', 'Responsive Design', 'Problem Solving',
];

const orbitIcons = [
  { Icon: Code2, pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { Icon: Database, pos: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
  { Icon: Globe, pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { Icon: Cpu, pos: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' },
];

// Fixed positions so particles don't jump between renders
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  top: `${(i * 37 + 11) % 100}%`,
  size: 2 + (i % 3),
  duration: 6 + (i % 5) * 1.5,
  delay: (i % 7) * 0.6,
}));

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.15 + i * 0.12, ease: EASE },
  }),
};

/* ---------- Pieces ---------- */

const WHITE = 'hsl(0 0% 95%)';
const GOLD = 'hsl(43 96% 56%)';

function AnimatedWord({ text, delay = 0, waveDelay = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`inline-flex overflow-hidden pb-2 ${className}`} aria-hidden="true">
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '110%', rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: delay + i * 0.045, ease: EASE }}
        >
          {/* Gold shimmer wave that rolls through the letters */}
          <motion.span
            className="inline-block"
            style={{ color: WHITE }}
            animate={reduceMotion ? undefined : { color: [WHITE, GOLD, WHITE], y: [0, -6, 0] }}
            transition={{
              duration: 0.9,
              delay: 2.4 + waveDelay + i * 0.07,
              repeat: Infinity,
              repeatDelay: 6,
              ease: 'easeInOut',
            }}
          >
            {char}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}

function Magnetic({ children, strength = 0.35 }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        if (reduceMotion) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.div>
  );
}

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div
      className="relative overflow-hidden border-y border-border/50 bg-background/40 backdrop-blur-sm py-4"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max gap-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap transition-colors hover:text-primary"
          >
            {item}
            <Sparkles className="w-3.5 h-3.5 text-primary/60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom text-primary">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="inline-block whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
      {/* Blinking caret */}
      <motion.span
        aria-hidden="true"
        className="ml-1 inline-block w-[3px] h-[1em] self-center rounded-sm bg-primary"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity, ease: 'steps(2)' }}
      />
    </span>
  );
}

function CountUp({ from, to, suffix, duration = 1800, delay = 900 }) {
  const [value, setValue] = useState(from);

  useEffect(() => {
    let frame;
    let start;
    const easeOut = (t) => 1 - Math.pow(1 - t, 4);
    const tick = (now) => {
      if (start === undefined) start = now;
      const t = Math.min((now - start) / duration, 1);
      setValue(Math.round(from + (to - from) * easeOut(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    const timer = setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [from, to, duration, delay]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  const reduceMotion = useReducedMotion();

  // Mouse-driven parallax for the portrait
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const cardShiftX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const cardShiftY = useTransform(sy, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const glowY = useTransform(sy, [-0.5, 0.5], [-30, 30]);

  // Cursor spotlight
  const spotX = useMotionValue(-1000);
  const spotY = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${spotX}px ${spotY}px, hsl(var(--primary) / 0.09), transparent 70%)`;

  const handleMouseMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };
  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* ---------- Background ---------- */}
      <div className="absolute inset-0" aria-hidden="true">
        <motion.img
          src={BG_IMG}
          alt=""
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />

        {/* Slowly drifting grid */}
        <motion.div
          className="absolute -inset-16 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 60% 55% at 50% 40%, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 40%, black 30%, transparent 100%)',
          }}
          animate={reduceMotion ? undefined : { x: [0, 64], y: [0, 64] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />

        {/* Breathing glow orbs */}
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute top-[15%] right-[8%] w-[30rem] h-[30rem] rounded-full bg-primary/10 blur-[120px]"
          animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[5%] left-[5%] w-80 h-80 rounded-full bg-primary/5 blur-[100px]"
          animate={reduceMotion ? undefined : { x: [0, 60, 0], y: [0, -40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating gold particles */}
        {!reduceMotion &&
          particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-primary"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              initial={{ opacity: 0 }}
              animate={{ y: [0, -40, 0], opacity: [0, 0.6, 0] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}

        {/* Twinkling gold stars + shooting stars (shared with every page) */}
        <StarField />

        {/* Cursor spotlight */}
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      </div>

      {/* ---------- Content ---------- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-32 lg:pt-32">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left: Text */}
          <motion.div initial="hidden" animate="visible" className="lg:col-span-7 space-y-9">
            <motion.div variants={fadeUp} custom={0} className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-primary opacity-60 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-primary" />
                </span>
                <span className="text-primary text-xs font-semibold tracking-wide uppercase">Open to Work</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                South Africa · Remote & On-site
              </span>
            </motion.div>

            <div className="space-y-5">
              <motion.p
                variants={fadeUp}
                custom={1}
                className="flex items-center gap-3 text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground"
              >
                <motion.span
                  className="h-px bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: 40 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
                />
                Hello, I'm
              </motion.p>

              <h1
                className="font-heading text-5xl sm:text-6xl xl:text-7xl font-bold text-foreground leading-[1.05] tracking-tight"
                aria-label="PRECIOUS HEAVENS"
              >
                <AnimatedWord text="Precious" delay={0.35} />
                <br />
                <AnimatedWord text="Heavens" delay={0.75} waveDelay={0.56} />
                <motion.span
                  className="inline-block text-primary"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 1.15 }}
                  aria-hidden="true"
                >
                  .
                </motion.span>
              </h1>

              <motion.p
                variants={fadeUp}
                custom={4}
                className="font-heading text-xl sm:text-2xl font-medium text-foreground/90"
              >
                Intermediate <RotatingRole />
              </motion.p>

              <motion.p
                variants={fadeUp}
                custom={5}
                className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed"
              >
                I build responsive websites and software applications with clean, efficient code —
                turning ideas into practical digital solutions. Driven by problem-solving and a
                constant appetite for learning new technologies.
              </motion.p>
            </div>

            <motion.div variants={fadeUp} custom={6} className="flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link
                  to="/contact"
                  className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/30"
                >
                  {/* Shine sweep */}
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/30 transition-all duration-700 group-hover:left-[150%]" />
                  <span className="relative">Let's Work Together</span>
                  <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-border bg-card/40 backdrop-blur-sm text-foreground rounded-lg font-semibold text-sm transition-colors duration-300 hover:border-primary/50 hover:bg-secondary"
                >
                  View Projects
                </Link>
              </Magnetic>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                Download CV
              </a>
            </motion.div>

            {/* Stats */}
            <motion.dl
              variants={fadeUp}
              custom={7}
              className="relative grid grid-cols-3 max-w-lg pt-8"
            >
              <motion.span
                className="absolute top-0 left-0 h-px bg-border/60"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, delay: 1, ease: EASE }}
              />
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className={`group cursor-default ${i > 0 ? 'pl-6 border-l border-border/60' : ''}`}
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-heading text-3xl font-bold text-foreground tracking-tight tabular-nums transition-colors duration-300 group-hover:text-primary">
                    <CountUp from={stat.from} to={stat.to} suffix={stat.suffix} />
                  </dd>
                  <p className="text-xs text-muted-foreground mt-1.5 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right: Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pr-12" style={{ perspective: 1200 }}>
            <motion.div
              initial={{ opacity: 0, y: 60, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative w-72 sm:w-80 lg:w-[22rem] xl:w-96"
            >
              {/* Spinning dashed ring */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="absolute -inset-10 rounded-full border border-dashed border-primary/15"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                />
              )}

              {/* Orbiting tech icons */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="absolute -inset-10 hidden md:block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 360 }}
                  transition={{
                    opacity: { duration: 0.8, delay: 1.8 },
                    scale: { duration: 0.8, delay: 1.8 },
                    rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
                  }}
                >
                  {orbitIcons.map(({ Icon, pos }, i) => (
                    <div key={i} className={`absolute ${pos}`}>
                      <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                        className="w-9 h-9 rounded-full bg-card/90 border border-primary/30 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-primary/10"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Offset frame draws in */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl border border-primary/30"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: 16, y: 16, opacity: 1 }}
                transition={{ duration: 0.9, delay: 1, ease: EASE }}
              />

              {/* Photo with reveal mask */}
              <motion.div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-card shadow-2xl shadow-black/50"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
              >
                <motion.img
                  src={PROFILE_IMG}
                  alt="Precious Zulu"
                  className="w-full h-full object-cover object-top"
                  initial={{ scale: 1.25 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
                {/* Light sweep across photo */}
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
                  initial={{ left: '-50%' }}
                  animate={{ left: '150%' }}
                  transition={{ duration: 1.4, delay: 1.7, ease: 'easeInOut', repeat: Infinity, repeatDelay: 6 }}
                />
              </motion.div>

              {/* Floating card: role */}
              <motion.div
                style={{ x: cardShiftX, y: cardShiftY }}
                className="absolute -left-6 sm:-left-10 bottom-10"
              >
                <motion.div
                  initial={{ opacity: 0, x: -30, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: 1.3, ease: EASE }}
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card/90 backdrop-blur-md border border-border shadow-xl"
                  >
                    <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
                      <Briefcase className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground leading-tight">Intermediate Developer</p>
                      <p className="text-xs text-muted-foreground">Available immediately</p>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Floating card: stack */}
              <motion.div
                style={{ x: cardShiftX, y: cardShiftY }}
                className="absolute -right-4 sm:-right-8 top-8 hidden sm:block"
              >
                <motion.div
                  initial={{ opacity: 0, x: 30, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: 1.5, ease: EASE }}
                >
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="px-4 py-3 rounded-xl bg-card/90 backdrop-blur-md border border-border shadow-xl"
                  >
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground mb-2">
                      <Code2 className="w-3.5 h-3.5 text-primary" />
                      Core Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5 max-w-[10rem]">
                      {stack.map((t, i) => (
                        <motion.span
                          key={t}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 1.7 + i * 0.08 }}
                          className="px-2 py-0.5 rounded-md bg-secondary text-[11px] text-secondary-foreground"
                        >
                          {t}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Small sparkle badge */}
              <motion.div
                aria-hidden="true"
                className="absolute -top-5 left-6 w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 1.6 }}
              >
                <motion.span
                  animate={reduceMotion ? undefined : { rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                  className="flex"
                >
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </motion.span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scrolling tech strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.8, ease: EASE }}
        className="absolute bottom-0 inset-x-0 z-10"
        aria-hidden="true"
      >
        <Marquee />
      </motion.div>
    </section>
  );
}
