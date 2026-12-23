import React from 'react';
import { Filter, Database, Layers, RotateCcw, ChevronDown, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeProvider';

const DATASET_OPTIONS = [
  { id: 'homepage', label: 'tcarts.in Homepage Figures' },
  { id: 'prospectus', label: '2026–27 Prospectus Profile' },
];

const FOCUS_OPTIONS = [
  { id: 'all', label: 'All Insights' },
  { id: 'academic', label: 'Academic & Programmes' },
  { id: 'performance', label: 'Staff & Institutional Impact' },
  { id: 'placement', label: 'Placement Achievements' },
];

const STREAM_OPTIONS = ['All Streams', 'Arts', 'Science', 'Computer Science', 'Commerce & Management'];

const TIER_OPTIONS = [
  { id: 'All', label: 'All Tiers (91 Offerings)' },
  { id: 'Degree', label: 'Degree (31 UG + 16 PG)' },
  { id: 'Research', label: 'Doctoral Research (10 PhD)' },
  { id: 'Skill', label: 'Diploma & Certificate (34)' },
];

export default function DashboardFilters({
  datasetMode,
  setDatasetMode,
  focusTab,
  setFocusTab,
  selectedStream,
  setSelectedStream,
  selectedProgrammeTier,
  setSelectedProgrammeTier,
  activeKpi,
  onClearKpi,
  onReset,
}) {
  const { isDark } = useTheme();

  const selectClass = `appearance-none rounded-xl border py-2 pl-3 pr-8 text-xs font-semibold outline-none transition-colors cursor-pointer ${
    isDark
      ? 'border-[#26364D] bg-[#080D18] text-[#F8FAFC] hover:border-[#4EA5FF] focus:border-[#4EA5FF]'
      : 'border-[#E2E8F0] bg-[#F5F8FC] text-[#172B45] hover:border-[#2463A6] focus:border-[#2463A6]'
  }`;

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors duration-300 ${
        isDark
          ? 'border-[#26364D] bg-[#121D30]/90 shadow-[0_8px_28px_rgba(0,0,0,0.3)]'
          : 'border-[#E2E8F0] bg-white shadow-sm'
      }`}
    >
      {/* Top Bar: Dataset Switch + Focus Slicer + Reset */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Slicer 1: Verified Dataset Source Switch */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-[#D8B56D]' : 'text-[#174A83]'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            KPI Source:
          </span>
          <div
            className={`inline-flex flex-wrap rounded-xl border p-1 ${
              isDark ? 'border-[#26364D] bg-[#080D18]' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            {DATASET_OPTIONS.map((opt) => {
              const active = datasetMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDatasetMode(opt.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? isDark
                        ? 'bg-[#4EA5FF] text-[#080D18] shadow-[0_0_14px_rgba(78,165,255,0.45)]'
                        : 'bg-[#2463A6] text-white shadow-sm'
                      : isDark
                        ? 'text-[#A5B4C7] hover:text-white'
                        : 'text-[#64748B] hover:text-[#172B45]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Slicer 2: Dashboard Focus Category */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            View:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FOCUS_OPTIONS.map((tab) => {
              const active = focusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFocusTab(tab.id)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? isDark
                        ? 'border-[#8B78FF] bg-[#8B78FF]/20 text-white'
                        : 'border-[#2463A6] bg-[#2463A6]/10 text-[#174A83]'
                      : isDark
                        ? 'border-[#26364D] bg-[#080D18]/70 text-[#A5B4C7] hover:border-[#4EA5FF]/45'
                        : 'border-[#E2E8F0] bg-[#F5F8FC] text-[#64748B] hover:border-[#62A6D9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className={`inline-flex items-center gap-1.5 self-start rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors xl:self-auto ${
            isDark
              ? 'border-[#26364D] bg-[#080D18] text-[#A5B4C7] hover:border-[#4EA5FF] hover:text-white'
              : 'border-[#E2E8F0] bg-[#F5F8FC] text-[#64748B] hover:border-[#2463A6] hover:text-[#172B45]'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Filters
        </button>
      </div>

      {/* Second Row: Power BI Dropdown Selectors + Active KPI Cross-Filter Status */}
      <div
        className={`mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 ${
          isDark ? 'border-[#26364D]' : 'border-[#E2E8F0]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            Slicers:
          </span>

          {/* Academic Stream Dropdown */}
          <div className="relative">
            <label htmlFor="stream-filter-select" className="sr-only">
              Filter by Academic Stream
            </label>
            <select
              id="stream-filter-select"
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
              className={selectClass}
            >
              {STREAM_OPTIONS.map((stream) => (
                <option key={stream} value={stream}>
                  Stream: {stream}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-60" />
          </div>

          {/* Programme Tier Dropdown */}
          <div className="relative">
            <label htmlFor="tier-filter-select" className="sr-only">
              Filter by Programme Level
            </label>
            <select
              id="tier-filter-select"
              value={selectedProgrammeTier}
              onChange={(e) => setSelectedProgrammeTier(e.target.value)}
              className={selectClass}
            >
              {TIER_OPTIONS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  Level: {tier.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-60" />
          </div>
        </div>

        {/* Active KPI Cross-filter Indicator */}
        {activeKpi ? (
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
              isDark
                ? 'border-[#4EA5FF]/50 bg-[#4EA5FF]/15 text-[#F8FAFC]'
                : 'border-[#2463A6]/40 bg-[#2463A6]/10 text-[#174A83]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D8B56D]" />
            <span>
              Cross-filtered: <strong>{activeKpi.label}</strong>
            </span>
            <button
              type="button"
              onClick={onClearKpi}
              className="ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase underline"
            >
              Clear
            </button>
          </div>
        ) : (
          <span className={`text-[11px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
            Tip: Click any KPI card, donut slice, or bar to cross-filter charts
          </span>
        )}
      </div>
    </div>
  );
}
