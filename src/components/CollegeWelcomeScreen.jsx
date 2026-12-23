import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import logoImg from '../assets/oip-logo.jpg';
import { COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import MagneticButton from './MagneticButton';
import './CollegeWelcomeScreen.css';

const TAMIL_SLOGAN = 'அறிவும் அன்புமே சிவம்';
const ENGLISH_TITLE = 'THIAGARAJAR COLLEGE';
const TAGLINE = 'A LEGACY OF EXCELLENCE. A FUTURE OF INNOVATION.';
const ESTABLISHED = 'ESTABLISHED 1949';

const AMBIENT_PARTICLES = [
  { id: 1, x: '12%', y: '18%', size: 4, duration: 7, delay: 0 },
  { id: 2, x: '84%', y: '22%', size: 5, duration: 9, delay: 0.8 },
  { id: 3, x: '22%', y: '76%', size: 4, duration: 8, delay: 0.4 },
  { id: 4, x: '76%', y: '72%', size: 6, duration: 10, delay: 1.1 },
  { id: 5, x: '38%', y: '14%', size: 3, duration: 6.5, delay: 1.5 },
  { id: 6, x: '64%', y: '84%', size: 4, duration: 8.5, delay: 0.6 },
  { id: 7, x: '90%', y: '52%', size: 3, duration: 7.5, delay: 1.2 },
  { id: 8, x: '8%', y: '50%', size: 5, duration: 9.5, delay: 0.2 },
];

/**
 * Segments Tamil script into grapheme clusters so vowel markers stay bound to
 * base consonants during letter-by-letter animation.
 */
export function segmentTamilGraphemes(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter('ta', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (item) => item.segment);
  }
  return text.match(/[\u0B80-\u0BFF][\u0BBE-\u0BCD\u0BD7]*|\s|./g) || [text];
}

