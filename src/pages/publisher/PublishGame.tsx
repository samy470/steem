import { Link } from 'react-router-dom';
import { Image as ImageIcon, Video, ArrowLeft, Send } from 'lucide-react';

const label = 'text-[10px] font-black uppercase tracking-widest text-gray-500';
const field = 'w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none transition-all focus:border-[var(--primary)]';
const section = 'rounded-3xl border border-white/5 bg-black/40 p-8 backdrop-blur-xl';
const dropzone = 'flex aspect-square cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-white/10 bg-black/40 text-gray-600 transition-all hover:border-[var(--primary)] hover:text-[var(--primary)]';

const CHECKS = [
  { name: 'Metadata Check', status: 'READY', color: 'text-green-500' },
  { name: 'File Verification', status: 'PENDING', color: 'text-yellow-500' },
  { name: 'Legal Approval', status: 'MISSING', color: 'text-red-500' },
];

export default function PublishGame() {
  return (
    <div className="min-h-screen bg-black p-8 pt-24 text-white">
      <div className="container mx-auto max-w-5xl">
        <Link to="/" className="mb-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 transition-colors hover:text-[var(--primary)]">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="relative z-10 mb-12">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-8 w-2 rounded-full bg-[var(--primary)] shadow-lg" />
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--primary)]">Submission Portal</p>
          </div>
          <h1 className="text-5xl font-extrabold uppercase leading-none tracking-tight">
            SUBMIT <span className="bg-gradient-to-r from-[var(--primary)] to-[#f87171] bg-clip-text text-transparent">NEW GAME</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className={section}>
              <h3 className="mb-8 text-xs font-black uppercase tracking-[3px] text-[var(--primary)]">Metadata</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className={label}>Game Title</label>
                  <input type="text" placeholder="e.g. Cyber Raid 2099" className={field} />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className={label}>Category</label>
                    <select className={`${field} appearance-none`}>
                      <option>Action</option>
                      <option>RPG</option>
                      <option>Adventure</option>
                      <option>Simulation</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className={label}>Price (DA)</label>
                    <input type="number" placeholder="2500" className={field} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={label}>Summary</label>
                  <textarea placeholder="Briefly describe the core gameplay..." className={`${field} h-32 resize-none`} />
                </div>
              </div>
            </section>

            <section className={section}>
              <h3 className="mb-8 text-xs font-black uppercase tracking-[3px] text-[var(--primary)]">Asset Pack</h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {[{ icon: ImageIcon, text: 'Upload Key Art' }, { icon: Video, text: 'Upload Trailer' }].map(({ icon: Icon, text }) => (
                  <div key={text} className={dropzone}>
                    <Icon size={32} className="mb-4" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="sticky top-24 rounded-3xl border border-white/5 bg-gray-900/60 p-8">
              <h3 className="mb-8 text-xs font-black uppercase tracking-[3px] text-gray-500">Submission Control</h3>

              <div className="mb-12 space-y-4 font-mono text-[11px]">
                {CHECKS.map(({ name, status, color }, i) => (
                  <div key={name} className={`flex items-center justify-between py-2 ${i < CHECKS.length - 1 ? 'border-b border-white/5' : ''}`}>
                    <span className="text-[9px] font-bold uppercase tracking-tighter text-gray-500">{name}</span>
                    <span className={`text-[9px] font-bold uppercase ${color}`}>{status}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => alert('Submitting for review...')}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[var(--primary)] py-4 text-xs font-bold uppercase tracking-widest text-white shadow-lg transition-all hover:bg-[#991b1b]"
                >
                  <Send size={18} /> Submit Game
                </button>
                <button
                  onClick={() => alert('Draft saved.')}
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 transition-all hover:bg-white/10 hover:text-white"
                >
                  Save as Draft
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}