import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, ShieldAlert, ExternalLink } from 'lucide-react';
import { HOMEPAGE_STATS, PROSPECTUS_2026_27, COLLEGE_IDENTITY } from '../../data/collegeData';
import { useTheme } from '../../context/ThemeProvider';
import KPICard from './KPICard';
import DashboardFilters from './DashboardFilters';
import AcademicChart from './AcademicChart';
import AchievementAnalytics from './AchievementAnalytics';
import PlacementAnalytics from './PlacementAnalytics';

export default function AnalyticsDashboard() {
  const { isDark } = useTheme();
  const [datasetMode, setDatasetMode] = useState('homepage'); // 'homepage' | 'prospectus'
  const [focusTab, setFocusTab] = useState('all'); // 'all' | 'academic' | 'performance' | 'placement'
  const [selectedStream, setSelectedStream] = useState('All Streams');
  const [selectedProgrammeTier, setSelectedProgrammeTier] = useState('All');
  const [activeKpi, setActiveKpi] = useState(null);

  const activeDataset = datasetMode === 'homepage' ? HOMEPAGE_STATS : PROSPECTUS_2026_27;

  const handleDatasetChange = (mode) => {
    setDatasetMode(mode);
    setActiveKpi(null);
  };

  const handleKpiSelect = (kpi) => {
    if (activeKpi?.id === kpi.id) {
      setActiveKpi(null);
      setFocusTab('all');
      setSelectedProgrammeTier('All');
      return;
    }

    setActiveKpi(kpi);
    if (kpi.focusTarget) {
      setFocusTab(kpi.focusTarget);
    }
    if (kpi.programmeTier) {
      setSelectedProgrammeTier(kpi.programmeTier);
    } else {
      setSelectedProgrammeTier('All');
    }
  };

  const handleClearKpi = () => {
    setActiveKpi(null);
    setFocusTab('all');
    setSelectedProgrammeTier('All');
  };

  const handleReset = () => {
    setDatasetMode('homepage');
    setFocusTab('all');
    setSelectedStream('All Streams');
    setSelectedProgrammeTier('All');
    setActiveKpi(null);
  };

  return (
    <section
      id="analytics"
      className={`relative overflow-hidden py-20 sm:py-28 transition-colors duration-500 ${
        isDark ? 'bg-[#080D18]' : 'bg-[#F5F8FC]'
      }`}
    >
      {/* Subtle BI Grid Backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-40 ${
          isDark
            ? 'bg-[radial-gradient(#26364D_1px,transparent_1px)] [background-size:28px_28px]'
            : 'bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px]'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Dashboard Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-widest ${
                isDark
                  ? 'border-[#4EA5FF]/40 bg-[#121D30] text-[#4EA5FF]'
                  : 'border-[#2463A6]/30 bg-white text-[#2463A6] shadow-sm'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Power BI–Inspired Institutional Analytics
            </span>
            <h2
              className={`mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.65rem] ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              INSIGHTS THAT DEFINE OUR EXCELLENCE
            </h2>
            <p
              className={`mt-3 text-base leading-relaxed ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#475569]'
              }`}
            >
              Explore the institutional achievements, academic strength and educational impact of
              Thiagarajar College through interactive analytics.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={COLLEGE_IDENTITY.prospectusUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
                isDark
                  ? 'border-[#26364D] bg-[#121D30] text-[#F8FAFC] hover:border-[#4EA5FF]'
                  : 'border-[#E2E8F0] bg-white text-[#174A83] shadow-sm hover:border-[#2463A6]'
              }`}
            >
              2026–27 Prospectus PDF
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Source Integrity Banner */}
        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs ${
            isDark
              ? 'border-[#D8B56D]/30 bg-[#121D30]/80 text-[#A5B4C7]'
              : 'border-[#C7A45B]/40 bg-white/90 text-[#475569] shadow-sm'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert
              className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'}`}
            />
            <span>
              <strong className={isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'}>
                Active KPI Source: {activeDataset.sourceLabel}.
              </strong>{' '}
              {activeDataset.reportingNote} Official homepage and 2026–27 prospectus counts are
              maintained separately for accuracy.
            </span>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              isDark ? 'bg-[#080D18] text-[#4EA5FF]' : 'bg-[#F5F8FC] text-[#2463A6]'
            }`}
          >
            {datasetMode === 'homepage' ? 'Homepage Dataset' : '2026–27 Prospectus'}
          </span>
        </div>

        {/* Interactive Power BI Slicer & Dropdown Toolbar */}
        <div className="mt-6">
          <DashboardFilters
            datasetMode={datasetMode}
            setDatasetMode={handleDatasetChange}
            focusTab={focusTab}
            setFocusTab={setFocusTab}
            selectedStream={selectedStream}
            setSelectedStream={setSelectedStream}
            selectedProgrammeTier={selectedProgrammeTier}
            setSelectedProgrammeTier={setSelectedProgrammeTier}
            activeKpi={activeKpi}
            onClearKpi={handleClearKpi}
            onReset={handleReset}
          />
        </div>

        {/* 8 Interactive Animated KPI Cards (4 x 2 Grid on Desktop) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={datasetMode}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeDataset.kpis.map((item, idx) => (
              <KPICard
                key={item.id}
                item={item}
                index={idx}
                isSelected={activeKpi?.id === item.id}
                onSelect={handleKpiSelect}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Cross-filtered Charts Area */}
        <div className="mt-6 space-y-6">
          {(focusTab === 'all' || focusTab === 'academic') && (
            <AcademicChart
              selectedStream={selectedStream}
              onSelectStream={setSelectedStream}
              selectedProgrammeTier={selectedProgrammeTier}
              onSelectProgrammeTier={setSelectedProgrammeTier}
            />
          )}

          {(focusTab === 'all' || focusTab === 'performance') && (
            <AchievementAnalytics highlightMetric={activeKpi?.highlightMetric || null} />
          )}

          {(focusTab === 'all' || focusTab === 'placement') && <PlacementAnalytics />}
        </div>
      </div>
    </section>
  );
}
