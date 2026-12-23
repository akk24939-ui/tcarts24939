import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, ArrowUpRight, RotateCcw } from 'lucide-react';
import logoImg from '../assets/oip-logo.jpg';
import { COLLEGE_IDENTITY, CONTACT_DIRECTORY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';

export default function Footer({ onReplayWelcome }) {
  const { isDark, prefersReducedMotion } = useTheme();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      className={`relative overflow-hidden pt-20 text-white ${
        isDark
          ? 'bg-gradient-to-br from-[#080B14] via-[#101A2B] to-[#0B1221]'
          : 'bg-gradient-to-b from-[#174A83] via-[#143D6D] to-[#0F2C52]'
      }`}
    >
      {/* Top Animated Transition Edge: Soft Layered Wave in Light Mode, Luminous Aurora Hairline in Dark Mode */}
      {isDark ? (
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#448AFF] via-[#9B5CFF] to-[#D8B56D] ${
            prefersReducedMotion ? '' : 'bg-[length:200%_200%] animate-aurora'
          }`}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-x-0 -top-1 overflow-hidden leading-none">
          <motion.svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="h-12 w-full sm:h-16"
            animate={prefersReducedMotion ? undefined : { x: [0, -18, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M0,40 C240,80 480,0 720,40 C960,80 1200,10 1440,42 L1440,0 L0,0 Z"
              fill="#F7FAFF"
            />
          </motion.svg>
        </div>
      )}

      {/* Subtle Dark Mode Aurora Glow */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-96 rounded-full bg-gradient-to-r from-[#448AFF]/15 via-[#9B5CFF]/15 to-[#D8B56D]/10 blur-3xl"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#D8B56D]/50 bg-white p-1.5 shadow-lg">
                <img
                  src={logoImg}
                  alt="Thiagarajar College Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-tight text-white">
                  {COLLEGE_IDENTITY.name}
                </h3>
                <p className="text-xs font-semibold text-[#D8B56D]">
                  Autonomous · Madurai · Estd. 1949
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Affiliated to {COLLEGE_IDENTITY.affiliation}. Accredited with{' '}
              {COLLEGE_IDENTITY.naac}, ranked 20th in NIRF 2025, and awarded IIC Double Star Status.
            </p>

            <div className="mt-5 flex items-start gap-2.5 text-xs text-white/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B56D]" />
              <span>{COLLEGE_IDENTITY.address}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="sm:grid-cols-2 lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#D8B56D]">
              Explore Landing
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs font-medium text-white/80">
              {[
                ['heritage', 'Institutional Heritage (1949)'],
                ['analytics', 'Power BI Analytics Dashboard'],
                ['academics', 'Academic Streams & Courses'],
                ['research', 'Research & Innovation'],
                ['placements', 'Placement Highlights'],
                ['campus', 'Campus Facilities & Life'],
                ['portals', 'Admissions & Official Portals'],
              ].map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(id);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact Directory */}
          <div className="lg:col-span-5">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#D8B56D]">
              Official College Contact Directory
            </h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CONTACT_DIRECTORY.map((entry) => (
                <div
                  key={entry.office}
                  className="rounded-xl border border-white/15 bg-white/5 p-3 backdrop-blur-sm"
                >
                  <p className="text-xs font-bold text-white">{entry.office}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/80">
                    <Phone className="h-3 w-3 shrink-0 text-[#4EA5FF]" />
                    <span>{entry.phone}</span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/80">
                    <Mail className="h-3 w-3 shrink-0 text-[#D8B56D]" />
                    <span className="truncate">{entry.email}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Official Link Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Thiagarajar College, Madurai. Official data referenced from{' '}
            <a
              href={COLLEGE_IDENTITY.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4"
            >
              www.tcarts.in
            </a>{' '}
            &amp; 2026–2027 Prospectus.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {onReplayWelcome && (
              <button
                type="button"
                onClick={onReplayWelcome}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
              >
                <RotateCcw className="h-3 w-3 text-[#D8B56D]" />
                Replay Welcome
              </button>
            )}
            <a
              href={COLLEGE_IDENTITY.admissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#D8B56D] hover:text-white"
            >
              Admissions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={COLLEGE_IDENTITY.prospectusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#D8B56D]"
            >
              Prospectus PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
