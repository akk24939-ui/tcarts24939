import React from 'react';
import { useTheme } from '../../context/ThemeProvider';

export default function ChartTooltip({ active, payload, label, sourceNote }) {
  const { isDark } = useTheme();
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-xs shadow-xl backdrop-blur-md ${
        isDark
          ? 'border-[#26364D] bg-[#080D18]/95 text-[#F8FAFC]'
          : 'border-[#E2E8F0] bg-white/95 text-[#172B45]'
      }`}
    >
      {label && (
        <p className="mb-1 font-display text-xs font-bold tracking-wide">{label}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: entry.color || entry.payload?.fill || '#2463A6' }}
              />
              <span className={isDark ? 'text-[#A5B4C7]' : 'text-[#64748B]'}>
                {entry.name || entry.dataKey}:
              </span>
            </span>
            <span className="font-bold tabular-nums">
              {typeof entry.value === 'number'
                ? entry.value.toLocaleString('en-IN')
                : entry.value}
            </span>
          </div>
        ))}
      </div>
      {(sourceNote || payload[0]?.payload?.source) && (
        <p
          className={`mt-1.5 border-t pt-1 text-[10px] font-medium ${
            isDark
              ? 'border-[#24344B] text-[#D8B56D]'
              : 'border-[#E2E8F0] text-[#174A83]'
          }`}
        >
          Source: {payload[0]?.payload?.source || sourceNote}
        </p>
      )}
    </div>
  );
}
