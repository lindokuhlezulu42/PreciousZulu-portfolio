import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

// Each line is a list of [tokenType, text] pairs
const code = [
  [['kw', 'const '], ['var', 'developer'], ['p', ' = {']],
  [['p', '  '], ['key', 'name'], ['p', ': '], ['str', "'Precious Zulu'"], ['p', ',']],
  [['p', '  '], ['key', 'role'], ['p', ': '], ['str', "'Intermediate Software Developer'"], ['p', ',']],
  [['p', '  '], ['key', 'languages'], ['p', ': ['], ['str', "'Java'"], ['p', ', '], ['str', "'JavaScript'"], ['p', ', '], ['str', "'TypeScript'"], ['p', ', '], ['str', "'Kotlin'"], ['p', '],']],
  [['p', '  '], ['key', 'frontend'], ['p', ': ['], ['str', "'React'"], ['p', ', '], ['str', "'CSS'"], ['p', ', '], ['str', "'Sass'"], ['p', ', '], ['str', "'HTML'"], ['p', '],']],
  [['p', '  '], ['key', 'backend'], ['p', ': ['], ['str', "'Node.js'"], ['p', ', '], ['str', "'PostgreSQL'"], ['p', ', '], ['str', "'SQL'"], ['p', ', '], ['str', "'MongoDB'"], ['p', '],']],
  [['p', '  '], ['key', 'mobile'], ['p', ': ['], ['str', "'React Native'"], ['p', ', '], ['str', "'Kotlin'"], ['p', '],']],
  [['p', '  '], ['key', 'alwaysLearning'], ['p', ': '], ['kw', 'true'], ['p', ',']],
  [['p', '};']],
];

const tokenClass = {
  kw: 'text-primary font-semibold',
  var: 'text-foreground',
  key: 'text-foreground/80',
  str: 'text-primary/80',
  p: 'text-muted-foreground',
};

const lineLengths = code.map((line) => line.reduce((n, [, t]) => n + t.length, 0));
const TOTAL = lineLengths.reduce((a, b) => a + b, 0);

export default function CodeTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setTyped(TOTAL);
      return;
    }
    const id = setInterval(() => {
      setTyped((n) => {
        if (n >= TOTAL) {
          clearInterval(id);
          return n;
        }
        return n + 2;
      });
    }, 30);
    return () => clearInterval(id);
  }, [inView, reduceMotion]);

  // Work out how much of each line is visible
  let remaining = typed;
  let cursorLine = code.length - 1;
  const rendered = code.map((line, li) => {
    const visibleInLine = Math.min(remaining, lineLengths[li]);
    if (remaining > 0 && remaining <= lineLengths[li]) cursorLine = li;
    remaining -= visibleInLine;
    let left = visibleInLine;
    const parts = line.map(([type, text], ti) => {
      const shown = text.slice(0, Math.max(0, left));
      left -= text.length;
      return shown ? (
        <span key={ti} className={tokenClass[type]}>{shown}</span>
      ) : null;
    });
    return { parts, visible: visibleInLine > 0 || li === 0 };
  });
  if (typed === 0) cursorLine = 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="w-full max-w-xl rounded-2xl border border-border bg-card/90 backdrop-blur-sm shadow-2xl shadow-black/40 overflow-hidden"
    >
      {/* Window bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-secondary/40">
        <span className="w-3 h-3 rounded-full bg-primary" />
        <span className="w-3 h-3 rounded-full bg-primary/50" />
        <span className="w-3 h-3 rounded-full bg-muted-foreground/40" />
        <span className="ml-3 text-xs text-muted-foreground font-mono">developer.js</span>
        <motion.span
          className="ml-auto text-[10px] uppercase tracking-wider text-primary font-semibold"
          animate={{ opacity: typed >= TOTAL ? 1 : [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: typed >= TOTAL ? 0 : Infinity }}
        >
          {typed >= TOTAL ? '✓ compiled' : 'typing…'}
        </motion.span>
      </div>

      {/* Code */}
      <pre className="p-5 text-[12px] sm:text-[13px] leading-6 font-mono overflow-x-auto" aria-label="Code snippet listing my skills">
        {rendered.map((line, li) =>
          line.visible ? (
            <div key={li} className="flex">
              <span className="select-none w-6 shrink-0 text-right pr-3 text-muted-foreground/40">{li + 1}</span>
              <span className="whitespace-pre">
                {line.parts}
                {li === cursorLine && (
                  <motion.span
                    className="inline-block w-[7px] h-[1.1em] align-middle bg-primary ml-px"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'steps(2)' }}
                  />
                )}
              </span>
            </div>
          ) : null
        )}
      </pre>
    </motion.div>
  );
}
