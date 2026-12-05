import { Globe, Cpu, Database, Zap, Terminal, AlertTriangle, User } from 'lucide-react';

const METRICS = [
  { label: 'Cluster Load', value: '32%', icon: Cpu, color: '#1a73e8' },
  { label: 'Latency', value: '14ms', icon: Zap, color: '#f5c518' },
  { label: 'Active Nodes', value: '1,024', icon: Database, color: '#5ba32b' },
  { label: 'Network', value: '12.4 GB/s', icon: Globe, color: '#66c0f4' },
];

const LOGS = [
  { id: 1, type: 'SUCCESS', msg: 'Kernel integration completed at node 0x82', time: '2m ago' },
  { id: 2, type: 'WARN', msg: 'Unauthorized handshake detected (IP: 192.168.0.1)', time: '5m ago' },
  { id: 3, type: 'INFO', msg: 'New publisher "STUDIO_X" verified', time: '12m ago' },
  { id: 4, type: 'CRIT', msg: 'Thermal threshold warning in Sector 7', time: '22m ago' },
];

const LOG_STYLE: Record<string, string> = {
  SUCCESS: 'bg-green-500/10 text-green-500',
  WARN: 'bg-yellow-500/10 text-yellow-500',
  CRIT: 'bg-red-500/10 text-red-500',
  INFO: 'bg-blue-500/10 text-blue-500',
};

const SERVICES = [
  { name: 'Core API', status: 'Stable', ping: '12ms' },
  { name: 'Storage Repository', status: 'Optimal', ping: '8ms' },
  { name: 'Identity Grid', status: 'Sinking', ping: '42ms' },
  { name: 'Payment Nodes', status: 'Critical', ping: '542ms' },
];

const BARS = [20, 45, 30, 60, 25, 80, 50, 40, 90, 35];

export default function AdminProfile({username}: {username: string}) {
  return (
    <div className="min-h-screen bg-transparent px-8 pb-20 pt-24 text-white">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-8">
            <div className="group relative">
              <div className="flex h-24 w-24 items-center justify-center rounded-sm border border-white/20 bg-[#050608] p-1 transition-all group-hover:border-[#1a73e8]">
                <div className="absolute inset-0 animate-pulse rounded-sm bg-blue-500/10" />
                <User size={40} className="text-white/20 transition-all group-hover:text-[#1a73e8]" />
              </div>
              <div className="absolute -bottom-2 -right-2 rounded-sm border border-black bg-[#5ba32b] px-2 py-0.5 text-[8px] font-black uppercase">Online</div>
            </div>
            <div>
              <div className="mb-2 flex items-center gap-3">
                <div className="h-6 w-1.5 rounded-full bg-white/20" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Root Configuration // 001</p>
              </div>
              <h1 className="text-5xl font-black uppercase italic leading-none tracking-tighter text-white">{username || 'ROOT_ADMINISTRATOR'}</h1>
              <div className="mt-6 flex gap-4">
                <div className="flex items-center gap-2 rounded-sm border border-white/10 bg-white/5 px-3 py-1 text-[9px] font-black uppercase text-white/40">
                  Jurisdiction: <span className="text-white">Global</span>
                </div>
                <div className="flex items-center gap-2 rounded-sm border border-white/10 bg-white/5 px-3 py-1 text-[9px] font-black uppercase text-white/40">
                  Clearance: <span className="text-red-500">Tier 5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-4 md:w-auto lg:grid-cols-4">
            {METRICS.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="min-w-[140px] rounded-sm border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-white/20">
                <Icon size={16} style={{ color }} className="mb-4" />
                <p className="mb-1 text-[9px] font-black uppercase tracking-widest text-white/30">{label}</p>
                <p className="text-xl font-black italic">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">
          <section className="space-y-8">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Terminal size={20} className="text-[#1a73e8]" />
                <h2 className="text-xl font-black uppercase italic tracking-widest text-[#1a73e8]">System Command Log</h2>
              </div>
              <button className="text-[10px] font-black uppercase tracking-widest text-white/30 underline decoration-[#1a73e8] hover:text-white">Export Settings</button>
            </div>

            <div className="overflow-hidden rounded-sm border border-white/10 bg-[#050608] font-mono">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-6 py-3">
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500/50" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                  <div className="h-2 w-2 rounded-full bg-green-500/50" />
                </div>
                <span className="text-[10px] font-black uppercase text-white/20">Localhost // tty1</span>
              </div>
              <div className="custom-scrollbar max-h-[500px] space-y-4 overflow-y-auto p-6">
                {LOGS.map((log) => (
                  <div key={log.id} className="group flex items-start gap-4">
                    <span className="mt-1 text-[9px] text-white/20">[{log.time}]</span>
                    <span className={`rounded-sm px-1.5 py-0.5 text-[9px] font-black ${LOG_STYLE[log.type]}`}>{log.type}</span>
                    <p className="text-[11px] text-white/70 transition-all group-hover:text-white">{log.msg}</p>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-4 text-white/20">
                  <span className="text-[#1a73e8]">❯</span>
                  <div className="h-4 w-2 animate-pulse bg-white/20" />
                </div>
              </div>
            </div>
          </section>

          <aside className="space-y-8">
            <div className="space-y-8 rounded-sm border border-white/10 bg-white/[0.03] p-8">
              <div>
                <h3 className="mb-6 text-[11px] font-black uppercase italic tracking-widest text-white">Service Pillars</h3>
                <div className="space-y-4">
                  {SERVICES.map((s, i) => (
                    <div key={s.name} className="flex items-center justify-between">
                      <div>
                        <p className="mb-1 text-[10px] font-black uppercase text-white/40">{s.name}</p>
                        <div className="flex items-center gap-2">
                          <div className={`h-1.5 w-1.5 rounded-full ${i === 3 ? 'animate-pulse bg-red-500' : 'bg-green-500'}`} />
                          <span className="text-[11px] font-black italic text-white">{s.status}</span>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-white/20">{s.ping}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-8">
                <h3 className="mb-6 text-[11px] font-black uppercase italic tracking-widest text-[#1a73e8]">Activity Intensity</h3>
                <div className="relative flex h-40 items-end gap-1 border-b border-l border-white/5 bg-white/5 px-2">
                  {BARS.map((h, i) => (
                    <div key={i} className="flex-1 cursor-crosshair border-x border-t border-[#1a73e8]/40 bg-[#1a73e8]/30 transition-all hover:bg-[#1a73e8]/60" style={{ height: `${h}%` }} />
                  ))}
                  <div className="absolute right-4 top-2 flex items-center gap-2">
                    <AlertTriangle size={14} className="animate-pulse text-red-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Level 2 Alert</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#1a73e8]/20 bg-[#1a73e8]/10 p-8">
              <p className="mb-3 text-[9px] font-black uppercase tracking-[0.3em] text-[#1a73e8]">Operator Memo</p>
              <p className="text-[11px] font-medium italic leading-relaxed text-white/60">"Node migration scheduled for 04:00 Zulu. Ensure all redundant nodes are synchronized with the Standard Configuration."</p>
            </div>
          </aside>
        </div>
      </div>

      <div className="pointer-events-none fixed left-0 top-0 h-[40vh] w-[40vw] -translate-x-1/2 -translate-y-1/2 bg-[#1a73e8]/5 blur-[100px]" />
    </div>
  );
}