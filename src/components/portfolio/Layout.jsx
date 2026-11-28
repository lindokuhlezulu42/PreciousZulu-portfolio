import React, { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import { useIsLite } from './motion';

export default function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const lite = useIsLite();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-primary origin-left z-[60]"
        style={{ scaleX: progress }}
      />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* Blur transition on desktop only: blurring a whole page is too heavy for phones */}
          <motion.div
            key={location.pathname}
            initial={lite ? { opacity: 0, y: 16 } : { opacity: 0, y: 24, filter: 'blur(6px)' }}
            animate={lite ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            exit={lite ? { opacity: 0 } : { opacity: 0, y: -16, filter: 'blur(6px)' }}
            transition={{ duration: lite ? 0.3 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
