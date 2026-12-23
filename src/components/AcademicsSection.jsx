import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Atom, Cpu, LineChart, ArrowRight, X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ACADEMIC_STREAMS, COLLEGE_IDENTITY } from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';
import MagneticButton from './MagneticButton';

const STREAM_ICONS = {
  Feather,
  Atom,
  Cpu,
  LineChart,
};

function TiltAcademicCard({ stream, index, onSelect }) {
  const { isDark, prefersReducedMotion } = useTheme();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const IconComp = STREAM_ICONS[stream.icon] || Atom;

  const onMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className={`dark-glow-border group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 ${
          isDark
            ? 'border-[#24344B] bg-[#101A2B]/90 hover:shadow-[0_0_38px_rgba(68,138,255,0.22)]'
            : 'border-[#E2E8F0] bg-white shadow-sm hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(23,43,69,0.1)]'
        }`}
      >
        {/* Top Accent Glow / Strip */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 transition-opacity duration-300"
          style={{ backgroundColor: isDark ? stream.colorDark : stream.colorLight }}
        />

        <div>
          <div className="flex items-center justify-between">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
              style={{
                backgroundColor: isDark ? `${stream.colorDark}22` : `${stream.colorLight}14`,
                color: isDark ? stream.colorDark : stream.colorLight,
              }}
            >
              <IconComp className="h-6 w-6" />
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold tabular-nums ${
                isDark ? 'bg-[#080D18] text-[#D8B56D]' : 'bg-[#F7FAFF] text-[#174A83]'
              }`}
            >
              {stream.count} Listed Disciplines
            </span>
          </div>

          <h3
            className={`mt-5 font-display text-xl font-extrabold ${
              isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
            }`}
          >
            {stream.title}
          </h3>
          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
            }`}
          >
            {stream.description}
          </p>

          {/* Preview Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {stream.departments.slice(0, 4).map((dept) => (
              <span
                key={dept}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                  isDark
                    ? 'border-[#24344B] bg-[#080D18]/80 text-[#F8FAFC]'
                    : 'border-[#E2E8F0] bg-[#F7FAFF] text-[#172B45]'
                }`}
              >
                {dept}
              </span>
            ))}
            {stream.departments.length > 4 && (
              <span
                className={`rounded-lg px-2 py-1 text-[11px] font-bold ${
                  isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                }`}
              >
                +{stream.departments.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200/20">
          <button
            type="button"
            onClick={() => onSelect(stream)}
            className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              isDark
                ? 'bg-[#080D18] text-[#F8FAFC] hover:bg-[#448AFF] hover:text-white'
                : 'bg-[#F7FAFF] text-[#174A83] hover:bg-[#174A83] hover:text-white'
            }`}
          >
            <span>Explore Disciplines</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AcademicsSection() {
  const { isDark } = useTheme();
  const [selectedStream, setSelectedStream] = useState(null);

  return (
    <section
      id="academics"
      className={`relative overflow-hidden py-20 sm:py-28 ${
        isDark ? 'bg-[#080B14]' : 'bg-[#F7FAFF]'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                isDark
                  ? 'border-[#8B78FF]/40 bg-[#101A2B] text-[#8B78FF]'
                  : 'border-[#4B91C8]/35 bg-white text-[#174A83] shadow-sm'
              }`}
            >
              2026–2027 Prospectus Academic Structure
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Discover Your Path to Excellence
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
              }`}
            >
              Four major academic groups offering 31 UG, 16 PG, 10 PhD, 14 Diploma, and 20
              Certificate programmes under Outcome-Based Education (OBE).
            </p>
          </div>

          <MagneticButton
            as="a"
            href={COLLEGE_IDENTITY.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-xs font-bold transition-all md:self-auto ${
              isDark
                ? 'border-[#24344B] bg-[#101A2B] text-[#F8FAFC] hover:border-[#4EA5FF]'
                : 'border-[#E2E8F0] bg-white text-[#174A83] shadow-sm hover:border-[#174A83]'
            }`}
          >
            Official Academics Directory
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </motion.div>

        {/* 4 Interactive 3D Stream Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACADEMIC_STREAMS.map((stream, index) => (
            <TiltAcademicCard
              key={stream.id}
              stream={stream}
              index={index}
              onSelect={setSelectedStream}
            />
          ))}
        </div>
      </div>

      {/* Interactive Stream Detail Modal */}
      <AnimatePresence>
        {selectedStream && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStream(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-xl rounded-3xl border p-6 shadow-2xl sm:p-8 ${
                isDark
                  ? 'border-[#24344B] bg-[#101A2B] text-[#F8FAFC]'
                  : 'border-[#E2E8F0] bg-white text-[#172B45]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: isDark
                        ? `${selectedStream.colorDark}22`
                        : `${selectedStream.colorLight}15`,
                      color: isDark ? selectedStream.colorDark : selectedStream.colorLight,
                    }}
                  >
                    2026–27 Prospectus Group
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">
                    {selectedStream.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStream(null)}
                  aria-label="Close discipline details"
                  className={`rounded-xl border p-2 transition-colors ${
                    isDark
                      ? 'border-[#24344B] bg-[#080D18] text-[#A5B4C7] hover:text-white'
                      : 'border-[#E2E8F0] bg-[#F7FAFF] text-[#64748B] hover:text-[#172B45]'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'}`}>
                {selectedStream.highlight}
              </p>

              <div className="mt-5">
                <p
                  className={`mb-3 text-xs font-bold uppercase tracking-wider ${
                    isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
                  }`}
                >
                  Verified Departments &amp; Programmes ({selectedStream.departments.length})
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selectedStream.departments.map((dept) => (
                    <div
                      key={dept}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold ${
                        isDark
                          ? 'border-[#24344B] bg-[#080D18]/80'
                          : 'border-[#E2E8F0] bg-[#F7FAFF]'
                      }`}
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{
                          color: isDark ? selectedStream.colorDark : selectedStream.colorLight,
                        }}
                      />
                      <span>{dept}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/20 pt-5">
                <a
                  href={COLLEGE_IDENTITY.prospectusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-xs font-bold underline underline-offset-4 ${
                    isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                  }`}
                >
                  View Full Eligibility in 2026–27 Prospectus
                </a>
                <a
                  href={COLLEGE_IDENTITY.admissionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold text-white ${
                    isDark
                      ? 'bg-gradient-to-r from-[#448AFF] to-[#8B78FF]'
                      : 'bg-[#174A83]'
                  }`}
                >
                  Apply via Online Admissions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
