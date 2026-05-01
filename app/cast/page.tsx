'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, FilterChips } from '@/components/ui/tabs';
import { Modal, ModalActions } from '@/components/ui/modal';
import { FormField, Input, Textarea, Select } from '@/components/ui/form-field';
import { StatusBadge, ChannelBadge, ScoreRing } from '@/components/ui/badge';
import { postSchema, type PostFormData, postDefaults } from '@/lib/schemas/post-schema';
import { CAMPAIGNS, POSTS, GROUPS, LIVE_TRENDS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';
import { cn } from '@/lib/utils';

const CAST_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'inspiration', label: <span>Inspiration <span className="ml-1 text-[10px] font-bold px-[5px] py-[1px] rounded-full bg-[#2E9E6B] text-white">5</span></span> },
  { id: 'drafts', label: <span>Drafts <span className="ml-1 text-[10px] font-bold px-[5px] py-[1px] rounded-full bg-[rgba(240,165,0,.85)] text-[#0A3D2E]">4</span></span> },
  { id: 'calendar', label: 'Calendar' },
  { id: 'published', label: 'Published' },
];

const CAST_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'individual', label: 'Individual' },
  { id: 'grouped', label: 'Grouped' },
  { id: 'campaign', label: 'Campaign' },
];

export default function CastPage() {
  const { toast } = useToast();
  const [castFilter, setCastFilter] = useState('all');
  const [newPostOpen, setNewPostOpen] = useState(false);
  const drafts = POSTS.filter((p) => p.status === 'Draft');
  const published = POSTS.filter((p) => p.status === 'Published');

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: postDefaults,
  });

  function onSubmit(data: PostFormData) {
    console.log('Post data:', data);
    toast('✓ Draft saved');
    setNewPostOpen(false);
    reset();
  }

  return (
    <div>
      {/* Filter row */}
      <div className="flex items-center gap-[6px] mb-3 flex-wrap">
        <span className="text-[10px] text-[#7A9488] font-bold uppercase tracking-[.07em] mr-1">View</span>
        <FilterChips options={CAST_FILTERS} value={castFilter} onChange={setCastFilter} className="mb-0" />
        <div className="ml-auto flex gap-[6px]">
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => setNewPostOpen(true)}>
            + Individual Post
          </Button>
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('Group post wizard...')}>
            Grouped Posts
          </Button>
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => toast('Campaign wizard...')}>
            Campaign
          </Button>
        </div>
      </div>

      <Tabs tabs={CAST_TABS} defaultTab="overview">
        {(tab) => (
          <div className="page-fade">
            {tab === 'overview' && <CastOverview campaigns={CAMPAIGNS} toast={toast} />}
            {tab === 'inspiration' && <CastInspiration trends={LIVE_TRENDS} toast={toast} />}
            {tab === 'drafts' && <CastDrafts posts={drafts} toast={toast} />}
            {tab === 'calendar' && <CastCalendar />}
            {tab === 'published' && <CastPublished posts={published} toast={toast} />}
          </div>
        )}
      </Tabs>

      {/* New Post Modal */}
      <Modal open={newPostOpen} onClose={() => { setNewPostOpen(false); reset(); }} title="New post" maxWidth="560px">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormField label="Post content" error={errors.body?.message}>
            <Textarea {...register('body')} rows={5} placeholder="Write your hook here, or let AI generate it..." error={!!errors.body} />
          </FormField>

          <div className="mb-[14px] p-[10px] rounded-[10px]" style={{ background: 'rgba(240,165,0,.06)', border: '1px solid rgba(240,165,0,.18)' }}>
            <div className="flex items-center gap-[7px] mb-[6px] text-[12px] font-semibold text-[#F0A500]">
              ⚡ AI will generate based on your ICP + today's intent signals
            </div>
            <div className="flex flex-wrap gap-[6px]">
              {[['Trigger hook', 'Pain point'], ['Reward hook', 'Outcome'], ['Viral hook', 'Controversial']].map(([label, conf]) => (
                <button key={label} type="button" onClick={() => toast(`Generating ${label}...`)}
                  className="inline-flex items-center gap-[5px] bg-[#164d3b] border border-[rgba(46,158,107,.30)] rounded-[7px] px-[10px] py-[6px] text-[12px] text-[#B8CEC5] cursor-pointer hover:border-[#F0A500] hover:text-[#EFF7F2] transition-all font-sans">
                  <span className="text-[#F0A500] font-bold text-[13px]">+</span>{label}
                  <span className="text-[10px] text-[#7A9488] ml-1">{conf}</span>
                </button>
              ))}
            </div>
          </div>

          <FormField label="Assign to campaign" error={errors.campaignId?.message}>
            <Select {...register('campaignId')}>
              <option value="">Standalone post</option>
              {CAMPAIGNS.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.dates})</option>)}
            </Select>
          </FormField>

          <FormField label="Channels" error={errors.channelX?.message}>
            <div className="flex gap-2 flex-wrap mt-1">
              {[
                { key: 'channelX', label: 'X', cls: 'bg-[rgba(239,247,242,.08)] text-[#EFF7F2] border border-[rgba(239,247,242,.25)]' },
                { key: 'channelTG', label: 'TG', cls: 'bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)]' },
                { key: 'channelLI', label: 'LI', cls: 'bg-[rgba(46,158,107,.1)] text-[#2E9E6B] border border-[rgba(46,158,107,.2)]' },
                { key: 'channelReddit', label: 'R', cls: 'bg-[rgba(255,87,0,.12)] text-[#ff5700] border border-[rgba(255,87,0,.25)]' },
              ].map(({ key, label, cls }) => (
                <label key={key} className="flex items-center gap-[5px] cursor-pointer text-[12px]">
                  <input type="checkbox" {...register(key as keyof PostFormData)} />
                  <span className={cn('text-[10px] font-bold px-[6px] py-[1px] rounded-[4px]', cls)}>{label}</span>
                </label>
              ))}
            </div>
          </FormField>

          <ModalActions>
            <Button type="button" variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent" onClick={() => { setNewPostOpen(false); reset(); }}>Cancel</Button>
            <Button type="button" variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent" onClick={() => toast('Preview loading...')}>Preview</Button>
            <Button type="submit" size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]">Save as draft</Button>
          </ModalActions>
        </form>
      </Modal>
    </div>
  );
}

