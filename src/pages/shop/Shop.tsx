import { useState, useEffect, useMemo, lazy, Suspense, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import type { RootState, AppDispatch } from '../../redux/store';
import { addToCart, clearCart, fetchGames, setSelectedCategory, addToWishlist, removeFromWishlist, getWishlist } from '../../redux/shopSlice';
import { t } from '../../components/i18n';
import StoreHero from './StoreHero';
import Card from './Card';

const Cart = lazy(() => import('./Cart'));
const Details = lazy(() => import('./Details'));
const Payment = lazy(() => import('./Payment'));

const CATEGORIES = ['All', 'Action', 'RPG', 'Adventure', 'Sports', 'Strategy'];

export default function Shop({ isLoggedIn }: { isLoggedIn: boolean }) {
  const dispatch = useDispatch<AppDispatch>();
  const { original: games, cart: cartItems, wishlist, searchQuery, selectedCategory, pricingStrategy } = useSelector((s: RootState) => s.cart);
  const lang = useSelector((s: RootState) => s.language.lang);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<any>(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchGames());
    if (isLoggedIn) dispatch(getWishlist());
  }, [dispatch, isLoggedIn]);

  const getPrice = useCallback(
    (original: string, discount = 0) => {
      if (!original) return '0 DA';
      const val = parseFloat(original.replace(/[^\d.]/g, ''));
      if (isNaN(val)) return original;
      const multiplier = pricingStrategy === 'sale' ? 0.8 : pricingStrategy === 'premium' ? 1.2 : 1;
      return `${Math.round(val * (1 - discount / 100) * multiplier).toLocaleString()} DA`;
    },
    [pricingStrategy]
  );

  const handleAction = useCallback(
    (action: () => void) => {
      if (!isLoggedIn) {
        toast.error('Authentication required. Please sign in to continue.', { toastId: 'auth-guard' });
        return;
      }
      action();
    },
    [isLoggedIn]
  );

  const filteredGames = useMemo(
    () => games.filter((g) => (selectedCategory === 'All' || g.category === selectedCategory) && g.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [games, selectedCategory, searchQuery]
  );
  const featuredGames = useMemo(() => games.filter((g) => g.id <= 3), [games]);
  const trendingGames = useMemo(() => games.filter((g) => g.trending), [games]);
  const saleGames = useMemo(() => games.filter((g) => g.discount > 40), [games]);

  const cartCount = cartItems.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const totalAmount = useMemo(
    () => cartItems.reduce((total, i) => total + parseFloat(getPrice(i.price, i.discount).replace(/[^0-9]/g, '')) * (i.quantity || 1), 0),
    [cartItems, getPrice]
  );

  const card = (game: any) => (
    <Card
      key={game.id}
      game={game}
      onAddToCart={(g) => handleAction(() => dispatch(addToCart(g)))}
      onViewDetails={setSelectedGame}
      onToggleWishlist={(g) => handleAction(() =>
        dispatch(wishlist.some((w) => w.id === g.id) ? removeFromWishlist(g.id) : addToWishlist(g.id))
      )}
      isInWishlist={wishlist.some((w) => w.id === game.id)}
    />
  );

  const sections = [
    { label: 'regionCritical', title: 'trendingRegion', games: trendingGames, viewAll: true },
    { label: 'intelligencePick', title: 'recommendedForYou', games: games.slice(0, 4) },
    { label: 'financeAlert', title: 'specialOffers', games: saleGames },
  ];

  const isFiltering = searchQuery || selectedCategory !== 'All';

  return (
    <section id="shop" className="relative min-h-screen overflow-hidden bg-[var(--background)] pb-[120px] pt-[60px] text-white before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] before:bg-[length:50px_50px]">
      <div className="container relative z-10 mx-auto px-6">
        <div className="relative z-10 pt-16 mb-[60px] flex items-center justify-between border-b border-white/5 pb-5">
          <div
            data-count={cartCount}
            onClick={() => setIsCartOpen(true)}
            className="fixed right-6 top-20 z-[900] cursor-pointer rounded border border-[#2a3f55] bg-[#171a21] p-3 after:absolute after:-right-2 after:-top-2 after:flex after:h-4 after:w-4 after:items-center after:justify-center after:rounded-full after:bg-[var(--primary)] after:text-[9px] after:font-black after:content-[attr(data-count)]"
          >
            <ShoppingCart size={20} className="text-[#8f98a0] transition-colors hover:text-white" />
          </div>
        </div>

        {!isFiltering && (
          <StoreHero featuredGames={featuredGames} onAddToCart={(g) => handleAction(() => dispatch(addToCart(g)))} onViewDetails={setSelectedGame} />
        )}

        <div className="relative z-10 mb-[50px] flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="h-8 w-1 rounded-sm bg-[#1a73e8]" />
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">{t(lang, 'assetInventory')}</p>
            </div>
            <h2 className="text-4xl font-black uppercase text-white">{t(lang, 'fullCatalog')}</h2>
          </div>
        </div>

        <div className="relative z-10 mb-10 flex gap-3 overflow-x-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => dispatch(setSelectedCategory(cat))}
              className={`cursor-pointer whitespace-nowrap rounded border px-5 py-2.5 text-xs font-extrabold transition-all duration-300 ${selectedCategory === cat
                ? 'border-[#1a73e8] border-l-2 bg-[#1a73e8]/10 text-white'
                : 'border-white/5 bg-white/[0.02] text-slate-500 hover:bg-white/5 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {isFiltering ? (
          <motion.div className='grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[30px]'>
            <AnimatePresence mode="popLayout">{filteredGames.map(card)}</AnimatePresence>
          </motion.div>
        ) : (
          sections.map(({ label, title, games: list, viewAll }) => (
            <section key={title} className="mb-[100px]">
              <div className="mb-[30px] flex items-end justify-between border-l-4 border-[#1a73e8] pl-5">
                <div>
                  <span className="text-xs font-black uppercase tracking-[2px] text-[#8f98a0]">{t(lang, label)}</span>
                  <h3 className="mt-[5px] text-[32px] font-[950] uppercase tracking-[-1px]">{t(lang, title)}</h3>
                </div>
                {viewAll && <button className="text-xs font-bold text-[#66c0f4] hover:underline">{t(lang, 'viewAll')}</button>}
              </div>
              <div className='grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[30px]'>{list.map(card)}</div>
            </section>
          ))
        )}
      </div>

      <Suspense fallback={null}>
        <AnimatePresence>
          {isCartOpen && (
            <Cart
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              onCheckout={() => handleAction(() => setIsPaymentOpen(true))}
              cartItems={cartItems}
              totalAmount={totalAmount}
              getPrice={getPrice}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {selectedGame && <Details game={selectedGame} isLoggedIn={isLoggedIn} onClose={() => setSelectedGame(null)} onOpenCart={() => setIsCartOpen(true)} />}
        </AnimatePresence>
        <AnimatePresence>
          {isPaymentOpen && (
            <Payment
              isOpen={isPaymentOpen}
              onClose={() => setIsPaymentOpen(false)}
              total={totalAmount}
              onSuccess={() => {
                setIsPaymentOpen(false);
                dispatch(clearCart());
              }}
            />
          )}
        </AnimatePresence>
      </Suspense>
    </section>
  );
}