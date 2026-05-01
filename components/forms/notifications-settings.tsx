'use client';

import { Card, CardTitle, SectionRow } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { FormField, Select } from '@/components/ui/form-field';
import { useToast } from '@/lib/hooks/use-toast';

export function NotificationsSettings() {
  const { toast } = useToast();

  return (
    <div className="grid grid-cols-2 gap-3">
      <Card>
        <CardTitle className="mb-[14px]">Real-time alerts</CardTitle>

        {[
          { label: '🔥 Both-signal lead detected', desc: 'Instant alert — these convert at 58%', on: true },
          { label: 'Strong intent signal (score ≥8)', desc: 'Alert when a high-intent lead enters the pipeline', on: true },
          { label: 'Reply received in Reach', desc: 'Alert when a lead responds to your outreach', on: true },
          { label: 'Competitor mention spike', desc: 'Alert when competitor mentions surge (>10 in 1h)', on: false },
          { label: 'Lead auto-dismissed (Cold)', desc: 'Weekly summary of auto-dismissed leads', on: false },
        ].map((item) => (
          <SectionRow key={item.label}>
            <div>
              <div className="text-[13px] font-medium">{item.label}</div>
              <div className="text-[11px] text-[#7A9488]">{item.desc}</div>
            </div>
            <Toggle defaultOn={item.on} onChange={(on) => toast(on ? 'Alert on' : 'Alert off')} />
          </SectionRow>
        ))}
      </Card>

      <Card>
        <CardTitle className="mb-[14px]">Delivery channels</CardTitle>

        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Slack</div>
            <div className="text-[11px] text-[#7A9488]">#hookd-alerts · Connected ✓</div>
          </div>
          <Select className="w-auto px-[10px] py-[5px] text-[11px]">
            <option>All alerts</option>
            <option selected>Hot leads only</option>
            <option>Digest</option>
          </Select>
        </SectionRow>

        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Email digest</div>
            <div className="text-[11px] text-[#7A9488]">shant@vibefunnel.com</div>
          </div>
          <Select className="w-auto px-[10px] py-[5px] text-[11px]">
            <option>Real-time</option>
            <option selected>Daily 9am</option>
            <option>Weekly Monday</option>
            <option>Off</option>
          </Select>
        </SectionRow>

        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Mobile push</div>
            <div className="text-[11px] text-[#7A9488]">hookd iOS/Android app</div>
          </div>
          <Toggle defaultOn={false} onChange={(on) => toast(on ? 'Push on' : 'Push off')} />
        </SectionRow>

        <FormField label="Do Not Disturb hours" className="mt-3">
          <div className="flex items-center gap-2">
            <Select className="flex-1 px-[10px] py-[5px] text-[11px]">
              <option>10pm</option>
              <option selected>11pm</option>
              <option>12am</option>
            </Select>
            <span className="text-[#7A9488]">to</span>
            <Select className="flex-1 px-[10px] py-[5px] text-[11px]">
              <option selected>7am</option>
              <option>8am</option>
              <option>9am</option>
            </Select>
          </div>
        </FormField>

        <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
          onClick={() => toast('✓ Notification preferences saved')}>
          Save preferences
        </Button>
      </Card>
    </div>
  );
}
