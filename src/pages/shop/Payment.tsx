
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CreditCard, ShieldCheck, Lock, ChevronRight, Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import type { RootState } from '../../redux/store';
import { t } from '../../components/i18n';

function CheckoutForm({ total, onSuccess, onCancel }: { total: number; onSuccess: () => void; onCancel: () => void }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const lang = useSelector((s: RootState) => s.language.lang);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsProcessing(false);

    toast.success(t(lang, 'transactionAuth'));
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-sm border border-[#2a3f55] bg-[#0b1119] p-4">
        <div className="mb-4 flex items-center gap-2 text-[#6699cc]">
          <CreditCard size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">
            {t(lang, 'secureCredit')}
          </span>
        </div>

        <div className="flex items-center justify-center gap-3 rounded-sm border border-[#1a73e8]/20 bg-[#16202d] p-6">
          <CreditCard size={24} className="text-[#6699cc]" />
          <div className="text-center">
            <p className="text-sm font-bold text-white">
              {t(lang, 'completePurchase')}
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Demo payment — no real money involved
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tight text-gray-500">
          <ShieldCheck size={12} />
          {t(lang, 'sslEncrypted')}
        </div>
        <div className="flex items-center justify-end gap-2 text-[10px] font-bold uppercase tracking-tight text-gray-500">
          <Lock size={12} />
          {t(lang, 'antiFraud')}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#2a3f55] pt-4">
        <div className="mb-2 flex items-end justify-between">
          <span className="text-xs font-bold uppercase text-gray-400">
            {t(lang, 'totalOrder')}
          </span>
          <span className="text-2xl font-black text-white">
            {total.toLocaleString()} DA
          </span>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="flex w-full items-center justify-center gap-3 rounded-sm bg-[#1a73e8] py-4 text-sm font-black uppercase tracking-widest text-white shadow-lg shadow-[#1a73e8]/20 transition-all hover:bg-[#1a88ff] disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              {t(lang, 'authorizing')}
            </>
          ) : (
            <>
              {t(lang, 'completePurchase')}
              <ChevronRight size={18} />
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="w-full py-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 transition-colors hover:text-white"
        >
          {t(lang, 'returnToCatalog')}
        </button>
      </div>
    </form>
  );
}

export default function PaymentModal({ isOpen, onClose, total, onSuccess }: {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}) {
  const lang = useSelector((s: RootState) => s.language.lang);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-[480px] overflow-hidden border border-[#2a3f55] bg-[#1b2838] p-8 shadow-2xl"
      >
        <div className="absolute left-0 top-0 h-px w-full animate-pulse bg-gradient-to-r from-transparent via-[#1a73e8] to-transparent" />

        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <div className="h-2 w-2 animate-ping rounded-full bg-[#1a73e8]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">
                {t(lang, 'billingInterface')}
              </span>
            </div>
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white">
              {t(lang, 'secureTransaction')}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <CheckoutForm total={total} onSuccess={onSuccess} onCancel={onClose} />
      </motion.div>
    </div>
  );
}
