import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code, Heart, GraduationCap, Briefcase, MapPin, ArrowRight, Download,
  BookOpen, Lightbulb, Users, Rocket, Quote,
} from 'lucide-react';
import { PageBackground, TiltCard, IconTile, Shine, fadeUp, stagger, EASE, useIsLite } from '../components/portfolio/motion';
import PhotoCube from '../components/portfolio/PhotoCube';

const PHOTO = '/precious.jpg';
const CV_URL = '/Lindokuhle_Precious_CV.pdf';

const facts = [
  { icon: GraduationCap, label: 'Education', value: 'Diploma in Computer Science' },
  { icon: BookOpen, label: 'Currently', value: 'Advanced Diploma in Computer Science' },
  { icon: Briefcase, label: 'Experience', value: 'Intermediate Full Stack Developer' },
  { icon: MapPin, label: 'Location', value: 'Available Anywhere in South Africa' },
];

const values = [
  { icon: Lightbulb, title: 'Problem Solver', text: 'I enjoy breaking real-world problems down into practical, working solutions.' },
  { icon: Rocket, title: 'Always Learning', text: 'Continuous self-learning keeps my skills growing with every project.' },
  { icon: Users, title: 'Collaborative', text: 'I like building alongside others and contributing to innovative projects.' },
];

