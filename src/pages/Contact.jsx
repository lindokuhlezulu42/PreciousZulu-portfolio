import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { PageBackground, PageHeader, Shine, stagger, EASE, useIsLite } from '../components/portfolio/motion';

const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>
);

const GithubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const contactItems = [
  {
    href: 'mailto:lindokuhlezulu42@gmail.com',
    label: 'Email',
    value: 'lindokuhlezulu42@gmail.com',
    icon: <MailIcon />,
  },
  {
    href: 'https://github.com/lindokuhlezulu42',
    label: 'GitHub',
    value: 'lindokuhlezulu42',
    icon: <GithubIcon />,
  },
  {
    href: 'https://www.linkedin.com/in/lindokuhle-zulu-35ab37322/',
    label: 'LinkedIn',
    value: 'Lindokuhle Zulu',
    icon: <LinkedinIcon />,
  },
];

const fadeInUp = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function Contact() {
  const lite = useIsLite();
  return (
    <section className="relative min-h-screen pt-24 pb-16 overflow-hidden">
      <PageBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <PageHeader badge="Let's Talk" title="Have a project in mind?">
          <p className="text-primary font-heading text-xl font-semibold">
            {"Let's build it together.".split('').map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block whitespace-pre"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.03 }}
              >
                {ch}
              </motion.span>
            ))}
          </p>
        </PageHeader>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Links */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger(0.12, 0.7)}
            className="lg:col-span-3 space-y-4"
          >
            <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed mb-6">
              I'm always excited to connect about new opportunities, collaborations, or just to chat about tech and innovation.
            </motion.p>

            {contactItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInUp}
                whileHover={{ x: 8, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="relative overflow-hidden flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-[border-color,box-shadow] duration-300 group"
              >
                {/* Gold fill that sweeps in on hover */}
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent -translate-x-full transition-transform duration-500 group-hover:translate-x-0" />
                <div className="relative w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-[-8deg] group-hover:scale-110 transition-all duration-300 shrink-0">
                  {item.icon}
                </div>
                <div className="relative flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">{item.value}</p>
                </div>
                <ArrowRight className="relative w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
              </motion.a>
            ))}
          </motion.div>

          {/* CV Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
            className="lg:col-span-2"
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/15 to-primary/5 border border-primary/20 rounded-2xl p-8 text-center h-full flex flex-col justify-center transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/10">
              {/* Rotating glow behind the icon */}
              <motion.div
                aria-hidden="true"
                className="absolute -top-20 left-1/2 w-56 h-56 rounded-full bg-primary/10 blur-3xl"
                style={{ x: '-50%' }}
                animate={lite ? undefined : { scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="relative w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-5"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.span
                  className="flex"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Download className="w-6 h-6 text-primary" />
                </motion.span>
              </motion.div>
              <h3 className="font-heading text-lg font-bold text-foreground mb-3">Download My CV</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Get a detailed overview of my skills, experience, and projects.
              </p>
              <a
                href="/Lindokuhle_Precious_CV.pdf"
                download="Lindokuhle_Precious_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                <Shine />
                <Download className="relative w-4 h-4 transition-transform group-hover/btn:translate-y-0.5" />
                <span className="relative">Download CV</span>
              </a>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                <iframe
                  src="/Lindokuhle_Precious_CV.pdf"
                  title="CV Preview"
                  className="w-full h-64 rounded-md border"
                />
              </div>
              <p className="text-xs text-muted-foreground mt-4">Updated • November 2026</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}