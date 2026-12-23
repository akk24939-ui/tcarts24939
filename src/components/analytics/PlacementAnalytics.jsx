import React, { useMemo, useRef } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Clock, Sparkles, ArrowUpRight, Info } from 'lucide-react';
import { PROSPECTUS_2026_27, COLLEGE_IDENTITY } from '../../data/collegeData';
import { useTheme } from '../../context/ThemeProvider';
import ChartTooltip from './ChartTooltip';

export default function PlacementAnalytics() {
  const { isDark, prefersReducedMotion } = useTheme();
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const leftInView = useInView(leftRef, { once: true, amount: 0.2 });
  const rightInView = useInView(rightRef, { once: true, amount: 0.2 });
  const { placement } = PROSPECTUS_2026_27;

  const trainingData = useMemo(
    () =>
      placement.trainingChart.map((row, idx) => ({
        ...row,
        source: '2026–27 Prospectus',
        fill:
          idx === 0
            ? isDark
              ? '#4EA5FF'
              : '#2463A6'
            : isDark
              ? '#8B78FF'
              : '#62A6D9',
      })),
    [isDark, placement.trainingChart],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Horizontal Bar Chart: Placement Training Intensity */}
      <motion.div
        ref={leftRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={leftInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-6 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div>
          <div className="flex items-center gap-2">
            <Clock className={`h-4 w-4 ${isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'}`} />
            <span
              className={`text-[11px] font-bold uppercase tracking-wider ${
                isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'
              }`}
            >
              2026–27 Prospectus Horizontal Bar
            </span>
          </div>
          <h3
            className={`mt-1 font-display text-lg font-bold ${
              isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
            }`}
          >
            Placement &amp; Technical Training Hours
          </h3>
          <p className={`text-xs ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
            Delivered alongside {placement.communicationProgram} &amp; {placement.preFinalTraining}
          </p>
        </div>

        <div className="mt-4 h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={trainingData}
              layout="vertical"
              margin={{ top: 10, right: 28, left: 10, bottom: 10 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke={isDark ? '#24344B' : '#E2E8F0'}
              />
              <XAxis
                type="number"
                unit="h"
                domain={[0, 110]}
                tick={{ fill: isDark ? '#A5B4C7' : '#64748B', fontSize: 12 }}
                axisLine={{ stroke: isDark ? '#24344B' : '#E2E8F0' }}
              />
              <YAxis
                type="category"
                dataKey="program"
                width={155}
                tick={{ fill: isDark ? '#F8FAFC' : '#172B45', fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip sourceNote="2026–27 Prospectus" />} />
              <Bar
                dataKey="hours"
                name="Training Hours"
                radius={[0, 10, 10, 0]}
                barSize={30}
                isAnimationActive={!prefersReducedMotion && leftInView}
                animationDuration={950}
              >
                {trainingData.map((entry) => (
                  <Cell key={entry.program} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div
            className={`rounded-xl border p-3 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <p className={`text-[11px] font-bold uppercase ${isDark ? 'text-[#4EA5FF]' : 'text-[#2463A6]'}`}>
              Communication Focus
            </p>
            <p className="mt-0.5 font-display text-sm font-bold">
              {placement.communicationProgram} Programme
            </p>
          </div>
          <div
            className={`rounded-xl border p-3 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <p className={`text-[11px] font-bold uppercase ${isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'}`}>
              Pre-Final Year
            </p>
            <p className="mt-0.5 font-display text-sm font-bold">
              {placement.preFinalTraining}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Placement Benchmarks, Recruiters & Trend Integrity Note */}
      <motion.div
        ref={rightRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={rightInView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, delay: 0.08 }}
        className={`dark-glow-border flex flex-col justify-between rounded-2xl border p-5 sm:p-6 lg:col-span-6 ${
          isDark
            ? 'border-[#26364D] bg-[#121D30]/95 shadow-[0_12px_36px_rgba(0,0,0,0.3)]'
            : 'border-[#E2E8F0] bg-white shadow-sm'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className={`h-4 w-4 ${isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'}`} />
              <span
                className={`text-[11px] font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#D8B56D]' : 'text-[#8A6924]'
                }`}
              >
                Placement Achievements (Verified Records)
              </span>
            </div>
            <h3
              className={`mt-1 font-display text-lg font-bold ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#172B45]'
              }`}
            >
              Recruiter Reach &amp; Key Benchmarks
            </h3>
          </div>

          <a
            href={COLLEGE_IDENTITY.placementUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              isDark
                ? 'bg-[#4EA5FF]/15 text-[#4EA5FF] hover:bg-[#4EA5FF]/25'
                : 'bg-[#2463A6]/10 text-[#174A83] hover:bg-[#2463A6]/20'
            }`}
          >
            Placement Cell
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 3 Verified Benchmark Cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div
            className={`rounded-xl border p-3.5 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/80' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <p className="font-display text-2xl font-extrabold text-[#4EA5FF] tabular-nums">83+</p>
            <p className="mt-1 text-xs font-bold">Companies (2025)</p>
            <p className={`mt-0.5 text-[10px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              2026–27 Prospectus
            </p>
          </div>

          <div
            className={`rounded-xl border p-3.5 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/80' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <p className={`font-display text-2xl font-extrabold tabular-nums ${isDark ? 'text-[#D8B56D]' : 'text-[#C7A45B]'}`}>
              ₹8.4 LPA
            </p>
            <p className="mt-1 text-xs font-bold">Highest Package</p>
            <p className={`mt-0.5 text-[10px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              Up to ₹8.4 LPA · Prospectus
            </p>
          </div>

          <div
            className={`rounded-xl border p-3.5 ${
              isDark ? 'border-[#26364D] bg-[#080D18]/80' : 'border-[#E2E8F0] bg-[#F5F8FC]'
            }`}
          >
            <p className={`font-display text-2xl font-extrabold tabular-nums ${isDark ? 'text-[#8B78FF]' : 'text-[#174A83]'}`}>
              80%
            </p>
            <p className="mt-1 text-xs font-bold">Placement Rate</p>
            <p className={`mt-0.5 text-[10px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
              tcarts.in Homepage
            </p>
          </div>
        </div>

        {/* Verified Recruiters Matrix */}
        <div
          className={`mt-4 rounded-xl border p-4 ${
            isDark ? 'border-[#26364D] bg-[#080D18]/75' : 'border-[#E2E8F0] bg-[#F5F8FC]'
          }`}
        >
          <p
            className={`mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
              isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C7A45B]" />
            Verified Prospectus Recruiters
          </p>
          <div className="flex flex-wrap gap-2">
            {placement.recruiters.map((recruiter) => (
              <div
                key={recruiter.name}
                className={`rounded-xl border px-3 py-2 transition-colors ${
                  isDark
                    ? 'border-[#24344B] bg-[#101A2B] hover:border-[#4EA5FF]/60'
                    : 'border-[#E2E8F0] bg-white hover:border-[#62A6D9]'
                }`}
              >
                <p className="text-xs font-bold">{recruiter.name}</p>
                <p className={`text-[10px] ${isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}`}>
                  {recruiter.sector}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Trend Data Policy Note (No Fake Line Trends) */}
        <div
          className={`mt-3 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-[11px] ${
            isDark
              ? 'border-[#26364D] bg-[#080D18]/60 text-[#A5B4C7]'
              : 'border-[#E2E8F0] bg-[#F5F8FC] text-[#64748B]'
          }`}
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4EA5FF]" />
          <span>
            Historical multi-year placement line trends are omitted here because only 2025 drive
            and homepage snapshot figures are verified in the current dataset.
          </span>
        </div>
      </motion.div>
    </div>
  );
}
