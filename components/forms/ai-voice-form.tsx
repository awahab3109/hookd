'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { aiVoiceSchema, type AiVoiceFormData, aiVoiceDefaults } from '@/lib/schemas/ai-voice-schema';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FormField, Input, Select } from '@/components/ui/form-field';
import { useToast } from '@/lib/hooks/use-toast';

export function AiVoiceForm() {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors } } = useForm<AiVoiceFormData>({
    resolver: zodResolver(aiVoiceSchema),
    defaultValues: aiVoiceDefaults,
  });

  function onSubmit(data: AiVoiceFormData) {
    console.log('AI voice data:', data);
    toast('✓ AI voice settings saved');
  }

  function onHookPrefsSubmit(data: AiVoiceFormData) {
    console.log('Hook prefs:', data);
    toast('✓ Hook preferences saved');
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-2 gap-3">
        {/* Outreach voice card */}
        <Card>
          <CardTitle className="mb-[14px]">Outreach voice & persona</CardTitle>

          <FormField label="Your name (shows in openers)" error={errors.yourName?.message}>
            <Input {...register('yourName')} error={!!errors.yourName} />
          </FormField>

          <FormField label="Company name" error={errors.companyName?.message}>
            <Input {...register('companyName')} error={!!errors.companyName} />
          </FormField>

          <FormField label="Writing tone">
            <Select {...register('writingTone')}>
              <option value="direct">Direct & conversational</option>
              <option value="formal">Formal & professional</option>
              <option value="casual">Casual & friendly</option>
              <option value="bold">Bold & provocative</option>
            </Select>
          </FormField>

          <FormField label="Opener length">
            <Select {...register('openerLength')}>
              <option value="ultra-short">Ultra-short (1–2 sentences)</option>
              <option value="short">Short (2–4 sentences)</option>
              <option value="medium">Medium (1 short paragraph)</option>
            </Select>
          </FormField>

          <FormField label="Always reference">
            <div className="flex flex-col gap-[5px] mt-1">
              {[
                { key: 'refSignal', label: 'The specific signal (why I\'m reaching out)' },
                { key: 'refCompany', label: 'Their company name' },
                { key: 'refRole', label: 'Their role / title' },
                { key: 'refPain', label: 'A specific pain point from your ICP' },
              ].map(({ key, label }) => (
                <label key={key} className="flex items-center gap-[7px] cursor-pointer text-[12px]">
                  <input type="checkbox" {...register(key as keyof AiVoiceFormData)} />
                  {label}
                </label>
              ))}
            </div>
          </FormField>

          <FormField label="Default CTA">
            <Select {...register('defaultCta')}>
              <option value="calendly">Book a 10-min call (Calendly link)</option>
              <option value="reply">Reply to learn more</option>
              <option value="video">Watch a 3-min demo video</option>
              <option value="trial">Start a free trial</option>
              <option value="custom">Custom CTA below</option>
            </Select>
          </FormField>

          <FormField label="Calendly link" error={errors.calendlyLink?.message}>
            <Input {...register('calendlyLink')} placeholder="https://calendly.com/..." error={!!errors.calendlyLink} />
          </FormField>

          <Button type="submit" size="sm" className="bg-[#F0A500] text-[#0A3D2E] hover:bg-[#FFB824]">
            Save & regenerate openers
          </Button>
        </Card>

        {/* Hook generation prefs */}
        <Card>
          <CardTitle className="mb-[14px]">Hook generation preferences</CardTitle>
          <div className="text-[11px] text-[#7A9488] mb-3">
            Controls how AI generates Cast hooks. Applied to all AI-generated posts.
          </div>

          <FormField label="Hook style">
            <Select {...register('hookStyle')}>
              <option value="contrarian">Contrarian / hot take</option>
              <option value="educational">Educational thread</option>
              <option value="data-driven">Data-driven / ROI</option>
              <option value="story">Story-led</option>
              <option value="list">List / framework</option>
            </Select>
          </FormField>

          <FormField label="Audience assumed knowledge">
            <Select {...register('audienceKnowledge')}>
              <option value="beginner">Beginner — explain everything</option>
              <option value="intermediate">Intermediate — SaaS-savvy audience</option>
              <option value="expert">Expert — no hand-holding</option>
            </Select>
          </FormField>

          <FormField label="Topics to avoid">
            <Input {...register('topicsToAvoid')} placeholder="e.g. pricing, fundraising, competitors by name" />
          </FormField>

          <FormField label="Always mention">
            <Input {...register('alwaysMention')} placeholder="e.g. hookd score, intent signals, zero BDR" />
          </FormField>

          <FormField label="Language / locale">
            <Select {...register('language')}>
              <option value="en-us">English (US)</option>
              <option value="en-gb">English (UK)</option>
              <option value="de">German</option>
              <option value="fr">French</option>
            </Select>
          </FormField>

          <Button type="button" variant="outline" size="sm"
            className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
            onClick={() => toast('✓ Hook preferences saved')}>
            Save preferences
          </Button>
        </Card>
      </div>
    </form>
  );
}
