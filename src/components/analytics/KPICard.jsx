import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Users,
  GraduationCap,
  Building2,
  Award,
  BookOpen,
  Briefcase,
  ShieldCheck,
  Layers,
  BookMarked,
  Building,
  BadgeCheck,
  FileText,
  Microscope,
  Info,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';

const ICON_COMPONENTS = {
  Users,
  GraduationCap,
  Building2,
  Award,
  BookOpen,
  Briefcase,
  ShieldCheck,
  Layers,
  BookMarked,
  Building,
  BadgeCheck,
  FileText,
  Microscope,
};

export default function KPICard({ item, index = 0, isSelected = false, onSelect }) {
  const { isDark, prefersReducedMotion } = useTheme();
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.25 });
  const [count, setCount] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  const IconComp = ICON_COMPONENTS[item.icon] || Award;

  // Count smoothly from 0 to actual value once card enters viewport
  useEffect(() => {
    if (!inView) return undefined;
    if (prefersReducedMotion) {
      setCount(item.value);
      return undefined;
    }

    let rafId;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(item.value * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, item.value, prefersReducedMotion]);

  const formattedNumber = `${count.toLocaleString('en-IN')}${item.suffix || ''}`;

  const accentBarClass =
    item.accentColor === 'gold'
      ? isDark
        ? 'from-[#D8B56D] to-[#F59E0B]'
        : 'from-[#C7A45B] to-[#D97706]'
      : item.accentColor === 'cyan'
        ? isDark
          ? 'from-[#22D3EE] to-[#4EA5FF]'
          : 'from-[#62A6D9] to-[#2463A6]'
        : item.accentColor === 'indigo'
          ? isDark
            ? 'from-[#8B78FF] to-[#4EA5FF]'
            : 'from-[#4B91C8] to-[#174A83]'
          : isDark
            ? 'from-[#4EA5FF] to-[#8B78FF]'
            : 'from-[#2463A6] to-[#62A6D9]';

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="relative"
    >
      {/* Independent Info Button & Tooltip (avoids nested interactive elements) */}
      <div className="absolute right-4 top-5 z-20 flex items-center gap-1.5">
        <span
          className={`rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide ${
            item.source.includes('Prospectus')
              ? isDark
                ? 'bg-[#D8B56D]/15 text-[#D8B56D]'
                : 'bg-[#C7A45B]/15 text-[#8A6924]'
              : isDark
                ? 'bg-[#4EA5FF]/15 text-[#4EA5FF]'
                : 'bg-[#2463A6]/10 text-[#2463A6]'
          }`}
        >
          {item.source}
        </span>
        <button
          type="button"
          onClick={() => setShowInfo((prev) => !prev)}
          onMouseEnter={() => setShowInfo(true)}
          onMouseLeave={() => setShowInfo(false)}
          onFocus={() => setShowInfo(true)}
          onBlur={() => setShowInfo(false)}
          aria-label={`Source details for ${item.label}`}
          className={`rounded-full p-0.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
            isDark
              ? 'text-[#A5B4C7] hover:text-white'
              : 'text-[#64748B] hover:text-[#172B45]'
          }`}
        >
          <Info className="h-3.5 w-3.5" />
        </button>

        {showInfo && (
          <div
            role="tooltip"
            className={`absolute right-0 top-7 z-30 w-56 rounded-xl border p-2.5 text-[11px] leading-relaxed shadow-xl ${
              isDark
                ? 'border-[#26364D] bg-[#080D18] text-[#F8FAFC]'
                : 'border-[#E2E8F0] bg-white text-[#172B45]'
            }`}
          >
            <p className="font-bold">{item.label}</p>
            <p className={`mt-1 ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              {item.description}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect && onSelect(item)}
        aria-pressed={isSelected}
        className={`dark-glow-border group relative flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
          isSelected
            ? isDark
              ? 'border-[#4EA5FF] bg-[#14223A] shadow-[0_0_32px_rgba(78,165,255,0.3)] ring-1 ring-[#4EA5FF]/60'
              : 'border-[#2463A6] bg-white shadow-[0_16px_38px_rgba(36,99,166,0.16)] ring-2 ring-[#2463A6]/30'
            : isDark
              ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_8px_32px_rgba(0,0,0,0.32)] hover:border-[#4EA5FF]/60 hover:shadow-[0_0_28px_rgba(78,165,255,0.2)]'
              : 'border-[#E2E8F0] bg-white shadow-sm hover:border-[#62A6D9] hover:shadow-[0_14px_34px_rgba(23,43,69,0.09)]'
        }`}
      >
        {/* Top Row: Icon (Badge & Info sit in sibling overlay above) */}
        <div className="flex w-full items-start justify-between gap-2">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
              isSelected
                ? isDark
                  ? 'bg-[#4EA5FF] text-[#080D18]'
                  : 'bg-[#2463A6] text-white'
                : isDark
                  ? 'bg-[#080D18] text-[#4EA5FF] ring-1 ring-[#26364D]'
                  : 'bg-[#F5F8FC] text-[#2463A6] ring-1 ring-[#E2E8F0]'
            }`}
          >
            <IconComp className="h-5 w-5" />
          </div>
        </div>

        {/* Main Numeric Value */}
        <div className="mt-4 w-full">
          <div className="flex items-baseline justify-between gap-2">
            <p
              className={`font-display text-3xl font-extrabold tracking-tight tabular-nums ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              {formattedNumber}
            </p>
            {isSelected && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                  isDark ? 'bg-[#4EA5FF]/20 text-[#4EA5FF]' : 'bg-[#2463A6]/15 text-[#174A83]'
                }`}
              >
                Filtered
              </span>
            )}
          </div>
          <p
            className={`mt-1 text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
            }`}
          >
            {item.label}
          </p>
          <p
            className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
              isDark ? 'text-[#A5B4C7]/85' : 'text-[#64748B]'
            }`}
          >
            {item.description}
          </p>
        </div>

        {/* Power BI Proportional Progress Indicator */}
        <div className="mt-4 w-full">
          <div
            className={`h-1.5 w-full overflow-hidden rounded-full ${
              isDark ? 'bg-[#080D18]' : 'bg-[#EEF4FC]'
            }`}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: inView ? `${item.barRatio}%` : 0 }}
              transition={{ duration: 0.9, delay: 0.12 + index * 0.04, ease: 'easeOut' }}
              className={`h-full rounded-full bg-gradient-to-r ${accentBarClass}`}
            />
          </div>
        </div>
      </button>
    </motion.div>
  );
}
