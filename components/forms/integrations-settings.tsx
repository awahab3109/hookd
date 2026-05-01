'use client';

import { Card, CardTitle, SectionRow } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { INTEGRATIONS } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

export function IntegrationsSettings() {
  const { toast } = useToast();
  const crm = INTEGRATIONS.filter((_, i) => i < 4);
  const prod = INTEGRATIONS.filter((_, i) => i >= 4);

  return (
    <div className="space-y-3">
      <Card>
        <CardTitle className="mb-[14px]">CRM & outreach</CardTitle>
        {crm.map((int) => (
          <SectionRow key={int.name}>
            <div className="flex items-center gap-3">
              <span className="text-[18px]">{int.icon}</span>
              <div>
                <div className="text-[13px] font-medium">{int.name}</div>
                <div className="text-[11px] text-[#7A9488]">{int.desc}</div>
              </div>
            </div>
            {int.connected ? (
              <div className="flex gap-2">
                <span className="text-[11px] text-[#2E9E6B] font-semibold">✓ Connected</span>
                <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
                  onClick={() => toast(`${int.name} disconnected`)}>Disconnect</Button>
              </div>
            ) : (
              <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
                onClick={() => toast(`Connecting ${int.name}...`)}>Connect</Button>
            )}
          </SectionRow>
        ))}
      </Card>

      <Card>
        <CardTitle className="mb-[14px]">Productivity & scheduling</CardTitle>
        {prod.map((int) => (
          <SectionRow key={int.name}>
            <div className="flex items-center gap-3">
              <span className="text-[18px]">{int.icon}</span>
              <div>
                <div className="text-[13px] font-medium">{int.name}</div>
                <div className="text-[11px] text-[#7A9488]">{int.desc}</div>
              </div>
            </div>
            {int.connected ? (
              <div className="flex gap-2">
                <span className="text-[11px] text-[#2E9E6B] font-semibold">✓ Connected</span>
                <Button variant="outline" size="xs" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
                  onClick={() => toast(`${int.name} disconnected`)}>Disconnect</Button>
              </div>
            ) : (
              <Button size="xs" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
                onClick={() => toast(`Connecting ${int.name}...`)}>Connect</Button>
            )}
          </SectionRow>
        ))}
      </Card>

      <Card>
        <CardTitle className="mb-[14px]">Developer</CardTitle>
        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Webhooks</div>
            <div className="text-[11px] text-[#7A9488]">POST to your endpoint on new lead, stage change, reply</div>
          </div>
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
            onClick={() => toast('Webhook config...')}>Configure</Button>
        </SectionRow>
        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">API key</div>
            <div className="text-[11px] text-[#7A9488]">hk_live_••••••••••••••••9f2a</div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
              onClick={() => toast('Copied!')}>Copy</Button>
            <Button variant="destructive" size="sm" onClick={() => toast('Key rotated')}>Rotate</Button>
          </div>
        </SectionRow>
      </Card>
    </div>
  );
}
