import React from 'react';
import { Search } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Input({ label, hint, error, className = '', id, ...rest }: InputProps) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-lg border ${
          error
            ? 'border-rose-500 focus:ring-rose-500'
            : 'border-slate-200 dark:border-white/10 focus:ring-[#20B8C5]'
        } bg-white dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${className}`}
        {...rest}
      />
      {error && <p className="text-xs text-rose-500">{error}</p>}
      {!error && hint && <p className="text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  );
}

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  shortcutLabel?: string;
  onContainerClick?: () => void;
}

export function SearchInput({
  shortcutLabel,
  className = '',
  onContainerClick,
  ...rest
}: SearchInputProps) {
  return (
    <div onClick={onContainerClick} className={`relative flex items-center ${className}`}>
      <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
      <input
        type="search"
        className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101827] pl-9 pr-14 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#20B8C5] transition-colors"
        {...rest}
      />
      {shortcutLabel && (
        <kbd className="hidden sm:inline-flex items-center rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-[#172235] px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-400 absolute right-2.5 pointer-events-none">
          {shortcutLabel}
        </kbd>
      )}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, options, className = '', id, ...rest }: SelectProps) {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101827] px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#20B8C5] transition-colors ${className}`}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
