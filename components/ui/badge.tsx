import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center text-[10px] font-bold px-[7px] py-[2px] rounded-full', className)}>
      {children}
    </span>
  );
}

export function GoldBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(240,165,0,.15)] text-[#F0A500] border border-[rgba(240,165,0,.25)]">{children}</Badge>;
}
export function GreenBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(46,158,107,.12)] text-[#2E9E6B] border border-[rgba(46,158,107,.25)]">{children}</Badge>;
}
export function TealBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)]">{children}</Badge>;
}
export function StoneBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(122,148,136,.1)] text-[#7A9488] border border-[rgba(122,148,136,.2)]">{children}</Badge>;
}
export function RedBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(224,82,82,.12)] text-[#e05252] border border-[rgba(224,82,82,.25)]">{children}</Badge>;
}
export function OrangeBadge({ children }: BadgeProps) {
  return <Badge className="bg-[rgba(255,87,0,.1)] text-[#ff5700] border border-[rgba(255,87,0,.2)]">{children}</Badge>;
}

export function NavBadge({ children, variant = 'gold' }: { children: React.ReactNode; variant?: 'gold' | 'green' | 'red' }) {
  const styles = {
    gold: 'bg-[#F0A500] text-[#0A3D2E]',
    green: 'bg-[#2E9E6B] text-white',
    red: 'bg-[#e05252] text-white',
  };
  return (
    <span className={cn('ml-auto text-[10px] font-bold px-[6px] py-[1px] rounded-full min-w-[18px] text-center', styles[variant])}>
      {children}
    </span>
  );
}

const CH_STYLES: Record<string, string> = {
  X: 'bg-[rgba(239,247,242,.08)] text-[#EFF7F2] border border-[rgba(239,247,242,.25)]',
  LI: 'bg-[rgba(46,158,107,.1)] text-[#2E9E6B] border border-[rgba(46,158,107,.2)]',
  TG: 'bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)]',
  Reddit: 'bg-[rgba(255,87,0,.12)] text-[#ff5700] border border-[rgba(255,87,0,.25)]',
  R: 'bg-[rgba(255,87,0,.12)] text-[#ff5700] border border-[rgba(255,87,0,.25)]',
  Jobs: 'bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)]',
  G2: 'bg-[rgba(240,165,0,.15)] text-[#F0A500] border border-[rgba(240,165,0,.25)]',
};

export function ChannelBadge({ channel }: { channel: string }) {
  const label = channel === 'Reddit' ? 'R' : channel;
  const style = CH_STYLES[channel] || CH_STYLES.X;
  return (
    <span className={cn('text-[10px] font-bold px-[6px] py-[1px] rounded-[4px]', style)}>
      {label}
    </span>
  );
}

export function IntentBadge({ level, both }: { level: number; both: boolean }) {
  if (both) return <span className="inline-flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-bold bg-[rgba(224,82,82,.15)] text-[#e05252] border border-[rgba(224,82,82,.3)] whitespace-nowrap">🔥 Both signals</span>;
  if (level === 1) return <span className="inline-flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-bold bg-[rgba(224,82,82,.15)] text-[#e05252] border border-[rgba(224,82,82,.3)] whitespace-nowrap">🔴 Strong intent</span>;
  if (level === 2) return <span className="inline-flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-bold bg-[rgba(240,165,0,.15)] text-[#F0A500] border border-[rgba(240,165,0,.3)] whitespace-nowrap">🟡 Moderate</span>;
  return <span className="inline-flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-bold bg-[rgba(74,173,184,.12)] text-[#4AADB8] border border-[rgba(74,173,184,.25)] whitespace-nowrap">🔵 Content</span>;
}

export function StatusBadge({ status }: { status: string }) {
  if (status === 'Hot') return <GoldBadge>🔥 Hot</GoldBadge>;
  if (status === 'Warm') return <GreenBadge>🟡 Warm</GreenBadge>;
  if (status === 'Active') return <GreenBadge>Active</GreenBadge>;
  if (status === 'Paused') return <StoneBadge>Paused</StoneBadge>;
  if (status === 'Scheduled') return <TealBadge>Scheduled</TealBadge>;
  if (status === 'Draft') return <StoneBadge>Draft</StoneBadge>;
  if (status === 'Published') return <GreenBadge>Published</GreenBadge>;
  if (status === 'Approved') return <GreenBadge>Approved</GreenBadge>;
  return <StoneBadge>{status}</StoneBadge>;
}

export function ScoreRing({ score }: { score: number }) {
  const cls = score >= 9 ? 'bg-[rgba(240,165,0,.15)] text-[#F0A500] border-2 border-[rgba(240,165,0,.4)]'
    : score >= 8 ? 'bg-[rgba(46,158,107,.15)] text-[#2E9E6B] border-2 border-[rgba(46,158,107,.4)]'
    : score >= 7 ? 'bg-[rgba(46,158,107,.1)] text-[#2E9E6B] border-2 border-[rgba(46,158,107,.3)]'
    : 'bg-[rgba(122,148,136,.1)] text-[#7A9488] border-2 border-[rgba(122,148,136,.25)]';
  return (
    <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0', cls)}>
      {score}
    </div>
  );
}

export function ScanDot() {
  return <div className="w-2 h-2 rounded-full bg-[#2E9E6B] pulse-dot flex-shrink-0" />;
}
