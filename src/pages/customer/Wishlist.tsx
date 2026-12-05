import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowLeft, Ghost } from 'lucide-react';
import type { RootState, AppDispatch } from '../../redux/store';
import { addToCart, removeFromWishlist, getWishlist } from '../../redux/shopSlice';
import { useEffect } from 'react';

export default function Wishlist() {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector((s: RootState) => s.cart.wishlist);
  const pricingStrategy = useSelector((s: RootState) => s.cart.pricingStrategy);

  useEffect(() => {
    dispatch(getWishlist());
  }, [dispatch]);

  const getPrice = (original: string, discount = 0) => {
    const val = parseFloat(original.replace(/[^\d.]/g, ''));
    if (isNaN(val)) return original;
    const multiplier = pricingStrategy === 'sale' ? 0.8 : pricingStrategy === 'premium' ? 1.2 : 1;
    return `${Math.round(val * (1 - discount / 100) * multiplier)} DA`;
  };

  return (
    <div className="relative min-h-screen bg-transparent p-8 pt-24 text-white">
      <div className="container relative z-10 mx-auto">
        <Link to="/Shop" className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all hover:text-white">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Shop
        </Link>

        <div className="mb-12">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-6 w-1 rounded-sm bg-[#66c0f4]" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">User Wishlist</p>
          </div>
          <h1 className="mb-2 text-4xl font-black uppercase italic tracking-tighter">MY <span className="text-[#66c0f4]">WISHLIST</span></h1>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8f98a0]">{wishlistItems.length} Items Saved for Later</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#16202d] text-[#2a3f55]">
              <Ghost size={40} strokeWidth={1.5} />
            </div>
            <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-[#8f98a0]">Your wishlist is currently empty.</p>
            <Link to="/Shop" className="rounded-sm bg-[#66c0f4] px-10 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-[#0e141b] transition-all hover:bg-[#1999ff]">
              Return to Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {wishlistItems.map((item, i) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative rounded-sm border border-[#2a3f55] bg-[#16202d] p-4 transition-all hover:border-[#66c0f4]"
                >
                  <div className="relative mb-4 aspect-video overflow-hidden rounded-sm border border-[#2a3f55]">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute right-2 top-2 rounded-sm border border-[#2a3f55] bg-[#0e141b]/80 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-[#66c0f4] backdrop-blur-sm">
                      {item.category}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase tracking-tight text-[#c7d5e0] transition-colors group-hover:text-white">{item.name}</h3>

                    <div className="flex items-end justify-between">
                      <div>
                        <p className="mb-1 text-[9px] font-bold uppercase tracking-widest text-[#8f98a0]">STORE PRICE</p>
                        <span className="text-xl font-black italic text-white">{getPrice(item.price, item.discount)}</span>
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838]">
                        <Heart size={14} className="text-[#66c0f4]" fill="currentColor" />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => { dispatch(addToCart(item)); dispatch(removeFromWishlist(item.id)); }}
                        className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#66c0f4] py-3 text-[10px] font-black uppercase tracking-widest text-[#0e141b] transition-all hover:bg-[#1999ff]"
                      >
                        <ShoppingCart size={14} /> Add to Cart
                      </button>
                      <button
                        onClick={() => dispatch(removeFromWishlist(item.id))}
                        title="Remove"
                        className="rounded-sm border border-[#2a3f55] bg-[#1b2838] px-4 text-[#8f98a0] transition-all hover:border-red-500/30 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}