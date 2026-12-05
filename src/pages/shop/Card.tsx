import { Star, Monitor, Heart, ShoppingCart, Info, TrendingUp } from 'lucide-react';

interface GameCardPremiumProps {
  game: any;
  onAddToCart: (game: any) => void;
  onViewDetails: (game: any) => void;
  onToggleWishlist: (game: any) => void;
  isInWishlist: boolean;
}

export default function Card({ game, onAddToCart, onViewDetails, onToggleWishlist, isInWishlist }: GameCardPremiumProps) {
  const isDiscounted = game.discount > 0;

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded border border-[#2a3f55] bg-[#16202d] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-[#66c0f4] hover:bg-[#1b2838]"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={game.image}
          alt={game.name}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            if (event.currentTarget.src !== game.image) event.currentTarget.src = game.image;
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute bottom-2.5 left-2.5 flex gap-[5px]">
          {isDiscounted && <span className="rounded-sm bg-[#4c6b22] px-2 py-1 text-xs font-black text-[#beee11]">-{game.discount}%</span>}
          {game.trending && (
            <span className="flex rounded-sm bg-[#66c0f4] p-1 text-[#0e141b]">
              <TrendingUp size={10} />
            </span>
          )}
        </div>

        <div className="absolute inset-0 flex items-center justify-center gap-[15px] bg-[#0e141b]/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <button
            onClick={(e) => { e.stopPropagation(); onViewDetails(game); }}
            title="View Details"
            className='flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-[transform,background-color,color] duration-200 hover:scale-105 border border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#0e141b]'
          >
            <Info size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(game); }}
            title="Add to Cart"
            className='flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-[transform,background-color] duration-200 hover:scale-105 border-none bg-[#66c0f4] text-[#0e141b] hover:bg-[#1999ff]'
          >
            <ShoppingCart size={16} />
          </button>
        </div>

        <button
          onClick={() => onToggleWishlist(game)}
          className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded border text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
            isInWishlist ? 'border-[var(--primary)] bg-[var(--primary)]' : 'border-white/10 bg-black/50'
          }`}
        >
          <Heart size={14} fill={isInWishlist ? 'white' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 cursor-pointer flex-col p-[15px]" onClick={() => onViewDetails(game)}>
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex gap-2 text-[#8f98a0]">
            <Monitor size={12} />
          </div>
          <div className="flex items-center gap-1 text-[11px] font-extrabold">
            <Star size={10} fill="#f4b400" className="text-[#f4b400]" />
            <span>{game.rating}</span>
            <span className="font-semibold text-[#556772]">({(game.reviews / 1000).toFixed(1)}K)</span>
          </div>
        </div>

        <h3 className="mb-1 truncate text-base font-extrabold uppercase">{game.name}</h3>
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.5px] text-[#66c0f4]">{game.publisher}</p>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            {isDiscounted ? (
              <>
                <span className="text-[11px] text-[#556772] line-through">{game.price}</span>
                <span className="text-[15px] font-black text-[#c7d5e0]">{Math.round(parseFloat(String(game.price).replace(/[^\d.]/g, '')) * (1 - game.discount / 100))} DA</span>
              </>
            ) : (
              <span className="text-[15px] font-extrabold text-[#c7d5e0]">{game.price}</span>
            )}
          </div>
          {game.reviews > 100000 && (
            <span className="rounded-sm bg-[#1a73e8] px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.5px] text-white">Best Seller</span>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-[#1b2838] p-1 text-center transition-transform duration-200 group-hover:translate-y-0">
        <span className="text-[10px] font-black uppercase tracking-widest text-[#66c0f4]">Click for Details</span>
      </div>
    </div>
  );
};