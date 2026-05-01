'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, ProgressBar } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/ui/metric-card';
import { FilterChips } from '@/components/ui/tabs';
import { useToast } from '@/lib/hooks/use-toast';

const TIME_RANGES = [
  { id: '7', label: '7d' },
  { id: '30', label: '30d' },
  { id: '90', label: '90d' },
  { id: 'all', label: 'All time' },
];

const KPIS: Record<string, { label: string; value: string; delta: string; up: boolean; color: 'gold' | 'green' | 'teal' | 'red' }[]> = {
  '7': [
    { label: 'Total leads', value: '341', delta: '+18% vs prev week', up: true, color: 'green' },
    { label: 'Qualified', value: '89', delta: '+11%', up: true, color: 'gold' },
    { label: 'Reached', value: '47', delta: '+24%', up: true, color: 'teal' },
    { label: 'Meetings', value: '3', delta: '+1', up: true, color: 'red' },
  ],
  '30': [
    { label: 'Total leads', value: '1,204', delta: '+22% vs prev month', up: true, color: 'green' },
    { label: 'Qualified', value: '312', delta: '+18%', up: true, color: 'gold' },
    { label: 'Reached', value: '198', delta: '+31%', up: true, color: 'teal' },
    { label: 'Meetings', value: '14', delta: '+5', up: true, color: 'red' },
  ],
  '90': [
    { label: 'Total leads', value: '3,812', delta: '+41% vs prev quarter', up: true, color: 'green' },
    { label: 'Qualified', value: '984', delta: '+28%', up: true, color: 'gold' },
    { label: 'Reached', value: '621', delta: '+19%', up: true, color: 'teal' },
    { label: 'Meetings', value: '48', delta: '+12', up: true, color: 'red' },
  ],
  'all': [
    { label: 'Total leads', value: '12,341', delta: 'All time', up: false, color: 'green' },
    { label: 'Qualified', value: '3,218', delta: '26% qual rate', up: false, color: 'gold' },
    { label: 'Reached', value: '2,034', delta: '63% reach rate', up: false, color: 'teal' },
    { label: 'Meetings', value: '189', delta: '9.3% meet rate', up: false, color: 'red' },
  ],
};

const FUNNEL = [
  { stage: 'Leads', count: 341, pct: 100, color: '#2E9E6B' },
  { stage: 'Qualified', count: 89, pct: 26, color: '#F0A500' },
  { stage: 'Reached', count: 47, pct: 14, color: '#4AADB8' },
  { stage: 'Meetings', count: 3, pct: 1, color: '#e05252' },
];

const SIGNAL_MIX = [
  { label: 'Both signals 🔥', pct: 8, conv: '58%', color: '#e05252' },
  { label: 'Intent only', pct: 35, conv: '22%', color: '#F0A500' },
  { label: 'Content only', pct: 57, conv: '7%', color: '#2E9E6B' },
];

const TOP_SOURCES = [
  { name: 'r/SaaS — alternative threads', leads: 24, conv: '31%', avg: 8.6 },
  { name: '@unbounce followers (X)', leads: 284, conv: '22%', avg: 7.8 },
  { name: 'LinkedIn — competitor mentions', leads: 31, conv: '28%', avg: 8.1 },
  { name: 'SaaS Founders Hub TG', leads: 62, conv: '19%', avg: 7.4 },
  { name: 'G2 — Unbounce reviews', leads: 11, conv: '45%', avg: 9.1 },
];

const TOP_CONTENT = [
  { title: 'Conversion rate thread', score: 9.1, leads: 47, conv: '34%' },
  { title: 'SDR time waste thread', score: 8.4, leads: 38, conv: '29%' },
  { title: 'hookd vs Webflow', score: 8.7, leads: 31, conv: '22%' },
  { title: 'Competitor comparison', score: 8.1, leads: 26, conv: '18%' },
  { title: 'Lead gen without ads', score: 8.5, leads: 22, conv: '15%' },
];

const BAR_DATA = [28, 35, 22, 41, 55, 38, 49, 62, 44, 58, 71, 43, 67, 55];

