'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal, ModalActions } from '@/components/ui/modal';
import { FormField, Input, Select } from '@/components/ui/form-field';
import { StatusBadge, ScanDot } from '@/components/ui/badge';
import { SOURCES_DATA, SCRAPE_SRCS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function SignalsPage() {
  const { toast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [srcType, setSrcType] = useState<'scrape' | 'web' | 'intent' | 'content'>('scrape');

  const intentSources = SOURCES_DATA.filter((s) => s.type === 'intent');
  const contentSources = SOURCES_DATA.filter((s) => s.type === 'content');

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-[14px]">
        <div>
          <div className="text-[15px] font-bold mb-[3px]">Signal sources</div>
          <div className="text-[12px] text-[#7A9488]">Competitor scraping · website scraping · intent monitors · content channels — all feed Leads</div>
        </div>
        <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => setAddOpen(true)}>+ Add source</Button>
      </div>

      {/* Type overview cards */}
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        {[
          { emoji: '🎯', label: 'Competitor scraping', desc: 'X followers, TG groups, hashtags. High-volume bulk source.', active: 9, leads: '1,345', color: 'rgba(240,165,0,.12)', border: 'rgba(240,165,0,.25)', textColor: '#F0A500' },
          { emoji: '🌐', label: 'Website scraping', desc: 'Competitor sites, SaaS directories, your own visitor identification.', active: 4, leads: '412', color: 'rgba(139,92,246,.08)', border: 'rgba(139,92,246,.25)', textColor: '#a78bfa' },
          { emoji: '🔴', label: 'Intent monitors', desc: 'Reddit, LinkedIn, job boards, G2. Find active buyers right now.', active: 8, leads: '12 today', color: 'rgba(224,82,82,.06)', border: 'rgba(224,82,82,.2)', textColor: '#e05252' },
          { emoji: '🔵', label: 'Content channels', desc: 'Your X, LI, TG, Reddit. Cast engagement boosts lead scores.', active: 6, leads: '34 + 6 multiplied', color: 'rgba(74,173,184,.06)', border: 'rgba(74,173,184,.2)', textColor: '#4AADB8' },
        ].map((item) => (
          <div key={item.label} className="rounded-[9px] p-[11px] px-[14px]" style={{ background: item.color, border: `1.5px solid ${item.border}` }}>
            <div className="text-[12px] font-bold mb-[4px]" style={{ color: item.textColor }}>{item.emoji} {item.label}</div>
            <div className="text-[11px] text-[#7A9488] mb-2">{item.desc}</div>
            <div className="text-[13px] font-bold text-[#EFF7F2]">{item.active} active <span className="text-[11px] text-[#7A9488] font-normal">→ {item.leads} leads</span></div>
          </div>
        ))}
      </div>

      {/* AI Suggestions */}
      <div className="mb-[14px] rounded-[10px] p-[14px]" style={{ background: 'rgba(240,165,0,.06)', border: '1px solid rgba(240,165,0,.18)' }}>
        <div className="flex items-center gap-[7px] mb-[10px] text-[12px] font-semibold text-[#F0A500]">⚡ AI recommends for your ICP</div>
        <div className="flex flex-wrap gap-[6px]">
          {[['@instapage followers', 'Competitor'], ['unbounce.com visitors', 'Website'], ['r/SaaS "alternative" threads', 'Intent'], ['G2: competitor negative reviews', 'Intent']].map(([label, conf]) => (
            <button key={label} onClick={() => toast(`✓ ${label} added`)}
              className="inline-flex items-center gap-[5px] bg-[#164d3b] border border-[rgba(46,158,107,.30)] rounded-[7px] px-[10px] py-[6px] text-[12px] text-[#B8CEC5] cursor-pointer hover:border-[#F0A500] hover:text-[#EFF7F2] transition-all font-sans">
              <span className="text-[#F0A500] font-bold text-[13px]">+</span>{label}
              <span className="text-[10px] text-[#7A9488] ml-1">{conf}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Intent monitors */}
      <Card className="mb-3">
        <CardHeader>
          <CardTitle>Intent monitors</CardTitle>
          <div className="flex items-center gap-[5px]"><ScanDot /><span className="text-[11px] text-[#2E9E6B]">Live scanning</span></div>
        </CardHeader>
        <div className="space-y-[6px]">
          {intentSources.map((s) => <SourceRow key={s.name} source={s} toast={toast} />)}
        </div>
      </Card>

      {/* Content channels */}
      <Card className="mb-3">
        <CardHeader>
          <CardTitle>Content channels</CardTitle>
        </CardHeader>
        <div className="space-y-[6px]">
          {contentSources.map((s) => <SourceRow key={s.name} source={s} toast={toast} />)}
        </div>
      </Card>

      {/* Competitor scraping */}
      <Card>
        <CardHeader>
          <CardTitle>Competitor scraping</CardTitle>
        </CardHeader>
        <div className="space-y-[6px]">
          {SCRAPE_SRCS.map((s) => (
            <div key={s.id} className="flex items-center gap-3 p-[10px] rounded-[8px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <span className="text-[10px] font-bold px-[6px] py-[1px] rounded-[4px] bg-[rgba(239,247,242,.08)] text-[#EFF7F2] border border-[rgba(239,247,242,.25)] flex-shrink-0">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium">{s.name}</div>
                <div className="text-[10px] text-[#7A9488]">{s.platform} · {s.freq}</div>
              </div>
              <span className="text-[11px] text-[#2E9E6B] font-semibold">{s.leads} leads</span>
              <span className="text-[10px] text-[#7A9488]">+{s.newToday} today</span>
              <StatusBadge status={s.status} />
              <button className="text-[10px] text-[#7A9488] hover:text-[#e05252] font-sans bg-transparent border-none cursor-pointer" onClick={() => toast(`${s.name} ${s.status === 'Active' ? 'paused' : 'activated'}`)}>
                {s.status === 'Active' ? 'Pause' : 'Resume'}
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Add Source Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add signal source" maxWidth="560px">
        <div className="grid grid-cols-4 gap-[6px] mb-4">
          {([['scrape', '🎯', 'Competitor', 'scraping'], ['web', '🌐', 'Website', 'scraping'], ['intent', '🔴', 'Intent', 'mentions'], ['content', '🔵', 'Content', 'channel']] as const).map(([type, icon, label, sub]) => (
            <div key={type} onClick={() => setSrcType(type)}
              className="text-center p-[9px] cursor-pointer rounded-[8px] transition-all"
              style={{
                background: srcType === type ? 'rgba(240,165,0,.1)' : '#164d3b',
                border: srcType === type ? '1.5px solid #F0A500' : '1.5px solid rgba(46,158,107,.18)',
              }}>
              <div className="text-[18px] mb-[3px]">{icon}</div>
              <div className="text-[11px] font-semibold" style={{ color: srcType === type ? '#F0A500' : '#B8CEC5' }}>{label}</div>
              <div className="text-[10px] text-[#7A9488]">{sub}</div>
            </div>
          ))}
        </div>

        {srcType === 'scrape' && (
          <>
            <FormField label="Platform"><Select><option>X — competitor followers</option><option>X — hashtag monitor</option><option>Telegram — group members</option><option>LinkedIn — page followers</option><option>Reddit — subreddit members</option></Select></FormField>
            <FormField label="Competitor handle"><Input placeholder="@unbounce" /></FormField>
            <FormField label="Scan frequency"><Select><option>Every hour</option><option selected>Every 6 hours</option><option>Daily</option></Select></FormField>
          </>
        )}
        {srcType === 'web' && (
          <>
            <FormField label="Scraping type"><Select><option>Competitor website visitors</option><option>Your own website visitors</option><option>SaaS review site (G2, Capterra)</option><option>SaaS directory / listing</option></Select></FormField>
            <FormField label="Website URL"><Input placeholder="https://unbounce.com" /></FormField>
            <FormField label="Scan frequency"><Select><option>Real-time (webhook)</option><option>Every hour</option><option>Every 6 hours</option></Select></FormField>
          </>
        )}
        {srcType === 'intent' && (
          <>
            <FormField label="Platform"><Select><option>Reddit — subreddit or keyword</option><option>LinkedIn — posts and comments</option><option>Telegram — group or channel</option><option>Job boards — role keyword</option><option>G2 — competitor reviews</option></Select></FormField>
            <FormField label="Keyword / subreddit / competitor"><Input placeholder="r/SaaS, 'Unbounce alternative', 'hiring BDR'..." /></FormField>
            <FormField label="Signal type"><Select><option>Asking for alternatives to a tool</option><option>Complaining about a competitor</option><option>Hiring for a role your product replaces</option><option>Mentioning a pain point by keyword</option></Select></FormField>
          </>
        )}
        {srcType === 'content' && (
          <>
            <FormField label="Platform"><Select><option>X / Twitter</option><option>LinkedIn page or profile</option><option>Telegram — your channel</option><option>Reddit — your account</option></Select></FormField>
            <FormField label="Handle or page URL"><Input placeholder="@vibefunnel, linkedin.com/company/vibefunnel..." /></FormField>
          </>
        )}

        <ModalActions>
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent" onClick={() => setAddOpen(false)}>Cancel</Button>
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => { toast('✓ Source added — scanning now'); setAddOpen(false); }}>Add source</Button>
        </ModalActions>
      </Modal>
    </div>
  );
}

function SourceRow({ source, toast }: { source: typeof SOURCES_DATA[0]; toast: (m: string) => void }) {
  return (
    <div className="flex items-center gap-3 p-[10px] rounded-[8px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
      <span className="text-[10px] font-bold px-[6px] py-[1px] rounded-[4px] flex-shrink-0" style={{ background: 'rgba(74,173,184,.12)', color: '#4AADB8', border: '1px solid rgba(74,173,184,.25)' }}>{source.icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-medium">{source.name}</div>
        <div className="text-[10px] text-[#7A9488]">{source.signal}</div>
      </div>
      <span className="text-[11px] text-[#2E9E6B] font-semibold">{source.leads} leads</span>
      <span className="text-[10px] text-[#7A9488]">+{source.newToday} today</span>
      <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#0f4535]" onClick={() => toast(`Editing ${source.name}...`)}>Edit</Button>
    </div>
  );
}
