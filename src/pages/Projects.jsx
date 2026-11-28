import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FeaturedProject from '../components/portfolio/FeaturedProject';
import ProjectCard from '../components/portfolio/ProjectCard';
import { PageBackground, PageHeader, stagger } from '../components/portfolio/motion';

// Live websites first, then code-only projects
const projects = [
  {
    id: 3,
    title: 'TNetra Trading',
    subtitle: 'Complete Trading Website',
    description: 'A fully completed and deployed trading website showcasing my work, design, and feature implementation.',
    tags: ['React', 'Tailwind CSS', 'Vercel'],
    link: 'https://tnetra-trading.vercel.app',
    year: '2026',
    status: 'completed',
  },
  {
    id: 5,
    title: 'JobForge',
    subtitle: 'AI-Powered Career Platform',
    description: 'A full-stack platform that uses AI to optimize CVs, practice interviews, and match candidates with recruiters using Google\'s Gemini API — tackling graduate and youth unemployment, where up to 75% of CVs are rejected by ATS filters.',
    tags: ['React', 'Node.js', 'Google Gemini API', 'PostgreSQL'],
    link: 'https://ai.studio/apps/d7c34af4-5599-4bdc-a1c1-ec8c5c9fd929',
    year: '2026',
    status: 'completed',
  },
  {
    id: 1,
    title: 'e_libraryLog',
    subtitle: 'Digital Library Management',
    description: 'A comprehensive full-stack system for managing books, users, and lending operations with an intuitive interface.',
    tags: ['React', 'Node.js', 'Java', 'SASS'],
    github: 'https://github.com/iceptutemalahleni/library-Frontend',
    year: '2025',
    status: 'completed',
  },
  {
    id: 2,
    title: 'SiteVisit',
    subtitle: 'Smart Field Operations',
    description: 'Field operations platform for managing site visits, reporting, and team coordination in real-time.',
    tags: ['In Development', 'Field Ops', 'Smart Tools'],
    github: 'https://github.com/vhutheluresources-rgb/sitevisit-Smart-field-operations',
    year: '2026',
    status: 'in-progress',
  },
  {
    id: 4,
    title: 'AegisDrive',
    subtitle: 'Cloud Storage Web Application',
    description: 'Developed a full-stack cloud storage web application with a responsive user interface and secure backend services for file management. Contributed to frontend development using React and CSS, and backend development using Java and Spring Boot. Implemented RESTful APIs and integrated backend services to support application functionality.',
    tags: ['React', 'CSS3', 'Java', 'Spring Boot', 'RESTful APIs'],
    github: 'https://github.com/809NHM-SOLUTIONS/aegisdrive-frontend',
    backend: 'https://github.com/809NHM-SOLUTIONS/aegisdrive-backend',
    year: '2026',
    status: 'completed',
  },
];

const filters = [
  { key: 'all', label: 'All' },
  { key: 'live', label: 'Live' },
  { key: 'completed', label: 'Completed' },
  { key: 'in-progress', label: 'In Progress' },
];

const matches = (p, key) =>
  key === 'all' ? true : key === 'live' ? Boolean(p.link) : p.status === key;

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter((p) => matches(p, filter));

  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      <PageBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <PageHeader badge="My Work" title="My Projects">
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Showcasing my work in software development, from concept to deployment.
          </p>
        </PageHeader>

        {/* Featured */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.12, 0.6)}
          className="mb-20"
        >
          <FeaturedProject />
        </motion.div>

        {/* More projects: heading + filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8"
        >
          <div>
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-muted-foreground mb-2">
              <span className="h-px w-8 bg-primary" />
              Selected Work
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">More Projects</h3>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-card border border-border self-start sm:self-auto" role="tablist">
            {filters.map((f) => {
              const active = filter === f.key;
              const count = projects.filter((p) => matches(p, f.key)).length;
              return (
                <button
                  key={f.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-lg bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    {f.label}
                    <span className={`ml-1.5 text-xs ${active ? 'opacity-70' : 'opacity-50'}`}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Numbered project list */}
        {/* animate (not whileInView): the filter must work even before the list is scrolled to */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.12, 0.9)}
          className="space-y-5"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                number={projects.indexOf(project) + 1}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}