export default function AnalyticsPage() {
  const { toast } = useToast();
  const [range, setRange] = useState('7');
  const kpis = KPIS[range];

  return (
    <div>
      {/* Time range + export */}
      <div className="flex items-center justify-between mb-[14px] flex-wrap gap-2">
        <FilterChips options={TIME_RANGES} value={range} onChange={setRange} className="mb-0" />
        <div className="flex gap-[6px]">
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
            onClick={() => toast('Exporting CSV...')}>Export CSV</Button>
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
            onClick={() => toast('Opening in Sheets...')}>Google Sheets</Button>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        {kpis.map((k) => (
          <MetricCard key={k.label} label={k.label} value={k.value} delta={k.delta} deltaUp={k.up} color={k.color} />
        ))}
      </div>

      {/* Funnel + Signal mix */}
      <div className="grid grid-cols-2 gap-3 mb-[14px]">
        <Card>
          <CardTitle className="mb-3">Pipeline funnel</CardTitle>
          <div className="space-y-[10px]">
            {FUNNEL.map((f) => (
              <div key={f.stage}>
                <div className="flex justify-between text-[12px] mb-[4px]">
                  <span className="text-[#B8CEC5]">{f.stage}</span>
                  <span className="font-semibold text-[#EFF7F2]">{f.count} <span className="text-[#7A9488] font-normal">({f.pct}%)</span></span>
                </div>
                <div className="h-[6px] rounded-[3px] overflow-hidden" style={{ background: 'rgba(122,148,136,.18)' }}>
                  <div className="h-full rounded-[3px]" style={{ width: `${f.pct}%`, background: f.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Signal type breakdown</CardTitle>
          <div className="space-y-[10px] mb-3">
            {SIGNAL_MIX.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-[12px] mb-[4px]">
                  <span className="text-[#B8CEC5]">{s.label}</span>
                  <span className="font-semibold" style={{ color: s.color }}>{s.pct}% of leads · {s.conv} conv</span>
                </div>
                <div className="h-[5px] rounded-[2px] overflow-hidden" style={{ background: 'rgba(122,148,136,.18)' }}>
                  <div className="h-full rounded-[2px]" style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="p-[9px] rounded-[7px] text-[11px] text-[#7A9488]"
            style={{ background: 'rgba(240,165,0,.05)', border: '1px solid rgba(240,165,0,.12)' }}>
            <strong className="text-[#B8CEC5]">🔥 Key insight:</strong> Both-signal leads convert at 8× the rate of content-only. Every intent monitor you add makes your content more valuable.
          </div>
        </Card>
      </div>

      {/* Bar chart + conversion by source */}
      <div className="grid grid-cols-2 gap-3 mb-[14px]">
        <Card>
          <CardHeader>
            <CardTitle>Leads over time</CardTitle>
            <span className="text-[11px] text-[#7A9488]">Last {range === 'all' ? 'all time' : range + ' days'}</span>
          </CardHeader>
          <div className="flex items-end gap-1 h-[100px] pb-[18px] relative">
            {BAR_DATA.slice(0, range === '7' ? 7 : range === '30' ? 14 : 14).map((val, i) => (
              <div key={i} className="flex-1 relative rounded-t-[3px] opacity-70" style={{ background: '#2E9E6B', height: `${(val / 80) * 100}%`, minWidth: 8 }}>
                <div className="absolute bottom-[-17px] left-1/2 -translate-x-1/2 text-[9px] text-[#7A9488] whitespace-nowrap">
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-[14px] mt-2 text-[11px]">
            {[['Leads', '#2E9E6B'], ['Qualified', '#F0A500'], ['Reached', '#e05252']].map(([label, color]) => (
              <span key={label} className="flex items-center gap-1">
                <span className="w-[10px] h-[10px] rounded-[2px] inline-block" style={{ background: color }} />
                {label}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Conversion by signal type</CardTitle>
          <div className="space-y-[8px]">
            {[
              { label: 'Both signals 🔥', rate: 58, color: '#e05252' },
              { label: 'Strong intent (8+)', rate: 34, color: '#F0A500' },
              { label: 'Moderate intent', rate: 22, color: '#4AADB8' },
              { label: 'Content only', rate: 7, color: '#2E9E6B' },
              { label: 'Competitor scrape', rate: 4, color: '#7A9488' },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3 text-[12px]">
                <span className="w-[140px] text-[#B8CEC5] flex-shrink-0 text-[11px]">{row.label}</span>
                <div className="flex-1 h-[6px] rounded-[3px] overflow-hidden" style={{ background: 'rgba(122,148,136,.18)' }}>
                  <div className="h-full rounded-[3px]" style={{ width: `${row.rate}%`, background: row.color }} />
                </div>
                <span className="font-semibold w-[32px] text-right" style={{ color: row.color }}>{row.rate}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top sources + top content */}
      <div className="grid grid-cols-2 gap-3 mb-[14px]">
        <Card>
          <CardTitle className="mb-3">Top performing sources</CardTitle>
          <div className="space-y-[6px]">
            <div className="grid text-[10px] font-bold uppercase text-[#7A9488] pb-[6px]" style={{ gridTemplateColumns: '1fr 60px 60px 50px', borderBottom: '1px solid rgba(46,158,107,.18)' }}>
              <span>Source</span><span className="text-right">Leads</span><span className="text-right">Conv</span><span className="text-right">Avg score</span>
            </div>
            {TOP_SOURCES.map((s) => (
              <div key={s.name} className="grid items-center text-[12px] py-[5px]" style={{ gridTemplateColumns: '1fr 60px 60px 50px', borderBottom: '1px solid rgba(46,158,107,.08)' }}>
                <span className="text-[#B8CEC5] truncate pr-2">{s.name}</span>
                <span className="text-right text-[#EFF7F2] font-semibold">{s.leads}</span>
                <span className="text-right text-[#2E9E6B] font-semibold">{s.conv}</span>
                <span className="text-right text-[#F0A500] font-semibold">{s.avg}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Top performing Cast posts</CardTitle>
          <div className="space-y-[6px]">
            <div className="grid text-[10px] font-bold uppercase text-[#7A9488] pb-[6px]" style={{ gridTemplateColumns: '1fr 40px 50px 50px', borderBottom: '1px solid rgba(46,158,107,.18)' }}>
              <span>Post</span><span className="text-right">Score</span><span className="text-right">Leads</span><span className="text-right">Conv</span>
            </div>
            {TOP_CONTENT.map((c) => (
              <div key={c.title} className="grid items-center text-[12px] py-[5px]" style={{ gridTemplateColumns: '1fr 40px 50px 50px', borderBottom: '1px solid rgba(46,158,107,.08)' }}>
                <span className="text-[#B8CEC5] truncate pr-2">{c.title}</span>
                <span className="text-right text-[#F0A500] font-semibold">{c.score}</span>
                <span className="text-right text-[#EFF7F2] font-semibold">{c.leads}</span>
                <span className="text-right text-[#2E9E6B] font-semibold">{c.conv}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Company breakdown + time to meeting */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardTitle className="mb-3">Lead breakdown by company stage</CardTitle>
          <div className="space-y-[10px]">
            {[
              { stage: 'Seed – Series A', pct: 44, count: 150, color: '#F0A500' },
              { stage: 'Series A – Series C', pct: 31, count: 106, color: '#2E9E6B' },
              { stage: 'Bootstrapped / Pre-seed', pct: 18, count: 61, color: '#4AADB8' },
              { stage: 'Series D+ / Public', pct: 7, count: 24, color: '#7A9488' },
            ].map((item) => (
              <div key={item.stage}>
                <div className="flex justify-between text-[12px] mb-[4px]">
                  <span className="text-[#B8CEC5]">{item.stage}</span>
                  <span className="text-[#EFF7F2] font-semibold">{item.count} <span className="text-[#7A9488] font-normal">({item.pct}%)</span></span>
                </div>
                <div className="h-[5px] rounded-[2px] overflow-hidden" style={{ background: 'rgba(122,148,136,.18)' }}>
                  <div className="h-full rounded-[2px]" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle className="mb-3">Time to meeting (days)</CardTitle>
          <div className="space-y-[8px]">
            {[
              { label: 'Both signals 🔥', days: 4.2, color: '#e05252' },
              { label: 'Strong intent', days: 7.8, color: '#F0A500' },
              { label: 'Moderate intent', days: 12.4, color: '#4AADB8' },
              { label: 'Content only', days: 14.3, color: '#2E9E6B' },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="text-[12px] text-[#B8CEC5] w-[130px] flex-shrink-0">{row.label}</span>
                <div className="flex-1 h-[8px] rounded-[4px] overflow-hidden" style={{ background: 'rgba(122,148,136,.18)' }}>
                  <div className="h-full rounded-[4px]" style={{ width: `${(row.days / 16) * 100}%`, background: row.color }} />
                </div>
                <span className="text-[12px] font-bold w-[36px] text-right" style={{ color: row.color }}>{row.days}d</span>
              </div>
            ))}
          </div>
          <div className="mt-[10px] text-[11px] text-[#7A9488]">
            Both-signal leads book meetings <strong className="text-[#B8CEC5]">3.4× faster</strong> on average than intent-only leads.
          </div>
        </Card>
      </div>
    </div>
  );
}