export default function CollegeWelcomeScreen({ onEnter }) {
  const { isDark, prefersReducedMotion } = useTheme();
  const [isEntering, setIsEntering] = useState(false);

  const tamilGraphemes = useMemo(() => segmentTamilGraphemes(TAMIL_SLOGAN), []);
  const englishChars = useMemo(() => Array.from(ENGLISH_TITLE), []);

  const triggerEnter = useCallback(() => {
    if (isEntering) return;
    setIsEntering(true);
    // Let the button confirmation pulse play briefly before transitioning to the homepage
    const delay = prefersReducedMotion ? 80 : 240;
    window.setTimeout(() => {
      onEnter();
    }, delay);
  }, [isEntering, onEnter, prefersReducedMotion]);

  // Keyboard accessibility:
  // - Enter opens the homepage
  // - Tab moves focus normally to the Enter button
  // - Space triggers the focused button natively (preventing double-handling)
  // - Escape must NOT bypass the welcome screen
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        return;
      }

      if (event.key === 'Enter' && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        triggerEnter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerEnter]);

  // Prevent background scroll while the welcome gate is mounted
  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  const goldStroke = isDark ? '#D8B56D' : '#C7A45B';
  const blueStroke = isDark ? '#55A9FF' : '#174A83';

  return (
    <motion.section
      key="welcome-screen"
      aria-label="Thiagarajar College Welcome Entrance"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.04,
        transition: { duration: prefersReducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`fixed inset-0 z-[100] flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-10 transition-colors duration-500 ${
        isDark ? 'tc-welcome-dark text-[#F8FAFC]' : 'tc-welcome-light text-[#172B45]'
      }`}
    >
      {/* Subtle Ambient Illumination */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className={`tc-welcome-glow h-80 w-80 rounded-full blur-3xl sm:h-[28rem] sm:w-[28rem] ${
            isDark ? 'bg-[#55A9FF]/15' : 'bg-[#4B91C8]/15'
          }`}
        />
      </div>

      {/* Subtle Floating Particles (controlled and smooth) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: isDark ? [0.2, 0.65, 0.2] : [0.15, 0.42, 0.15],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full ${
                p.id % 2 === 0
                  ? isDark
                    ? 'bg-[#D8B56D]'
                    : 'bg-[#C7A45B]'
                  : isDark
                    ? 'bg-[#55A9FF]'
                    : 'bg-[#174A83]'
              }`}
            />
          ))}
        </div>
      )}

      {/* Centered Welcome Composition */}
      <motion.div
        animate={isEntering && !prefersReducedMotion ? { scale: 0.97, opacity: 0.75 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
      >
        {/* Official Logo + Animated Circular Golden Stroke */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="tc-welcome-float relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44"
        >
          <div
            aria-hidden="true"
            className="absolute inset-2 rounded-full blur-2xl"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(216,181,109,0.28) 0%, rgba(85,169,255,0.2) 60%, transparent 100%)'
                : 'radial-gradient(circle, rgba(199,164,91,0.26) 0%, rgba(23,74,131,0.12) 60%, transparent 100%)',
            }}
          />

          <svg aria-hidden="true" viewBox="0 0 180 180" className="absolute inset-0 h-full w-full -rotate-90">
            <circle
              cx="90"
              cy="90"
              r="82"
              fill="none"
              stroke={isDark ? '#26364D' : '#DCE5EF'}
              strokeWidth="1.5"
            />
            <motion.circle
              cx="90"
              cy="90"
              r="82"
              fill="none"
              stroke={goldStroke}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 82}
              initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 2 * Math.PI * 82 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="90"
              cy="90"
              r="74"
              fill="none"
              stroke={blueStroke}
              strokeWidth="1"
              strokeDasharray="10 8"
              initial={{ opacity: 0 }}
              animate={{ opacity: isDark ? 0.55 : 0.38 }}
              transition={{ duration: 0.9, delay: 0.25 }}
            />
          </svg>

          <div aria-hidden="true" className="tc-welcome-orbit pointer-events-none absolute inset-0">
            <span
              className="absolute left-1/2 top-[3px] h-2 w-2 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: goldStroke }}
            />
          </div>

          <div
            className={`relative z-10 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border p-2 shadow-lg sm:h-28 sm:w-28 ${
              isDark
                ? 'border-[#D8B56D]/55 bg-white shadow-[0_0_26px_rgba(216,181,109,0.28)]'
                : 'border-[#C7A45B]/60 bg-white shadow-[0_14px_34px_rgba(23,74,131,0.14)]'
            }`}
          >
            <img
              src={logoImg}
              alt="Official Thiagarajar College Crest"
              className="h-full w-full object-contain"
            />
          </div>
        </motion.div>

        {/* Tamil Motto Reveal */}
        <div className="mt-7 sm:mt-8">
          <p
            lang="ta"
            aria-label={TAMIL_SLOGAN}
            className={`font-tamil text-2xl font-bold leading-snug tracking-wide sm:text-4xl ${
              isDark ? 'text-[#F8FAFC]' : 'text-[#174A83]'
            }`}
          >
            {tamilGraphemes.map((grapheme, idx) => (
              <motion.span
                key={`${grapheme}-${idx}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.38,
                  delay: 0.25 + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {grapheme === ' ' ? '\u00A0' : grapheme}
              </motion.span>
            ))}
          </p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className={`mt-2 text-xs font-semibold italic tracking-wide sm:text-sm ${
              isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'
            }`}
          >
            “{COLLEGE_IDENTITY.mottoEnglish}.”
          </motion.p>
        </div>

        {/* College Name with Smooth Letter-Spacing & Character Reveal */}
        <motion.h1
          initial={prefersReducedMotion ? false : { letterSpacing: '0.32em' }}
          animate={{ letterSpacing: '0.2em' }}
          transition={{ duration: 1.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          aria-label={ENGLISH_TITLE}
          className={`mt-5 font-serif text-2xl font-bold sm:text-3xl md:text-[2.35rem] ${
            isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
          }`}
        >
          {englishChars.map((ch, idx) => (
            <motion.span
              key={`${ch}-${idx}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.45 + idx * 0.022 }}
              className="inline-block"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </motion.h1>

        {/* Tagline & Established Year */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-3 space-y-1.5"
        >
          <p
            className={`text-xs font-bold tracking-[0.18em] sm:text-sm ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
            }`}
          >
            {TAGLINE}
          </p>
          <p
            className={`text-[11px] font-bold tracking-[0.26em] ${
              isDark ? 'text-[#55A9FF]' : 'text-[#174A83]'
            }`}
          >
            {ESTABLISHED}
          </p>
        </motion.div>

        {/* Interactive Enter Action */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="mt-9 flex flex-col items-center gap-4"
        >
          <MagneticButton
            type="button"
            disabled={isEntering}
            onClick={triggerEnter}
            aria-label="Enter College Website"
            className={`tc-enter-pulse group relative inline-flex items-center gap-3 rounded-full border px-8 py-4 text-xs font-extrabold tracking-[0.18em] uppercase transition-all duration-300 focus:outline-none focus-visible:ring-4 sm:px-9 sm:text-sm ${
              isDark
                ? 'border-[#D8B56D]/65 bg-gradient-to-r from-[#101A2B] via-[#15243D] to-[#101A2B] text-[#F8FAFC] shadow-[0_0_28px_rgba(85,169,255,0.28)] hover:-translate-y-0.5 hover:border-[#55A9FF] hover:shadow-[0_0_38px_rgba(85,169,255,0.48)] focus-visible:ring-[#55A9FF]/50'
                : 'border-[#C7A45B]/70 bg-[#174A83] text-white shadow-[0_14px_34px_rgba(23,74,131,0.28)] hover:-translate-y-0.5 hover:bg-[#1E5899] hover:shadow-[0_18px_40px_rgba(23,74,131,0.38)] focus-visible:ring-[#174A83]/40'
            } ${isEntering ? 'scale-95 opacity-80 cursor-wait' : ''}`}
          >
            <span>{isEntering ? 'ENTERING CAMPUS...' : 'ENTER COLLEGE WEBSITE'}</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { x: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center"
            >
              <ArrowRight className={`h-4 w-4 ${isDark ? 'text-[#D8B56D]' : 'text-[#FDE68A]'}`} />
            </motion.span>
          </MagneticButton>

          <p className={`text-xs font-medium tracking-wide sm:text-sm ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
            Discover Knowledge. Experience Excellence.
          </p>

          <p className={`text-[11px] ${isDark ? 'text-[#A5B4C7]/70' : 'text-[#64748B]/80'}`}>
            Press <kbd className="rounded border px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> or click above to continue
          </p>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
