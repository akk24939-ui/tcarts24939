import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, FileText, ShieldCheck, GraduationCap } from 'lucide-react';
import { OFFICIAL_PORTALS, COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import MagneticButton from './MagneticButton';

export default function PortalsSection() {
  const { isDark, prefersReducedMotion } = useTheme();

  return (
    <section
      id="portals"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080B14]' : 'bg-[#F7FAFF]'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Admissions & Official Notices Highlight Banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className={`dark-glow-border overflow-hidden rounded-3xl border p-8 sm:p-10 ${
            isDark
              ? 'border-[#24344B] bg-gradient-to-br from-[#101A2B] via-[#0B1323] to-[#121D30] shadow-[0_24px_60px_rgba(0,0,0,0.45)]'
              : 'border-[#E2E8F0] bg-gradient-to-br from-[#174A83] via-[#1E5899] to-[#2463A6] text-white shadow-[0_24px_55px_rgba(23,74,131,0.25)]'
          }`}
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#D8B56D]">
                <GraduationCap className="h-3.5 w-3.5" />
                2026–2027 Admissions &amp; Official Resources
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Begin Your Journey at Thiagarajar College
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Access the official online admissions portal for UG (Aided &amp; Self-Finance), PG,
                and MBA programmes, or download the 2026–2027 Prospectus directly from tcarts.in.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                as="a"
                href={COLLEGE_IDENTITY.admissionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold tracking-wide transition-all ${
                  isDark
                    ? 'bg-gradient-to-r from-[#448AFF] to-[#8B78FF] text-white shadow-[0_0_24px_rgba(68,138,255,0.4)]'
                    : 'bg-white text-[#174A83] shadow-lg hover:bg-[#F7FAFF]'
                }`}
              >
                Online Admissions Portal
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={COLLEGE_IDENTITY.prospectusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                <FileText className="h-4 w-4 text-[#D8B56D]" />
                2026–27 Prospectus PDF
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* Official Campus Portals Grid */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`text-xs font-bold uppercase tracking-widest ${
                  isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                }`}
              >
                Direct Institutional Services
              </p>
              <h3
                className={`mt-1 font-display text-2xl font-extrabold sm:text-3xl ${
                  isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
                }`}
              >
                Official Portals, Governance &amp; Disclosures
              </h3>
            </div>
            <a
              href={COLLEGE_IDENTITY.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              www.tcarts.in
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICIAL_PORTALS.map((portal, idx) => (
              <motion.a
                key={portal.title}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`dark-glow-border group flex flex-col justify-between rounded-2xl border p-5 transition-all duration-300 ${
                  isDark
                    ? 'border-[#24344B] bg-[#101A2B]/90 hover:border-[#4EA5FF]/55'
                    : 'border-[#E2E8F0] bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        isDark
                          ? 'bg-[#080D18] text-[#4EA5FF]'
                          : 'bg-[#F7FAFF] text-[#2463A6]'
                      }`}
                    >
                      {portal.group}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
                      }`}
                    />
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold">{portal.title}</h4>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
                    }`}
                  >
                    {portal.description}
                  </p>
                </div>

                <div
                  className={`mt-4 flex items-center gap-1.5 text-[11px] font-semibold ${
                    isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Open on Official Portal</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
