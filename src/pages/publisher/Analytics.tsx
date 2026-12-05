import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BarChart3, TrendingUp, Users, Clock, ArrowLeft, Download } from 'lucide-react';

const STATS = [
  { label: 'Total Revenue', val: '840k DA', growth: '+12%', icon: BarChart3 },
  { label: 'Active Players', val: '4,200', growth: '+8%', icon: Users },
  { label: 'Avg. Playtime', val: '2.4h', growth: '-3%', icon: Clock },
  { label: 'Wishlists', val: '12,400', growth: '+25%', icon: TrendingUp },
];

const CHARTS = [
  { title: 'Sales Performance', icon: BarChart3, text: 'Processing System Logs...' },
  { title: 'Engagement Levels', icon: TrendingUp, text: 'Aggregating User Data...' },
];

export default function Analytics() {
  return (
    <div className="relative min-h-screen bg-transparent p-8 pt-24 text-white">
      <div className="container relative z-10 mx-auto">
        <Link to="/" className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all hover:text-white">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <div className="mb-12 flex items-end justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="h-6 w-1 rounded-sm bg-[#66c0f4]" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Data Intelligence</p>
            </div>
            <h1 className="mb-2 text-4xl font-black uppercase italic tracking-tighter">ANALYTIC <span className="text-[#66c0f4]">METRICS</span></h1>
          </div>

          <button
            onClick={() => alert('Exporting data...')}
            className="flex items-center gap-3 rounded-sm border border-[#2a3f55] bg-[#1b2838] px-8 py-4 text-[10px] font-black uppercase tracking-widest text-[#c7d5e0] transition-all hover:border-[#66c0f4] hover:text-white"
          >
            <Download size={16} /> Download Report
          </button>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ label, val, growth, icon: Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d] p-8 transition-all hover:border-[#66c0f4]"
            >
              <div className="absolute right-2 top-2 text-[#66c0f4] opacity-5 transition-opacity group-hover:opacity-20">
                <Icon size={40} />
              </div>
              <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#8f98a0]">{label}</p>
              <div className="flex items-end gap-3">
                <p className="text-3xl font-black tabular-nums tracking-tighter text-white">{val}</p>
                <div className={`mb-1.5 flex items-center rounded-sm px-2 py-0.5 text-[8px] font-black ${growth.startsWith('+') ? 'border border-[#5ba32b]/20 bg-[#5ba32b]/10 text-[#5ba32b]' : 'border border-red-500/20 bg-red-500/10 text-red-500'}`}>
                  {growth}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CHARTS.map(({ title, icon: Icon, text }) => (
            <div key={title} className="rounded-sm border border-[#2a3f55] bg-[#16202d] p-8">
              <div className="mb-10 flex items-center gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4]">
                  <Icon size={16} />
                </div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8f98a0]">{title}</h3>
              </div>
              <div className="flex aspect-video flex-col items-center justify-center rounded-sm border border-[#2a3f55] bg-[#0e141b] text-[#2a3f55]">
                <Icon size={40} className="mb-4 opacity-10" />
                <p className="text-[9px] font-bold uppercase italic tracking-[0.3em] opacity-30">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}