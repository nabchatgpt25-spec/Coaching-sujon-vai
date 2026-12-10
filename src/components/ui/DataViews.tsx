import React from 'react';
import { Bell, ChevronLeft, ChevronRight } from 'lucide-react';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  render: (row: T) => React.ReactNode;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
}: {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`py-3 px-4 font-medium whitespace-nowrap ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-white/10">
          {data.map((row) => (
            <tr key={rowKey(row)} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`py-3.5 px-4 ${col.align === 'right' ? 'text-right' : 'text-left'}`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (next: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-4 pt-3 text-xs text-slate-600 dark:text-slate-400">
      <span className="tabular-nums font-mono">
        Page {page} of {totalPages}
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
          className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 disabled:opacity-40 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center justify-between gap-4 py-3 animate-pulse">
      <div className="space-y-2 flex-1">
        <div className="h-3.5 w-1/2 rounded bg-slate-200 dark:bg-white/10" />
        <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-white/5" />
      </div>
      <div className="h-6 w-16 rounded bg-slate-200 dark:bg-white/10" />
    </div>
  );
}

export function NotificationItem({
  title,
  detail,
  timeLabel,
  unread,
  onClick,
}: {
  title: string;
  detail: string;
  timeLabel: string;
  unread?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left rounded-xl border p-3.5 transition-colors flex items-start gap-3 cursor-pointer ${
        unread
          ? 'border-[#176B9A]/40 dark:border-[#20B8C5]/35 bg-[#176B9A]/5 dark:bg-[#20B8C5]/5'
          : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] hover:bg-slate-50 dark:hover:bg-white/[0.02]'
      }`}
    >
      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#172235] flex items-center justify-center shrink-0 text-[#176B9A] dark:text-[#20B8C5]">
        <Bell className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">{title}</p>
          <span className="text-[11px] text-slate-400 shrink-0">{timeLabel}</span>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{detail}</p>
      </div>
    </button>
  );
}
