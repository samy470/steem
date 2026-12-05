import { Users, Gamepad2, Banknote, ShieldCheck, Activity, Server, type LucideIcon } from 'lucide-react';

type StatCardProps = { title: string; value: string; sub: string; icon: LucideIcon; color: string };

const StatCard = ({ title, value, sub, icon: Icon, color }: StatCardProps) => (
  <div className="group relative overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d] p-6 transition-all hover:border-[#66c0f4]">
    <div className="relative z-10">
      <div className="mb-4 flex items-start justify-between">
        <p className="text-[10px] font-black uppercase tracking-widest text-[#8f98a0]">{title}</p>
        <Icon size={20} className={color} />
      </div>
      <h3 className="mb-1 text-3xl font-black tracking-tighter text-white">{value}</h3>
      <p className="text-[10px] font-bold text-[#5ba32b]">{sub}</p>
    </div>
    <div className={`absolute -bottom-4 -right-4 opacity-[0.03] transition-opacity group-hover:opacity-[0.06] ${color}`}>
      <Icon size={120} />
    </div>
  </div>
);

const STATS: StatCardProps[] = [
  { title: 'Active Users', value: '12,842', sub: '+12% from last week', icon: Users, color: 'text-blue-500' },
  { title: 'Live Games', value: '482', sub: '14 Pending review', icon: Gamepad2, color: 'text-[#66c0f4]' },
  { title: 'Total Revenue', value: '2.4M DA', sub: '+4.2% since yesterday', icon: Banknote, color: 'text-[#5ba32b]' },
  { title: 'Server Load', value: '42%', sub: 'Operating at optimal levels', icon: Server, color: 'text-amber-500' },
];

export default function Overview() {
  return (
    <div className="space-y-10">
      <header className="flex flex-col gap-2">
        <h2 className="text-xs font-black uppercase tracking-[0.3em] text-[#66c0f4]">System Overview</h2>
        <h1 className="text-4xl font-black uppercase italic tracking-tighter text-white">Platform <span className="text-[#66c0f4]">Pulse</span></h1>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => <StatCard key={s.title} {...s} />)}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black uppercase tracking-widest text-white">Recent Activity</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-[#66c0f4] hover:underline">View All Logs</button>
          </div>
          <div className="overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d]">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="flex items-center justify-between border-b border-[#2a3f55]/50 p-4 transition-colors hover:bg-[#1b2838]/50">
                <div className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#1b2838]">
                    <Activity size={14} className="text-[#66c0f4]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">New game submission: "Void Walker"</p>
                    <p className="text-[10px] uppercase text-[#8f98a0]">Mar 1, 2026 - 14:23</p>
                  </div>
                </div>
                <span className="rounded-sm border border-[#66c0f4]/20 bg-[#66c0f4]/10 px-2 py-0.5 text-[9px] font-black uppercase text-[#66c0f4]">Pending</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-white">Global Settings</h3>
          <div className="space-y-4 rounded-sm border border-[#2a3f55] bg-[#1b2838] p-6">
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-wider text-[#8f98a0]">Maintenance Mode</p>
              <div className="flex items-center justify-between rounded-sm border border-[#2a3f55] bg-[#0e141b] p-3">
                <span className="text-xs font-bold text-red-500">OFFLINE</span>
                <div className="relative h-5 w-10 cursor-pointer rounded-full bg-[#2a3f55]">
                  <div className="absolute left-1 top-1 h-3 w-3 rounded-full bg-[#8f98a0]" />
                </div>
              </div>
            </div>
            <div className="space-y-2 pt-4">
              <button className="w-full rounded-sm bg-[#66c0f4] py-3 text-[10px] font-black uppercase tracking-widest text-[#0e141b] transition-all hover:bg-[#1999ff]">Update Global Pricing</button>
              <button className="w-full rounded-sm border border-[#2a3f55] bg-[#1b2838] py-3 text-[10px] font-black uppercase tracking-widest text-[#c7d5e0] transition-all hover:bg-[#16202d]">Database Backup</button>
            </div>
          </div>

          <div className="rounded-sm border border-red-500/20 bg-red-500/10 p-6">
            <div className="mb-2 flex items-center gap-2">
              <ShieldCheck size={16} className="text-red-500" />
              <p className="text-[10px] font-black uppercase tracking-widest text-red-500">Security Alert</p>
            </div>
            <p className="text-xs text-[#c7d5e0]">3 Failed login attempts on root account detected. Integrity check recommended.</p>
          </div>
        </div>
      </div>
    </div>
  );
}