import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { TiltCard, EASE } from './motion';

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const rowVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const tagList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } },
};

const tagItem = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 },
};

/**
 * One numbered project row.
 * @param {{ number: number, project: { year: string, status: string, title: string, subtitle: string, description: string, tags: string[], github?: string, backend?: string, link?: string } }} props
 */
export default function ProjectCard({ project, number }) {
  const completed = project.status === 'completed';

  return (
    <TiltCard
      as="article"
      layout
      variants={rowVariants}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}
      max={1}
      className="bg-card border border-border rounded-2xl"
    >
      {/* Left accent bar that grows on hover */}
      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 origin-top transition-transform duration-500 group-hover:scale-y-100" />

      <div className="grid md:grid-cols-12 gap-6 p-6 sm:p-8 items-start">
        {/* Number */}
        <div className="md:col-span-1">
          <span className="font-heading text-4xl lg:text-5xl font-bold text-foreground/10 transition-colors duration-300 group-hover:text-primary">
            {String(number).padStart(2, '0')}
          </span>
        </div>

        {/* Main info */}
        <div className="md:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              {project.year}
            </span>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${
              completed ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${completed ? 'bg-green-400' : 'bg-primary animate-pulse'}`} />
              {completed ? 'Completed' : 'In Progress'}
            </span>
            {project.link && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-primary opacity-60 animate-ping" />
                  <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-primary" />
                </span>
                Live
              </span>
            )}
          </div>

          <div>
            <h3 className="font-heading text-2xl font-bold text-foreground group-hover:text-primary transition-colors inline-flex items-center gap-2">
              {project.title}
              <ArrowUpRight className="w-5 h-5 text-primary opacity-0 -translate-x-1 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0" />
            </h3>
            <p className="text-sm text-primary/80 font-medium mt-0.5">{project.subtitle}</p>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>

          <motion.div variants={tagList} className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <motion.span
                key={tag}
                variants={tagItem}
                whileHover={{ y: -2 }}
                className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium transition-colors hover:bg-primary/15 hover:text-primary"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Actions */}
        <div className="md:col-span-4 flex flex-wrap md:flex-col md:items-end gap-3 md:pt-8">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-primary/10 hover:text-primary hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon />
              {project.backend ? 'Frontend Code' : 'View Code'}
            </a>
          )}
          {project.backend && (
            <a
              href={project.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-primary/10 hover:text-primary hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon />
              Backend Code
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
