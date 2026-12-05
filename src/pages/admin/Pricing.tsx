import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Zap, TrendingDown, ShieldCheck } from 'lucide-react';
import type { RootState } from '../../redux/store';
import { setPricingStrategy } from '../../redux/shopSlice';

type Strategy = 'default' | 'sale' | 'premium';

const STRATEGIES = [
  { id: 'default', name: 'Standard Pricing', description: 'Regular pricing without active modifiers. Multiplier: 1.0x', icon: Zap, color: '#94a3b8', multiplier: '1.0x' },
  { id: 'sale', name: 'Flash Sale (20% OFF)', description: '20% discount across all store items. Multiplier: 0.8x', icon: TrendingDown, color: '#10b981', multiplier: '0.8x' },
  { id: 'premium', name: 'Premium Adjustment (20% Up)', description: '20% increase for peak periods. Multiplier: 1.2x', icon: ShieldCheck, color: '#f59e0b', multiplier: '1.2x' },
] as const;

export default function Pricing() {
  const dispatch = useDispatch();
  const current = useSelector((s: RootState) => s.cart.pricingStrategy);
  const multiplier = STRATEGIES.find((s) => s.id === current)?.multiplier ?? '1.0x';
  const time = new Date().toLocaleTimeString();

  return (
    <div className="relative min-h-screen w-full bg-transparent">
      <div className="relative w-full p-8 md:p-12">
        <div className="mb-10">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-8 w-1 rounded-sm bg-[#66c0f4]" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Financial Engine</p>
          </div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter text-white">Pricing <span className="text-[#66c0f4]">Models</span></h1>
        </div>

        <div className="mb-10 grid gap-4">
          {STRATEGIES.map(({ id, name, description, icon: Icon, color }, i) => {
            const selected = current === id;
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => dispatch(setPricingStrategy(id as Strategy))}
                className={`cursor-pointer rounded-sm border p-6 transition-all duration-200 ${
                  selected ? 'border-[#66c0f4] bg-[#1b2838] shadow-[0_0_20px_rgba(102,192,244,0.1)]' : 'border-[#2a3f55] bg-[#16202d] hover:border-[#66c0f4]/50'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-sm transition-colors ${selected ? 'bg-[#66c0f4] text-[#0e141b]' : 'border border-[#2a3f55] bg-[#1b2838]'}`}
                    style={selected ? undefined : { color }}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-black uppercase text-[#c7d5e0]">{name}</h3>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8f98a0]">{description}</p>
                  </div>
                  {selected && <div className="rounded-sm bg-[#66c0f4] px-3 py-1 text-[9px] font-black uppercase tracking-widest text-[#0e141b]">Selected</div>}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-sm border border-[#2a3f55] bg-[#16202d] p-8 shadow-inner">
          <h4 className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">Execution Log</h4>
          <div className="space-y-3 font-mono text-[11px] text-[#556772]">
            {['Policy synchronized with blockchain.', `Active multiplier verified: ${multiplier}.`].map((msg) => (
              <p key={msg} className="flex items-start gap-4">
                <span className="shrink-0">[{time}]</span>
                <span className="shrink-0 font-bold text-[#66c0f4]">INTEL:</span>
                <span className="font-bold uppercase">{msg}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}