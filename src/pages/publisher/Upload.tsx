import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Upload, Image as ImageIcon, Layers, Monitor, CheckCircle2, Plus, ChevronRight, ChevronLeft,
  Save, Gamepad2, FileCode, Cpu, HardDrive, MemoryStick,
} from 'lucide-react';

const STEPS = [
  { id: 1, name: 'Basic Info', icon: Gamepad2 },
  { id: 2, name: 'Media assets', icon: ImageIcon },
  { id: 3, name: 'Builds', icon: FileCode },
  { id: 4, name: 'Requirements', icon: Monitor },
  { id: 5, name: 'Review', icon: CheckCircle2 },
];

const label = 'text-[10px] font-black uppercase tracking-[0.3em] text-[#8f98a0]';
const field = 'w-full rounded-sm border border-[#2a3f55] bg-[#1b2838] px-5 py-4 text-sm font-bold text-white outline-none transition-all focus:border-[#66c0f4]';
const specField = 'w-full rounded-sm border border-[#2a3f55] bg-[#1b2838] px-5 py-3 text-sm font-bold text-white outline-none focus:border-[#66c0f4]';
const drop = 'group flex cursor-pointer items-center justify-center rounded-sm border-2 border-dashed border-[#2a3f55] bg-[#0e141b] transition-all hover:border-[#66c0f4]/50';
const dropIcon = 'text-[#8f98a0] transition-all group-hover:text-[#66c0f4]';

const BUILDS = [
  { os: 'Windows 64-bit', icon: Monitor },
  { os: 'macOS Universal', icon: Layers },
  { os: 'Linux (Ubuntu/SteamOS)', icon: FileCode },
];

const SPECS = [
  { icon: Cpu, name: 'Processor', min: 'i5-8400 or Ryzen 5 2600', rec: 'i7-10700K or Ryzen 7 5800X' },
  { icon: MemoryStick, name: 'RAM', min: '8 GB', rec: '16 GB' },
  { icon: Layers, name: 'Graphics', min: 'GTX 1060 or RX 580', rec: 'RTX 3070 or RX 6800 XT' },
  { icon: HardDrive, name: 'Storage', min: '50 GB', rec: '50 GB (SSD Recommended)' },
];

const Select = ({ title, options }: { title: string; options: string[] }) => (
  <div className="space-y-2">
    <label className={label}>{title}</label>
    <select className={`${field} cursor-pointer appearance-none`}>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  </div>
);

const Slide = ({ children, className = 'space-y-8' }: { children: React.ReactNode; className?: string }) => (
  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className={className}>{children}</motion.div>
);

