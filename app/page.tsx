'use client';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { MetricCard } from '@/components/ui/metric-card';
import { Button } from '@/components/ui/button';
import { ScanDot, ChannelBadge, ScoreRing, GoldBadge, RedBadge } from '@/components/ui/badge';
import { BITE_SIGNALS, REACH_LEADS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

const ACTIVITY = [
  { icon: '🔥', text: 'Both-signal lead: Marcus Wieser (X)', time: '31m', color: '#F0A500' },
  { icon: '🔍', text: 'New lead qualified: Priya Nair (LI)', time: '1h', color: '#2E9E6B' },
  { icon: '✓', text: 'Reach reply from Marcus Wieser', time: '2h', color: '#4AADB8' },
  { icon: '📊', text: 'Hook Score 9.1 — Conversion rate thread', time: '3h', color: '#2E9E6B' },
  { icon: '🎯', text: 'New intent signal: r/SaaS alternative ask', time: '5h', color: '#e05252' },
];

export default function DashboardPage() {
  const { toast } = useToast();
  const hotLeads = BITE_SIGNALS.filter((b) => b.score >= 9 || b.both).slice(0, 4);

  return (
    <div>
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        <MetricCard label="Pipeline leads" value="2,341" delta="+18% MoM" deltaUp color="green" />
        <MetricCard label="Strong intent today" value="12" delta="Asking for alternatives" color="red" />
        <MetricCard label="Both signals 🔥" value="6" delta="8× better conversion" deltaUp color="gold" />
        <MetricCard label="Meetings booked" value="3" delta="+1 this week" deltaUp color="teal" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-[14px]">
        {/* Hot leads */}
        <Card>
          <CardHeader>
            <CardTitle>Hot leads — act now</CardTitle>
            <div className="flex items-center gap-[5px]">
              <ScanDot />
              <span className="text-[11px] text-[#2E9E6B]">Live</span>
            </div>
          </CardHeader>
          <div className="space-y-[7px]">
            {hotLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-[10px] p-[10px] rounded-[8px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
                <ScoreRing score={Math.round(lead.score)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-[2px]">
                    <span className="text-[13px] font-medium">{lead.name}</span>
                    <ChannelBadge channel={lead.ch} />
                    {lead.both && <span className="text-[10px] text-[#F0A500] font-bold">🔥 Both</span>}
                  </div>
                  <div className="text-[11px] text-[#7A9488] truncate">{lead.reason}</div>
                </div>
                <span className="text-[10px] text-[#7A9488] flex-shrink-0">{lead.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-[10px] flex gap-2">
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('→ Leads')}>All leads →</Button>
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('→ Cast')}>View Cast →</Button>
          </div>
        </Card>

        {/* Right column */}
        <div className="space-y-3">
          <Card>
            <CardTitle className="mb-[10px]">Pipeline</CardTitle>
            <div className="text-[11px] space-y-0">
              {[
                { label: '🎯 Cast — content drafts', val: '4 drafts', color: '#2E9E6B' },
                { label: '🔍 Leads — all channels', val: '13 new', color: '#e05252' },
                { label: '⚡ Qualify — enriching + scoring', val: '5', color: '#F0A500' },
                { label: '✓ Reach — outreach queue', val: '7', color: '#2E9E6B' },
              ].map((row) => (
                <div key={row.label} className="flex justify-between py-[6px]" style={{ borderBottom: '1px solid rgba(46,158,107,.18)' }}>
                  <span className="text-[#B8CEC5]">{row.label}</span>
                  <span className="font-semibold" style={{ color: row.color }}>{row.val}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle className="mb-[10px]">Recent activity</CardTitle>
            <div className="space-y-[8px]">
              {ACTIVITY.map((a, i) => (
                <div key={i} className="flex items-start gap-[8px] text-[11px]">
                  <span className="text-[13px] flex-shrink-0">{a.icon}</span>
                  <span className="flex-1 text-[#B8CEC5] leading-[1.4]">{a.text}</span>
                  <span className="text-[#7A9488] flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Reach queue preview */}
      <Card>
        <CardHeader>
          <CardTitle>Top outreach queue</CardTitle>
          <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('→ Reach page')}>View all →</Button>
        </CardHeader>
        <div className="space-y-[6px]">
          {REACH_LEADS.slice(0, 3).map((lead) => (
            <div key={lead.id} className="flex items-center gap-3 p-[10px] rounded-[8px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <ScoreRing score={Math.round(lead.score)} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-[2px]">
                  <span className="text-[13px] font-medium">{lead.name}</span>
                  <span className="text-[11px] text-[#7A9488]">{lead.role} · {lead.co}</span>
                  <ChannelBadge channel={lead.ch} />
                  {lead.status === 'Hot' ? <GoldBadge>Hot</GoldBadge> : null}
                </div>
                <div className="text-[11px] text-[#7A9488] line-clamp-1">{lead.ai}</div>
              </div>
              <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824] flex-shrink-0" onClick={() => toast(`Sending to ${lead.name}...`)}>
                Send
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
