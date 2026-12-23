import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';

const CHATBOT_URL = 'https://ai.studio/apps/a42746d9-f98d-4e92-8f32-e3cd54eb32d6';

export default function AIChatbotShortcut() {
  const { isDark, prefersReducedMotion } = useTheme();
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6"
    >
      {/* Hover / Focus Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            role="tooltip"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className={`pointer-events-none whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-bold shadow-xl backdrop-blur-md ${
              isDark
                ? 'border-[#8B78FF]/60 bg-[#080D18]/95 text-[#F8FAFC] shadow-[0_0_20px_rgba(85,169,255,0.28)]'
                : 'border-[#C7A45B]/70 bg-white/95 text-[#172B45] shadow-lg'
            }`}
          >
            Ask AI – College Assistant
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single accessible link combining the compact label and floating circular Bot button */}
      <motion.a
        href={CHATBOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ask AI – College Assistant"
        title="Ask AI – College Assistant"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="group flex items-center gap-2.5 rounded-full focus:outline-none"
      >
        {/* Small Label */}
        <span
          className={`rounded-full border px-3 py-1.5 text-[11px] font-bold tracking-wide shadow-md backdrop-blur-md transition-all duration-300 sm:px-3.5 sm:text-xs ${
            isDark
              ? 'border-[#55A9FF]/45 bg-[#101A2B]/90 text-[#F8FAFC] shadow-[0_0_18px_rgba(85,169,255,0.22)] group-hover:border-[#8B78FF]'
              : 'border-[#C7A45B]/65 bg-white/95 text-[#174A83] shadow-[0_8px_22px_rgba(23,74,131,0.14)] group-hover:border-[#174A83]'
          }`}
        >
          AI College Assistant
        </span>

        {/* Floating Circular Bot Button */}
        <span
          className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 group-hover:scale-105 group-focus-visible:ring-4 sm:h-14 sm:w-14 ${
            isDark
              ? 'border-[#8B78FF]/70 bg-gradient-to-br from-[#448AFF] via-[#55A9FF] to-[#8B78FF] text-white shadow-[0_0_26px_rgba(85,169,255,0.45)] group-hover:shadow-[0_0_36px_rgba(139,120,255,0.65)] group-focus-visible:ring-[#55A9FF]/50'
              : 'border-[#C7A45B] bg-gradient-to-br from-[#174A83] to-[#2463A6] text-white shadow-[0_12px_28px_rgba(23,74,131,0.32)] group-hover:shadow-[0_16px_34px_rgba(199,164,91,0.42)] group-focus-visible:ring-[#C7A45B]/50'
          }`}
        >
          {/* Subtle Animated Pulse Ring */}
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              animate={{
                scale: [1, 1.32, 1.32],
                opacity: [0.55, 0, 0],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className={`pointer-events-none absolute inset-0 rounded-full border-2 ${
                isDark ? 'border-[#55A9FF]' : 'border-[#C7A45B]'
              }`}
            />
          )}

          <Bot className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
        </span>
      </motion.a>
    </motion.div>
  );
}
