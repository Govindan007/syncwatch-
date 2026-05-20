import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function Input({ className = '', id, label, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replaceAll(' ', '-');

  return (
    <label className="block" htmlFor={inputId}>
      <span className="text-sm font-medium text-slate-200">{label}</span>
      <input
        className={`mt-2 h-11 w-full rounded-md border border-white/10 bg-slate-900 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 ${className}`}
        id={inputId}
        {...props}
      />
    </label>
  );
}
