import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';

export default function ThemeToggle({ compact = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Academic Mode' : 'Switch to Dark Futuristic Mode'}
      title={isDark ? 'Switch to Academic Light Mode' : 'Switch to Cinematic Dark Mode'}
      className={`group relative inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        isDark
          ? 'border-[#24344B] bg-[#101A2B]/90 text-[#F8FAFC] hover:border-[#4EA5FF]/70 hover:shadow-[0_0_20px_rgba(78,165,255,0.28)]'
          : 'border-[#E2E8F0] bg-white/95 text-[#172B45] shadow-sm hover:border-[#4B91C8]/60 hover:shadow-md'
      }`}
    >
      <span
        className={`relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-br from-[#448AFF]/30 to-[#9B5CFF]/30 text-[#D8B56D]'
            : 'bg-gradient-to-br from-[#FEF3C7] to-[#E0F2FE] text-[#174A83]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <Moon className="h-3.5 w-3.5" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ rotate: 90, scale: 0.4, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.4, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="flex items-center justify-center"
            >
              <Sun className="h-3.5 w-3.5 text-[#C7A45B]" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      {!compact && (
        <span className="hidden sm:inline-block tracking-wide">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      )}
    </button>
  );
}
