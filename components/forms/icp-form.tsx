'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { icpSchema, type IcpFormData, icpDefaults } from '@/lib/schemas/icp-schema';
import { Card, CardTitle, ProgressBar } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FormField, Input } from '@/components/ui/form-field';
import { useToast } from '@/lib/hooks/use-toast';
import { useState } from 'react';

const SCORE_WEIGHTS = [
  { label: 'Intent signal strength', value: 35 },
  { label: 'ICP role match', value: 25 },
  { label: 'Company stage match', value: 20 },
  { label: 'Content engagement', value: 12 },
  { label: 'Competitor overlap', value: 8 },
];

export function IcpForm() {
  const { toast } = useToast();
  const { register, handleSubmit, control, watch, formState: { errors } } = useForm<IcpFormData>({
    resolver: zodResolver(icpSchema),
    defaultValues: icpDefaults,
  });

  const minScore = watch('minScore') ?? 75;

  function onSubmit(data: IcpFormData) {
    console.log('ICP data:', data);
    toast('✓ ICP saved — re-scoring 341 leads...');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-2 gap-3">
        {/* ICP card */}
        <Card>
          <CardTitle className="mb-[14px]">Ideal Customer Profile</CardTitle>

          <FormField label="Target roles" hint="comma separated" error={errors.targetRoles?.message}>
            <Input {...register('targetRoles')} error={!!errors.targetRoles} />
          </FormField>

          <FormField label="Company stage">
            <div className="flex flex-col gap-[5px] mt-1">
              {[
                { key: 'stageBootstrapped', label: 'Bootstrapped / Pre-seed' },
                { key: 'stageSeed', label: 'Seed – Series A' },
                { key: 'stageSeriesA', label: 'Series A – Series C' },
                { key: 'stageSeriesD', label: 'Series D+ / Public' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-[7px] cursor-pointer text-[12px]">
                  <input type="checkbox" {...register(key as keyof IcpFormData)} />
                  {label}
                </label>
              ))}
            </div>
          </FormField>

          <FormField label="Company size (employees)" error={errors.companySizeMax?.message}>
            <div className="flex gap-2 items-center">
              <Input {...register('companySizeMin', { valueAsNumber: true })} type="number" placeholder="Min" className="w-[80px] flex-shrink-0" error={!!errors.companySizeMin} />
              <span className="text-[#7A9488]">to</span>
              <Input {...register('companySizeMax', { valueAsNumber: true })} type="number" placeholder="Max" className="w-[80px] flex-shrink-0" error={!!errors.companySizeMax} />
            </div>
          </FormField>

          <FormField label="Industries to target" error={errors.industries?.message}>
            <Input {...register('industries')} error={!!errors.industries} />
          </FormField>

          <FormField label="Competitors to monitor" error={errors.competitors?.message}>
            <Input {...register('competitors')} error={!!errors.competitors} />
          </FormField>

          <FormField label="Disqualifiers" hint="auto-dismiss these leads" error={errors.disqualifiers?.message}>
            <Input {...register('disqualifiers')} error={!!errors.disqualifiers} />
          </FormField>

          <Button type="submit" size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]">
            Save ICP & re-score
          </Button>
        </Card>

        {/* Scoring weights */}
        <Card>
          <CardTitle className="mb-[14px]">Scoring weights</CardTitle>
          <div className="text-[11px] text-[#7A9488] mb-3">
            Adjust how much each signal type contributes to the combined score. Totals are normalised automatically.
          </div>

          <div className="space-y-[12px]">
            {SCORE_WEIGHTS.map((w) => (
              <div key={w.label}>
                <div className="flex justify-between text-[12px] mb-[4px]">
                  <span className="text-[#B8CEC5]">{w.label}</span>
                  <span className="font-semibold text-[#EFF7F2]">{w.value}%</span>
                </div>
                <ProgressBar value={w.value * 2} />
              </div>
            ))}
          </div>

          <div className="mt-3 p-[9px] rounded-[7px] text-[11px] text-[#7A9488]"
            style={{ background: 'rgba(240,165,0,.05)', border: '1px solid rgba(240,165,0,.15)' }}>
            ⚡ <strong className="text-[#B8CEC5]">Both-signal boost:</strong> when a lead shows intent AND content engagement, their score is multiplied by&nbsp;<strong className="text-[#F0A500]">1.2×</strong>. This is fixed and not adjustable.
          </div>

          <FormField label="Minimum score to qualify" className="mt-3">
            <Controller
              name="minScore"
              control={control}
              render={({ field }) => (
                <div className="flex items-center gap-[10px]">
                  <input
                    type="range"
                    min={50}
                    max={95}
                    value={field.value}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    className="flex-1"
                    style={{ accentColor: '#F0A500' }}
                  />
                  <span className="text-[13px] font-bold text-[#F0A500] w-[36px]">{minScore}%</span>
                </div>
              )}
            />
          </FormField>

          <Button type="button" variant="outline" size="sm"
            className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
            onClick={() => toast('✓ Scoring weights saved')}>
            Save weights
          </Button>
        </Card>
      </div>
    </form>
  );
}
