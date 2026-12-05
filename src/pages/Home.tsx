import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Download, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import GameCardPremium from './shop/Card';

const GAMES_URL = `${import.meta.env.VITE_API_URL}/getGames`;

const STEPS = [
  { icon: Search, title: 'Browse', text: 'Explore the catalog and filter by category.' },
  { icon: ShoppingCart, title: 'Buy', text: 'Add games to your cart and check out securely.' },
  { icon: Download, title: 'Play', text: 'Your purchases appear in your library.' },
];

export default function Home() {
  const navigate = useNavigate();
  const [games, setGames] = useState<any[]>([]);

  useEffect(() => {
    fetch(GAMES_URL)
      .then((r) => r.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const trending = data.filter((g) => g.trending);
        setGames((trending.length >= 4 ? trending : data).slice(0, 4));
      })
      .catch(() => setGames([]));
  }, []);

  const goShop = () => navigate('/Shop');

  return (
    <>
      <Hero />

      <section className="container relative z-10 mx-auto px-6 py-24">
        <div className="mb-10 flex items-end justify-between border-l-4 border-[#1a73e8] pl-5">
          <div>
            <span className="text-xs font-black uppercase tracking-[2px] text-[#8f98a0]">Popular right now</span>
            <h2 className="mt-1 text-[32px] font-[950] uppercase tracking-[-1px] text-white">Trending Games</h2>
          </div>
          <Link to="/Shop" className="flex items-center gap-2 text-xs font-bold text-[#66c0f4] hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {games.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[30px]">
            {games.map((game) => (
              <GameCardPremium
                key={game.id}
                game={game}
                onAddToCart={goShop}
                onViewDetails={goShop}
                onToggleWishlist={goShop}
                isInWishlist={false}
              />
            ))}
          </div>
        )}
      </section>

      <section className="container relative z-10 mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="rounded border border-[#2a3f55] bg-[#16202d] p-8 transition-all hover:border-[#66c0f4]">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4]">
                <Icon size={22} />
              </div>
              <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Step 0{i + 1}</p>
              <h3 className="mb-2 text-xl font-black uppercase text-white">{title}</h3>
              <p className="text-sm text-[#8f98a0]">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}