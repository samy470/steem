import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Trash2, Lock, Unlock, Edit2, X, Gamepad2, CheckCircle2, AlertTriangle } from 'lucide-react';

type GameStatus = 'live' | 'pending' | 'archived';
type Game = { id: string; name: string; publisher: string; price: string; status: GameStatus; stock: string; locked?: boolean };
type Form = Omit<Game, 'id' | 'locked'>;

const INITIAL_GAMES: Game[] = [
  { id: '1', name: 'God of War', publisher: 'PlayStation PC LLC', price: '6,000 DA', status: 'live', stock: 'Unlimited' },
  { id: '2', name: 'Elden Ring', publisher: 'FromSoftware Inc.', price: '10,000 DA', status: 'live', stock: 'Unlimited' },
  { id: '3', name: 'Red Dead Redemption 2', publisher: 'Rockstar Games', price: '8,000 DA', status: 'live', stock: 'Unlimited' },
  { id: '4', name: 'Starfield', publisher: 'Bethesda', price: '7,000 DA', status: 'pending', stock: 'Unlimited' },
  { id: '5', name: 'Hades II', publisher: 'Supergiant', price: '3,200 DA', status: 'archived', stock: '0', locked: true },
  { id: '6', name: 'Cyberpunk 2077', publisher: 'CD PROJEKT RED', price: '7,000 DA', status: 'live', stock: 'Unlimited' },
];

const EMPTY_FORM: Form = { name: '', publisher: '', price: '', stock: 'Unlimited', status: 'pending' };

const STATUS_BADGE: Record<GameStatus, string> = {
  live: 'bg-[#5ba32b]/10 text-[#5ba32b] border-[#5ba32b]/20',
  pending: 'bg-[#f5c518]/10 text-[#f5c518] border-[#f5c518]/20',
  archived: 'bg-[#d94141]/10 text-[#d94141] border-[#d94141]/20',
};

const uid = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;
const label = 'text-xs font-bold uppercase tracking-wider text-[#8f98a0]';
const input = 'mt-2 w-full rounded-sm border border-[#2a3f55] bg-[#1b2838] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-[#8f98a0]/50 focus:border-[#66c0f4]/60';
const actionBtn = 'flex items-center justify-center rounded-sm border py-3 transition-all';
const disabledBtn = 'cursor-not-allowed border-transparent bg-[#1b2838]/50 text-white/10';

