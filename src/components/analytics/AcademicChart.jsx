import React, { useMemo, useRef, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { PROSPECTUS_2026_27, ACADEMIC_STREAMS } from '../../data/collegeData';
import { useTheme } from '../../context/ThemeProvider';
import ChartTooltip from './ChartTooltip';

export default function AcademicChart({
  selectedStream,
  onSelectStream,
  selectedProgrammeTier,
  onSelectProgrammeTier,
}) {
  const { isDark, prefersReducedMotion } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const donutRef = useRef(null);
  const barRef = useRef(null);
  const donutInView = useInView(donutRef, { once: true, amount: 0.2 });
  const barInView = useInView(barRef, { once: true, amount: 0.2 });

  const donutData = useMemo(
    () =>
      PROSPECTUS_2026_27.programmeComposition.map((item) => ({
        ...item,
        fill: isDark ? item.fillDark : item.fillLight,
        isTierMatch:
          selectedProgrammeTier === 'All' || selectedProgrammeTier === item.category,
        source: '2026–27 Prospectus',
      })),
    [isDark, selectedProgrammeTier],
  );

  const filteredOfferingsTotal = useMemo(
    () =>
      donutData
        .filter((d) => d.isTierMatch)
        .reduce((sum, item) => sum + item.count, 0),
    [donutData],
  );

  const streamChartData = useMemo(
    () =>
      ACADEMIC_STREAMS.map((stream) => ({
        name: stream.shortName,
        disciplines: stream.count,
        departments: stream.departments,
        isSelected: selectedStream === 'All Streams' || selectedStream === stream.shortName,
        fill: isDark ? stream.colorDark : stream.colorLight,
        source: '2026–27 Prospectus',
      })),
    [isDark, selectedStream],
  );

  const activeStreamsList = useMemo(
    () =>
      selectedStream === 'All Streams'
        ? ACADEMIC_STREAMS
        : ACADEMIC_STREAMS.filter((s) => s.shortName === selectedStream),
    [selectedStream],
  );

  const activeSlice = donutData[activeIndex] || donutData[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Donut Chart: 2026–27 Academic Programmes */}
      <motion.div
        ref={donutRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={donutInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-5 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <GraduationCap className={`h-4 w-4 ${isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'}`} />
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'
                }`}
              >
                2026–27 Prospectus
              </span>
            </div>
            <h3
              className={`mt-1 font-display text-lg font-bold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Academic Programmes Donut
            </h3>
            <p className={`text-xs ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              Click any slice or pill to cross-filter programme tier
            </p>
          </div>
          <span
            className={`rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums ${
              isDark ? 'bg-[#080D18] text-[#4EA5FF]' : 'bg-[#F5F8FC] text-[#174A83]'
            }`}
          >
            {filteredOfferingsTotal} Shown
          </span>
        </div>

        <div className="relative mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={donutData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                startAngle={90}
                endAngle={-270}
                innerRadius={62}
                outerRadius={92}
                paddingAngle={3}
                isAnimationActive={!prefersReducedMotion && donutInView}
                animationDuration={1000}
                onMouseEnter={(_, idx) => setActiveIndex(idx)}
                onClick={(entry) => {
                  if (entry?.category && onSelectProgrammeTier) {
                    onSelectProgrammeTier(
                      selectedProgrammeTier === entry.category ? 'All' : entry.category,
                    );
                  }
                }}
                className="cursor-pointer"
              >
                {donutData.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={entry.fill}
                    stroke={isDark ? '#080D18' : '#FFFFFF'}
                    strokeWidth={idx === activeIndex ? 3 : 1.5}
                    opacity={
                      selectedProgrammeTier === 'All'
                        ? idx === activeIndex
                          ? 1
                          : 0.85
                        : entry.isTierMatch
                          ? 1
                          : 0.25
                    }
                  />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip sourceNote="2026–27 Prospectus" />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Donut Readout */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              className={`font-display text-2xl font-extrabold tabular-nums ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              {selectedProgrammeTier === 'All' ? activeSlice?.count : filteredOfferingsTotal}
            </span>
            <span
              className={`max-w-[100px] text-[11px] font-semibold leading-tight ${
                isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
              }`}
            >
              {selectedProgrammeTier === 'All' ? activeSlice?.name : `${selectedProgrammeTier} Tier`}
            </span>
          </div>
        </div>

        {/* Interactive Legend */}
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {donutData.map((entry, idx) => (
            <button
              key={entry.name}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => {
                setActiveIndex(idx);
                if (onSelectProgrammeTier) {
                  onSelectProgrammeTier(
                    selectedProgrammeTier === entry.category ? 'All' : entry.category,
                  );
                }
              }}
              className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-left text-xs transition-all ${
                entry.isTierMatch && (selectedProgrammeTier !== 'All' || idx === activeIndex)
                  ? isDark
                    ? 'border-[#4EA5FF] bg-[#080D18]'
                    : 'border-[#2463A6] bg-[#F5F8FC]'
                  : isDark
                    ? 'border-[#26364D] bg-[#080D18]/40 opacity-75'
                    : 'border-[#E2E8F0] bg-[#F7FAFF]/60 opacity-75'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.fill }}
                />
                <span className="truncate font-medium">
                  {entry.name.replace(' Programmes', '').replace(' Courses', '')}
                </span>
              </span>
              <span className="ml-1 font-bold tabular-nums">{entry.count}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Bar Chart: Department & Academic Stream Breakdown */}
      <motion.div
        ref={barRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={barInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.08 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-7 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className={`h-4 w-4 ${isDark ? 'text-[#8B78FF]' : 'text-[#2463A6]'}`} />
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'
                }`}
              >
                2026–27 Prospectus Department Structure
              </span>
            </div>
            <h3
              className={`mt-1 font-display text-lg font-bold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Listed Disciplines by Academic Stream
            </h3>
            <p className={`text-xs ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              Click any bar or use the Stream Slicer dropdown to filter disciplines below
            </p>
          </div>
          {selectedStream !== 'All Streams' && (
            <button
              type="button"
              onClick={() => onSelectStream('All Streams')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                isDark ? 'bg-[#4EA5FF]/20 text-[#4EA5FF]' : 'bg-[#2463A6]/10 text-[#174A83]'
              }`}
            >
              Clear: {selectedStream}
            </button>
          )}
        </div>

        <div className="mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={streamChartData}
              margin={{ top: 12, right: 18, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={isDark ? '#24344B' : '#E2E8F0'}
              />
              <XAxis
                dataKey="name"
                tick={{ fill: isDark ? '#F8FAFC' : '#172B45', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: isDark ? '#24344B' : '#E2E8F0' }}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: isDark ? '#A5B4C7' : '#64748B', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip sourceNote="2026–27 Prospectus" />} />
              <Bar
                dataKey="disciplines"
                name="Listed Disciplines"
                radius={[10, 10, 0, 0]}
                barSize={54}
                isAnimationActive={!prefersReducedMotion && barInView}
                animationDuration={950}
                onClick={(barData) => {
                  if (barData?.name) {
                    onSelectStream(selectedStream === barData.name ? 'All Streams' : barData.name);
                  }
                }}
                className="cursor-pointer"
              >
                {streamChartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.fill}
                    opacity={entry.isSelected ? 1 : 0.28}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Verified Discipline Pills */}
        <div
          className={`mt-4 rounded-xl border p-3.5 ${
            isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
          }`}
        >
          <p
            className={`mb-2 text-[11px] font-bold uppercase tracking-wider ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
            }`}
          >
            {selectedStream === 'All Streams'
              ? 'All Listed Disciplines (2026–27 Prospectus):'
              : `${selectedStream} Disciplines (2026–27 Prospectus):`}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {activeStreamsList.flatMap((stream) =>
              stream.departments.map((dept) => (
                <span
                  key={`${stream.id}-${dept}`}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    isDark
                      ? 'border-[#24344B] bg-[#101A2B] text-[#F8FAFC]'
                      : 'border-[#E2E8F0] bg-white text-[#172B45]'
                  }`}
                >
                  {dept}
                </span>
              )),
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
