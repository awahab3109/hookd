import { cn } from '@/lib/utils';

type ValueColor = 'gold' | 'green' | 'teal' | 'red' | 'default';

interface MetricCardProps {
  label: string;
  value: string | number;
  delta?: string;
  deltaUp?: boolean;
  color?: ValueColor;
}

const valueColors: Record<ValueColor, string> = {
  gold: 'text-[#F0A500]',
  green: 'text-[#2E9E6B]',
  teal: 'text-[#4AADB8]',
  red: 'text-[#e05252]',
  default: 'text-[#EFF7F2]',
};

export function MetricCard({ label, value, delta, deltaUp, color = 'default' }: MetricCardProps) {
  return (
    <div className="bg-[#0f4535] border border-[rgba(46,158,107,.18)] rounded-[10px] px-[15px] py-[13px]">
      <div className="text-[11px] text-[#7A9488] uppercase tracking-[.05em] mb-[5px]">{label}</div>
      <div className={cn('text-[22px] font-bold tracking-[-0.5px]', valueColors[color])}>{value}</div>
      {delta && (
        <div className={cn('text-[11px] text-[#7A9488] mt-[2px]', deltaUp && "before:content-['↑_'] before:text-[#2E9E6B]")}>
          {delta}
        </div>
      )}
    </div>
  );
}
