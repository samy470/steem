import { Link } from 'react-router-dom';
import { ArrowLeft, User, Globe, Save, CreditCard, Bell, Shield } from 'lucide-react';

const TABS = [
  { name: 'General', icon: User, active: true },
  { name: 'Billing', icon: CreditCard },
  { name: 'Notifications', icon: Bell },
  { name: 'Security', icon: Shield },
];

const label = 'ml-1 text-[9px] font-black uppercase tracking-[0.3em] text-[#8f98a0]';
const field = 'w-full rounded-sm border border-[#2a3f55] bg-[#1b2838] px-5 py-3 text-sm font-bold text-white outline-none transition-all focus:border-[#66c0f4]';

export default function PublisherSettings() {
  return (
    <div className="relative min-h-screen bg-transparent p-8 pt-24 text-white">
      <div className="container relative z-10 mx-auto max-w-5xl">
        <Link to="/" className="group mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8f98a0] transition-all hover:text-white">
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <div className="mb-12">
          <div className="mb-2 flex items-center gap-3">
            <div className="h-6 w-1 rounded-sm bg-[#66c0f4]" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#66c0f4]">System Config</p>
          </div>
          <h1 className="mb-2 text-4xl font-black uppercase italic tracking-tighter">OPERATOR <span className="text-[#66c0f4]">PROFILE</span></h1>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <aside className="space-y-2">
            {TABS.map(({ name, icon: Icon, active }) => (
              <button
                key={name}
                className={`flex w-full items-center gap-4 rounded-sm border px-6 py-4 text-[10px] font-black uppercase italic tracking-[0.15em] transition-all duration-200 ${
                  active ? 'border-[#66c0f4] bg-[#1b2838] text-[#66c0f4]' : 'border-transparent text-[#8f98a0] hover:border-[#2a3f55] hover:bg-[#16202d] hover:text-white'
                }`}
              >
                <Icon size={16} strokeWidth={2.5} /> {name}
              </button>
            ))}
          </aside>

          <div className="space-y-8 md:col-span-3">
            <section className="relative overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d] p-8">
              <div className="mb-10 flex items-center gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4]">
                  <Globe size={16} />
                </div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#66c0f4]">Public Identity</h3>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className={label}>Publisher Name</label>
                    <input type="text" defaultValue="Phoenix Studios" className={field} />
                  </div>
                  <div className="space-y-2">
                    <label className={label}>Support Email</label>
                    <input type="email" defaultValue="hi@phoenix.io" className={field} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className={label}>Studio Bio</label>
                  <textarea defaultValue="Building the next generation of atmospheric shooters." className={`${field} h-32 resize-none`} />
                </div>
                <div className="space-y-2">
                  <label className={label}>Website URL</label>
                  <input type="text" defaultValue="https://phoenix.io" className={field} />
                </div>
              </div>

              <button className="mt-10 flex items-center gap-3 rounded-sm bg-[#66c0f4] px-10 py-4 text-[10px] font-black uppercase tracking-widest text-[#0e141b] transition-all hover:bg-[#1999ff]">
                <Save size={16} strokeWidth={3} /> Commit Configuration
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}