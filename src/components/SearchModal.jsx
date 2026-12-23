import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, ExternalLink } from 'lucide-react';
import {
  ACADEMIC_STREAMS,
  CAMPUS_ITEMS,
  OFFICIAL_PORTALS,
  HOMEPAGE_STATS,
  PROSPECTUS_2026_27,
} from '../data/collegeData';
import { useTheme } from '../context/ThemeProvider';

export default function SearchModal({ open, onClose }) {
  const { isDark } = useTheme();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const indexItems = useMemo(() => {
    const items = [];
    ACADEMIC_STREAMS.forEach((stream) => {
      stream.departments.forEach((dept) => {
        items.push({
          title: dept,
          category: `Department · ${stream.shortName}`,
          sectionId: 'academics',
        });
      });
    });

    HOMEPAGE_STATS.kpis.forEach((kpi) => {
      items.push({
        title: `${kpi.label}: ${kpi.displayValue}`,
        category: 'Analytics · Homepage Display',
        sectionId: 'analytics',
      });
    });

    PROSPECTUS_2026_27.kpis.forEach((kpi) => {
      items.push({
        title: `${kpi.label}: ${kpi.displayValue}`,
        category: 'Analytics · 2026–27 Prospectus',
        sectionId: 'analytics',
      });
    });

    CAMPUS_ITEMS.forEach((fac) => {
      items.push({
        title: fac.title,
        category: `Campus · ${fac.category}`,
        sectionId: 'campus',
      });
    });

    OFFICIAL_PORTALS.forEach((portal) => {
      items.push({
        title: portal.title,
        category: `Official Portal · ${portal.group}`,
        externalUrl: portal.url,
      });
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 8);
    return indexItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [query, indexItems]);

  const handleNavigate = (item) => {
    onClose();
    if (item.externalUrl) {
      window.open(item.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (item.sectionId) {
      const el = document.getElementById(item.sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl overflow-hidden rounded-3xl border shadow-2xl ${
              isDark
                ? 'border-[#24344B] bg-[#101A2B] text-[#F8FAFC]'
                : 'border-[#E2E8F0] bg-white text-[#172B45]'
            }`}
          >
            <div
              className={`flex items-center gap-3 border-b px-5 py-4 ${
                isDark ? 'border-[#24344B]' : 'border-[#E2E8F0]'
              }`}
            >
              <Search className={`h-5 w-5 ${isDark ? 'text-[#4EA5FF]' : 'text-[#174A83]'}`} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search departments, NIRF, MyCamu, placements, Wi-Fi..."
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className={`rounded-xl p-1.5 ${
                  isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-400">
                  No matching institutional record found for “{query}”.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {results.map((item, idx) => (
                    <button
                      key={`${item.title}-${idx}`}
                      type="button"
                      onClick={() => handleNavigate(item)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors ${
                        isDark
                          ? 'hover:bg-[#080D18]'
                          : 'hover:bg-[#F7FAFF]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold">{item.title}</p>
                        <p
                          className={`text-xs ${
                            isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
                          }`}
                        >
                          {item.category}
                        </p>
                      </div>
                      {item.externalUrl ? (
                        <ExternalLink className="h-4 w-4 text-[#D8B56D]" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-[#4EA5FF]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