function CastOverview({ campaigns, toast }: { campaigns: typeof CAMPAIGNS; toast: (m: string) => void }) {
  return (
    <div>
      <Card className="mb-3">
        <CardTitle className="mb-3">Active campaigns</CardTitle>
        <div className="space-y-[6px]">
          {campaigns.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-[10px] rounded-[8px] cursor-pointer hover:border-[rgba(46,158,107,.3)] transition-all" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }} onClick={() => toast(`Opening ${c.name}...`)}>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-[2px]">
                  <span className="text-[13px] font-semibold">{c.name}</span>
                  <StatusBadge status={c.status} />
                </div>
                <div className="text-[11px] text-[#7A9488]">{c.phase} · {c.dates}</div>
              </div>
              <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#0f4535]" onClick={(e) => { e.stopPropagation(); toast(`New post for ${c.name}`); }}>+ Post</Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CastInspiration({ trends, toast }: { trends: typeof LIVE_TRENDS; toast: (m: string) => void }) {
  return (
    <div>
      <Card>
        <CardTitle className="mb-3">Live trends matching your ICP</CardTitle>
        <div className="space-y-[6px]">
          {trends.map((t, i) => (
            <div key={i} className={cn('p-[11px] rounded-[8px] cursor-pointer transition-all', t.hot ? 'border-l-[3px] border-l-[#2E9E6B]' : 'border-l-[3px] border-l-[#F0A500]')} style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)', borderLeft: t.hot ? '3px solid #2E9E6B' : '3px solid #F0A500' }} onClick={() => toast(`Using trend: ${t.topic}`)}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-[13px] font-medium mb-[2px]">{t.topic}</div>
                  <div className="text-[11px] text-[#7A9488]">{t.angle} · {t.src}</div>
                </div>
                <div className="flex items-center gap-[8px] flex-shrink-0">
                  <ScoreRing score={Math.floor(t.score)} />
                  <button className="text-[10px] font-semibold px-[9px] py-[3px] rounded-[5px] cursor-pointer transition-all font-sans" style={{ background: 'rgba(240,165,0,.1)', color: '#F0A500', border: '1px solid rgba(240,165,0,.2)' }} onClick={() => toast(`✓ Hook generated from: ${t.topic}`)}>Use →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function CastDrafts({ posts, toast }: { posts: typeof POSTS; toast: (m: string) => void }) {
  return (
    <div className="space-y-[7px]">
      {posts.map((p) => (
        <div key={p.id} className="p-[13px] rounded-[10px] cursor-pointer transition-all hover:border-[rgba(46,158,107,.3)]" style={{ background: '#0f4535', border: '1px solid rgba(46,158,107,.18)' }}>
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-[3px]">
                <span className="text-[13px] font-semibold">{p.title}</span>
                <StatusBadge status={p.status} />
              </div>
              <div className="text-[11px] text-[#7A9488] mb-2">{p.date} · {Object.entries(p.ch).filter(([, v]) => v).map(([k]) => k.toUpperCase()).join(', ')}</div>
              <div className="text-[12px] text-[#B8CEC5] line-clamp-2">{p.body}</div>
            </div>
            <ScoreRing score={Math.floor(p.score)} />
          </div>
          <div className="flex gap-2 mt-2">
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('Editing...')}>Edit</Button>
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]" onClick={() => toast('Preview...')}>Preview</Button>
            <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => toast('✓ Approved & scheduled')}>Approve</Button>
          </div>
        </div>
      ))}
    </div>
  );
}

function CastCalendar() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const calDays = Array.from({ length: 35 }, (_, i) => i + 1);

  return (
    <Card>
      <div className="grid grid-cols-7 gap-[3px] mb-[3px]">
        {days.map((d) => <div key={d} className="text-center text-[10px] font-semibold text-[#7A9488] py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-[3px]">
        {calDays.map((n) => (
          <div key={n} className={cn('min-h-[60px] rounded-[6px] p-[5px] text-[10px] cursor-pointer transition-all hover:border-[rgba(46,158,107,.3)]', n === 22 ? 'border border-[#F0A500]' : 'border border-[rgba(46,158,107,.18)]')} style={{ background: '#164d3b' }}>
            <div className={cn('font-semibold mb-[3px]', n === 22 ? 'text-[#F0A500]' : 'text-[#7A9488]')}>{n}</div>
            {[14, 16, 18, 22, 25, 30].includes(n) && (
              <div className="w-full h-1 rounded-[2px] mb-[2px]" style={{ background: '#2E9E6B' }} />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

function CastPublished({ posts, toast }: { posts: typeof POSTS; toast: (m: string) => void }) {
  return (
    <div className="space-y-[7px]">
      {posts.map((p) => (
        <div key={p.id} className="p-[13px] rounded-[10px]" style={{ background: '#0f4535', border: '1px solid rgba(46,158,107,.18)' }}>
          <div className="flex items-center gap-2 mb-[3px]">
            <span className="text-[13px] font-semibold">{p.title}</span>
            <StatusBadge status={p.status} />
            <ScoreRing score={Math.floor(p.score)} />
          </div>
          <div className="text-[11px] text-[#7A9488] mb-2">{p.date} · {Object.entries(p.ch).filter(([, v]) => v).map(([k]) => k.toUpperCase()).join(', ')}</div>
          <div className="text-[12px] text-[#B8CEC5]">{p.body}</div>
        </div>
      ))}
    </div>
  );
}
