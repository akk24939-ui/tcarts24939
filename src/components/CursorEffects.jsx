import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeProvider';

export default function CursorEffects() {
  const { isDark, prefersReducedMotion } = useTheme();
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [active, setActive] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setIsDesktopPointer(finePointer);
    if (!finePointer || prefersReducedMotion) return;

    const handleMove = (event) => {
      setPos({ x: event.clientX, y: event.clientY });
      if (!active) setActive(true);
    };

    const handleLeave = () => setActive(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [active, prefersReducedMotion]);

  if (!isDesktopPointer || prefersReducedMotion) return null;

  return (
    <>
      {/* Cursor-following atmospheric glow (vivid cosmic spotlight in Dark, gentle sunlit halo in Light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 overflow-hidden transition-opacity duration-500"
        style={{ opacity: active ? 1 : 0 }}
      >
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500"
          style={{
            left: pos.x,
            top: pos.y,
            width: isDark ? 560 : 420,
            height: isDark ? 560 : 420,
            background: isDark
              ? 'radial-gradient(circle, rgba(68,138,255,0.16) 0%, rgba(155,92,255,0.10) 38%, rgba(34,211,238,0.04) 60%, transparent 72%)'
              : 'radial-gradient(circle, rgba(75,145,200,0.09) 0%, rgba(199,164,91,0.05) 45%, transparent 70%)',
          }}
        />
      </div>

      {/* Subtle custom trailing pointer indicator on desktop */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[85] hidden h-7 w-7 rounded-full border transition-colors duration-300 lg:block ${
          isDark
            ? 'border-[#55A9FF]/55 bg-[#448AFF]/10 shadow-[0_0_16px_rgba(68,138,255,0.35)]'
            : 'border-[#174A83]/35 bg-[#4B91C8]/5'
        }`}
        animate={{
          x: pos.x - 14,
          y: pos.y - 14,
          opacity: active ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 32, mass: 0.3 }}
      />
    </>
  );
}