/* Heading that reveals word by word when scrolled into view */
function RevealHeading({ text, className = '' }) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={stagger(0.08)}
      className={`font-heading font-bold text-foreground tracking-tight ${className}`}
      aria-label={text}
    >
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-flex overflow-hidden pb-1 mr-[0.25em] last:mr-0" aria-hidden="true">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '110%', rotate: 5 },
              visible: { y: 0, rotate: 0, transition: { duration: 0.7, ease: EASE } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

function Eyebrow({ children }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground mb-3"
    >
      <motion.span
        className="h-px bg-primary"
        initial={{ width: 0 }}
        whileInView={{ width: 32 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      {children}
    </motion.p>
  );
}

export default function About() {
  // Phones / reduced motion: skip continuous decorative animations
  const lite = useIsLite();
  return (
    <section className="relative min-h-screen pt-28 pb-24 overflow-hidden">
      <PageBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 space-y-28">
        {/* ================= HERO ================= */}
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 sm:w-80 lg:w-full max-w-sm">
              {/* Offset frame */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 rounded-3xl border border-primary/40"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: -16, y: 16, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
              />
              {/* Glow */}
              <motion.div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2rem] bg-primary/10 blur-3xl"
                animate={lite ? undefined : { opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Image reveal */}
              <motion.div
                className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-border shadow-2xl shadow-black/50"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
              >
                <motion.img
                  src={PHOTO}
                  alt="Precious Zulu in her graduation gown"
                  className="w-full h-full object-cover object-top"
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/90 to-transparent" />
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
                  initial={{ left: '-50%' }}
                  animate={{ left: '150%' }}
                  transition={{ duration: 1.4, delay: 1.6, repeat: lite ? 0 : Infinity, repeatDelay: 6 }}
                />
              </motion.div>

              {/* Floating badge: open to work */}
              <motion.div
                className="absolute -right-4 sm:-right-8 top-10"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 1.2 }}
              >
                <motion.div
                  animate={lite ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card/90 backdrop-blur-md border border-border shadow-xl"
                >
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex w-full h-full rounded-full bg-green-500 opacity-60 animate-ping" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-green-500" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">Open to Work</span>
                </motion.div>
              </motion.div>

              {/* Floating badge: graduating */}
              <motion.div
                className="absolute -left-4 sm:-left-10 bottom-12"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 1.4 }}
              >
                <motion.div
                  animate={lite ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card/90 backdrop-blur-md border border-border shadow-xl"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground leading-tight">Class of 2026</p>
                    <p className="text-xs text-muted-foreground">Computer Science</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Intro */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger(0.12, 0.3)}
            className="lg:col-span-7 space-y-7"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              About Me
            </motion.span>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.08] tracking-tight" aria-label="Get to know me">
              {['Get', 'to', 'know'].map((w, i) => (
                <span key={w} className="inline-flex overflow-hidden pb-1 mr-[0.25em]" aria-hidden="true">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: EASE }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
              <span className="inline-flex overflow-hidden pb-1" aria-hidden="true">
                <motion.span
                  className="inline-block text-primary"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
                >
                  me.
                </motion.span>
              </span>
            </h1>

            <motion.p variants={fadeUp} className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I'm Precious — a dedicated and ambitious Intermediate Software Developer with a solid foundation in
              Java, web development and database technologies, currently pursuing an Advanced Diploma in
              Computer Science.
            </motion.p>

            {/* Facts grid */}
            <motion.div variants={stagger(0.08)} className="grid sm:grid-cols-2 gap-3">
              {facts.map((f) => (
                <motion.div
                  key={f.label}
                  variants={fadeUp}
                  whileHover={{ y: -3, borderColor: 'hsl(var(--primary) / 0.4)' }}
                  className="group flex items-center gap-3 p-3.5 rounded-xl bg-card/70 border border-border backdrop-blur-sm"
                >
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <f.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{f.label}</p>
                    <p className="text-sm font-medium text-foreground">{f.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-1">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/contact"
                  className="group/btn relative overflow-hidden inline-flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-primary/30 transition-shadow"
                >
                  <Shine />
                  <span className="relative">Get In Touch</span>
                  <ArrowRight className="relative w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 border border-border bg-card/40 text-foreground rounded-lg font-semibold text-sm hover:border-primary/50 hover:bg-secondary transition-colors"
                >
                  <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                  Download CV
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* ================= MY STORY ================= */}
        <div>
          <div className="mb-10">
            <Eyebrow>My Story</Eyebrow>
            <RevealHeading text="Who I am & what drives me" className="text-3xl sm:text-4xl" />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger(0.15)}
            className="grid md:grid-cols-2 gap-6"
          >
            <TiltCard variants={fadeUp} borderGlow className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <IconTile icon={Code} />
                <span className="font-heading text-4xl font-bold text-foreground/10 group-hover:text-primary/30 transition-colors">01</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">Who Am I?</h3>
              <p className="text-muted-foreground leading-relaxed">
                I am a dedicated and ambitious Intermediate Software Developer with a solid foundation in Java, web development, and database technologies. Currently pursuing an Advanced Diploma in Computer Science, I have developed practical skills through academic projects and continuous self-learning. I am committed to growing as a developer and building a strong career in the tech industry.
              </p>
            </TiltCard>

            <TiltCard variants={fadeUp} borderGlow className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <IconTile icon={Heart} />
                <span className="font-heading text-4xl font-bold text-foreground/10 group-hover:text-primary/30 transition-colors">02</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">What Drives Me?</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I am driven by a passion for solving real-world problems through code and continuously improving my skills. I enjoy turning ideas into practical solutions and collaborating on innovative projects.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to contribute to impactful software that makes everyday life easier and more efficient, guided by the belief that technology can transform the world.
              </p>
            </TiltCard>
          </motion.div>
        </div>

        {/* ================= QUOTE BAND ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-card px-8 py-14 sm:px-14 text-center"
        >
          <motion.div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl"
            animate={lite ? undefined : { scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
            className="relative mx-auto mb-6 w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
          >
            <Quote className="w-6 h-6 text-primary-foreground" />
          </motion.div>
          <p className="relative font-heading text-2xl sm:text-3xl font-semibold text-foreground max-w-3xl mx-auto leading-snug">
            {'Technology can transform the world — I want to build the software that helps it happen.'
              .split(' ')
              .map((w, i) => (
                <motion.span
                  key={i}
                  className="inline-block mr-[0.25em]"
                  initial={{ opacity: 0.15 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
                >
                  {w}
                </motion.span>
              ))}
          </p>
        </motion.div>

        {/* ================= TECH CUBE + VALUES ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Eyebrow>How I Work</Eyebrow>
            <RevealHeading text="Built on curiosity & code" className="text-3xl sm:text-4xl mb-8" />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger(0.15)}
              className="space-y-4"
            >
              {values.map((v) => (
                <motion.div
                  key={v.title}
                  variants={{
                    hidden: { opacity: 0, x: -40 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                  whileHover={{ x: 8 }}
                  className="group relative overflow-hidden flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
                >
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
                  <div className="relative w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300">
                    <v.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div className="relative">
                    <h3 className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">{v.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-1">{v.text}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              className="relative"
              animate={lite ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Spinning dashed ring centred on the cube (desktop only) */}
              {!lite && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-[28rem] h-[28rem] shrink-0 rounded-full border border-dashed border-primary/25"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              )}
              {/* Smaller cube on phones so it fits the screen */}
              <PhotoCube size={lite ? 190 : 250} />
            </motion.div>
            <p className="mt-10 text-xs text-muted-foreground uppercase tracking-[0.2em]">Hover the cube to pause</p>
          </motion.div>
        </div>

        {/* ================= CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <motion.span
            aria-hidden="true"
            className="absolute top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
            animate={lite ? { left: '25%' } : { left: ['-50%', '100%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          <div className="text-center md:text-left">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              Let's create something <span className="text-primary">amazing</span>.
            </h3>
            <p className="text-muted-foreground mt-2">Interested in collaborating? I'd love to hear from you.</p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/contact"
              className="group/btn relative overflow-hidden inline-flex items-center gap-2 px-7 py-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:shadow-xl hover:shadow-primary/30 transition-shadow"
            >
              <Shine />
              <span className="relative">Get In Touch</span>
              <motion.span
                className="relative"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
