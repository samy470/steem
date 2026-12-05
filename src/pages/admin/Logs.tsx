import { motion } from 'framer-motion';
import { Download, Terminal, AlertCircle, Info } from 'lucide-react';

type Level = 'crit' | 'warn' | 'info';

const LOGS: { id: string; level: Level; event: string; user: string; time: string; target: string }[] = [
  { id: '1', level: 'crit', event: 'Unauthorized Access Attempt', user: 'Unknown (IP: 192.168.1.1)', time: '2024-02-28 14:22:10', target: 'AuthModule' },
  { id: '2', level: 'warn', event: 'Pricing Strategy Changed', user: 'KenzITech', time: '2024-02-28 12:05:45', target: 'PricingEngine' },
  { id: '3', level: 'info', event: 'New Publisher Registered', user: 'Samy_Dev', time: '2024-02-28 10:15:33', target: 'RegistrationService' },
  { id: '4', level: 'info', event: 'Bulk Inventory Synchronization', user: 'System', time: '2024-02-28 09:00:00', target: 'DatabaseService' },
  { id: '5', level: 'crit', event: 'Database Connection Timeout', user: 'System', time: '2024-02-28 08:45:12', target: 'PostgreSQL' },
];

const LEVEL_STYLE: Record<Level, string> = {
  crit: 'text-[#d94141] bg-[#d94141]/10 border-[#d94141]/20',
  warn: 'text-[#f5c518] bg-[#f5c518]/10 border-[#f5c518]/20',
  info: 'text-[#66c0f4] bg-[#66c0f4]/10 border-[#66c0f4]/20',
};

export default function Logs() {
  const critCount = LOGS.filter((l) => l.level === 'crit').length;

  return (
    <div className="relative min-h-screen w-full">
      <div className="relative w-full p-8 pt-24 md:p-12">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-1 rounded-sm bg-[#66c0f4]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8f98a0]">Security Monitor</p>
            </div>
            <h1 className="text-5xl font-extrabold uppercase leading-none tracking-tight text-[#c7d5e0]">System Logs</h1>
          </div>

          <button
            onClick={() => alert('Exporting logs...')}
            className="flex items-center gap-2 rounded-sm border border-[#2a3f55] bg-[#1b2838] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#c7d5e0] transition-all hover:bg-[#16202d]"
          >
            <Download size={18} /> Export Logs
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d]"
        >
          <div className="flex items-center justify-between border-b border-[#2a3f55] bg-[#0e141b]/50 px-6 py-4">
            <div className="flex gap-2">
              <div className="h-3 w-3 rounded-full bg-[#d94141]/60" />
              <div className="h-3 w-3 rounded-full bg-[#f5c518]/60" />
              <div className="h-3 w-3 rounded-full bg-[#5ba32b]/60" />
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#8f98a0]">
              <Terminal size={14} /> System Log Viewer
            </div>
          </div>

          <div className="space-y-1 p-6 font-mono text-[12px]">
            {LOGS.map((log, i) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex gap-6 rounded-sm px-4 py-4 transition-colors hover:bg-[#1b2838]"
              >
                <span className="shrink-0 text-[11px] text-[#8f98a0]">[{log.time}]</span>
                <span className={`shrink-0 rounded-sm border px-2 py-0.5 font-bold uppercase tracking-wider ${LEVEL_STYLE[log.level]}`}>{log.level.padEnd(5)}</span>
                <span className="shrink-0 font-semibold text-[#8f98a0]/80">{log.target}:</span>
                <span className="flex-1 text-white">{log.event}</span>
                <span className="shrink-0 italic text-[#8f98a0] group-hover:text-gray-400">User: {log.user}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { icon: AlertCircle, label: 'Critical Warnings', value: `${critCount} critical events`, color: '#d94141', delay: 0.3 },
            { icon: Info, label: 'Log Status', value: `${LOGS.length} entries`, color: '#66c0f4', delay: 0.35 },
          ].map(({ icon: Icon, label, value, color, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay }}
              className="flex items-center gap-4 rounded-sm border border-[#2a3f55] bg-[#16202d] p-6 shadow-inner"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-sm" style={{ backgroundColor: `${color}1a` }}>
                <Icon size={24} style={{ color }} />
              </div>
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider" style={{ color }}>{label}</p>
                <p className="text-sm font-semibold text-[#c7d5e0]">{value}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}