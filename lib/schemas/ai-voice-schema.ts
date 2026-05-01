import { z } from 'zod';

export const aiVoiceSchema = z.object({
  yourName: z.string().min(1, 'Required'),
  companyName: z.string().min(1, 'Required'),
  writingTone: z.enum(['direct', 'formal', 'casual', 'bold']),
  openerLength: z.enum(['ultra-short', 'short', 'medium']),
  defaultCta: z.enum(['calendly', 'reply', 'video', 'trial', 'custom']),
  calendlyLink: z.string().url('Enter a valid URL').or(z.literal('')),
  refSignal: z.boolean(),
  refCompany: z.boolean(),
  refRole: z.boolean(),
  refPain: z.boolean(),
  hookStyle: z.enum(['contrarian', 'educational', 'data-driven', 'story', 'list']),
  audienceKnowledge: z.enum(['beginner', 'intermediate', 'expert']),
  topicsToAvoid: z.string().optional(),
  alwaysMention: z.string().optional(),
  language: z.enum(['en-us', 'en-gb', 'de', 'fr']),
});

export type AiVoiceFormData = z.infer<typeof aiVoiceSchema>;

export const aiVoiceDefaults: AiVoiceFormData = {
  yourName: 'Shant',
  companyName: 'VibeFunnel',
  writingTone: 'direct',
  openerLength: 'short',
  defaultCta: 'calendly',
  calendlyLink: 'https://calendly.com/vibefunnel/demo',
  refSignal: true,
  refCompany: true,
  refRole: false,
  refPain: true,
  hookStyle: 'contrarian',
  audienceKnowledge: 'intermediate',
  topicsToAvoid: '',
  alwaysMention: '',
  language: 'en-us',
};
