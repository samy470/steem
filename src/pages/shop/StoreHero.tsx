import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Info, TrendingUp, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

interface StoreHeroProps {
  featuredGames: any[];
  onAddToCart: (game: any) => void;
  onViewDetails: (game: any) => void;
}

export default function StoreHero({ featuredGames, onAddToCart, onViewDetails }: StoreHeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((p) => (p + 1) % featuredGames.length), 8000);
    return () => clearInterval(timer);
  }, [featuredGames.length]);

  if (!featuredGames.length) return null;

  const game = featuredGames[index];
  const hasDiscount = game.discount > 0;
  const details = game.details.length > 180 ? `${game.details.substring(0, 180)}...` : game.details;

  return (
    <section className="relative mb-20 h-[600px] overflow-hidden rounded-lg border border-[#2a3f55] bg-[#0e141b] shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={game.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${game.heroImage || game.image})` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0e141b_20%,rgba(14,20,27,0.4)_60%,transparent_100%),linear-gradient(0deg,#0e141b_0%,transparent_50%)]" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-[2] flex h-full flex-col justify-center px-20">
        <motion.div
          key={`content-${game.id}`}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-[600px]"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-sm bg-[#1a73e8] px-2.5 py-1 text-[10px] font-black tracking-[2px] text-white">FEATURED</span>
            {game.trending && (
              <span className="flex items-center gap-1.5 rounded-sm border border-[#66c0f4]/20 bg-[#66c0f4]/10 px-2.5 py-1 text-[10px] font-extrabold text-[#66c0f4]">
                <TrendingUp size={12} />
                TRENDING NOW
              </span>
            )}
          </div>

          <h1 className="my-2.5 text-[64px] font-[950] uppercase leading-[0.95] tracking-[-2px]">{game.name}</h1>
          <p className="mb-5 text-sm font-bold uppercase tracking-[1px] text-[#66c0f4]">{game.publisher}</p>
          <p className="mb-[30px] text-base leading-[1.6] text-[#8f98a0]">{details}</p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-[15px] rounded border border-white/5 bg-black/30 px-5 py-2.5">
              {hasDiscount && <span className="rounded-sm bg-[#4c6b22] px-[15px] py-2.5 text-2xl font-black text-[#beee11]">-{game.discount}%</span>}
              <div className="flex flex-col">
                {hasDiscount && <span className="text-sm text-[#556772] line-through">{game.price}</span>}
                <span className="text-2xl font-extrabold text-[#c7d5e0]">
                  {hasDiscount ? `${Math.round(parseFloat(String(game.price).replace(/[^\d.]/g, '')) * (1 - game.discount / 100))} DA` : game.price}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => onViewDetails(game)}
                className="flex cursor-pointer items-center gap-2.5 border border-white/10 bg-white/5 px-[30px] py-[15px] font-extrabold uppercase tracking-[1px] text-white transition-all duration-200 hover:bg-white/10"
              >
                <Info size={18} />
                View Details
              </button>
              <button
                onClick={() => onAddToCart(game)}
                className="flex cursor-pointer items-center gap-2.5 border-none bg-[#1a73e8] px-[35px] py-[15px] font-black uppercase tracking-[1px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1999ff]"
              >
                <ShoppingCart size={18} />
                Buy Now
              </button>
            </div>
          </div>

          <div className="mt-[30px] flex items-center gap-2.5 text-xs font-bold tracking-[1px] text-[#8f98a0]">
            <Clock size={14} className="text-[#66c0f4]" />
            <span>LIMITED TIME OFFER: 48:20:15</span>
          </div>
        </motion.div>

        <div className="absolute bottom-10 right-20 flex gap-2.5">
          {featuredGames.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1 cursor-pointer border-none transition-all duration-300 ${i === index ? 'w-[60px] bg-[#66c0f4]' : 'w-[30px] bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}