import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { X, ShoppingCart, Monitor, Cpu, Star, TrendingUp } from 'lucide-react';
import { addToCart } from '../../redux/shopSlice';
import type { RootState } from '../../redux/store';
import { t } from '../../components/i18n';

interface GameDetailsModalProps {
  game: any;
  isLoggedIn: boolean
  onClose: () => void;
  onOpenCart: () => void;
}

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h4 className="mb-5 text-xs font-[950] uppercase tracking-[2px] text-[#4d5a69]">{children}</h4>
);

const MetaRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1">
    <span className="text-[10px] font-black uppercase tracking-[1.5px] text-[#4d5a69]">{label}</span>
    {children}
  </div>
);

const Req = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-start gap-[15px]">
    {icon}
    <div>
      <span className="mb-1 block text-[10px] font-extrabold uppercase text-[#556772]">{label}</span>
      <p className="text-xs font-semibold leading-[1.4] text-[#c7d5e0]">{value}</p>
    </div>
  </div>
);

export default function Details({ game, isLoggedIn, onClose, onOpenCart }: GameDetailsModalProps) {
  const dispatch = useDispatch();
  const lang = useSelector((s: RootState) => s.language.lang);

  if (!game) return null;

  const hasDiscount = game.discount > 0;
  const discountedPrice = hasDiscount ? Math.round(parseFloat(String(game.price).replace(/[^\d.]/g, '')) * (1 - game.discount / 100)) : null;
  const handleBuy = () => {
    if (!isLoggedIn) {
      toast.error(t(lang, 'authRequiredText'));
      return;
    }
    dispatch(addToCart(game));
    onClose();
    onOpenCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/90 p-5"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-[2001] flex h-[85vh] w-full max-w-[1200px] overflow-hidden rounded border border-[#2a3f55] bg-[#0e141b] shadow-[0_0_100px_#000]"
      >
        <button
          onClick={onClose}
          className="absolute right-[30px] top-[30px] z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.03] text-white transition-all duration-300 hover:rotate-90 hover:scale-110 hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-500"
        >
          <X size={20} />
        </button>

        <div className="grid h-full w-full grid-cols-[320px_1fr] max-[1000px]:grid-cols-1">
          <div className="flex flex-col gap-[25px] overflow-y-auto border-r border-[#2a3f55] bg-[#16202d] p-[30px] max-[1000px]:hidden">
            <img src={game.image} alt={game.name} decoding="async" className="aspect-video w-full rounded border border-[#2a3f55] object-cover" />

            <div className="flex flex-col gap-[15px]">
              <MetaRow label={t(lang, 'developer')}>
                <span className="text-[13px] font-bold text-[#c7d5e0]">{game.publisher}</span>
              </MetaRow>
              <MetaRow label={t(lang, 'releaseDate')}>
                <span className="text-[13px] font-bold text-[#c7d5e0]">2024</span>
              </MetaRow>
              <MetaRow label={t(lang, 'rating')}>
                <div className="flex items-center gap-1 text-[#f4b400]">
                  <Star size={12} fill="currentColor" />
                  <span className="font-bold">{game.rating}</span>
                </div>
              </MetaRow>
            </div>

            <div className="mt-auto border-t border-white/5 pt-[25px]">
              <div className="mb-5 flex items-center gap-3">
                {hasDiscount && <span className="rounded-sm bg-[#4c6b22] px-3 py-2 text-xl font-black text-[#beee11]">-{game.discount}%</span>}
                <div className="flex flex-col">
                  {hasDiscount && <span className="text-[11px] text-[#556772] line-through">{game.price}</span>}
                  <span className="text-xl font-extrabold text-[#c7d5e0]">
                    {discountedPrice ? `${discountedPrice.toLocaleString()} DA` : game.price}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBuy}
                className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm border-none bg-[#1a73e8] p-[15px] font-black uppercase tracking-[1px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1999ff]"
              >
                <ShoppingCart size={18} />
                {t(lang, 'addToCart')}
              </button>
            </div>
          </div>

          <div className="flex flex-col overflow-y-auto">
            <div className="relative h-[350px] w-full shrink-0">
              <img src={game.heroImage || game.image} alt="Hero" decoding="async" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,#0e141b_0%,transparent_60%)]" />
              <div className="absolute bottom-[30px] left-10">
                <div className="mb-2 flex items-center gap-3">
                  <span className="rounded-sm border border-[#66c0f4]/20 bg-[#66c0f4]/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[1px] text-[#66c0f4]">{game.category}</span>
                  {game.trending && (
                    <span className="flex items-center gap-1.5 rounded-sm bg-[#1a73e8] px-2.5 py-1 text-[10px] font-black uppercase text-white">
                      <TrendingUp size={12} /> {t(lang, 'trending')}
                    </span>
                  )}
                </div>
                <h2 className="mt-2.5 text-5xl font-[950] uppercase leading-none tracking-[-1.5px]">{game.name}</h2>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_300px] gap-[60px] p-10 max-[1000px]:grid-cols-1">
              <div>
                <Heading>{t(lang, 'projectOverview')}</Heading>
                <p className="text-sm leading-[1.8] text-[#8f98a0]">{game.details}</p>
              </div>
              <div>
                <Heading>{t(lang, 'systemConfig')}</Heading>
                <div className="flex flex-col gap-[25px]">
                  <Req icon={<Monitor size={16} className="text-[#66c0f4]" />} label={t(lang, 'recommendedSpecs')} value={game.requirements} />
                  <Req icon={<Cpu size={16} className="text-[#66c0f4]" />} label={t(lang, 'storageCapacity')} value={game.size} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}