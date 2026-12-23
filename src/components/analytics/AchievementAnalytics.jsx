import React, { useMemo, useRef } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { motion, useInView } from 'framer-motion';
import { Users, Award, BookOpen, MapPin } from 'lucide-react';
import { PROSPECTUS_2026_27, HOMEPAGE_STATS } from '../../data/collegeData';
import { useTheme } from '../../context/ThemeProvider';
import ChartTooltip from './ChartTooltip';

export default function AchievementAnalytics({ highlightMetric = null }) {
  const { isDark, prefersReducedMotion } = useTheme();
  const pieCardRef = useRef(null);
  const barCardRef = useRef(null);
  const pieInView = useInView(pieCardRef, { once: true, amount: 0.2 });
  const barInView = useInView(barCardRef, { once: true, amount: 0.2 });

  const staffData = useMemo(
    () =>
      PROSPECTUS_2026_27.staffComposition.map((item, idx) => ({
        ...item,
        name: item.role,
        fill:
          idx === 0
            ? isDark
              ? '#4EA5FF'
              : '#2463A6'
            : isDark
              ? '#D8B56D'
              : '#C7A45B',
      })),
    [isDark],
  );

  const outreachData = useMemo(
    () =>
      HOMEPAGE_STATS.campusImpact
        .filter((item) => item.id !== 'hp-campus-area')
        .map((item, idx) => ({
          name: item.label,
          value: item.value,
          source: item.source,
          isHighlighted: !highlightMetric || highlightMetric === item.label,
          fill:
            idx === 0
              ? isDark
                ? '#D8B56D'
                : '#C7A45B'
              : idx === 1
                ? isDark
                  ? '#8B78FF'
                  : '#4B91C8'
                : isDark
                  ? '#4EA5FF'
                  : '#2463A6',
        })),
    [isDark, highlightMetric],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Verified Category Pie Chart: Teaching vs Non-Teaching Workforce (2026–27 Prospectus) */}
      <motion.div
        ref={pieCardRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={pieInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-6 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Users className={`h-4 w-4 ${isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'}`} />
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'
                }`}
              >
                2026–27 Prospectus Category Pie
              </span>
            </div>
            <h3
              className={`mt-1 font-display text-lg font-bold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Verified Workforce Composition (395 Staff)
            </h3>
          </div>
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
              isDark ? 'bg-[#080D18] text-[#A5B4C7]' : 'bg-[#F5F8FC] text-[#64748B]'
            }`}
          >
            Homepage lists 275 faculty
          </span>
        </div>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-2">
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={staffData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={82}
                  startAngle={90}
                  endAngle={-270}
                  isAnimationActive={!prefersReducedMotion && pieInView}
                  animationDuration={950}
                >
                  {staffData.map((entry) => (
                    <Cell
                      key={entry.role}
                      fill={entry.fill}
                      stroke={isDark ? '#080D18' : '#FFFFFF'}
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip sourceNote="2026–27 Prospectus" />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {staffData.map((item) => (
              <div
                key={item.role}
                className={`rounded-xl border p-3 ${
                  isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                    {item.role}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.fill }}
                  />
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-xl font-extrabold tabular-nums">
                    {item.count}
                  </span>
                  <span className={`text-xs font-semibold ${isDark ? 'text-[#D8B56D]' : 'text-[#2463A6]'}`}>
                    ({item.share}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Separate Student Totals Reference (Never merged or guessed as category pie) */}
        <div
          className={`mt-4 rounded-xl border p-3.5 text-xs ${
            isDark
              ? 'border-[#26364D] bg-[#080D18]/75 text-[#A5B4C7]'
              : 'border-[#E2E8F0] bg-[#F5F8FC] text-[#475569]'
          }`}
        >
          <p className={`font-bold ${isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'}`}>
            Reported Student Totals (Kept Strictly Separate by Source):
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <span className="rounded-lg border border-current/15 px-2.5 py-1 font-semibold tabular-nums">
              tcarts.in Homepage: <strong className={isDark ? 'text-[#4EA5FF]' : 'text-[#174A83]'}>5,510</strong>
            </span>
            <span className="rounded-lg border border-current/15 px-2.5 py-1 font-semibold tabular-nums">
              2026–27 Prospectus: <strong className={isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'}>5,562</strong>
            </span>
          </div>
        </div>
      </motion.div>

      {/* Homepage Impact Bar Chart: Scholarships, Research Publications, NSS */}
      <motion.div
        ref={barCardRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={barInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.08 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-6 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Award className={`h-4 w-4 ${isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'}`} />
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'
                }`}
              >
                Official Website Homepage Display
              </span>
            </div>
            <h3
              className={`mt-1 font-display text-lg font-bold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Scholarships, Research Output &amp; NSS Community
            </h3>
          </div>
        </div>

        <div className="mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={outreachData}
              layout="vertical"
              margin={{ top: 8, right: 24, left: 10, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke={isDark ? '#24344B' : '#E2E8F0'}
              />
              <XAxis
                type="number"
                tick={{ fill: isDark ? '#A5B4C7' : '#64748B', fontSize: 12 }}
                axisLine={{ stroke: isDark ? '#24344B' : '#E2E8F0' }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={150}
                tick={{ fill: isDark ? '#F8FAFC' : '#172B45', fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip sourceNote="tcarts.in Homepage" />} />
              <Bar
                dataKey="value"
                name="Reported Count"
                radius={[0, 8, 8, 0]}
                barSize={26}
                isAnimationActive={!prefersReducedMotion && barInView}
                animationDuration={950}
              >
                {outreachData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.fill}
                    opacity={entry.isHighlighted ? 1 : 0.28}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Dedicated Physical & Knowledge Asset Cards */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div
            className={`flex items-center gap-3 rounded-xl border p-3 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                isDark ? 'bg-[#4EA5FF]/15 text-[#4EA5FF]' : 'bg-white text-[#2463A6] shadow-sm'
              }`}
            >
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold tabular-nums">113,447</p>
              <p className={`text-[11px] font-medium ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                Library Books (Homepage)
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-3 rounded-xl border p-3 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                isDark ? 'bg-[#D8B56D]/15 text-[#D8B56D]' : 'bg-white text-[#C7A45B] shadow-sm'
              }`}
            >
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold tabular-nums">13 Acres</p>
              <p className={`text-[11px] font-medium ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                Campus Area (Homepage)
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