const stepContent: Record<number, React.ReactNode> = {
  1: (
    <Slide>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-2">
          <label className={label}>Game Title</label>
          <input type="text" placeholder="e.g. Cyber Neon: Overdrive" className={field} />
        </div>
        <div className="space-y-2">
          <label className={label}>Base Price (DA)</label>
          <input type="number" placeholder="4500" className={field} />
        </div>
      </div>
      <div className="space-y-2">
        <label className={label}>Short Description</label>
        <textarea rows={3} placeholder="Enter a brief summary for the store page..." className={`${field} resize-none`} />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Select title="Genre" options={['Select Genre', 'Action', 'RPG', 'Strategy', 'Indie']} />
        <Select title="Age Rating" options={['PEGI 3', 'PEGI 12', 'PEGI 16', 'PEGI 18']} />
        <div className="space-y-2">
          <label className={label}>Language Support</label>
          <div className="flex gap-2">
            {['EN', 'FR', 'AR'].map((l) => (
              <div key={l} className="flex-1 cursor-pointer rounded-sm border border-[#2a3f55] bg-[#1b2838] py-4 text-center text-xs font-black transition-all hover:border-[#66c0f4]">{l}</div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  ),

  2: (
    <Slide className="space-y-10">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="space-y-4 md:col-span-1">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-[#66c0f4]">Main Capsule</h4>
          <div className={`${drop} aspect-[2/3] flex-col gap-4`}>
            <Upload size={32} className={dropIcon} />
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8f98a0]">300x450px</p>
          </div>
        </div>
        <div className="space-y-4 md:col-span-2">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-[#66c0f4]">Store Screenshots (Min 3)</h4>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className={`${drop} aspect-video flex-col gap-2`}>
                <ImageIcon size={24} className={dropIcon} />
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#8f98a0]">Screenshot #{n}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-[#66c0f4]">Cinematic Trailer</h4>
        <div className={`${drop} h-32 gap-4`}>
          <FileCode size={24} className={dropIcon} />
          <span className="text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all group-hover:text-white">Click to upload .mp4 or .mov</span>
        </div>
      </div>
    </Slide>
  ),

  3: (
    <Slide>
      <div className="rounded-sm border border-[#2a3f55] bg-[#1b2838] p-8">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black uppercase italic text-white">Active Build Configuration</h3>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#8f98a0]">Manage versioning and platform distribution</p>
          </div>
          <div className="rounded-sm border border-[#5ba32b]/20 bg-[#5ba32b]/10 px-3 py-1 text-[10px] font-black uppercase text-[#5ba32b]">v1.0.0-Stable</div>
        </div>
        <div className="space-y-4">
          {BUILDS.map(({ os, icon: Icon }) => (
            <div key={os} className="group flex items-center justify-between rounded-sm border border-[#2a3f55] bg-[#0e141b] p-6 transition-all hover:border-[#66c0f4]/30">
              <div className="flex items-center gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#16202d] text-[#66c0f4]">
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-wider text-white">{os}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-[#8f98a0]">Status: No Build detected</p>
                </div>
              </div>
              <button className="flex items-center gap-2 rounded-sm border border-[#1a73e8]/20 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-[#1a73e8] transition-all hover:bg-[#1a73e8]/10 hover:text-white">
                <Plus size={14} /> Upload Build
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-sm border-l-4 border-l-[#f5c518] bg-[#16202d] p-6">
        <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-[#f5c518]">Warning: Version Safety</p>
        <p className="text-[11px] font-bold text-[#8f98a0]">Ensure your build is scanned for malware and doesn't contain external DRM. Use our SDK for best compatibility.</p>
      </div>
    </Slide>
  ),

  4: (
    <Slide className="space-y-12">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {(['min', 'rec'] as const).map((key) => (
          <section key={key} className="space-y-6">
            <h4 className="mb-8 text-[10px] font-black uppercase tracking-[0.4em] text-[#66c0f4]">{key === 'min' ? 'Minimum Specifications' : 'Recommended Specs'}</h4>
            <div className="space-y-6">
              {SPECS.map(({ icon: Icon, name, ...ph }) => (
                <div key={name} className="space-y-2">
                  <label className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-[#8f98a0]"><Icon size={12} /> {name}</label>
                  <input type="text" placeholder={ph[key]} className={specField} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Slide>
  ),

  5: (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-10 py-10 text-center">
      <div className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full border border-[#5ba32b]/30 bg-[#5ba32b]/10 shadow-[0_0_50px_rgba(91,163,43,0.1)]">
        <CheckCircle2 size={48} className="text-[#5ba32b]" />
      </div>
      <h2 className="text-4xl font-black uppercase italic leading-none tracking-tighter text-white">Configuration <span className="text-[#66c0f4]">Complete</span></h2>
      <p className="mx-auto max-w-lg text-sm font-bold leading-relaxed text-[#8f98a0]">
        Your asset draft is ready for submission to the System Administration. Once approved, it will be visible to all verified clients globally.
      </p>
      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 text-left md:grid-cols-3">
        {[['Build Integrity', 'PASSED'], ['Media Coverage', '4 SCREENSHOTS'], ['Listing Fee', 'WAIVED (Beta)']].map(([t, v]) => (
          <div key={t} className="rounded-sm border border-[#2a3f55] bg-[#16202d] p-6">
            <p className="mb-2 text-[9px] font-black uppercase tracking-widest text-[#66c0f4]">{t}</p>
            <p className="text-sm font-black italic text-white">{v}</p>
          </div>
        ))}
      </div>
    </motion.div>
  ),
};

export default function GameUploadFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = () => {
    setIsSubmitting(true);
    setTimeout(() => navigate('/publisher/my-games'), 2000);
  };

  return (
    <div className="relative min-h-screen bg-transparent p-8 pt-24 text-white">
      <div className="container relative z-10 mx-auto max-w-6xl">
        <Link to="/publisher/my-games" className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all hover:text-white">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Catalog
        </Link>

        <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <div className="h-6 w-1 rounded-sm bg-[#1a73e8]" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1a73e8]">Standard asset submission</p>
            </div>
            <h1 className="text-5xl font-black uppercase italic leading-none tracking-tighter">BUILD <span className="text-[#1a73e8]">SUBMISSION</span></h1>
          </div>

          <div className="flex items-center gap-1">
            {STEPS.map(({ id, name, icon: Icon }, i) => (
              <div key={id} className="flex items-center gap-1">
                <div
                  title={name}
                  className={`flex h-10 w-10 items-center justify-center rounded-sm border transition-all duration-300 ${
                    step >= id ? 'border-[#66c0f4] bg-[#1b2838] text-[#66c0f4] shadow-[0_0_15px_rgba(102,192,244,0.15)]' : 'border-[#2a3f55] bg-transparent text-[#8f98a0]'
                  }`}
                >
                  <Icon size={18} />
                </div>
                {i < STEPS.length - 1 && <div className={`h-px w-8 ${step > id ? 'bg-[#66c0f4]' : 'bg-[#2a3f55]'}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex min-h-[500px] flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-white/5 p-10 shadow-2xl">
          <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#1a73e8]/30 to-transparent" />

          <div>
            <div className="mb-12 flex items-center gap-4">
              <span className="select-none text-4xl font-black italic text-[#66c0f4]/20">0{step}</span>
              <h2 className="text-xl font-black uppercase italic tracking-widest text-white">{STEPS[step - 1].name}</h2>
            </div>
            {stepContent[step]}
          </div>

          <div className="mt-20 flex items-center justify-between border-t border-[#2a3f55] pt-10">
            <button
              onClick={() => setStep((s) => Math.max(s - 1, 1))}
              disabled={step === 1}
              className={`flex items-center gap-3 rounded-sm px-8 py-4 text-[10px] font-black uppercase tracking-widest transition-all ${
                step === 1 ? 'cursor-not-allowed text-[#8f98a0] opacity-20' : 'text-[#8f98a0] hover:bg-[#1b2838] hover:text-white'
              }`}
            >
              <ChevronLeft size={16} /> Previous Configuration
            </button>

            {step < STEPS.length ? (
              <button
                onClick={() => setStep((s) => Math.min(s + 1, STEPS.length))}
                className="flex items-center gap-3 rounded-sm bg-[#66c0f4] px-10 py-4 text-[10px] font-black uppercase tracking-widest text-[#0e141b] shadow-[0_0_20px_rgba(102,192,244,0.15)] transition-all hover:bg-[#1999ff]"
              >
                Continue to Next Step <ChevronRight size={16} strokeWidth={3} />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={isSubmitting}
                className="flex items-center gap-3 rounded-sm bg-[#5ba32b] px-12 py-4 text-[10px] font-black uppercase tracking-widest text-white shadow-[0_0_30px_rgba(91,163,43,0.2)] transition-all hover:bg-[#68bc31]"
              >
                {isSubmitting ? 'Integrating with System...' : 'Submit to Asset Repository'} <Save size={16} strokeWidth={3} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}