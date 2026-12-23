import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/oip-logo.jpg';
import { COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import ThemeToggle from './ThemeToggle';
import MagneticButton from './MagneticButton';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'academics', label: 'Academics' },
  { id: 'research', label: 'Research' },
  { id: 'placements', label: 'Placements' },
  { id: 'campus', label: 'Campus Life' },
  { id: 'portals', label: 'Portals' },
];

export default function Navbar({ onOpenSearch }) {
  const { isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < window.innerHeight) {
        setActiveId(offsets[0].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        className={`mx-auto flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? isDark
              ? 'max-w-7xl rounded-2xl border border-[#24344B]/80 bg-[#080D18]/85 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
              : 'max-w-7xl rounded-2xl border border-[#E2E8F0] bg-white/90 px-4 py-2.5 shadow-[0_12px_36px_rgba(23,43,69,0.09)] backdrop-blur-xl'
            : isDark
              ? 'max-w-7xl rounded-2xl border border-white/10 bg-[#080D18]/45 px-4 py-3 backdrop-blur-md'
              : 'max-w-7xl rounded-2xl border border-white/60 bg-white/75 px-4 py-3 shadow-sm backdrop-blur-md'
        }`}
      >
        {/* Left: Official OIP Crest Logo & Institutional Name */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
          className="flex items-center gap-3 focus:outline-none"
        >
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-1 transition-all duration-300 ${
              isDark
                ? 'border-[#D8B56D]/45 bg-white shadow-[0_0_16px_rgba(216,181,109,0.22)]'
                : 'border-[#C7A45B]/45 bg-white shadow-sm'
            }`}
          >
            <img
              src={logoImg}
              alt="Thiagarajar College Official Crest"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`block font-display text-sm font-bold tracking-tight sm:text-base ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              {COLLEGE_IDENTITY.name}
            </span>
            <span
              className={`block text-[11px] font-medium tracking-wide ${
                isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
              }`}
            >
              Madurai · Estd. 1949
            </span>
          </div>
        </a>

        {/* Center Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isCurrent = (hoveredId || activeId) === link.id;
            return (
              <li
                key={link.id}
                onMouseEnter={() => setHoveredId(link.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative"
              >
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`relative z-10 block rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-200 xl:text-[13px] ${
                    isCurrent
                      ? isDark
                        ? 'text-white'
                        : 'text-[#174A83]'
                      : isDark
                        ? 'text-[#A5B4C7] hover:text-white'
                        : 'text-[#64748B] hover:text-[#172B45]'
                  }`}
                >
                  {link.label}
                </a>

                {/* Theme-specific Navigation Highlight: Glowing Pill in Dark, Sliding Underline in Light */}
                {isCurrent && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className={
                      isDark
                        ? 'absolute inset-0 -z-0 rounded-lg border border-[#4EA5FF]/40 bg-gradient-to-r from-[#448AFF]/20 to-[#9B5CFF]/20 shadow-[0_0_16px_rgba(68,138,255,0.22)]'
                        : 'absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#174A83] via-[#4B91C8] to-[#C7A45B]'
                    }
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right: Search, Theme Toggle, Admissions CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search departments, stats, and portals"
            title="Search College Directory"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
              isDark
                ? 'border-[#24344B] bg-[#101A2B] text-[#A5B4C7] hover:border-[#4EA5FF]/60 hover:text-white'
                : 'border-[#E2E8F0] bg-white text-[#172B45] shadow-sm hover:border-[#4B91C8]'
            }`}
          >
            <Search className="h-4 w-4" />
          </button>

          <ThemeToggle />

          <MagneticButton
            as="a"
            href={COLLEGE_IDENTITY.admissionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-300 sm:inline-flex ${
              isDark
                ? 'bg-gradient-to-r from-[#448AFF] to-[#8B78FF] text-white shadow-[0_0_24px_rgba(68,138,255,0.38)] hover:shadow-[0_0_32px_rgba(139,120,255,0.55)]'
                : 'bg-[#174A83] text-white shadow-md hover:bg-[#2463A6]'
            }`}
          >
            Admissions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile navigation"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border lg:hidden ${
              isDark
                ? 'border-[#24344B] bg-[#101A2B] text-white'
                : 'border-[#E2E8F0] bg-white text-[#172B45]'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={`mx-auto mt-2 max-w-7xl rounded-2xl border p-4 shadow-xl backdrop-blur-xl lg:hidden ${
              isDark
                ? 'border-[#24344B] bg-[#080D18]/95 text-[#F8FAFC]'
                : 'border-[#E2E8F0] bg-white/95 text-[#172B45]'
            }`}
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    activeId === link.id
                      ? isDark
                        ? 'bg-[#448AFF]/20 text-[#55A9FF]'
                        : 'bg-[#174A83]/10 text-[#174A83]'
                      : isDark
                        ? 'text-[#A5B4C7] hover:bg-white/5'
                        : 'text-[#64748B] hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-slate-200/20 pt-3">
              <a
                href={COLLEGE_IDENTITY.admissionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold text-white ${
                  isDark ? 'bg-gradient-to-r from-[#448AFF] to-[#8B78FF]' : 'bg-[#174A83]'
                }`}
              >
                Online Admissions Portal
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
