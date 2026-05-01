'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/ui/metric-card';
import { FilterChips } from '@/components/ui/tabs';
import { Toggle } from '@/components/ui/toggle';
import { ChannelBadge, IntentBadge, ScoreRing, ScanDot, StatusBadge } from '@/components/ui/badge';
import { BITE_SIGNALS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';
import { cn } from '@/lib/utils';

const CH_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'X', label: <span className="flex items-center gap-1"><span className="text-[10px] font-bold px-[5px] py-[1px] rounded-[3px] bg-[rgba(239,247,242,.08)] text-[#EFF7F2] border border-[rgba(239,247,242,.25)]">X</span> Twitter</span> },
  { id: 'LI', label: <span className="flex items-center gap-1"><span className="text-[10px] font-bold px-[5px] py-[1px] rounded-[3px] bg-[rgba(46,158,107,.1)] text-[#2E9E6B] border border-[rgba(46,158,107,.2)]">LI</span> LinkedIn</span> },
  { id: 'TG', label: <span className="flex items-center gap-1"><span className="text-[10px] font-bold px-[5px] py-[1px] rounded-[3px] bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)]">TG</span> Telegram</span> },
  { id: 'Reddit', label: <span className="flex items-center gap-1"><span className="text-[10px] font-bold px-[5px] py-[1px] rounded-[3px] bg-[rgba(255,87,0,.12)] text-[#ff5700] border border-[rgba(255,87,0,.25)]">R</span> Reddit</span> },
];

const STATUS_FILTERS = [
  { id: 'Hot', label: '🔥 Hot' },
  { id: 'Warm', label: '🟡 Warm' },
  { id: 'Cold', label: '⚪ Cold' },
];

export default function LeadsPage() {
  const { toast } = useToast();
  const [chFilter, setChFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = BITE_SIGNALS.filter((b) => {
    if (chFilter !== 'all' && b.ch !== chFilter) return false;
    if (statusFilter) {
      const hot = b.score >= 9 || b.both;
      const warm = !hot && b.score >= 7.5;
      if (statusFilter === 'Hot' && !hot) return false;
      if (statusFilter === 'Warm' && !warm) return false;
      if (statusFilter === 'Cold' && (hot || warm)) return false;
    }
    return true;
  });

  return (
    <div>
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        <MetricCard label="All leads" value="13" delta="+8 today" deltaUp color="red" />
        <MetricCard label="Hot" value="5" delta="Act now" color="gold" />
        <MetricCard label="Both signals 🔥" value="6" delta="Score ×1.2" deltaUp color="teal" />
        <MetricCard label="Email verified" value="6" color="green" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All leads</CardTitle>
          <div className="flex items-center gap-[5px]"><ScanDot /><span className="text-[11px] text-[#2E9E6B] font-semibold">Live</span></div>
        </CardHeader>

        {/* Channel + status filters */}
        <div className="flex gap-[6px] flex-wrap items-center px-[12px] py-[10px] rounded-[8px] mb-[10px]" style={{ background: '#0d4a36', border: '1px solid rgba(46,158,107,.18)' }}>
          <span className="text-[10px] font-bold uppercase tracking-[.06em] text-[#7A9488] mr-1">Channel</span>
          <FilterChips options={CH_FILTERS} value={chFilter} onChange={setChFilter} className="mb-0" />
          <div className="w-px h-[18px] mx-1" style={{ background: 'rgba(46,158,107,.3)' }} />
          <span className="text-[10px] font-bold uppercase tracking-[.06em] text-[#7A9488] mr-1">Status</span>
          <FilterChips
            options={STATUS_FILTERS}
            value={statusFilter}
            onChange={(v) => setStatusFilter((prev) => prev === v ? '' : v)}
            className="mb-0"
          />
        </div>

        {/* Bulk actions */}
        <div className="flex items-center gap-2 px-[10px] py-[7px] rounded-[7px] mb-[10px] flex-wrap" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
          <label className="flex items-center gap-[5px] cursor-pointer text-[12px] text-[#B8CEC5]">
            <input type="checkbox" onChange={() => {}} /> Select all
          </label>
          <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#0f4535]" onClick={() => toast('✓ Selected moved to Qualify')}>Qualify selected →</Button>
          <Button variant="destructive" size="xs" onClick={() => toast('Dismissed')}>✕ Dismiss</Button>
          <div className="ml-auto flex items-center gap-[7px] text-[11px] text-[#B8CEC5]">
            Auto-qualify Hot leads
            <Toggle defaultOn={false} onChange={(on) => toast(on ? '✓ Hot leads (score 8+) auto-qualify' : 'Auto off')} />
          </div>
        </div>

        {/* Lead list */}
        <div className="space-y-[7px]">
          {filtered.map((lead) => (
            <LeadCard key={lead.id} lead={lead} toast={toast} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-8 text-[#7A9488] text-[12px]">No leads match the current filter.</div>
          )}
        </div>
      </Card>
    </div>
  );
}

function LeadCard({ lead, toast }: { lead: typeof BITE_SIGNALS[0]; toast: (m: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={cn('rounded-[10px] transition-all', lead.score >= 9 ? 'border-l-[3px]' : lead.score >= 8 ? 'border-l-[3px]' : '')}
      style={{
        background: '#0f4535',
        border: '1px solid rgba(46,158,107,.18)',
        borderLeft: lead.both ? '3px solid rgba(224,82,82,.5)' : lead.intentLvl === 1 ? '3px solid rgba(240,165,0,.4)' : undefined,
      }}
    >
      <div className="p-[13px]">
        <div className="flex items-start gap-3">
          <input type="checkbox" className="mt-[3px] cursor-pointer" />
          <ScoreRing score={Math.round(lead.score)} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-[3px] flex-wrap">
              <span className="text-[13px] font-semibold">{lead.name}</span>
              <span className="text-[11px] text-[#7A9488]">{lead.role} · {lead.co}</span>
              <ChannelBadge channel={lead.ch} />
              <IntentBadge level={lead.intentLvl} both={lead.both} />
              <span className="ml-auto text-[10px] text-[#7A9488]">{lead.time}</span>
            </div>
            <div className="text-[11px] text-[#B8CEC5] leading-[1.55] mb-2">{lead.reason}</div>
            <div className="text-[10px] text-[#7A9488]">Source: {lead.src}</div>
          </div>
        </div>
        <div className="flex gap-2 mt-[10px]">
          <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => toast(`✓ ${lead.name} moved to Qualify`)}>Qualify →</Button>
          <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Less' : 'View more'}
          </Button>
          <Button variant="destructive" size="xs" onClick={() => toast('Dismissed')}>✕</Button>
        </div>
      </div>
      {expanded && (
        <div className="px-[13px] pb-[13px] pt-0">
          <div className="rounded-[7px] p-[10px] text-[11px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
            <div className="text-[10px] font-bold uppercase tracking-[.05em] text-[#7A9488] mb-1">Signal detail</div>
            <div className="text-[#B8CEC5] leading-[1.55]">{lead.reason}</div>
            <div className="mt-2 text-[10px] text-[#7A9488]">Handle: {lead.handle}</div>
          </div>
        </div>
      )}
    </div>
  );
}
