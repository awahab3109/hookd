'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, ProgressBar } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/ui/metric-card';
import { Tabs } from '@/components/ui/tabs';
import { Toggle } from '@/components/ui/toggle';
import { ChannelBadge, ScoreRing } from '@/components/ui/badge';
import { QUALIFY_ENRICH, QUALIFY_SCORE } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

const QUAL_TABS = [
  { id: 'enrich', label: 'Enrichment' },
  { id: 'score', label: 'Scoring' },
];

export default function QualifyPage() {
  const { toast } = useToast();

  return (
    <div>
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        <MetricCard label="Total to qualify" value="5" color="gold" />
        <MetricCard label="Email found" value="86%" color="green" />
        <MetricCard label="ICP match" value="74%" color="teal" />
        <MetricCard label="Ready to reach" value="4" color="red" />
      </div>

      {/* Automation bar */}
      <div className="flex items-center gap-3 px-[14px] py-[10px] rounded-[9px] mb-[14px] flex-wrap"
        style={{ background: 'rgba(46,158,107,.06)', border: '1px solid rgba(46,158,107,.2)' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2E9E6B" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>
        <span className="text-[12px] text-[#B8CEC5] flex-1">
          Automation is <strong className="text-[#2E9E6B]">on</strong> — leads enriched to 100% auto-score; leads scoring 75%+ auto-move to Reach
        </span>
        <div className="flex items-center gap-[6px] text-[11px] text-[#7A9488]">
          Auto-advance
          <Toggle defaultOn onChange={(on) => toast(on ? '✓ Auto-advance on — pipeline runs itself' : 'Auto-advance paused — manual review mode')} />
        </div>
        <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
          onClick={() => toast('✓ All ready leads pushed to Reach')}>
          Push all ready →
        </Button>
      </div>

      <Tabs tabs={QUAL_TABS} defaultTab="enrich">
        {(tab) => (
          <div className="page-fade space-y-[8px]">
            {tab === 'enrich' && QUALIFY_ENRICH.map((lead) => <EnrichCard key={lead.id} lead={lead} toast={toast} />)}
            {tab === 'score' && QUALIFY_SCORE.map((lead) => <ScoreCard key={lead.id} lead={lead} toast={toast} />)}
          </div>
        )}
      </Tabs>
    </div>
  );
}

function EnrichCard({ lead, toast }: { lead: typeof QUALIFY_ENRICH[0]; toast: (m: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-[10px] overflow-hidden" style={{ background: '#0f4535', border: '1px solid rgba(46,158,107,.18)' }}>
      <div className="flex items-center gap-3 p-[13px] cursor-pointer" onClick={() => setOpen(!open)}>
        <ScoreRing score={Math.round(lead.score)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-[2px]">
            <span className="text-[13px] font-semibold">{lead.name}</span>
            <span className="text-[11px] text-[#7A9488]">{lead.role} · {lead.co}</span>
            <ChannelBadge channel={lead.ch} />
            {lead.both && <span className="text-[10px] text-[#F0A500] font-bold">🔥 Both</span>}
          </div>
          <ProgressBar value={lead.progress} />
          <div className="flex justify-between text-[10px] text-[#7A9488]">
            <span>Enrichment: {lead.progress}%</span>
            <span>Email: <span className={lead.email === 'verified' ? 'text-[#2E9E6B]' : 'text-[#F0A500]'}>{lead.email}</span></span>
            <span>LinkedIn: {lead.linkedin}</span>
          </div>
        </div>
        <span className="text-[10px] text-[#7A9488]">{open ? '▲' : '▼'}</span>
      </div>
      {open && (
        <div className="px-[13px] pb-[13px] space-y-[8px]">
          <div className="p-[12px] rounded-[8px] text-[12px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
            <div className="grid grid-cols-2 gap-3">
              <div><div className="text-[10px] font-bold uppercase text-[#7A9488] mb-1">Company</div><div className="text-[#B8CEC5]">{lead.company}</div></div>
              <div><div className="text-[10px] font-bold uppercase text-[#7A9488] mb-1">Funding</div><div className="text-[#B8CEC5]">{lead.funding}</div></div>
              <div><div className="text-[10px] font-bold uppercase text-[#7A9488] mb-1">Tech Stack</div><div className="text-[#B8CEC5]">{lead.techStack}</div></div>
            </div>
            {lead.recentPosts.length > 0 && (
              <div className="mt-3"><div className="text-[10px] font-bold uppercase text-[#7A9488] mb-1">Recent posts</div>
                {lead.recentPosts.map((p, i) => <div key={i} className="text-[11px] text-[#B8CEC5]">• {p}</div>)}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => toast(`✓ ${lead.name} moved to Score`)}>Score →</Button>
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent" onClick={() => toast('Re-enriching...')}>Re-enrich</Button>
          </div>
        </div>
      )}
    </div>
  );
}

function ScoreCard({ lead, toast }: { lead: typeof QUALIFY_SCORE[0]; toast: (m: string) => void }) {
  const ready = lead.combined >= 75;

  return (
    <div className="p-[13px] rounded-[10px]" style={{ background: '#0f4535', border: `1px solid ${ready ? 'rgba(46,158,107,.35)' : 'rgba(46,158,107,.18)'}` }}>
      <div className="flex items-center gap-3">
        <ScoreRing score={Math.round(lead.combined / 10)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-[2px]">
            <span className="text-[13px] font-semibold">{lead.name}</span>
            <span className="text-[11px] text-[#7A9488]">{lead.role} · {lead.co}</span>
            <ChannelBadge channel={lead.ch} />
            {lead.both && <span className="text-[10px] text-[#F0A500] font-bold">🔥 Both</span>}
          </div>
          <div className="flex gap-4 text-[11px] text-[#7A9488] mb-2">
            <span>Intent: <strong className="text-[#EFF7F2]">{lead.intentScore}</strong></span>
            <span>ICP: <strong className="text-[#EFF7F2]">{lead.icpScore}%</strong></span>
            <span>Combined: <strong className={lead.combined >= 90 ? 'text-[#F0A500]' : lead.combined >= 75 ? 'text-[#2E9E6B]' : 'text-[#7A9488]'}>{lead.combined}%</strong></span>
          </div>
          <div className="flex flex-wrap gap-[5px]">
            {lead.signals.map((s, i) => (
              <span key={i} className="text-[10px] px-[6px] py-[2px] rounded-full" style={{ background: 'rgba(46,158,107,.12)', color: '#2E9E6B', border: '1px solid rgba(46,158,107,.25)' }}>{s}</span>
            ))}
          </div>
        </div>
        {ready ? (
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824] flex-shrink-0" onClick={() => toast(`✓ ${lead.name} moved to Reach`)}>
            Move to Reach →
          </Button>
        ) : (
          <span className="text-[11px] text-[#7A9488] flex-shrink-0">Below threshold</span>
        )}
      </div>
    </div>
  );
}
