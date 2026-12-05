import { motion } from 'framer-motion';
import { ShoppingCart, X, Trash2, Minus, Plus, ChevronRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../redux/shopSlice';
import type { RootState } from '../../redux/store';
import { t } from '../../components/i18n';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
  cartItems: any[];
  totalAmount: number;
  getPrice: (price: string, discount?: number) => string;
}

export default function Cart({ isOpen, onClose, onCheckout, cartItems, totalAmount, getPrice }: CartDrawerProps) {
  const dispatch = useDispatch();
  const lang = useSelector((s: RootState) => s.language.lang);

  if (!isOpen) return null;

  const setQty = (id: number, quantity: number) => dispatch(updateQuantity({ id, quantity }));

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-[12px]"
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 250 }}
        className="fixed right-0 top-0 z-[1001] flex h-screen w-full max-w-[480px] flex-col border-l border-white/5 bg-[var(--card)] shadow-[-30px_0_80px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-between border-b border-white/5 p-10">
          <h2 className="text-[28px] font-[950] uppercase italic tracking-[-1px]">{t(lang, 'yourCart')}</h2>
          <button
            onClick={onClose}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white transition-all duration-300 hover:rotate-90 hover:border-red-500/20 hover:bg-red-500/10 hover:text-red-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-10">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-[30px] text-slate-600">
              <ShoppingCart size={60} strokeWidth={1} />
              <p className="text-base font-extrabold uppercase tracking-[1px]">{t(lang, 'emptyCart')}</p>
              <button onClick={onClose} className="text-[10px] font-black uppercase tracking-[2px] text-[var(--primary)] hover:underline">
                {t(lang, 'returnToStore')}
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="mb-5 flex gap-5 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-red-600/30 hover:bg-white/[0.04]">
                <img src={item.image} alt={item.name} className="h-[100px] w-[100px] rounded-xl object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <h4 className="text-base font-extrabold uppercase italic">{item.name}</h4>
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="cursor-pointer border-none bg-transparent text-slate-600 transition-all hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-end justify-between">
                    <div className="flex w-fit items-center gap-[15px] rounded-lg bg-white/[0.03] px-3 py-1.5">
                      <button onClick={() => setQty(item.id, Math.max(0, (item.quantity || 1) - 1))} className='flex cursor-pointer items-center border-none bg-transparent text-slate-500 transition-colors hover:text-white'>
                        <Minus size={12} />
                      </button>
                      <span className="min-w-5 text-center text-[13px] font-black">{item.quantity || 1}</span>
                      <button onClick={() => setQty(item.id, (item.quantity || 1) + 1)} className='flex cursor-pointer items-center border-none bg-transparent text-slate-500 transition-colors hover:text-white'>
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="text-lg font-black text-[var(--primary)]">{getPrice(item.price, item.discount)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-white/5 bg-white/[0.01] p-10">
            <div className="mb-[30px] flex items-end justify-between">
              <span className="text-[13px] font-extrabold uppercase tracking-[2px] text-slate-500">{t(lang, 'total')}</span>
              <span className="text-[38px] font-[950] leading-none text-[var(--primary)]">{totalAmount.toLocaleString()} DA</span>
            </div>
            <button
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border-none bg-[var(--primary)] p-6 text-sm font-black uppercase tracking-[2px] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-red-900 hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
            >
              {t(lang, 'purchase')}
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}