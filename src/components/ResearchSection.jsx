import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Microscope, Lightbulb, Network, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { RESEARCH_HIGHLIGHTS, COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';

const RESEARCH_ICONS = {
  FileText,
  Microscope,
  Lightbulb,
  Network,
};

export default function ResearchSection() {
  const { isDark, prefersReducedMotion } = useTheme();

  return (
    <section
      id="research"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080D18]' : 'bg-[#FFFFFF]'
      }`}
    >
      {/* Subtle Animated Network SVG Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 500"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
          isDark ? 'opacity-25' : 'opacity-15'
        }`}
      >
        <g
          stroke={isDark ? '#4EA5FF' : '#2463A6'}
          strokeWidth="1"
          fill="none"
          strokeDasharray="6 6"
        >
          <path d="M90 120 L310 190 L570 90 L860 210 L1110 110" />
          <path d="M160 390 L380 280 L640 360 L920 270 L1130 390" />
          <path d="M310 190 L380 280 M570 90 L640 360 M860 210 L920 270" />
        </g>
        {[
          [90, 120],
          [310, 190],
          [570, 90],
          [860, 210],
          [1110, 110],
          [160, 390],
          [380, 280],
          [640, 360],
          [920, 270],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="5"
            fill={idx % 2 === 0 ? (isDark ? '#D8B56D' : '#C7A45B') : isDark ? '#9B5CFF' : '#4B91C8'}
          />
        ))}
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Narrative Left */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                isDark
                  ? 'border-[#22D3EE]/40 bg-[#101A2B] text-[#22D3EE]'
                  : 'border-[#2463A6]/30 bg-[#F7FAFF] text-[#174A83]'
              }`}
            >
              Research &amp; Innovation Ecosystem
            </span>
            <h2
              className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Where Knowledge Meets Innovation
            </h2>
            <p
              className={`mt-4 text-base leading-relaxed ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
              }`}
            >
              With 10 doctoral PhD programmes in the 2026–27 Prospectus, IIC Double Star recognition,
              an active Incubation Centre, hackathons, department newsletters, and 300 research
              publications displayed on the official homepage, inquiry thrives across disciplines.
            </p>

            {/* Research Cell Direct Card */}
            <div
              className={`mt-7 rounded-2xl border p-5 ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B]/85'
                  : 'border-[#E2E8F0] bg-[#F7FAFF]'
              }`}
            >
              <p
                className={`text-xs font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
                }`}
              >
                Research Cell Contact (Official)
              </p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold">
                <a
                  href="tel:+919842993931"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 text-[#4EA5FF]" />
                  +91 9842993931
                </a>
                <a
                  href="mailto:research@tcarts.in"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C7A45B]" />
                  research@tcarts.in
                </a>
              </div>
              <a
                href={COLLEGE_IDENTITY.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-4 inline-flex items-center gap-1.5 text-xs font-bold ${
                  isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                }`}
              >
                Explore Research &amp; IIC on tcarts.in
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Animated Cards Right */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {RESEARCH_HIGHLIGHTS.map((item, idx) => {
              const IconComp = RESEARCH_ICONS[item.icon] || Lightbulb;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.09 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className={`dark-glow-border rounded-3xl border p-6 transition-all duration-300 ${
                    isDark
                      ? 'border-[#24344B] bg-[#121D30]/90 hover:shadow-[0_0_32px_rgba(68,138,255,0.22)]'
                      : 'border-[#E2E8F0] bg-white shadow-sm hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isDark
                          ? 'bg-gradient-to-br from-[#448AFF]/20 to-[#9B5CFF]/25 text-[#4EA5FF]'
                          : 'bg-[#F7FAFF] text-[#174A83] ring-1 ring-[#E2E8F0]'
                      }`}
                    >
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        isDark
                          ? 'bg-[#080D18] text-[#D8B56D]'
                          : 'bg-[#F7FAFF] text-[#64748B]'
                      }`}
                    >
                      {item.source}
                    </span>
                  </div>

                  <p
                    className={`mt-5 font-display text-2xl font-extrabold ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#174A83]'
                    }`}
                  >
                    {item.metric}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold">{item.title}</h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
                    }`}
                  >
                    {item.detail}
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
