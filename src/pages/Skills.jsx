import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Smartphone, Globe } from 'lucide-react';
import { PageBackground, PageHeader, TiltCard, IconTile, fadeUp, stagger, useIsLite } from '../components/portfolio/motion';
import TechCube from '../components/portfolio/TechCube';
import CodeTerminal from '../components/portfolio/CodeTerminal';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code,
    skills: ['Java', 'JavaScript', 'TypeScript', 'Kotlin', 'PL/SQL', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: Globe,
    skills: ['React', 'CSS', 'Sass', 'HTML'],
  },
  {
    title: 'Backend & DB',
    icon: Database,
    skills: ['Node.js', 'PostgreSQL', 'SQL', 'PL/SQL', 'MongoDB'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: ['React Native', 'Kotlin'],
  },
];

const allSkills = [
  'Java', 'JavaScript', 'TypeScript', 'Kotlin', 'CSS', 'Sass',
  'React', 'React Native', 'Node.js', 'PostgreSQL', 'PL/SQL', 'SQL',
];

const chip = {
  hidden: { opacity: 0, scale: 0.6, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 18 } },
};

export default function Skills() {
  const lite = useIsLite();
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      <PageBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <PageHeader badge="My Toolkit" title="Technical Skills">
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Technologies and tools I use to build modern, responsive, and efficient software solutions.
          </p>
        </PageHeader>

        {/* Skill Categories */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.12, 0.6)}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {skillCategories.map((cat, idx) => (
            <TiltCard
              key={cat.title}
              variants={fadeUp}
              borderGlow
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="relative">
                  {/* Pulse ring on hover */}
                  <span className="absolute inset-0 rounded-xl border border-primary/60 opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
                  <IconTile icon={cat.icon} />
                </div>
                <div className="text-right">
                  <span className="block font-heading text-3xl font-bold text-foreground/10 transition-colors duration-300 group-hover:text-primary/30">
                    0{idx + 1}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-muted-foreground/0 transition-all duration-300 group-hover:text-muted-foreground translate-y-1 group-hover:translate-y-0">
                    {cat.skills.length} skills
                  </span>
                </div>
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-4">{cat.title}</h3>
              <motion.div variants={stagger(0.06, 0.3)} className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={chip}
                    whileHover={{ y: -2, scale: 1.06 }}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium transition-colors hover:bg-primary/15 hover:text-primary cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
              {/* Animated accent bar */}
              <div className="mt-auto pt-6">
                <div className="h-0.5 w-full rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full bg-primary origin-left"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, delay: 1 + idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </TiltCard>
          ))}
        </motion.div>

        {/* 3D tech cube + typing code window */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Pulsing gold glow behind the cube */}
            <motion.div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-primary/15 blur-3xl"
              style={{ x: '-50%', y: '-60%' }}
              animate={lite ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Gently floating cube (desktop; the cube itself still tumbles on phones) */}
            <motion.div
              className="relative"
              animate={lite ? undefined : { y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <TechCube />
            </motion.div>
            {/* Shadow that shrinks as the cube rises */}
            <motion.div
              aria-hidden="true"
              className="mt-6 h-4 w-48 rounded-[50%] bg-black/60 blur-md"
              animate={lite ? undefined : { scaleX: [1, 0.75, 1], opacity: [0.7, 0.4, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <p className="mt-4 text-xs text-muted-foreground uppercase tracking-[0.2em]">Hover to pause</p>
          </motion.div>

          <div className="flex justify-center lg:justify-start">
            <CodeTerminal />
          </div>
        </div>

        {/* All Skills */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger(0.06, 0.1)}
        >
          <h3
            className="font-heading text-xl font-bold text-foreground mb-8 text-center"
            aria-label="All Technologies"
          >
            {'All Technologies'.split('').map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block whitespace-pre"
                variants={{
                  hidden: { opacity: 0, y: 20, rotateX: 90 },
                  visible: { opacity: 1, y: 0, rotateX: 0, transition: { delay: i * 0.03, duration: 0.5 } },
                }}
              >
                {ch}
              </motion.span>
            ))}
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {allSkills.map((skill, i) => (
              <motion.div key={skill} variants={chip}>
                {/* Float is a CSS animation (cheap); still on phones */}
                <div
                  className="anim-float-y desktop-anim"
                  style={{ '--dur': `${3 + (i % 4) * 0.5}s`, '--delay': `${i * 0.2}s` }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: i % 2 ? 3 : -3 }}
                    className="px-5 py-3 rounded-xl bg-card border border-border text-foreground text-sm font-medium hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-lg hover:shadow-primary/10 transition-colors duration-300 cursor-default"
                  >
                    {skill}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Two scrolling technology strips, moving in opposite directions */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 mt-20 space-y-4"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
        }}
      >
        {[0, 1].map((row) => {
          const items = row === 0 ? allSkills : [...allSkills].reverse();
          return (
            <div key={row} className="overflow-hidden">
              <div
                className={`flex w-max gap-4 ${row === 0 ? 'anim-marquee-left' : 'anim-marquee-right'}`}
                style={{ '--dur': '30s' }}
              >
                {[...items, ...items].map((skill, i) => (
                  <span
                    key={i}
                    className={`px-6 py-3 rounded-full border text-sm font-medium whitespace-nowrap ${
                      row === 0
                        ? 'border-primary/30 bg-primary/5 text-primary'
                        : 'border-border bg-card/60 text-muted-foreground'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
