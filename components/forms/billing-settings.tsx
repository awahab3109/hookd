'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { referralSchema, type ReferralFormData } from '@/lib/schemas/referral-schema';
import { Card, CardHeader, CardTitle, ProgressBar } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal, ModalActions } from '@/components/ui/modal';
import { FormField, Input } from '@/components/ui/form-field';
import { BILLING_HISTORY } from '@/lib/data/hookd';
import { useToast } from '@/lib/hooks/use-toast';

export function BillingSettings() {
  const { toast } = useToast();
  const [referOpen, setReferOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ReferralFormData>({
    resolver: zodResolver(referralSchema),
  });

  function onReferSubmit(data: ReferralFormData) {
    console.log('Referral:', data);
    toast(`✓ Invite sent to ${data.email}`);
    setReferOpen(false);
    reset();
  }

  return (
    <div>
      {/* Founders Pass banner */}
      <div className="rounded-[12px] px-[20px] py-[16px] mb-[14px] relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,rgba(240,165,0,.12),rgba(139,92,246,.06))', border: '1.5px solid #F0A500' }}>
        <div className="flex items-start gap-[14px] flex-wrap">
          <div className="flex-1 min-w-[180px]">
            <div className="flex items-center gap-2 mb-[6px]">
              <span className="text-[18px]">🎖️</span>
              <span className="text-[15px] font-bold">Founders Pass</span>
              <span className="text-[10px] font-bold px-[7px] py-[2px] rounded-full" style={{ background: 'rgba(240,165,0,.15)', color: '#F0A500', border: '1px solid rgba(240,165,0,.25)' }}>Active</span>
            </div>
            <div className="text-[12px] text-[#B8CEC5] leading-[1.6] mb-[10px]">
              Lifetime pricing locked in. <strong className="text-[#F0A500]">BYOAI</strong> — bring your own AI key. Keep your rate by making <strong className="text-[#F0A500]">at least 1 successful referral per year.</strong>
            </div>
            <div className="flex items-start gap-[7px] p-[8px] rounded-[7px] text-[11px] text-[#B8CEC5] mb-[10px]"
              style={{ background: 'rgba(74,173,184,.07)', border: '1px solid rgba(74,173,184,.2)' }}>
              <span className="text-[14px] flex-shrink-0">🔑</span>
              <span><strong className="text-[#4AADB8]">BYOAI — Bring Your Own AI.</strong> Connect your own OpenAI, Anthropic or any other API key in Settings to power Cast hooks and Reach openers.</span>
            </div>
            <div className="p-[9px] rounded-[8px] text-[12px]"
              style={{ background: 'rgba(240,165,0,.08)', border: '1px solid rgba(240,165,0,.2)' }}>
              <div className="font-bold text-[#F0A500] mb-[6px]">2026 referral requirement</div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-[5px]">
                  <div className="w-4 h-4 rounded-full bg-[#2E9E6B] flex items-center justify-center text-[8px] font-bold text-white flex-shrink-0">✓</div>
                  <span className="text-[#B8CEC5] text-[11px]">1 referral made</span>
                </div>
                <span className="text-[10px] font-bold px-[7px] py-[2px] rounded-full" style={{ background: 'rgba(46,158,107,.12)', color: '#2E9E6B', border: '1px solid rgba(46,158,107,.25)' }}>✓ Met for 2026</span>
                <span className="text-[10px] text-[#7A9488]">Next check: Jan 1, 2027</span>
              </div>
            </div>
          </div>
          <div className="text-right flex-shrink-0 pt-1">
            <div className="text-[24px] font-extrabold text-[#F0A500]">€5<span className="text-[12px] font-normal text-[#7A9488]">/mo</span></div>
            <div className="text-[10px] text-[#7A9488] mt-[2px]">Founders rate · BYOAI · locked</div>
            <div className="text-[10px] text-[#7A9488] line-through">€79/mo standard</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-[14px]">
        {/* Current plan */}
        <Card>
          <CardTitle className="mb-[14px]">Current plan</CardTitle>
          <div className="p-[12px] rounded-[9px] mb-[14px]" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
            <div className="text-[14px] font-bold mb-[3px]">Standard <span className="font-normal text-[11px] text-[#7A9488]">+ Founders Pass discount</span></div>
            <div className="text-[12px] text-[#B8CEC5] mb-[4px]">1 seat · 1,000 credits/month · All sources · Unlimited Reach · <span className="text-[#F0A500] font-semibold">BYOAI</span></div>
            <div className="text-[13px] font-bold text-[#F0A500]">€5/month · Renews May 15, 2026</div>
          </div>
          <div className="text-[12px] mb-[6px] text-[#B8CEC5]">Credit usage this month</div>
          <ProgressBar value={24} />
          <div className="flex justify-between text-[11px] text-[#7A9488] mb-3">
            <span>244 used</span><span>1,000 total</span>
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]"
              onClick={() => toast('Opening upgrade...')}>Upgrade plan</Button>
            <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
              onClick={() => toast('Adding credits...')}>Buy credit pack</Button>
          </div>
        </Card>

        {/* Credit history */}
        <Card>
          <CardTitle className="mb-[14px]">Credit history</CardTitle>
          <div className="space-y-0">
            {BILLING_HISTORY.map((h) => (
              <div key={h.date} className="flex items-center gap-2 py-[8px] text-[12px]" style={{ borderBottom: '1px solid rgba(46,158,107,.18)' }}>
                <div className="flex-1">
                  <div className="text-[#B8CEC5]">{h.desc}</div>
                  <div className="text-[10px] text-[#7A9488]">{h.date}</div>
                </div>
                <span className="text-[#EFF7F2] font-semibold">{h.amount}</span>
                <span className="text-[#2E9E6B] font-semibold">{h.credits}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Referral program */}
      <Card className="mb-3" style={{ borderColor: 'rgba(46,158,107,.3)' }}>
        <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
          <div>
            <CardTitle>Refer a friend — earn free months</CardTitle>
            <div className="text-[12px] text-[#7A9488] mt-[3px]">
              For every friend who signs up and stays active for 30 days, you <strong className="text-[#2E9E6B]">both get 1 month free.</strong> No cap on referrals.
            </div>
          </div>
          <Button size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]" onClick={() => setReferOpen(true)}>
            📤 Invite a friend
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-4">
          {[{ val: '1', label: 'Signed up', color: '#2E9E6B' }, { val: '1', label: 'Free months earned', color: '#F0A500' }, { val: '2', label: 'Pending', color: '#B8CEC5' }, { val: '€5', label: 'Saved so far', color: '#F0A500' }].map((s) => (
            <div key={s.label} className="text-center p-[10px] rounded-[8px]" style={{ background: s.color === '#F0A500' ? 'rgba(240,165,0,.08)' : '#164d3b', border: s.color === '#F0A500' ? '1px solid rgba(240,165,0,.25)' : '1px solid rgba(46,158,107,.18)' }}>
              <div className="text-[20px] font-extrabold" style={{ color: s.color }}>{s.val}</div>
              <div className="text-[10px] text-[#7A9488] mt-[2px]">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-[14px]">
          <label className="block text-[11px] font-semibold text-[#7A9488] uppercase tracking-[.06em] mb-[6px]">Your referral link</label>
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-2 rounded-[7px] text-[12px] text-[#B8CEC5] font-mono" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              hookd.com/ref/shantk2026
            </div>
            <Button variant="outline" size="sm" className="text-[#2E9E6B] border-[rgba(46,158,107,.3)] bg-transparent"
              onClick={() => toast('✓ Link copied!')}>Copy</Button>
            <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
              onClick={() => setReferOpen(true)}>Invite</Button>
          </div>
          <div className="text-[11px] text-[#7A9488] mt-[5px]">Your friend gets 1 month free on signup. You earn 1 month free after they're active for 30 days.</div>
        </div>
      </Card>

      {/* Danger zone */}
      <Card style={{ borderColor: 'rgba(224,82,82,.25)' }}>
        <CardTitle className="mb-[14px] text-[#e05252]">Danger zone</CardTitle>
        {[
          { label: 'Reset ICP & re-score', desc: 'Re-run ICP scoring on all leads with current settings', action: 'Re-score', variant: 'outline' as const },
          { label: 'Clear all dismissed leads', desc: 'Permanently delete dismissed leads', action: 'Clear', variant: 'destructive' as const },
          { label: 'Delete account', desc: 'Permanently delete account and all data', action: 'Delete account', variant: 'destructive' as const },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between py-[10px]" style={{ borderBottom: '1px solid rgba(46,158,107,.18)' }}>
            <div>
              <div className="text-[13px] font-medium">{item.label}</div>
              <div className="text-[11px] text-[#7A9488]">{item.desc}</div>
            </div>
            <Button variant={item.variant} size="sm"
              className={item.variant === 'outline' ? 'text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent' : ''}
              onClick={() => toast(item.action === 'Delete account' ? 'Please contact support to delete your account' : `${item.action} started...`)}>
              {item.action}
            </Button>
          </div>
        ))}
      </Card>

      {/* Referral Modal with RHF + Zod */}
      <Modal open={referOpen} onClose={() => { setReferOpen(false); reset(); }} title="Invite a friend to hookd" maxWidth="480px">
        <div className="p-[12px] rounded-[9px] mb-4 text-[12px] leading-[1.6] text-[#B8CEC5]"
          style={{ background: 'rgba(46,158,107,.06)', border: '1px solid rgba(46,158,107,.2)' }}>
          🎁 <strong className="text-[#EFF7F2]">You both win.</strong> Your friend gets <strong className="text-[#2E9E6B]">1 month free</strong> when they sign up with your link. You get <strong className="text-[#2E9E6B]">1 month free</strong> when they stay active for 30 days. No cap.
        </div>

        <form onSubmit={handleSubmit(onReferSubmit)}>
          <FormField label="Send invite via email" error={errors.email?.message}>
            <div className="flex gap-2">
              <Input {...register('email')} type="email" placeholder="friend@theircompany.com" className="flex-1" error={!!errors.email} />
              <Button type="submit" size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824] flex-shrink-0">Send</Button>
            </div>
          </FormField>
        </form>

        <FormField label="Or share your link">
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-2 rounded-[7px] text-[12px] text-[#B8CEC5] font-mono" style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
              hookd.com/ref/shantk2026
            </div>
            <Button variant="outline" size="sm" className="text-[#2E9E6B] border-[rgba(46,158,107,.3)] bg-transparent"
              onClick={() => toast('✓ Copied!')}>Copy</Button>
          </div>
        </FormField>

        <div className="flex gap-2 flex-wrap mb-[14px]">
          {[['X', 'cx'], ['LinkedIn', 'cl']].map(([label, cls]) => (
            <Button key={label} variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
              onClick={() => toast(`Opening ${label} share...`)}>
              Share on {label}
            </Button>
          ))}
          <Button variant="outline" size="sm" className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent"
            onClick={() => toast('Opening WhatsApp...')}>💬 WhatsApp</Button>
        </div>

        <div className="p-[9px] rounded-[7px] text-[11px] text-[#7A9488]"
          style={{ background: '#164d3b', border: '1px solid rgba(46,158,107,.18)' }}>
          🎖️ <strong className="text-[#B8CEC5]">Founders Pass:</strong> you need 1 successful referral per calendar year to keep your locked pricing. You're good for 2026 ✓
        </div>
      </Modal>
    </div>
  );
}
