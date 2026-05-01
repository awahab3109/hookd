'use client';

import { Tabs } from '@/components/ui/tabs';
import { IcpForm } from '@/components/forms/icp-form';
import { AiVoiceForm } from '@/components/forms/ai-voice-form';
import { AutomationSettings } from '@/components/forms/automation-settings';
import { NotificationsSettings } from '@/components/forms/notifications-settings';
import { IntegrationsSettings } from '@/components/forms/integrations-settings';
import { TeamSettings } from '@/components/forms/team-settings';
import { BillingSettings } from '@/components/forms/billing-settings';
import { MaterialsSettings } from '@/components/forms/materials-settings';

const TABS = [
  { id: 'icp', label: 'ICP & Scoring' },
  { id: 'automation', label: 'Automation' },
  { id: 'ai', label: 'AI Voice' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'team', label: 'Team' },
  { id: 'billing', label: 'Billing' },
  { id: 'materials', label: 'Sales Materials' },
];

export default function SettingsPage() {
  return (
    <div>
      <Tabs tabs={TABS} defaultTab="icp">
        {(tab) => (
          <div className="page-fade">
            {tab === 'icp' && <IcpForm />}
            {tab === 'automation' && <AutomationSettings />}
            {tab === 'ai' && <AiVoiceForm />}
            {tab === 'notifications' && <NotificationsSettings />}
            {tab === 'integrations' && <IntegrationsSettings />}
            {tab === 'team' && <TeamSettings />}
            {tab === 'billing' && <BillingSettings />}
            {tab === 'materials' && <MaterialsSettings />}
          </div>
        )}
      </Tabs>
    </div>
  );
}
