import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Trophy, Landmark, BookOpenCheck, Sparkles, Quote } from 'lucide-react';
import founderImg from '../assets/oip-founder.jpg';
import { COLLEGE_IDENTITY, HERITAGE_MILESTONES, ACCREDITATIONS } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  ShieldCheck,
  Trophy,
  Landmark,
  BookOpenCheck,
  Sparkles,
};

export default function HeritageSection() {
  const { isDark, prefersReducedMotion } = useTheme();
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !progressLineRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.heritage-timeline-container',
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080B14]' : 'bg-[#F7FAFF]'
      }`}
    >
      {/* Subtle Ambient Background Accents */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full blur-3xl ${
          isDark ? 'bg-[#448AFF]/10' : 'bg-[#4B91C8]/10'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 bottom-24 h-80 w-80 rounded-full blur-3xl ${
          isDark ? 'bg-[#9B5CFF]/10' : 'bg-[#C7A45B]/10'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-widest ${
              isDark
                ? 'border-[#D8B56D]/40 bg-[#101A2B] text-[#D8B56D]'
                : 'border-[#C7A45B]/45 bg-white text-[#174A83] shadow-sm'
            }`}
          >
            Institutional Heritage · Founded {COLLEGE_IDENTITY.established}
          </span>
          <h2
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
              isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
            }`}
          >
            Seven Decades of Vision &amp; Character
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
            }`}
          >
            Founded on {COLLEGE_IDENTITY.established}, Thiagarajar College stands as a symbol of
            educational excellence and institutional vision.
          </p>
        </motion.div>

        {/* Asymmetrical Founder Portrait + Progressive Timeline */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Founder Portrait Card featuring exact uncropped OIP (1).jpg */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, clipPath: 'circle(15% at 50% 45%)', filter: 'blur(8px)' }
            }
            whileInView={{
              opacity: 1,
              clipPath: 'circle(100% at 50% 50%)',
              filter: 'blur(0px)',
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              className={`dark-glow-border overflow-hidden rounded-3xl border p-5 sm:p-6 ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B]/85 shadow-[0_24px_60px_rgba(0,0,0,0.5)]'
                  : 'border-[#E2E8F0] bg-white shadow-[0_20px_50px_rgba(23,43,69,0.08)]'
              }`}
            >
              {/* Heritage Inner Frame keeping original proportions & facial identity untouched */}
              <div
                className={`relative overflow-hidden rounded-2xl border p-4 ${
                  isDark
                    ? 'border-[#D8B56D]/35 bg-gradient-to-b from-[#162238] to-[#0B1220]'
                    : 'border-[#C7A45B]/45 bg-gradient-to-b from-[#FDFBF7] to-[#F4EFE6]'
                }`}
              >
                <div className="mx-auto flex max-w-[300px] items-center justify-center overflow-hidden rounded-xl bg-white p-2 shadow-md">
                  <img
                    src={founderImg}
                    alt="Founder Kalaithanthai Karumuttu Thiagarajan Chettiar"
                    className="h-auto w-full object-contain"
                  />
                </div>

                {/* Gold Accent Line */}
                <div
                  className={`mx-auto mt-5 h-0.5 w-24 rounded-full ${
                    isDark
                      ? 'bg-gradient-to-r from-transparent via-[#D8B56D] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#C7A45B] to-transparent'
                  }`}
                />

                <div className="mt-4 text-center">
                  <p
                    className={`text-xs font-bold uppercase tracking-widest ${
                      isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'
                    }`}
                  >
                    Revered Founder
                  </p>
                  <h3
                    className={`mt-1 font-serif text-2xl font-bold ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                    }`}
                  >
                    {COLLEGE_IDENTITY.founder}
                  </h3>
                  <p className={`mt-1 text-xs ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                    Established Thiagarajar College · {COLLEGE_IDENTITY.established}
                  </p>
                </div>
              </div>

              {/* Motto Callout */}
              <div
                className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 ${
                  isDark
                    ? 'border-[#24344B] bg-[#080D18]/70 text-[#A5B4C7]'
                    : 'border-[#E2E8F0] bg-[#F7FAFF] text-[#475569]'
                }`}
              >
                <Quote
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'
                  }`}
                />
                <div>
                  <p
                    className={`font-serif text-lg font-semibold italic ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                    }`}
                  >
                    “{COLLEGE_IDENTITY.mottoTamil}”
                  </p>
                  <p className="mt-0.5 text-xs">
                    Institutional Motto — {COLLEGE_IDENTITY.mottoEnglish}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Animated Progressive Heritage Timeline */}
          <div className="heritage-timeline-container relative pl-6 sm:pl-9 lg:col-span-7">
            {/* Background Vertical Track */}
            <div
              aria-hidden="true"
              className={`absolute bottom-4 left-2 top-4 w-0.5 sm:left-3.5 ${
                isDark ? 'bg-[#24344B]' : 'bg-[#E2E8F0]'
              }`}
            />
            {/* GSAP Scroll-Scrubbed Progress Line */}
            <div
              ref={progressLineRef}
              aria-hidden="true"
              className={`absolute bottom-4 left-2 top-4 w-0.5 origin-top sm:left-3.5 ${
                isDark
                  ? 'bg-gradient-to-b from-[#448AFF] via-[#9B5CFF] to-[#D8B56D]'
                  : 'bg-gradient-to-b from-[#174A83] via-[#4B91C8] to-[#C7A45B]'
              }`}
            />

            <div className="space-y-6">
              {HERITAGE_MILESTONES.map((item, idx) => (
                <motion.article
                  key={item.year}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`dark-glow-border relative rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
                    isDark
                      ? 'border-[#24344B] bg-[#101A2B]/80 hover:border-[#4EA5FF]/50 hover:bg-[#121D30]'
                      : 'border-[#E2E8F0] bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md'
                  }`}
                >
                  {/* Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[31px] ${
                      isDark
                        ? 'border-[#55A9FF] bg-[#080B14] shadow-[0_0_12px_rgba(85,169,255,0.65)]'
                        : 'border-[#174A83] bg-white shadow-sm'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isDark ? 'bg-[#D8B56D]' : 'bg-[#C7A45B]'
                      }`}
                    />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-display text-2xl font-extrabold tracking-tight ${
                        isDark ? 'text-[#55A9FF]' : 'text-[#174A83]'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-bold tracking-wide ${
                        isDark
                          ? 'bg-[#D8B56D]/15 text-[#D8B56D]'
                          : 'bg-[#174A83]/10 text-[#174A83]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 font-display text-lg font-bold ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Institutional Accreditations & National Rankings Strip */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`text-xs font-bold uppercase tracking-widest ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'
                }`}
              >
                Verified Institutional Recognition
              </p>
              <h3
                className={`mt-1 font-display text-2xl font-bold ${
                  isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                }`}
              >
                Accreditations &amp; National Distinction
              </h3>
            </div>
            <p className={`text-xs ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              Verified against official tcarts.in disclosures &amp; 2026–27 Prospectus
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ACCREDITATIONS.map((badge, index) => {
              const IconComp = ICON_MAP[badge.icon] || Award;
              return (
                <motion.div
                  key={badge.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 18 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className={`dark-glow-border rounded-2xl border p-5 transition-all duration-300 ${
                    isDark
                      ? 'border-[#24344B] bg-[#121D30]/90 hover:shadow-[0_0_28px_rgba(78,165,255,0.22)]'
                      : 'border-[#E2E8F0] bg-white shadow-sm hover:shadow-lg'
                  }`}
                >
                  <div
                    className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${
                      isDark
                        ? 'bg-gradient-to-br from-[#448AFF]/25 to-[#9B5CFF]/25 text-[#D8B56D]'
                        : 'bg-[#F7FAFF] text-[#174A83] ring-1 ring-[#E2E8F0]'
                    }`}
                  >
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h4
                    className={`font-display text-lg font-extrabold ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                    }`}
                  >
                    {badge.title}
                  </h4>
                  <p
                    className={`text-xs font-semibold ${
                      isDark ? 'text-[#55A9FF]' : 'text-[#2463A6]'
                    }`}
                  >
                    {badge.subtitle}
                  </p>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
                    }`}
                  >
                    {badge.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
