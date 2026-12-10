import React, { useId } from 'react';
import { BookOpen, CheckSquare, ClipboardCheck, RotateCcw } from 'lucide-react';

export function SparklineArea({
  points,
  color = '#8B5CF6',
}: {
  points: number[];
  color?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const width = 160;
  const height = 44;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = Math.max(1, max - min);

  const coords = points.map((val, idx) => {
    const x = (idx / Math.max(1, points.length - 1)) * width;
    const y = height - 6 - ((val - min) / span) * (height - 14);
    return { x, y };
  });

  const linePath = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-11 overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.52" />
          <stop offset="100%" stopColor={color} stopOpacity="0.03" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-${uid})`} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Picture 2 (EDUMASTER) multi-layered glowing Purple + Blue wave area chart
export function GlowingDualAreaChart() {
  const uid = useId().replace(/:/g, '');
  const labels = ['Sat 10', 'Sun 11', 'Mon 12', 'Tue 13', 'Wed 14', 'Thu 15'];
  const yTicks = ['50k', '40k', '30k', '20k', '10k', '0k'];

  const purpleArea =
    'M 0 185 C 65 170, 95 105, 165 115 C 235 125, 275 74, 345 70 C 415 66, 465 124, 535 96 C 570 84, 605 50, 640 36 L 640 210 L 0 210 Z';
  const purpleLine =
    'M 0 185 C 65 170, 95 105, 165 115 C 235 125, 275 74, 345 70 C 415 66, 465 124, 535 96 C 570 84, 605 50, 640 36';

  const blueArea =
    'M 0 198 C 70 186, 115 148, 185 152 C 255 156, 295 122, 365 118 C 435 114, 485 150, 555 134 C 590 126, 615 104, 640 90 L 640 210 L 0 210 Z';
  const blueLine =
    'M 0 198 C 70 186, 115 148, 185 152 C 255 156, 295 122, 365 118 C 435 114, 485 150, 555 134 C 590 126, 615 104, 640 90';

  return (
    <div className="w-full">
      <div className="relative flex gap-3">
        <div className="flex flex-col justify-between text-[10px] font-mono tabular-nums text-slate-500 py-1 h-[210px] select-none">
          {yTicks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="flex-1 min-w-0">
          <svg viewBox="0 0 640 210" className="w-full h-[210px] overflow-visible">
            <defs>
              <linearGradient id={`area-purple-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id={`area-blue-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.04" />
              </linearGradient>
            </defs>

            {[25, 62, 99, 136, 173, 210].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="640"
                y2={y}
                stroke="currentColor"
                strokeDasharray="3 4"
                className="text-white/10"
              />
            ))}

            <path d={purpleArea} fill={`url(#area-purple-${uid})`} />
            <path d={purpleLine} fill="none" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" />

            <path d={blueArea} fill={`url(#area-blue-${uid})`} />
            <path d={blueLine} fill="none" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            {labels.map((lbl) => (
              <span key={lbl}>{lbl}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Picture 1 (Scholarly) Charcoal solid bar + Coral-Pink diagonally-hatched bar
export function PairedHatchedBarChart({
  data,
}: {
  data: { label: string; past: number; recent: number }[];
}) {
  const uid = useId().replace(/:/g, '');
  const grades = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="w-full">
      <svg className="w-0 h-0 absolute" aria-hidden="true">
        <defs>
          <pattern
            id={`hatch-pink-${uid}`}
            width="6"
            height="6"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <rect width="6" height="6" fill="#FFE4E6" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="#FB7185" strokeWidth="2.4" />
          </pattern>
        </defs>
      </svg>

      <div className="flex gap-3 items-stretch">
        <div className="flex flex-col justify-between text-[10px] font-mono text-slate-400 h-44 py-1 select-none">
          {grades.map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>

        <div className="flex-1 relative h-44 flex items-end justify-between gap-3 border-b border-slate-200 pb-1">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-full border-t border-dashed border-slate-200" />
            ))}
          </div>

          {data.map((col) => (
            <div key={col.label} className="relative z-10 flex-1 flex flex-col items-center h-full justify-end">
              <div className="flex items-end gap-1.5 h-36 w-full justify-center">
                <div
                  className="w-3 sm:w-3.5 rounded-t-md bg-[#343841] transition-[height] duration-300"
                  style={{ height: `${Math.max(4, col.past)}%` }}
                  title={`Past: ${col.past}%`}
                />
                <svg className="w-3 sm:w-3.5 rounded-t-md overflow-hidden" style={{ height: `${Math.max(4, col.recent)}%` }}>
                  <rect width="100%" height="100%" fill={`url(#hatch-pink-${uid})`} />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pl-7 mt-2 flex items-center justify-between text-[11px] text-slate-500">
        {data.map((col) => (
          <span key={col.label} className="flex-1 text-center truncate">
            {col.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// Picture 1 (Scholarly) Charcoal + Warm Yellow + Soft Lavender Donut Ring
export function SegmentDonutChart({
  completedPct,
  pendingPct,
  overduePct,
}: {
  completedPct: number;
  pendingPct: number;
  overduePct: number;
}) {
  const size = 152;
  const stroke = 22;
  const radius = (size - stroke) / 2;
  const c = 2 * Math.PI * radius;

  const seg1 = (completedPct / 100) * c;
  const seg2 = (pendingPct / 100) * c;
  const seg3 = (overduePct / 100) * c;

  return (
    <div className="flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#F1F5F9"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#373B44"
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(0, seg1 - 5)} ${c}`}
            strokeDashoffset={0}
            strokeLinecap="round"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#FDE047"
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(0, seg2 - 5)} ${c}`}
            strokeDashoffset={-seg1}
            strokeLinecap="round"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#E9D5FF"
            strokeWidth={stroke}
            strokeDasharray={`${Math.max(0, seg3 - 5)} ${c}`}
            strokeDashoffset={-(seg1 + seg2)}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-[11px] font-medium text-slate-500 leading-tight">Total</p>
          <p className="text-xs font-semibold text-slate-900">Summary</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#373B44]" /> Completed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#FDE047]" /> Pending
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E9D5FF]" /> Overdue
        </span>
      </div>
    </div>
  );
}

// Picture 3 (Mobile) 4 vertical orange columns with dark navy icon caps and downward chevrons
export function VerticalSubjectColumns({
  columns,
}: {
  columns?: { label: string; minutes: number; heightPct: number; iconKey: 'reading' | 'quizzes' | 'revision' | 'test' }[];
}) {
  const items = columns ?? [
    { label: 'Reading', minutes: 0, heightPct: 0, iconKey: 'reading' as const },
    { label: 'Quizzes', minutes: 0, heightPct: 0, iconKey: 'quizzes' as const },
    { label: 'Revision', minutes: 0, heightPct: 0, iconKey: 'revision' as const },
    { label: 'Test', minutes: 0, heightPct: 0, iconKey: 'test' as const },
  ];

  const iconMap = {
    reading: BookOpen,
    quizzes: CheckSquare,
    revision: RotateCcw,
    test: ClipboardCheck,
  };

  return (
    <div className="grid grid-cols-4 gap-2.5 pt-2">
      {items.map((col) => {
        const Icon = iconMap[col.iconKey];
        return (
          <div key={col.label} className="flex flex-col items-center">
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 mb-2 truncate max-w-full">
              {col.label}
            </span>
            <div className="w-full h-44 rounded-full bg-slate-100 dark:bg-[#101827] border border-slate-200 dark:border-white/10 p-1.5 flex flex-col items-center justify-between overflow-hidden">
              <div className="flex flex-col items-center gap-0.5 pt-0.5">
                <div className="w-9 h-9 rounded-full bg-[#1E293B] text-white flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] text-slate-400 leading-none">⌄</span>
                <span className="text-[10px] text-slate-400 leading-none -mt-1">⌄</span>
              </div>

              <div
                className="w-full rounded-full bg-[#F97316] text-white flex items-end justify-center pb-3 transition-[height] duration-300"
                style={{ height: `${Math.max(24, col.heightPct)}%` }}
              >
                <span className="text-[11px] font-mono font-semibold tabular-nums">{col.minutes}m</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
