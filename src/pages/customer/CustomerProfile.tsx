import { Gamepad2, Trophy, Clock, Filter, Heart, Package, History, MoreVertical, Star, Sparkles, Library, Plus, User } from 'lucide-react';

const STATS = [
  { label: 'Assets in Repository', value: '42', icon: Library, color: '#1a73e8' },
  { label: 'Achievements', value: '840', icon: Trophy, color: '#f5c518' },
  { label: 'Integration Time', value: '1.2k hrs', icon: Clock, color: '#5ba32b' },
];

const LIBRARY = [
  { title: 'God of War', hours: '45h', lastPlayed: '2h ago', rating: 5.0 },
  { title: 'Elden Ring', hours: '120h', lastPlayed: '1d ago', rating: 4.9 },
  { title: 'Red Dead Redemption 2', hours: '88h', lastPlayed: '3d ago', rating: 4.8 },
];

const SHORTCUTS = [
  { name: 'Inventory', icon: Package, count: '142 Items' },
  { name: 'Wishlist', icon: Heart, count: '12 Targets' },
  { name: 'System Logs', icon: History, count: 'Archive Ready' },
];

export default function CustomerProfile({username}: {username: string}) {
  return (
    <div className="relative min-h-screen bg-transparent px-8 pb-20 pt-24 text-white">
      <div className="container relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-12 border-b border-white/5 pb-12 md:flex-row md:items-end">
          <div className="flex items-center gap-8">
            <div className="group relative">
              <div className="flex h-28 w-28 items-center justify-center rounded-sm border border-white/20 bg-[#050608] p-1 transition-all group-hover:border-[#1a73e8]">
                <User size={48} className="text-white/20 transition-all group-hover:text-[#1a73e8]" />
              </div>
              <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-sm border-4 border-[#050608] bg-[#1a73e8] font-black italic shadow-xl">42</div>
            </div>
            <div>
              <div className="mb-2 flex items-center gap-3">
                <div className="h-6 w-1.5 rounded-full bg-[#1a73e8]" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1a73e8]">User Profile // Identity</p>
              </div>
              <h1 className="text-6xl font-black uppercase italic leading-none tracking-tighter text-white">{username || 'PLAYER_ONE'}</h1>
              <div className="mt-6 flex gap-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-white/40">
                  <Sparkles size={14} className="text-[#f5c518]" /> Featured Badge: <span className="text-white">Collector Prime</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            {STATS.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="text-right">
                <p className="mb-1 text-[9px] font-black uppercase tracking-widest text-white/20">{label}</p>
                <div className="flex items-center justify-end gap-3">
                  <Icon size={16} style={{ color }} />
                  <p className="text-2xl font-black italic text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
          <section className="space-y-8">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Gamepad2 size={24} className="text-[#1a73e8]" />
                <h2 className="text-2xl font-black uppercase italic tracking-widest text-white">REPOSITORY</h2>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 rounded-sm border border-white/10 bg-white/5 px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all hover:bg-white/10">
                  <Filter size={14} /> Sort: Recent
                </button>
                <button className="rounded-sm border border-white/10 bg-white/5 p-2 text-[#1a73e8]"><Plus size={18} /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              {LIBRARY.map((game) => (
                <div key={game.title} className="group cursor-pointer overflow-hidden rounded-sm border border-white/10 bg-white/[0.02] transition-all hover:border-[#1a73e8]/50">
                  <div className="relative flex h-40 flex-col justify-between bg-gradient-to-br from-white/5 to-transparent p-6">
                    <div className="flex items-start justify-between">
                      <div className="rounded-sm border border-white/10 bg-[#050608]/80 px-3 py-1 text-[9px] font-black uppercase tracking-widest backdrop-blur-md">v4.4.2</div>
                      <button className="text-white/20 transition-all hover:text-white"><MoreVertical size={20} /></button>
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-black uppercase italic leading-tight tracking-tighter text-white transition-all group-hover:text-[#1a73e8]">{game.title}</h3>
                      <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
                        <span>{game.hours} LOGGED</span>
                        <span className="h-1 w-1 rounded-full bg-white/20" />
                        <span className="text-[#1a73e8]">READY FOR INTEGRATION</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 bg-white/5 p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Last Access: {game.lastPlayed}</p>
                    <div className="flex items-center gap-1 text-[#f5c518]">
                      <Star size={12} fill="currentColor" />
                      <span className="text-[11px] font-black">{game.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-8">
            <div className="rounded-sm border border-white/10 bg-white/[0.03] p-8">
              <h3 className="mb-8 text-[11px] font-black uppercase italic tracking-widest text-[#1a73e8]">Access History</h3>
              <div className="space-y-6">
                {SHORTCUTS.map(({ name, icon: Icon, count }) => (
                  <div key={name} className="group flex cursor-pointer items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 bg-white/5 text-white/40 transition-all group-hover:border-[#1a73e8]/30 group-hover:text-[#1a73e8]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-black uppercase leading-none tracking-widest text-white">{name}</p>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-white/20">{count}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-sm border border-[#1a73e8]/20 bg-[#1a73e8]/10 p-8">
              <p className="mb-4 text-[9px] font-black uppercase tracking-[0.3em] text-[#1a73e8]">Repository Status</p>
              <p className="text-[11px] font-medium italic leading-relaxed text-white/60">"Optimal integration window detected for Cyber Neon. Bonus productivity standard is now active globally for the next 4 hours."</p>
            </div>
          </aside>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(rgba(26,115,232,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(26,115,232,0.01)_1px,transparent_1px)] bg-[size:100px_100px]" />
      <div className="pointer-events-none fixed right-0 top-0 -z-10 h-[60vh] w-[60vw] -translate-y-1/2 translate-x-1/2 bg-[#1a73e8]/5 blur-[150px]" />
    </div>
  );
}