import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, Clock, MessageSquare, ArrowUpRight, Building2 } from 'lucide-react';
import { PROSPECTUS_2026_27, COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import MagneticButton from './MagneticButton';

export default function PlacementsSection() {
  const { isDark, prefersReducedMotion } = useTheme();
  const { placement } = PROSPECTUS_2026_27;
  const marqueeItems = [...placement.recruiters, ...placement.recruiters];

  return (
    <section
      id="placements"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080B14]' : 'bg-[#F7FAFF]'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                isDark
                  ? 'border-[#D8B56D]/40 bg-[#101A2B] text-[#D8B56D]'
                  : 'border-[#C7A45B]/45 bg-white text-[#174A83] shadow-sm'
              }`}
            >
              Training &amp; Career Development
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Building Careers. Creating Opportunities.
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
              }`}
            >
              Dedicated placement training, technical bootcamps, communication coaching via WE
              SPEAK, and direct engagement with leading national recruiters.
            </p>
          </div>

          <MagneticButton
            as="a"
            href={COLLEGE_IDENTITY.placementUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 self-start rounded-full px-6 py-3 text-xs font-bold tracking-wide text-white lg:self-auto ${
              isDark
                ? 'bg-gradient-to-r from-[#448AFF] to-[#8B78FF] shadow-[0_0_24px_rgba(68,138,255,0.35)]'
                : 'bg-[#174A83] shadow-md hover:bg-[#2463A6]'
            }`}
          >
            Official Placement Portal
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </motion.div>

        {/* Highlight Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Building2,
              value: '83+ Companies',
              title: '2025 Campus Visits',
              source: '2026–27 Prospectus',
            },
            {
              icon: Award,
              value: 'Up to ₹8.4 LPA',
              title: 'Highest Package Mentioned',
              source: '2026–27 Prospectus',
            },
            {
              icon: Clock,
              value: '72h + 100h',
              title: 'Placement & CS/IT Training',
              source: '2026–27 Prospectus',
            },
            {
              icon: MessageSquare,
              value: 'WE SPEAK',
              title: 'Communication & 6-Day Life Skills',
              source: '2026–27 Prospectus',
            },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className={`dark-glow-border rounded-2xl border p-5 ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B]/90'
                  : 'border-[#E2E8F0] bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <card.icon
                  className={`h-5 w-5 ${isDark ? 'text-[#4EA5FF]' : 'text-[#174A83]'}`}
                />
                <span
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    isDark ? 'bg-[#080D18] text-[#D8B56D]' : 'bg-[#F7FAFF] text-[#64748B]'
                  }`}
                >
                  {card.source}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold">{card.value}</p>
              <p className={`mt-1 text-xs font-semibold ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                {card.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Continuous Verified Recruiters Marquee */}
        <div
          className={`mt-12 overflow-hidden rounded-3xl border py-7 ${
            isDark
              ? 'border-[#24344B] bg-[#101A2B]/70'
              : 'border-[#E2E8F0] bg-white shadow-sm'
          }`}
        >
          <div className="mb-5 flex items-center justify-between px-6">
            <div className="flex items-center gap-2">
              <Briefcase className={`h-4 w-4 ${isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'}`} />
              <p className="text-xs font-bold uppercase tracking-widest">
                Verified Prospectus Recruiters
              </p>
            </div>
            <span className={`text-[11px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              Placement Cell: placementcell@tcarts.in · +91 9150004843
            </span>
          </div>

          <div className="relative flex overflow-hidden">
            <div
              className={`flex gap-4 whitespace-nowrap ${
                prefersReducedMotion ? 'flex-wrap px-6' : 'animate-marquee'
              }`}
            >
              {(prefersReducedMotion ? placement.recruiters : marqueeItems).map((rec, i) => (
                <div
                  key={`${rec.name}-${i}`}
                  className={`inline-flex min-w-[230px] items-center gap-3 rounded-2xl border px-4 py-3 ${
                    isDark
                      ? 'border-[#26364D] bg-[#080D18]/90'
                      : 'border-[#E2E8F0] bg-[#F7FAFF]'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                      isDark
                        ? 'bg-[#448AFF]/20 text-[#55A9FF]'
                        : 'bg-[#174A83] text-white'
                    }`}
                  >
                    {rec.name
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold">{rec.name}</p>
                    <p className={`text-[11px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                      {rec.sector}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
