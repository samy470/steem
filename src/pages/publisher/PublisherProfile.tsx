import { BarChart3, Users, Package, TrendingUp, DollarSign, Globe, ArrowUpRight, Search, Filter, MoreHorizontal, Plus, LayoutDashboard, Store } from 'lucide-react';

const METRICS = [
  { label: 'Total Revenue', value: '450k DA', trend: '+12%', icon: DollarSign, color: '#5ba32b' },
  { label: 'Active Players', value: '8.2k', trend: '+5.4k', icon: Users, color: '#1a73e8' },
  { label: 'Refund Rate', value: '1.2%', trend: '-0.3%', icon: TrendingUp, color: '#f5c518' },
  { label: 'Global Rank', value: '#124', trend: 'Top 5%', icon: Globe, color: '#5c6bc0' },
];

const TOP_GAMES = [
  { title: 'Cyberpunk 2077', sales: '242k', revenue: '142k DA', rating: 4.9 },
  { title: 'Hades II', sales: '188k', revenue: '94k DA', rating: 4.7 },
  { title: 'Starfield', sales: '92k', revenue: '62k DA', rating: 4.4 },
];

const REGIONS = [
  { region: 'North America', pct: 45, color: '#1a73e8' },
  { region: 'Europe', pct: 30, color: '#5c6bc0' },
  { region: 'Asia Pacific', pct: 15, color: '#5ba32b' },
  { region: 'Rest of World', pct: 10, color: '#f5c518' },
];

export default function PublisherProfile({username}: {username: string}) {
  return (
    <div className="min-h-screen bg-transparent px-8 pb-20 pt-24 text-white">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="flex items-center gap-8">
            <div className="group flex h-24 w-24 items-center justify-center rounded-sm border border-white/10 bg-white/5 p-4 transition-all hover:border-[#5c6bc0]">
              <Store size={48} className="text-white/20 transition-all group-hover:text-[#5c6bc0]" />
            </div>
            <div>
              <div className="mb-2 flex items-center gap-3">
                <div className="h-6 w-1.5 rounded-full bg-[#5c6bc0]" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#5c6bc0]">Registered Studio — DX-92</p>
              </div>
              <h1 className="text-5xl font-black uppercase italic leading-none tracking-tighter text-white">{username || 'PHOENIX_STUDIOS'}</h1>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-white/40">Verified Distribution Partner</p>
            </div>
          </div>

          <button className="flex items-center gap-3 rounded-sm bg-[#5c6bc0] px-8 py-4 text-[11px] font-black uppercase tracking-widest text-white shadow-[0_0_30px_rgba(92,107,192,0.15)] transition-all hover:bg-[#5c6bc0]/90">
            <Plus size={16} strokeWidth={3} /> Submit New Configuration
          </button>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {METRICS.map(({ label, value, trend, icon: Icon, color }) => (
            <div key={label} className="group relative rounded-sm border border-white/10 bg-white/[0.03] p-8 transition-all hover:border-[#5c6bc0]/30">
              <div className="absolute right-6 top-4 flex items-center gap-1 text-[9px] font-black text-white/20 transition-all group-hover:text-white">
                {trend} <ArrowUpRight size={10} />
              </div>
              <Icon size={20} style={{ color }} className="mb-6 opacity-40 transition-all group-hover:opacity-100" />
              <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-white/30">{label}</p>
              <p className="text-2xl font-black italic">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
          <section className="space-y-8">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <BarChart3 size={20} className="text-[#5c6bc0]" />
                <h2 className="text-xl font-black uppercase italic tracking-widest text-white">Inventory Performance</h2>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
                  <input type="text" placeholder="Filter games..." className="w-48 rounded-sm border border-white/10 bg-white/5 py-2 pl-9 pr-4 text-xs font-bold outline-none focus:border-[#5c6bc0]/50" />
                </div>
                <button className="rounded-sm border border-white/10 bg-white/5 p-2 text-white/40 transition-all hover:text-white"><Filter size={16} /></button>
              </div>
            </div>

            <div className="space-y-4">
              {TOP_GAMES.map((game) => (
                <div key={game.title} className="group flex cursor-pointer items-center justify-between rounded-sm border border-white/10 bg-white/[0.02] p-6 transition-all hover:bg-white/[0.05]">
                  <div className="flex items-center gap-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/10 bg-black/40 text-white/20 transition-all group-hover:text-[#5c6bc0]">
                      <Package size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-sm font-black uppercase italic tracking-tighter text-white">{game.title}</h3>
                      <p className="mt-0.5 text-xs font-bold uppercase tracking-widest text-white/30">Rating: {game.rating} ★</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-12 text-right">
                    <div>
                      <p className="mb-1 text-[9px] font-black uppercase tracking-widest text-white/20">Downloads</p>
                      <p className="text-sm font-black italic text-white">{game.sales}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-[9px] font-black uppercase tracking-widest text-white/20">Revenue</p>
                      <p className="text-sm font-black italic text-[#5ba32b]">{game.revenue}</p>
                    </div>
                    <button className="text-white/20 transition-all hover:text-white"><MoreHorizontal size={20} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-8">
            <div className="rounded-sm border border-white/10 bg-white/[0.03] p-8">
              <h3 className="mb-8 text-[11px] font-black uppercase italic tracking-widest text-[#5c6bc0]">Audience Distribution</h3>
              <div className="space-y-8">
                {REGIONS.map(({ region, pct, color }) => (
                  <div key={region} className="space-y-3">
                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest">
                      <span>{region}</span>
                      <span className="text-white/40">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/40">
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-[#5c6bc0]/20 bg-[#5c6bc0]/10 p-8">
              <div className="mb-4 flex items-start gap-4">
                <LayoutDashboard size={20} className="text-[#5c6bc0]" />
                <p className="mt-1 text-[9px] font-black uppercase tracking-[0.3em] text-[#5c6bc0]">Publisher Memo</p>
              </div>
              <p className="text-[11px] font-medium italic leading-relaxed text-white/60">"Storefront algorithm update 7.2 favors high engagement metrics this week. Consider a 15% discount strategy for underperforming legacy titles."</p>
            </div>
          </aside>
        </div>
      </div>
      <div className="pointer-events-none fixed bottom-0 right-0 -z-10 h-[50vh] w-[50vw] translate-x-1/4 translate-y-1/4 bg-[#5c6bc0]/5 blur-[120px]" />
    </div>
  );
}