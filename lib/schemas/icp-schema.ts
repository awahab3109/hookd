import { z } from 'zod';

export const icpSchema = z.object({
  targetRoles: z.string().min(2, 'Enter at least one role'),
  companySizeMin: z.number().min(1, 'Min must be at least 1'),
  companySizeMax: z.number().max(100000, 'Max seems too high'),
  industries: z.string().min(2, 'Enter at least one industry'),
  competitors: z.string().min(2, 'Enter at least one competitor'),
  disqualifiers: z.string().optional(),
  stageBootstrapped: z.boolean().optional(),
  stageSeed: z.boolean().optional(),
  stageSeriesA: z.boolean().optional(),
  stageSeriesD: z.boolean().optional(),
  minScore: z.number().min(50).max(95),
}).refine((d) => d.companySizeMin < d.companySizeMax, {
  message: 'Min must be less than max',
  path: ['companySizeMax'],
});

export type IcpFormData = z.infer<typeof icpSchema>;

export const icpDefaults: IcpFormData = {
  targetRoles: 'Founder, Head of Growth, VP Marketing, GTM Engineer, CMO',
  companySizeMin: 5,
  companySizeMax: 500,
  industries: 'SaaS, B2B software, MarTech, SalesTech, Developer tools',
  competitors: 'Unbounce, HubSpot, Apollo, Instapage, Leadpages',
  disqualifiers: 'Agency, Freelancer, Student, Job seeker',
  stageBootstrapped: false,
  stageSeed: true,
  stageSeriesA: true,
  stageSeriesD: false,
  minScore: 75,
};
