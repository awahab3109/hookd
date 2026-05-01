'use client';

import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TEAM_MEMBERS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';
import { cn } from '@/lib/utils';

export function TeamSettings() {
  const { toast } = useToast();

  return (
    <div className="space-y-3">
      <Card>
        <CardHeader>
          <CardTitle>Team members</CardTitle>
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
            onClick={() => toast('Invite sent')}>+ Invite member</Button>
        </CardHeader>
        <div className="space-y-[6px]">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.email} className="flex items-center gap-3 p-[10px] rounded-[8px]"
              style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold flex-shrink-0',
                m.gold ? 'text-[#F0A500]' : 'text-[#EFF7F2]')}
                style={{ background: m.gold ? 'rgba(240,165,0,.2)' : '#1B6B45', border: `1.5px solid ${m.gold ? 'rgba(240,165,0,.3)' : 'rgba(46,158,107,.3)'}` }}>
                {m.initials}
              </div>
              <div className="flex-1">
                <div className="text-[13px] font-medium">{m.name}</div>
                <div className="text-[11px] text-[#7A9488]">{m.email}</div>
              </div>
              <span className="text-[11px] px-[8px] py-[3px] rounded-full font-semibold"
                style={{ background: m.role === 'Admin' ? 'rgba(240,165,0,.15)' : 'rgba(46,158,107,.12)', color: m.role === 'Admin' ? '#F0A500' : '#2E9E6B', border: `1px solid ${m.role === 'Admin' ? 'rgba(240,165,0,.25)' : 'rgba(46,158,107,.25)'}` }}>
                {m.role}
              </span>
              <span className="text-[11px]" style={{ color: m.status === 'Active' ? '#2E9E6B' : '#7A9488' }}>{m.status}</span>
              {m.role !== 'Admin' && (
                <Button variant="outline" size="xs" className="text-[#e05252] border-[rgba(224,82,82,.3)] bg-transparent hover:bg-[rgba(224,82,82,.08)]"
                  onClick={() => toast(`Removed ${m.name}`)}>Remove</Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardTitle className="mb-[14px]">Roles & permissions</CardTitle>
        <div className="text-[12px] space-y-0">
          {[
            { role: 'Admin', desc: 'Full access — sources, pipeline, settings, billing' },
            { role: 'Operator', desc: 'Leads, Qualify, Reach — cannot change sources or settings' },
            { role: 'Viewer', desc: 'Read-only access to pipeline and analytics' },
          ].map((r) => (
            <div key={r.role} className="flex gap-[10px] py-2" style={{ borderBottom: '1px solid rgba(46,158,107,.18)' }}>
              <span className="font-semibold w-[80px] text-[#EFF7F2]">{r.role}</span>
              <span className="text-[#7A9488]">{r.desc}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
