import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function renderBrandText(text: string): React.ReactNode {
  const parts = text.split(/(Aspire Scholar)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part === 'Aspire Scholar' ? (
      <span key={idx} className="text-[#F5B52E]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-video',
  fallbackTitle,
  className = '',
}: {
  src?: string;
  alt: string;
  aspectClass?: string;
  fallbackTitle?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full rounded-xl border border-slate-200 dark:border-white/10 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 dark:from-[#162032] dark:via-[#101827] dark:to-[#0B1120] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-lg border border-slate-300/70 dark:border-white/10 bg-white/70 dark:bg-white/5 flex items-center justify-center mb-3 text-[#176B9A] dark:text-[#20B8C5]">
          <BookOpen className="w-5 h-5" />
        </div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 line-clamp-2 max-w-xs">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#101827] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out"
      />
    </div>
  );
}

export function StatCard({
  label,
  value,
  subtext,
  accentTone = 'default',
}: {
  label: string;
  value: string | number;
  subtext: string;
  accentTone?: 'default' | 'cyan' | 'violet' | 'emerald';
}) {
  const valueColor =
    accentTone === 'cyan'
      ? 'text-[#176B9A] dark:text-[#20B8C5]'
      : accentTone === 'violet'
      ? 'text-[#6D48D7] dark:text-[#8A68E8]'
      : accentTone === 'emerald'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-slate-900 dark:text-white';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 transition-colors">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-semibold tracking-tight tabular-nums font-mono ${valueColor}`}>
        {value}
      </p>
      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{subtext}</p>
    </div>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#0B1120] p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20B8C5] ${
              active
                ? 'bg-white dark:bg-[#162032] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 dark:border-white/15 bg-slate-50/70 dark:bg-[#101827]/70 px-6 py-12 text-center">
      <p className="text-base font-semibold text-slate-900 dark:text-white">{title}</p>
      <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] p-5 animate-pulse">
      <div className="aspect-[4/3] w-full rounded-lg bg-slate-200 dark:bg-white/5 mb-4" />
      <div className="h-3 w-2/3 rounded bg-slate-200 dark:bg-white/10 mb-3" />
      <div className="h-5 w-4/5 rounded bg-slate-200 dark:bg-white/10 mb-2" />
      <div className="h-4 w-full rounded bg-slate-200 dark:bg-white/5" />
    </div>
  );
}

export function ToastViewport() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-white/15 bg-white/90 dark:bg-[#162032]/90 backdrop-blur-md px-4 py-3 shadow-lg text-sm text-slate-900 dark:text-slate-100"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            ) : toast.tone === 'warning' ? (
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            ) : (
              <Info className="w-4 h-4 text-[#20B8C5] shrink-0" />
            )}
            <span className="truncate">{toast.title}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
