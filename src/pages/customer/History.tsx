import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag, Clock, ArrowLeft, Gamepad2 } from 'lucide-react';

const ORDERS = [
  { id: 'ORD-8821', game: 'Cyberpunk 2077', date: '2024-02-15', price: '5,500 DA' },
  { id: 'ORD-7740', game: 'Elden Ring', date: '2024-01-20', price: '6,200 DA' },
  { id: 'ORD-6612', game: 'Hades', date: '2023-12-05', price: '2,800 DA' },
];

export default function History() {
  return (
    <div className="relative min-h-screen bg-transparent p-8 pt-24 text-white">
      <div className="container relative z-10 mx-auto">
        <Link to="/" className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all hover:text-white">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <div className="mb-12">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-6 w-1 rounded-sm bg-[#66c0f4]" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Purchase Records</p>
          </div>
          <h1 className="mb-2 text-4xl font-black uppercase italic tracking-tighter">MY <span className="text-[#66c0f4]">LIBRARY</span></h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8f98a0]">View and manage your digital acquisitions</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[10px] font-black uppercase tracking-[4px] text-[#66c0f4]">Verified Purchases</h3>
              <div className="mx-6 h-px flex-1 bg-[#2a3f55]" />
            </div>

            {ORDERS.map((order, i) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between rounded-sm border border-[#2a3f55] bg-[#16202d] p-5 transition-all hover:border-[#66c0f4] hover:bg-[#1b2838]"
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4] transition-all group-hover:border-[#66c0f4]">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black uppercase tracking-tight text-[#c7d5e0] transition-colors group-hover:text-white">{order.game}</h4>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#556772]">{order.id}</span>
                      <div className="h-1 w-1 rounded-full bg-[#2a3f55]" />
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#556772]">{order.date}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="mb-1 text-xl font-black italic tabular-nums text-[#66c0f4]">{order.price}</p>
                  <div className="flex items-center justify-end gap-2 rounded-sm border border-[#5ba32b]/20 bg-[#5ba32b]/10 px-2 py-0.5">
                    <div className="h-1 w-1 rounded-full bg-[#5ba32b]" />
                    <span className="text-[8px] font-black uppercase tracking-wider text-[#5ba32b]">SECURE</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[4px] text-[#66c0f4]">Launcher Utility</h3>
            <div className="rounded-sm border border-[#2a3f55] bg-[#1b2838] p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#16202d] text-[#66c0f4]">
                <Gamepad2 size={32} />
              </div>
              <p className="mb-2 text-lg font-black uppercase italic text-white">Remote Access</p>
              <p className="mb-8 text-[9px] font-bold uppercase leading-relaxed tracking-[0.2em] text-[#8f98a0]">Cross-device synchronization active</p>
              <button
                onClick={() => alert('Launching launcher...')}
                className="w-full rounded-sm bg-[#66c0f4] py-3 text-[10px] font-black uppercase tracking-widest text-[#0e141b] transition-all hover:bg-[#1999ff]"
              >
                Synchronize Now
              </button>
            </div>

            <div className="group flex items-center justify-between rounded-sm border border-[#2a3f55] bg-[#16202d] p-6 transition-all hover:border-[#66c0f4]">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4]">
                  <Clock size={16} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#8f98a0]">Total Playtime</p>
              </div>
              <p className="text-xl font-black uppercase italic tracking-tighter text-white">142<span className="text-[#66c0f4]">H</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}