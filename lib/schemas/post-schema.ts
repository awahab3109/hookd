import { z } from 'zod';

export const postSchema = z.object({
  body: z.string().min(10, 'Write at least 10 characters'),
  campaignId: z.string().optional(),
  channelX: z.boolean(),
  channelTG: z.boolean(),
  channelLI: z.boolean(),
  channelReddit: z.boolean(),
}).refine((d) => d.channelX || d.channelTG || d.channelLI || d.channelReddit, {
  message: 'Select at least one channel',
  path: ['channelX'],
});

export type PostFormData = z.infer<typeof postSchema>;

export const postDefaults: PostFormData = {
  body: '',
  campaignId: '',
  channelX: true,
  channelTG: false,
  channelLI: false,
  channelReddit: false,
};
