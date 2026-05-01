import { cn } from '@/lib/utils';
import React from 'react';

interface FormFieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ label, hint, error, children, className }: FormFieldProps) {
  return (
    <div className={cn('mb-[14px]', className)}>
      <label className="block text-[11px] font-semibold text-[#7A9488] uppercase tracking-[.06em] mb-[5px]">
        {label}
        {hint && <span className="normal-case font-normal tracking-normal ml-1 text-[#7A9488]">({hint})</span>}
      </label>
      {children}
      {error && <p className="text-[#e05252] text-[11px] mt-1">{error}</p>}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ className, error, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full bg-[#164d3b] border border-[rgba(46,158,107,.30)] rounded-[7px] px-3 py-2 text-[#EFF7F2] text-[13px] font-sans outline-none transition-colors',
        'focus:border-[#F0A500]',
        error && 'border-[#e05252]',
        className
      )}
      {...props}
    />
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export function Textarea({ className, error, ...props }: TextAreaProps) {
  return (
    <textarea
      className={cn(
        'w-full bg-[#164d3b] border border-[rgba(46,158,107,.30)] rounded-[7px] px-3 py-2 text-[#EFF7F2] text-[13px] font-sans outline-none transition-colors resize-none',
        'focus:border-[#F0A500]',
        error && 'border-[#e05252]',
        className
      )}
      {...props}
    />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export function Select({ className, error, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        'w-full bg-[#164d3b] border border-[rgba(46,158,107,.30)] rounded-[7px] px-3 py-2 text-[#EFF7F2] text-[13px] font-sans outline-none transition-colors cursor-pointer',
        'focus:border-[#F0A500]',
        error && 'border-[#e05252]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
