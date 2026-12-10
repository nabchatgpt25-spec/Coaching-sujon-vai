import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function Card({
  children,
  className = '',
  padding = 'p-5',
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose';
}) {
  const toneStyles: Record<typeof tone, string> = {
    neutral: 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200',
    cyan: 'bg-[#20B8C5]/15 text-[#176B9A] dark:text-[#20B8C5]',
    violet: 'bg-[#8A68E8]/15 text-[#6D48D7] dark:text-[#8A68E8]',
    emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
    amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
    rose: 'bg-rose-500/15 text-rose-700 dark:text-rose-400',
  };

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap shrink-0 ${toneStyles[tone]}`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({
  value,
  max = 100,
  tone = 'cyan',
  heightClass = 'h-2',
}: {
  value: number;
  max?: number;
  tone?: 'cyan' | 'violet' | 'emerald' | 'amber';
  heightClass?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  const fillColor =
    tone === 'violet'
      ? 'bg-[#8A68E8]'
      : tone === 'emerald'
      ? 'bg-emerald-500'
      : tone === 'amber'
      ? 'bg-amber-500'
      : 'bg-[#20B8C5]';

  return (
    <div className={`w-full ${heightClass} rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden`}>
      <div
        className={`h-full rounded-full ${fillColor} transition-[width] duration-300`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function CircularProgress({
  value,
  size = 56,
  strokeWidth = 5,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="inline-flex items-center gap-3 shrink-0">
      <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200 dark:text-white/10"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#20B8C5"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <span className="absolute text-xs font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
          {pct}%
        </span>
      </div>
      {label && <span className="text-xs text-slate-600 dark:text-slate-300">{label}</span>}
    </div>
  );
}

export function Avatar({
  name,
  src,
  initials: explicitInitials,
  size = 'md',
}: {
  name: string;
  src?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dim = size === 'sm' ? 'w-7 h-7 text-[11px]' : size === 'lg' ? 'w-12 h-12 text-sm' : 'w-9 h-9 text-xs';
  const initials =
    explicitInitials ??
    name
      .split(' ')
      .slice(0, 2)
      .map((n) => n[0])
      .join('')
      .toUpperCase();

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        className={`${dim} rounded-lg object-cover border border-slate-200 dark:border-white/10 shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${dim} rounded-lg bg-[#176B9A] text-white font-semibold flex items-center justify-center shrink-0`}
      aria-label={name}
    >
      {initials}
    </div>
  );
}

export function AvatarGroup({
  items,
  max = 3,
}: {
  items: { name: string; src?: string; initials?: string }[];
  max?: number;
}) {
  const visible = items.slice(0, max);
  const overflow = items.length - visible.length;

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((item) => (
        <div key={item.name} className="ring-2 ring-white dark:ring-[#172235] rounded-lg">
          <Avatar name={item.name} src={item.src} initials={item.initials} size="sm" />
        </div>
      ))}
      {overflow > 0 && (
        <div className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-[#101827] text-slate-700 dark:text-slate-300 text-[10px] font-mono font-semibold flex items-center justify-center ring-2 ring-white dark:ring-[#172235]">
          +{overflow}
        </div>
      )}
    </div>
  );
}

export function Tooltip({
  content,
  children,
}: {
  content: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative group/tip inline-flex items-center">
      {children}
      <div
        role="tooltip"
        className="pointer-events-none opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 absolute left-full ml-2.5 z-50 rounded-md border border-slate-200 dark:border-white/10 bg-slate-900 dark:bg-[#101827] text-white text-xs px-2.5 py-1.5 whitespace-nowrap shadow-md"
      >
        {content}
      </div>
    </div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />}
            {item.to && !isLast ? (
              <Link to={item.to} className="hover:text-slate-900 dark:hover:text-white truncate">
                {item.label}
              </Link>
            ) : (
              <span className={`truncate ${isLast ? 'font-medium text-slate-900 dark:text-white' : ''}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
