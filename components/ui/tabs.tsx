'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onTabChange?: (id: string) => void;
  className?: string;
  children?: (activeTab: string) => React.ReactNode;
}

export function Tabs({ tabs, defaultTab, onTabChange, className, children }: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);

  function handleTab(id: string) {
    setActive(id);
    onTabChange?.(id);
  }

  return (
    <div>
      <div className={cn('flex gap-0 border-b border-[rgba(46,158,107,.18)] mb-4', className)}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTab(tab.id)}
            className={cn(
              'px-4 py-[9px] text-[12px] font-medium cursor-pointer border-b-2 transition-all whitespace-nowrap font-sans',
              active === tab.id
                ? 'text-[#F0A500] border-[#F0A500]'
                : 'text-[#7A9488] border-transparent hover:text-[#B8CEC5]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {children && children(active)}
    </div>
  );
}

interface FilterChipsProps {
  options: { id: string; label: React.ReactNode }[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export function FilterChips({ options, value, onChange, className }: FilterChipsProps) {
  return (
    <div className={cn('flex gap-[6px] flex-wrap mb-3', className)}>
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={cn(
            'px-3 py-[5px] rounded-full text-[11px] font-medium cursor-pointer border transition-all font-sans',
            value === opt.id
              ? 'bg-[rgba(46,158,107,.15)] text-[#2E9E6B] border-[rgba(46,158,107,.3)]'
              : 'bg-[#164d3b] text-[#7A9488] border-[rgba(46,158,107,.18)] hover:text-[#EFF7F2] hover:border-[rgba(46,158,107,.3)]'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
