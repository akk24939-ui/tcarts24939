import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wifi,
  Camera,
  Droplets,
  Coffee,
  HeartHandshake,
  Library,
  Flag,
  Drama,
  Maximize2,
  X,
} from 'lucide-react';
import campusPhoto from '../assets/campus-courtyard.jpeg';
import { CAMPUS_ITEMS } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';

const CAMPUS_ICONS = {
  Wifi,
  Camera,
  Droplets,
  Coffee,
  HeartHandshake,
  Library,
  Flag,
  Drama,
};

const CATEGORIES = ['All', 'Infrastructure', 'Student Support', 'Co-Curricular'];

export default function CampusLifeSection() {
  const { isDark, prefersReducedMotion } = useTheme();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleItems =
    activeCategory === 'All'
      ? CAMPUS_ITEMS
      : CAMPUS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="campus"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080D18]' : 'bg-[#FFFFFF]'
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
                  ? 'border-[#4EA5FF]/40 bg-[#121D30] text-[#4EA5FF]'
                  : 'border-[#4B91C8]/35 bg-[#F7FAFF] text-[#174A83]'
              }`}
            >
              Campus Infrastructure &amp; Student Activities
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Experience Life Beyond Classrooms
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
              }`}
            >
              From 500 Mbps Wi-Fi, 24-hour security, and mentor–mentee counselling to NSS, NCC,
              Rotaract, drama, sports, and cultural celebrations across 13 green acres.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? isDark
                        ? 'border-[#4EA5FF] bg-[#4EA5FF] text-[#080D18]'
                        : 'border-[#174A83] bg-[#174A83] text-white'
                      : isDark
                        ? 'border-[#26364D] bg-[#121D30] text-[#A5B4C7] hover:text-white'
                        : 'border-[#E2E8F0] bg-[#F7FAFF] text-[#64748B] hover:text-[#172B45]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Image Reveal Showcase + Facility Grid */}
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Actual Campus Courtyard Photograph with Clip-Path Mask Reveal + Lightbox */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 24px)', filter: 'blur(6px)' }
            }
            whileInView={{
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              filter: 'blur(0px)',
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div
              className={`dark-glow-border group relative overflow-hidden rounded-3xl border p-3 ${
                isDark
                  ? 'border-[#26364D] bg-[#121D30]'
                  : 'border-[#E2E8F0] bg-[#F7FAFF] shadow-md'
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src={campusPhoto}
                  alt="Thiagarajar College Campus Courtyard"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-screen campus photograph"
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/80"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Preview
                </button>

                <div className="absolute inset-x-4 bottom-4 text-white">
                  <span className="inline-block rounded-md bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                    Campus View
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold">
                    Green Courtyard &amp; Academic Wing
                  </h3>
                  <p className="text-xs text-white/85">
                    Part of the 13-acre Thiagarajar College campus in Madurai.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Filtered Facilities & Activities Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => {
                const IconComp = CAMPUS_ICONS[item.icon] || Wifi;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                    className={`dark-glow-border rounded-2xl border p-5 transition-all duration-300 ${
                      isDark
                        ? 'border-[#26364D] bg-[#121D30]/90 hover:border-[#4EA5FF]/50'
                        : 'border-[#E2E8F0] bg-[#F7FAFF] hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isDark
                            ? 'bg-[#080D18] text-[#4EA5FF]'
                            : 'bg-white text-[#174A83] shadow-sm'
                        }`}
                      >
                        <IconComp className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isDark
                            ? 'bg-[#080D18] text-[#D8B56D]'
                            : 'bg-white text-[#64748B]'
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
                      }`}
                    >
                      {item.detail}
                    </p>
                    <p
                      className={`mt-2 text-[10px] font-semibold ${
                        isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                      }`}
                    >
                      Source: {item.source}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fullscreen Campus Photo Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close photo preview"
                className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={campusPhoto}
                alt="Thiagarajar College Campus Courtyard Full Preview"
                className="max-h-[82vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
