'use client';

import { usePathname } from 'next/navigation';
import { useToast } from '@/lib/hooks/use-toast';
import { Button } from '@/components/ui/button';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Good morning — your pipeline is active' },
  '/cast': { title: 'Cast', subtitle: 'Content strategy + scheduling' },
  '/signals': { title: 'Signals', subtitle: 'Intent monitors · Competitor scraping · Content channels' },
  '/leads': { title: 'Leads', subtitle: 'All incoming signals ranked by intent strength' },
  '/qualify': { title: 'Qualify', subtitle: 'Enrich, score and advance your pipeline' },
  '/reach': { title: 'Reach', subtitle: 'Context-aware outreach queue' },
  '/analytics': { title: 'Analytics', subtitle: 'Pipeline performance & conversion data' },
  '/settings': { title: 'Settings', subtitle: 'ICP, automation, integrations and more' },
};

export function Topbar() {
  const pathname = usePathname();
  const { toast } = useToast();
  const meta = PAGE_META[pathname] ?? { title: 'hookd', subtitle: '' };

  return (
    <div
      className="h-[50px] flex items-center px-5 gap-3 flex-shrink-0"
      style={{ background: '#0d4a36', borderBottom: '1px solid rgba(46,158,107,.18)' }}
    >
      <div>
        <div className="text-[15px] font-semibold tracking-[-0.3px] text-[#EFF7F2]">{meta.title}</div>
        <div className="text-[12px] text-[#7A9488]">{meta.subtitle}</div>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast('756 lead credits remaining')}
          className="text-[#B8CEC5] border-[rgba(46,158,107,.30)] bg-transparent hover:bg-[#164d3b]"
        >
          756 credits
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-[#F0A500] text-[#F0A500] bg-transparent hover:bg-[rgba(240,165,0,.08)]"
        >
          🎯 Setup guide
        </Button>
      </div>
    </div>
  );
}
