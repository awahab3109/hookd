'use client';

import { Card, CardTitle, SectionRow } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Toggle } from '@/components/ui/toggle';
import { FormField, Select } from '@/components/ui/form-field';
import { useToast } from '@/lib/hooks/use-toast';

export function AutomationSettings() {
  const { toast } = useToast();

  return (
    <div className="grid grid-cols-2 gap-3">
      <Card>
        <CardTitle className="mb-[14px]">Pipeline automation rules</CardTitle>

        {[
          { label: 'Auto-qualify strong intent leads', desc: 'Leads with intent score ≥8 skip straight to Qualify', on: true },
          { label: 'Auto-advance fully enriched leads', desc: '100% enriched leads auto-move to the Score tab', on: true },
          { label: 'Auto-move to Reach at threshold', desc: 'Leads scoring above minimum automatically move to Reach', on: true },
        ].map((rule) => (
          <SectionRow key={rule.label}>
            <div>
              <div className="text-[13px] font-medium">{rule.label}</div>
              <div className="text-[11px] text-[#7A9488]">{rule.desc}</div>
            </div>
            <Toggle defaultOn={rule.on} onChange={(on) => toast(on ? 'On' : 'Off')} />
          </SectionRow>
        ))}

        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Auto-dismiss Cold leads after</div>
            <div className="text-[11px] text-[#7A9488]">Leads with no activity get auto-dismissed</div>
          </div>
          <Select className="w-auto px-[10px] py-[5px] text-[11px]">
            <option>7 days</option>
            <option selected>14 days</option>
            <option>30 days</option>
            <option>Never</option>
          </Select>
        </SectionRow>

        <SectionRow>
          <div>
            <div className="text-[13px] font-medium">Auto-follow-up in Reach after</div>
            <div className="text-[11px] text-[#7A9488]">Re-queue lead with new AI opener if no reply</div>
          </div>
          <Select className="w-auto px-[10px] py-[5px] text-[11px]">
            <option>3 days</option>
            <option selected>5 days</option>
            <option>7 days</option>
            <option>Never</option>
          </Select>
        </SectionRow>
      </Card>

      <Card>
        <CardTitle className="mb-[14px]">Credit allocation</CardTitle>
        <div className="text-[11px] text-[#7A9488] mb-3">
          Credits are consumed when enriching leads. Set limits per source to prevent overspend.
        </div>

        <FormField label="Monthly credit budget">
          <div className="flex items-center gap-[10px]">
            <input type="range" min={100} max={2000} defaultValue={800} className="flex-1" style={{ accentColor: '#F0A500' }}
              onInput={(e) => {
                const el = (e.currentTarget as HTMLInputElement).closest('.fg-wrap')?.querySelector('.cred-val');
                if (el) el.textContent = (e.currentTarget as HTMLInputElement).value;
              }} />
            <span className="text-[13px] font-bold text-[#F0A500] w-[40px]">800</span>
          </div>
          <div className="text-[10px] text-[#7A9488] mt-1">Current usage: 244/800 this month</div>
        </FormField>

        <FormField label="Max credits per source">
          <Select className="w-auto px-[10px] py-[5px] text-[11px]">
            <option>50</option>
            <option selected>100</option>
            <option>200</option>
            <option>Unlimited</option>
          </Select>
        </FormField>

        <FormField label="Prioritise credits for">
          <div className="flex flex-col gap-[5px] mt-1">
            {['Both-signal leads first', 'Highest intent score first', 'FIFO (first in, first enriched)'].map((opt, i) => (
              <label key={opt} className="flex items-center gap-[7px] cursor-pointer text-[12px]">
                <input type="radio" name="cred-prio" defaultChecked={i === 0} /> {opt}
              </label>
            ))}
          </div>
        </FormField>

        <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
          onClick={() => toast('✓ Automation rules saved')}>
          Save rules
        </Button>
      </Card>
    </div>
  );
}
