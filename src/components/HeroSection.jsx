import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Sparkles,
  Sun,
  Moon,
  Compass,
} from 'lucide-react';
import campusPhoto from '../assets/campus-courtyard.jpeg';
import logoImg from '../assets/oip-logo.jpg';
import { COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import HeroThreeScene from './HeroThreeScene';
import MagneticButton from './MagneticButton';

const TITLE_WORDS = ['THIAGARAJAR', 'COLLEGE'];

export default function HeroSection() {
  const { isDark, setThemeMode, prefersReducedMotion } = useTheme();
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const handleCardMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 9,
      rotateY: x * 11,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32 ${
        isDark ? 'dark-cosmos-bg' : 'light-mesh-bg'
      }`}
    >
      {/* Background Actual Campus Photo with Slow Architectural Zoom & Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: bgScale }}
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1.04 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src={campusPhoto}
          alt="Thiagarajar College Campus Courtyard"
          className={`h-full w-full object-cover object-center transition-all duration-700 ${
            isDark
              ? 'opacity-25 brightness-[0.55] contrast-125 saturate-90'
              : 'opacity-25 brightness-105 contrast-95 saturate-110'
          }`}
        />

        {/* Mode-specific atmospheric gradient veil */}
        <div
          className={`absolute inset-0 transition-all duration-700 ${
            isDark
              ? 'bg-gradient-to-b from-[#080B14]/85 via-[#080D18]/75 to-[#080B14]'
              : 'bg-gradient-to-b from-[#F7FAFF]/88 via-[#F7FAFF]/72 to-[#F7FAFF]'
          }`}
        />
      </motion.div>

      {/* Interactive Three.js 3D Architectural Building & Floating Particles */}
      <HeroThreeScene />

      {/* Main Content Grid */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left Column: Cinematic Typography & Actions */}
        <div className="lg:col-span-7">
          {/* Prestige Pill + Motto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mb-5 flex flex-wrap items-center gap-2.5"
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide ${
                isDark
                  ? 'border-[#D8B56D]/40 bg-[#101A2B]/80 text-[#D8B56D] shadow-[0_0_20px_rgba(216,181,109,0.16)]'
                  : 'border-[#C7A45B]/50 bg-white/90 text-[#174A83] shadow-sm'
              }`}
            >
              <Award className="h-3.5 w-3.5 text-[#C7A45B]" />
              {COLLEGE_IDENTITY.naac} · {COLLEGE_IDENTITY.nirf}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B]/70 text-[#A5B4C7]'
                  : 'border-[#E2E8F0] bg-white/80 text-[#64748B]'
              }`}
            >
              <Sparkles className="h-3 w-3 text-[#4B91C8]" />
              {COLLEGE_IDENTITY.mottoTamil}
            </span>
          </motion.div>

          {/* Letter-by-letter Animated Institutional Heading */}
          <h1
            className={`font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem] ${
              isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
            }`}
            aria-label="Thiagarajar College"
          >
            {TITLE_WORDS.map((word, wordIndex) => (
              <span key={word} className="mr-4 inline-block whitespace-nowrap">
                {word.split('').map((char, charIndex) => {
                  const delay = 0.14 + (wordIndex * 11 + charIndex) * 0.025;
                  return (
                    <motion.span
                      key={`${word}-${charIndex}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.48,
                        delay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`inline-block ${
                        wordIndex === 1
                          ? isDark
                            ? 'bg-gradient-to-r from-[#55A9FF] via-[#8B78FF] to-[#D8B56D] bg-clip-text text-transparent'
                            : 'bg-gradient-to-r from-[#174A83] via-[#2463A6] to-[#4B91C8] bg-clip-text text-transparent'
                          : ''
                      }`}
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.65 }}
            className={`mt-4 font-serif text-2xl font-semibold italic sm:text-3xl ${
              isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
            }`}
          >
            {COLLEGE_IDENTITY.tagline}
          </motion.p>

          {/* Supporting Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.78 }}
            className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
            }`}
          >
            {COLLEGE_IDENTITY.heroSubtitle} Affiliated to{' '}
            <span className="font-semibold">{COLLEGE_IDENTITY.affiliation}</span>, Autonomous
            since <span className="font-semibold">{COLLEGE_IDENTITY.autonomousYear}</span>, and
            honoured with <span className="font-semibold">{COLLEGE_IDENTITY.iic}</span>.
          </motion.p>

          {/* Staggered Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.92 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              type="button"
              onClick={() => scrollTo('analytics')}
              className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 ${
                isDark
                  ? 'bg-gradient-to-r from-[#448AFF] via-[#55A9FF] to-[#8B78FF] text-white shadow-[0_0_28px_rgba(68,138,255,0.42)] hover:shadow-[0_0_38px_rgba(155,92,255,0.55)]'
                  : 'bg-[#174A83] text-white shadow-[0_10px_28px_rgba(23,74,131,0.28)] hover:bg-[#2463A6]'
              }`}
            >
              <Compass className="h-4 w-4" />
              Explore Our College
            </MagneticButton>

            <MagneticButton
              as="a"
              href={COLLEGE_IDENTITY.admissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 ${
                isDark
                  ? 'border-[#D8B56D]/55 bg-[#101A2B]/80 text-[#F8FAFC] hover:border-[#D8B56D] hover:bg-[#121D30]'
                  : 'border-[#174A83]/25 bg-white/95 text-[#174A83] shadow-sm hover:border-[#174A83] hover:bg-white'
              }`}
            >
              Discover Admissions
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </motion.div>

          {/* Dual Visual Experience Switcher Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.05 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span
              className={`text-xs font-semibold uppercase tracking-wider ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
              }`}
            >
              Visual Experience:
            </span>
            <div
              className={`inline-flex rounded-full border p-1 ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B]/85'
                  : 'border-[#E2E8F0] bg-white/90 shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setThemeMode('light')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  !isDark
                    ? 'bg-[#174A83] text-white shadow-sm'
                    : 'text-[#A5B4C7] hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5 text-[#C7A45B]" />
                Academic Light
              </button>
              <button
                type="button"
                onClick={() => setThemeMode('dark')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                  isDark
                    ? 'bg-gradient-to-r from-[#448AFF] to-[#9B5CFF] text-white shadow-[0_0_16px_rgba(68,138,255,0.4)]'
                    : 'text-[#64748B] hover:text-[#172B45]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                Futuristic Dark
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Campus Showcase Card featuring Actual Campus Photo & Crest */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
          style={{ perspective: 1100 }}
        >
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={resetTilt}
            animate={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={`dark-glow-border relative overflow-hidden rounded-3xl border p-3 transition-shadow duration-500 ${
              isDark
                ? 'border-[#24344B] bg-[#101A2B]/75 shadow-[0_24px_65px_rgba(0,0,0,0.6)] backdrop-blur-xl'
                : 'border-[#E2E8F0] bg-white/95 shadow-[0_24px_60px_rgba(23,43,69,0.14)] backdrop-blur-xl'
            }`}
          >
            {/* Actual Campus Photograph with Slow Cinematic Scale */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <motion.img
                src={campusPhoto}
                alt="Thiagarajar College Campus Courtyard Architecture"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1.02 }}
                transition={{ duration: 2.2, ease: 'easeOut' }}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                className={`absolute inset-0 ${
                  isDark
                    ? 'bg-gradient-to-t from-[#080D18]/90 via-[#080D18]/20 to-transparent'
                    : 'bg-gradient-to-t from-[#172B45]/80 via-transparent to-transparent'
                }`}
              />

              {/* Floating Crest Badge on Campus Card */}
              <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
                <img
                  src={logoImg}
                  alt="Thiagarajar College Emblem"
                  className="h-8 w-8 object-contain"
                />
                <div className="leading-tight">
                  <p className="text-[11px] font-bold text-[#172B45]">MADURAI · ESTD. 1949</p>
                  <p className="text-[10px] font-semibold text-[#174A83]">
                    {COLLEGE_IDENTITY.mottoEnglish}
                  </p>
                </div>
              </div>

              {/* Bottom Overlay Institutional Snapshot */}
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#D8B56D]">
                    13-Acre Heritage Campus
                  </p>
                  <p className="font-display text-lg font-bold">
                    #139-140, Kamarajar Salai, Madurai
                  </p>
                </div>
                <span className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold backdrop-blur-md">
                  Since 1949
                </span>
              </div>
            </div>

            {/* Verified Dual-Source Quick Strip inside Hero Card */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div
                className={`rounded-xl px-3 py-2.5 text-center ${
                  isDark ? 'bg-[#080D18]/80' : 'bg-[#F7FAFF]'
                }`}
              >
                <p
                  className={`font-display text-lg font-bold tabular-nums ${
                    isDark ? 'text-[#55A9FF]' : 'text-[#174A83]'
                  }`}
                >
                  5,562
                </p>
                <p className={`text-[10px] font-medium ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                  Students (2026–27)
                </p>
              </div>
              <div
                className={`rounded-xl px-3 py-2.5 text-center ${
                  isDark ? 'bg-[#080D18]/80' : 'bg-[#F7FAFF]'
                }`}
              >
                <p
                  className={`font-display text-lg font-bold tabular-nums ${
                    isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'
                  }`}
                >
                  #20
                </p>
                <p className={`text-[10px] font-medium ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                  NIRF Rank (2025)
                </p>
              </div>
              <div
                className={`rounded-xl px-3 py-2.5 text-center ${
                  isDark ? 'bg-[#080D18]/80' : 'bg-[#F7FAFF]'
                }`}
              >
                <p
                  className={`font-display text-lg font-bold tabular-nums ${
                    isDark ? 'text-[#9B5CFF]' : 'text-[#2463A6]'
                  }`}
                >
                  A++
                </p>
                <p className={`text-[10px] font-medium ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                  NAAC 4th Cycle
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo('heritage')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25 }}
        aria-label="Scroll to Heritage Section"
        className={`absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-semibold tracking-wider uppercase ${
          isDark ? 'text-[#A5B4C7] hover:text-white' : 'text-[#64748B] hover:text-[#174A83]'
        }`}
      >
        <span>Scroll to Explore</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`flex h-7 w-7 items-center justify-center rounded-full border ${
            isDark ? 'border-[#24344B] bg-[#101A2B]/80' : 'border-[#E2E8F0] bg-white/90 shadow-sm'
          }`}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.button>
    </section>
  );
}