export default function GameManagement() {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState<{ mode: 'create' | 'edit'; game: Game | null } | null>(null);
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return games;
    return games.filter((g) => g.name.toLowerCase().includes(q) || g.publisher.toLowerCase().includes(q) || g.status.includes(q));
  }, [games, query]);

  const setField = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setModal({ mode: 'create', game: null });
  };

  const openEdit = (game: Game) => {
    if (game.locked) return showToast('This game is locked.');
    const { id, locked, ...rest } = game;
    setForm(rest);
    setModal({ mode: 'edit', game });
  };

  const closeModal = () => setModal(null);

  const saveGame = () => {
    const missing = (['name', 'publisher', 'price', 'stock'] as const).find((k) => !form[k].trim());
    if (missing) return showToast(`${missing[0].toUpperCase()}${missing.slice(1)} is required`);

    const clean: Form = { ...form, name: form.name.trim(), publisher: form.publisher.trim(), price: form.price.trim(), stock: form.stock.trim() };

    if (modal?.mode === 'create') {
      setGames((prev) => [{ id: uid(), ...clean, locked: false }, ...prev]);
      showToast('Game added');
    } else if (modal?.game) {
      const id = modal.game.id;
      setGames((prev) => prev.map((g) => (g.id === id ? { ...g, ...clean } : g)));
      showToast('Changes saved');
    }
    closeModal();
  };

  const toggleLock = (game: Game) => {
    setGames((prev) => prev.map((g) => (g.id === game.id ? { ...g, locked: !g.locked } : g)));
    showToast(game.locked ? 'Unlocked' : 'Locked');
  };

  const deleteGame = (game: Game) => {
    if (game.locked) return showToast('Unlock to delete');
    if (!window.confirm(`Delete "${game.name}"?`)) return;
    setGames((prev) => prev.filter((g) => g.id !== game.id));
    showToast('Deleted');
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0e141b] text-[#c7d5e0]">
      <div className="relative w-full p-8 pt-24 md:p-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-1 rounded-sm bg-[#66c0f4]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8f98a0]">Inventory Management</p>
            </div>
            <h1 className="text-5xl font-extrabold uppercase leading-none tracking-tight text-[#c7d5e0]">Game Catalog</h1>
            <p className="mt-3 max-w-xl text-sm text-white/60">Manage your game listings with fast edits, lock protection, and real-time search.</p>
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8f98a0]" size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="Search name / publisher / status..."
                className="w-72 rounded-sm border border-[#2a3f55] bg-[#1b2838] py-3.5 pl-12 pr-5 text-sm text-[#c7d5e0] shadow-inner outline-none transition-all placeholder:text-[#8f98a0] focus:border-[#66c0f4]/60"
              />
            </div>
            <button onClick={openCreate} className="flex items-center gap-2 rounded-sm bg-[#66c0f4] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0e141b] transition-all hover:bg-[#1999ff]">
              <Plus size={18} /> Add Game
            </button>
          </div>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Total', value: games.length, color: 'text-white' },
            { label: 'Live', value: games.filter((g) => g.status === 'live').length, color: 'text-[#66c0f4]' },
            { label: 'Locked', value: games.filter((g) => g.locked).length, color: 'text-[#f5c518]' },
          ].map((s) => (
            <div key={s.label} className="rounded-sm border border-[#2a3f55] bg-[#16202d] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8f98a0]">{s.label}</p>
              <p className={`mt-2 text-2xl font-extrabold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {filteredGames.map((game, i) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d] p-5 shadow-xl transition-all duration-300 hover:border-[#66c0f4]/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className={`rounded-sm border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${STATUS_BADGE[game.status]}`}>{game.status}</span>
                <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${game.locked ? 'text-[#8f98a0]/60' : 'text-[#8f98a0]/40'}`}>
                  {game.locked ? <Lock size={12} /> : <Unlock size={12} />} {game.locked ? 'Locked' : 'Unlocked'}
                </span>
              </div>

              <div className="mb-5 rounded-sm border border-[#2a3f55] bg-[#16202d]/50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838]">
                    <Gamepad2 className="text-[#66c0f4]" size={20} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-extrabold uppercase leading-tight text-white">{game.name}</h3>
                    <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-[#8f98a0]">{game.publisher}</p>
                  </div>
                </div>
              </div>

              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#8f98a0]">Price</p>
                  <p className="text-2xl font-extrabold text-[#5ba32b]">{game.price}</p>
                </div>
                <div className="text-right">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#8f98a0]">Stock</p>
                  <p className="text-sm font-bold text-[#c7d5e0]">{game.stock}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => openEdit(game)}
                  disabled={!!game.locked}
                  title={game.locked ? 'Unlock to edit' : 'Edit'}
                  className={`${actionBtn} ${game.locked ? disabledBtn : 'border-[#2a3f55] bg-[#1b2838] text-[#c7d5e0] hover:bg-[#2a3f55]'}`}
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => toggleLock(game)}
                  title={game.locked ? 'Unlock' : 'Lock'}
                  className={`${actionBtn} border-[#2a3f55] bg-[#1b2838] text-[#c7d5e0] hover:bg-[#2a3f55]`}
                >
                  {game.locked ? <Unlock size={16} /> : <Lock size={16} />}
                </button>
                <button
                  onClick={() => deleteGame(game)}
                  disabled={!!game.locked}
                  title={game.locked ? 'Unlock to delete' : 'Delete'}
                  className={`${actionBtn} ${game.locked ? disabledBtn : 'border-[#2a3f55] bg-[#1b2838] text-[#c7d5e0] hover:border-[#d94141]/30 hover:bg-[#d94141]/20 hover:text-[#d94141]'}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredGames.length === 0 && <div className="mt-14 text-center text-white/60">No games match your search.</div>}
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && closeModal()}
          >
            <motion.div
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b0b10] p-6 shadow-[0_0_90px_-30px_rgba(99,102,241,0.45)]"
              initial={{ scale: 0.96, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, y: 12, opacity: 0 }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#a5b4fc]">{modal.mode === 'create' ? 'Add Game' : 'Edit Game'}</p>
                  <h2 className="text-2xl font-extrabold uppercase leading-tight">{modal.mode === 'create' ? 'New Listing' : modal.game?.name}</h2>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">{modal.mode === 'create' ? 'Create a new entry' : modal.game?.publisher}</p>
                </div>
                <button onClick={closeModal} aria-label="Close" className="rounded-xl border border-white/10 bg-white/[0.04] p-2 transition hover:bg-white/10">
                  <X size={18} className="text-white/80" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={label}>Name</label>
                  <input value={form.name} onChange={(e) => setField('name', e.target.value)} placeholder="e.g. GTA V" className={input} />
                </div>
                <div>
                  <label className={label}>Publisher</label>
                  <input value={form.publisher} onChange={(e) => setField('publisher', e.target.value)} placeholder="e.g. Rockstar" className={input} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={label}>Price</label>
                    <input value={form.price} onChange={(e) => setField('price', e.target.value)} placeholder="e.g. 5,500 DA" className={input} />
                  </div>
                  <div>
                    <label className={label}>Stock</label>
                    <input value={form.stock} onChange={(e) => setField('stock', e.target.value)} placeholder="Unlimited / 0 / 25" className={input} />
                  </div>
                </div>
                <div>
                  <label className={label}>Status</label>
                  <select value={form.status} onChange={(e) => setField('status', e.target.value as GameStatus)} className={input}>
                    <option value="live">live</option>
                    <option value="pending">pending</option>
                    <option value="archived">archived</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button onClick={closeModal} className="flex-1 rounded-sm border border-[#2a3f55] bg-[#1b2838] py-3 text-xs font-bold uppercase tracking-wider text-[#c7d5e0] transition-all hover:bg-[#2a3f55]">Cancel</button>
                <button onClick={saveGame} className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#66c0f4] py-3 text-xs font-bold uppercase tracking-wider text-[#0e141b] transition-all hover:bg-[#1999ff]">
                  <CheckCircle2 size={16} />
                  Save
                </button>
              </div>

              {modal.mode === 'edit' && modal.game?.locked && (
                <div className="mt-4 flex items-center gap-2 text-xs text-amber-200/80">
                  <AlertTriangle size={14} />
                  This game is locked. Unlock it to edit.
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-xl border border-white/10 bg-black/60 px-4 py-3 text-sm text-white/90 shadow-lg backdrop-blur"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}