import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus, MoreVertical, Edit2, Play, ArrowLeft } from 'lucide-react';

const GAMES = [
  { id: '1', name: 'Desert Storm: Reckoning', status: 'live', sales: 1240, rating: 4.8 },
  { id: '2', name: 'Neon Samurai', status: 'pending', sales: 0, rating: 0 },
  { id: '3', name: 'Void Runner', status: 'live', sales: 850, rating: 4.5 },
];

export default function MyGames() {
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
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Catalog Manager</p>
            </div>
            <h1 className="text-4xl font-black uppercase italic tracking-tighter">MY <span className="text-[#66c0f4]">GAMES</span></h1>
          </div>
          <Link to="/publisher/upload" className="flex items-center gap-3 rounded-sm bg-[#66c0f4] px-6 py-3 text-[10px] font-black uppercase tracking-widest text-[#0e141b] shadow-[0_0_20px_rgba(102,192,244,0.15)] transition-all hover:bg-[#1999ff]">
            <Plus size={16} strokeWidth={3} /> Submit New Game
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GAMES.map((game, i) => {
            const live = game.status === 'live';
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-sm border border-[#2a3f55] bg-[#16202d] p-6 transition-all hover:border-[#66c0f4]"
              >
                <div className="relative mb-6 aspect-video overflow-hidden rounded-sm border border-[#2a3f55] bg-[#1b2838]">
                  <div className="absolute right-2 top-2">
                    <div className={`flex items-center gap-2 rounded-sm px-2 py-0.5 text-[8px] font-black uppercase tracking-widest ${live ? 'border border-[#5ba32b]/30 bg-[#5ba32b]/20 text-[#5ba32b]' : 'border border-amber-500/30 bg-amber-500/20 text-amber-500'}`}>
                      <span className={`h-1 w-1 rounded-full ${live ? 'bg-[#5ba32b]' : 'bg-amber-500'}`} />
                      {game.status}
                    </div>
                  </div>
                </div>

                <h3 className="mb-6 text-xl font-black uppercase leading-none tracking-tight text-[#c7d5e0] group-hover:text-white">{game.name}</h3>

                <div className="mb-6 grid grid-cols-2 gap-3">
                  <div className="rounded-sm border border-[#2a3f55] bg-[#1b2838] p-3">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-[#8f98a0]">TOTAL SALES</p>
                    <p className="text-lg font-black text-white">{game.sales.toLocaleString()}</p>
                  </div>
                  <div className="rounded-sm border border-[#2a3f55] bg-[#1b2838] p-3">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-[#8f98a0]">AUDIENCE RATING</p>
                    <p className="text-lg font-black text-[#66c0f4]">{game.rating || 'N/A'}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => alert('Update functionality coming soon')}
                    className="flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#2a3f55] bg-[#1b2838] py-3 text-[10px] font-black uppercase tracking-widest text-[#c7d5e0] transition-all hover:bg-[#16202d] hover:text-white"
                  >
                    <Edit2 size={12} /> Edit Detail
                  </button>
                  <button
                    onClick={() => alert('Launch for testing coming soon')}
                    className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#66c0f4]/20 bg-[#66c0f4]/10 text-[#66c0f4] transition-all hover:bg-[#66c0f4] hover:text-[#0e141b]"
                  >
                    <Play size={16} fill="currentColor" />
                  </button>
                  <button className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#8f98a0] transition-all hover:text-white">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}