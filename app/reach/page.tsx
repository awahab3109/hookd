'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MetricCard } from '@/components/ui/metric-card';
import { Select } from '@/components/ui/form-field';
import { Modal, ModalActions } from '@/components/ui/modal';
import { FormField, Textarea } from '@/components/ui/form-field';
import { ChannelBadge, ScoreRing, StatusBadge } from '@/components/ui/badge';
import { REACH_LEADS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

export default function ReachPage() {
  const { toast } = useToast();
  const [sort, setSort] = useState('score');
  const [selectedLead, setSelectedLead] = useState<typeof REACH_LEADS[0] | null>(null);
  const [openerDraft, setOpenerDraft] = useState('');
  const [selectAll, setSelectAll] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const sorted = [...REACH_LEADS].sort((a, b) =>
    sort === 'score' ? b.combined - a.combined : a.daysAgo - b.daysAgo
  );

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function openOutreach(lead: typeof REACH_LEADS[0]) {
    setSelectedLead(lead);
    setOpenerDraft(lead.ai);
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-3 mb-[14px]">
        <MetricCard label="In queue" value="7" color="gold" />
        <MetricCard label="Replies received" value="2" color="green" />
        <MetricCard label="Meetings booked" value="3" color="teal" />
        <MetricCard label="Response rate" value="41%" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Outreach queue — context-aware openers</CardTitle>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto px-[10px] py-[5px] text-[11px]"
          >
            <option value="score">Sort: Score</option>
            <option value="days">Sort: Days since contact</option>
          </Select>
        </CardHeader>

        {/* Bulk actions */}
        <div className="flex items-center gap-2 px-[10px] py-[8px] rounded-[7px] mb-[10px] flex-wrap"
          style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
          <label className="flex items-center gap-[5px] cursor-pointer text-[12px] text-[#B8CEC5]">
            <input
              type="checkbox"
              checked={selectAll}
              onChange={(e) => {
                setSelectAll(e.target.checked);
                setSelected(e.target.checked ? new Set(REACH_LEADS.map((l) => l.id)) : new Set());
              }}
            />
            Select all
          </label>
          <span className="text-[11px] text-[#7A9488]">{selected.size} selected</span>
          <div className="ml-auto flex gap-[6px]">
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#0f4535]"
              onClick={() => toast('✓ Exported to HubSpot')}>HubSpot</Button>
            <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#0f4535]"
              onClick={() => toast('✓ Exported to Sheets')}>Sheets</Button>
            <Button variant="destructive" size="xs" onClick={() => toast('✓ Deleted')}>✕ Delete</Button>
          </div>
        </div>

        <div className="space-y-[7px]">
          {sorted.map((lead) => (
            <ReachCard
              key={lead.id}
              lead={lead}
              checked={selected.has(lead.id)}
              onCheck={() => toggleSelect(lead.id)}
              onOpen={() => openOutreach(lead)}
              toast={toast}
            />
          ))}
        </div>
      </Card>

      {/* Outreach modal */}
      <Modal open={!!selectedLead} onClose={() => setSelectedLead(null)} title={`Send opener — ${selectedLead?.name}`} maxWidth="480px">
        {selectedLead && (
          <>
            <div className="flex items-center gap-[10px] p-[10px] rounded-[8px] mb-[14px]"
              style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <ScoreRing score={Math.round(selectedLead.score)} />
              <div>
                <div className="font-semibold text-[13px]">{selectedLead.name}</div>
                <div className="text-[11px] text-[#7A9488]">{selectedLead.role} · {selectedLead.co}</div>
                <div className="text-[10px] text-[#7A9488] mt-[2px] italic">{selectedLead.reason}</div>
              </div>
            </div>

            <div className="mb-[12px] rounded-[10px] p-[14px]"
              style={{ background: 'rgba(240,165,0,.06)', border: '1px solid rgba(240,165,0,.18)' }}>
              <div className="flex items-center gap-[7px] mb-[8px] text-[12px] font-semibold text-[#F0A500]">⚡ AI-generated opener</div>
              <div
                className="text-[12px] text-[#B8CEC5] leading-[1.6] p-[10px] rounded-[7px] cursor-pointer"
                style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}
                onClick={() => setOpenerDraft(selectedLead.ai)}
              >
                {selectedLead.ai}
              </div>
              <div className="text-[10px] text-[#7A9488] mt-[5px]">Click to use</div>
            </div>

            <FormField label="Your message">
              <Textarea
                rows={5}
                value={openerDraft}
                onChange={(e) => setOpenerDraft(e.target.value)}
                placeholder="Write or edit your opener..."
              />
            </FormField>

            {selectedLead.responses.length > 0 && (
              <div className="mb-[12px] rounded-[8px] p-[10px]" style={{ background: '#0d4a36', border: '1px solid rgba(46,158,107,.18)' }}>
                <div className="text-[10px] font-bold uppercase text-[#7A9488] mb-[6px]">Conversation thread</div>
                {selectedLead.responses.map((r, i) => (
                  <div key={i} className="flex gap-[7px] mb-[7px] items-start">
                    <div className="flex-1 px-[10px] py-[7px] rounded-[7px] text-[11px] leading-[1.55]"
                      style={{ background: r.from === 'them' ? 'rgba(122,148,136,.1)' : 'rgba(46,158,107,.1)', color: r.from === 'them' ? '#B8CEC5' : '#2E9E6B' }}>
                      {r.text}
                      <div className="text-[9px] text-[#7A9488] mt-[3px]">{r.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <ModalActions>
              <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
                onClick={() => setSelectedLead(null)}>Cancel</Button>
              <Button size="sm" className="bg-[#2E9E6B] text-white hover:bg-[#1B6B45]"
                onClick={() => { toast(`✓ Opener sent to ${selectedLead.name}`); setSelectedLead(null); }}>
                Send via {selectedLead.ch}
              </Button>
            </ModalActions>
          </>
        )}
      </Modal>
    </div>
  );
}

function ReachCard({
  lead, checked, onCheck, onOpen, toast,
}: {
  lead: typeof REACH_LEADS[0];
  checked: boolean;
  onCheck: () => void;
  onOpen: () => void;
  toast: (m: string) => void;
}) {
  const [notesOpen, setNotesOpen] = useState(false);

  return (
    <div className="rounded-[10px]" style={{ background: '#0f4535', border: `1px solid ${lead.status === 'Hot' ? 'rgba(240,165,0,.35)' : 'rgba(46,158,107,.18)'}` }}>
      <div className="p-[13px]">
        <div className="flex items-start gap-3">
          <input type="checkbox" checked={checked} onChange={onCheck} className="mt-[3px] cursor-pointer" />
          <ScoreRing score={Math.round(lead.score)} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-[2px] flex-wrap">
              <span className="text-[13px] font-semibold">{lead.name}</span>
              <span className="text-[11px] text-[#7A9488]">{lead.role} · {lead.co}</span>
              <ChannelBadge channel={lead.ch} />
              <StatusBadge status={lead.status} />
              {lead.both && <span className="text-[10px] text-[#F0A500] font-bold">🔥 Both</span>}
              <span className="ml-auto text-[10px] text-[#7A9488]">{lead.daysAgo === 0 ? 'Today' : `${lead.daysAgo}d ago`}</span>
            </div>
            <div className="text-[11px] text-[#7A9488] mb-2 italic">{lead.reason}</div>
            <div className="text-[12px] text-[#B8CEC5] p-[8px] rounded-[6px] leading-[1.55]"
              style={{ background: '#164d3b', borderLeft: '2px solid rgba(46,158,107,.3)' }}>
              {lead.ai.slice(0, 120)}…
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-[10px]">
          <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={onOpen}>
            Send opener
          </Button>
          {lead.responses.length > 0 && (
            <Button variant="outline" size="xs" className="text-[#4AADB8] border-[rgba(74,173,184,.3)] bg-transparent hover:bg-[rgba(74,173,184,.08)]">
              💬 {lead.responses.length} replies
            </Button>
          )}
          <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
            onClick={() => setNotesOpen(!notesOpen)}>
            {lead.notes ? '📝 Note' : '+ Note'}
          </Button>
          <Button variant="destructive" size="xs" onClick={() => toast('✓ Deleted')}>✕</Button>
        </div>
      </div>

      {notesOpen && (
        <div className="px-[13px] pb-[13px]">
          <Textarea
            rows={2}
            defaultValue={lead.notes}
            placeholder="Add a note..."
            className="text-[11px]"
          />
        </div>
      )}
    </div>
  );
}
