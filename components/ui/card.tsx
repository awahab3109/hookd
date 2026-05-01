import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function Card({ children, className, style }: CardProps) {
  return (
    <div
      className={cn('bg-[#0f4535] border border-[rgba(46,158,107,.18)] rounded-[10px] p-4 mb-3 last:mb-0', className)}
      style={style}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return (
    <div className={cn('flex items-center justify-between mb-3', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: CardProps) {
  return <div className={cn('text-[13px] font-semibold', className)}>{children}</div>;
}

export function SectionRow({ children, className }: CardProps) {
  return (
    <div className={cn('flex items-center justify-between py-[10px] border-b border-[rgba(46,158,107,.18)] last:border-0', className)}>
      {children}
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('h-1 bg-[rgba(122,148,136,.18)] rounded-[2px] overflow-hidden mb-[6px]', className)}>
      <div className="h-full bg-[#2E9E6B] rounded-[2px]" style={{ width: `${value}%` }} />
    </div>
  );
}
