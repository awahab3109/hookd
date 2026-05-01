'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useToast } from '@/lib/hooks/use-toast';
import { cn } from '@/lib/utils';

const NAV = [
  {
    section: 'Overview',
    items: [
      { path: '/', label: 'Dashboard', badge: null, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
    ],
  },
  {
    section: 'Pipeline',
    items: [
      { path: '/cast', label: 'Cast', badge: '4', badgeColor: 'green', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path d="M12 19V5M5 12l7-7 7 7"/></svg> },
      { path: '/signals', label: 'Signals', badge: '23', badgeColor: 'green', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg> },
      { path: '/leads', label: 'Leads', badge: '13', badgeColor: 'red', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg> },
      { path: '/qualify', label: 'Qualify', badge: '5', badgeColor: 'gold', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path d="M12 3l9 18H3z"/></svg> },
      { path: '/reach', label: 'Reach', badge: '7', badgeColor: 'gold', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
    ],
  },
  {
    section: 'System',
    items: [
      { path: '/analytics', label: 'Analytics', badge: null, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><path d="M2 20V14M8 20V8M14 20V12M20 20V4"/></svg> },
      { path: '/settings', label: 'Settings', badge: null, icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2"/></svg> },
    ],
  },
];

const BADGE_COLORS: Record<string, string> = {
  gold: 'bg-[#F0A500] text-[#0A3D2E]',
  green: 'bg-[#2E9E6B] text-white',
  red: 'bg-[#e05252] text-white',
};

export function Sidebar() {
  const pathname = usePathname();
  const { toast } = useToast();

  function isActive(path: string) {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  }

  return (
    <aside
      className="flex-shrink-0 flex flex-col h-screen"
      style={{ width: 220, background: '#0A3D2E', borderRight: '1px solid rgba(46,158,107,.18)' }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-[10px] px-4 py-4 cursor-pointer no-underline" style={{ borderBottom: '1px solid rgba(46,158,107,.18)' }}>
        <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-[8px]" style={{ background: '#0d4a36', border: '1.5px solid #F0A500' }}>
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
            <circle cx="10" cy="10" r="5" fill="#F0A500"/>
            <line x1="6" y1="26" x2="26" y2="16" stroke="#EFF7F2" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M26 16 Q30 21 25 26 Q20 30 14 26" stroke="#EFF7F2" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="text-[17px] font-bold tracking-[-0.5px] text-[#EFF7F2]">h<span className="text-[#F0A500]">●</span>okd</div>
          <span className="text-[9px] text-[#7A9488] italic block mt-[1px]">cast · bite · qualify · reach</span>
        </div>
      </Link>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV.map((group) => (
          <div key={group.section}>
            <div className="px-4 pt-[10px] pb-[3px] text-[10px] uppercase tracking-[.08em] text-[#7A9488] font-medium">
              {group.section}
            </div>
            {group.items.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={cn(
                    'flex items-center gap-[9px] py-[7px] mx-[6px] rounded-[7px] cursor-pointer text-[13px] transition-all no-underline',
                    active
                      ? 'bg-[#1B6B45] text-[#EFF7F2] border-l-2 border-[#F0A500] rounded-l-none pl-[10px] pr-3'
                      : 'text-[#B8CEC5] px-3 hover:bg-[rgba(46,158,107,.1)] hover:text-[#EFF7F2]'
                  )}
                >
                  <span style={{ stroke: active ? '#F0A500' : '#7A9488' }}>{item.icon}</span>
                  {item.label}
                  {item.badge && (
                    <span className={cn('ml-auto text-[10px] font-bold px-[6px] py-[1px] rounded-full min-w-[18px] text-center', BADGE_COLORS[item.badgeColor ?? 'gold'])}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-[10px]" style={{ borderTop: '1px solid rgba(46,158,107,.18)' }}>
        <div
          onClick={() => toast('Invite link: hookd.com/ref/shantk2026')}
          className="flex items-center gap-2 p-[8px] mb-[6px] cursor-pointer rounded-[8px] transition-all"
          style={{ background: 'rgba(46,158,107,.08)', border: '1px solid rgba(46,158,107,.22)' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(46,158,107,.15)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(46,158,107,.08)'; }}
        >
          <div className="w-7 h-7 flex items-center justify-center flex-shrink-0 rounded-[6px] text-[14px]" style={{ background: 'rgba(46,158,107,.18)' }}>🎁</div>
          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[#2E9E6B] leading-[1.2]">Invite a friend</div>
            <div className="text-[10px] text-[#7A9488] leading-[1.3]">Get 1 month free per signup</div>
          </div>
          <span className="ml-auto text-[10px] text-[#7A9488]">→</span>
        </div>
        <div className="flex items-center gap-2 p-[7px] rounded-[7px] cursor-pointer hover:bg-[#0f4535] transition-all">
          <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-semibold text-[#F0A500]" style={{ background: 'rgba(240,165,0,.2)', border: '1.5px solid rgba(240,165,0,.3)' }}>SK</div>
          <div>
            <div className="text-[12px] font-medium text-[#EFF7F2]">Shant K.</div>
            <div className="text-[10px] text-[#7A9488]">Standard · 756 credits</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
