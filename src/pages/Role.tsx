import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, User, Shield, Bell, CreditCard, Store, Lock, Eye, Users, DollarSign, Box,
  Settings, Globe, ShieldAlert, Activity, LogOut, ChevronRight, Search, CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

type Section = { id: string; name: string; icon: LucideIcon; description: string };
type RoleData = { title: string; subtitle: string; accent: string; sections: Section[] };

const ROLE_DATA: Record<string, RoleData> = {
  publisher: {
    title: 'STUDIO',
    subtitle: 'PROVIDER INTERFACE',
    accent: '#5c6bc0',
    sections: [
      { id: 'studio', name: 'Studio Profile', icon: Store, description: 'Public entity information' },
      { id: 'team', name: 'Team & Roles', icon: Users, description: 'Manage collaborator access' },
      { id: 'finance', name: 'Payouts & Finance', icon: DollarSign, description: 'Revenue and tax info' },
      { id: 'storefront', name: 'Storefront Config', icon: Settings, description: 'Global listing preferences' },
      { id: 'builds', name: 'Build Management', icon: Box, description: 'Release configuration settings' },
    ],
  },
  admin: {
    title: 'SYSTEM',
    subtitle: 'ADMINISTRATIVE CONFIG',
    accent: '#b0bec5',
    sections: [
      { id: 'platform', name: 'Platform Config', icon: Globe, description: 'Global system variables' },
      { id: 'moderation', name: 'Moderation', icon: Shield, description: 'Content & User control' },
      { id: 'commerce', name: 'Commerce & Fraud', icon: ShieldAlert, description: 'Transaction monitoring' },
      { id: 'logs', name: 'System Logs', icon: Activity, description: 'Real-time audit trail' },
    ],
  },
  customer: {
    title: 'ACCOUNT',
    subtitle: 'USER PREFERENCES',
    accent: '#1a73e8',
    sections: [
      { id: 'profile', name: 'Profile', icon: User, description: 'Public identity settings' },
      { id: 'security', name: 'Security', icon: Lock, description: 'Auth & 2FA management' },
      { id: 'payments', name: 'Payments', icon: CreditCard, description: 'Saved methods & history' },
      { id: 'notifications', name: 'Notifications', icon: Bell, description: 'Platform alert preferences' },
      { id: 'store', name: 'Store Prefs', icon: Store, description: 'Discovery & content content' },
      { id: 'privacy', name: 'Privacy', icon: Eye, description: 'Visibility and data usage' },
    ],
  },
};

export default function Role({role, username}: {role: string | null, username: string}) {
  const roleData = ROLE_DATA[role as string] ?? ROLE_DATA.customer;
  const [activeId, setActiveId] = useState(roleData.sections[0].id);
  const active = roleData.sections.find((s) => s.id === activeId) ?? roleData.sections[0];
  const { accent } = roleData;

  return (
    <div className="min-h-screen bg-transparent px-8 pb-20 pt-24 text-[#c7d5e0]">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-white/5 pb-10 md:flex-row md:items-end">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 transition-all hover:text-white">
              <ArrowLeft size={14} /> Back to System
            </Link>
            <div className="mb-2 flex items-center gap-4">
              <div className="h-8 w-1.5 rounded-full" style={{ background: accent }} />
              <p className="text-[11px] font-black uppercase tracking-[0.4em]" style={{ color: accent }}>{roleData.subtitle}</p>
            </div>
            <h1 className="text-5xl font-black uppercase italic leading-none tracking-tighter text-white">
              {roleData.title} <span className="text-white/20">/</span> SETTINGS
            </h1>
          </div>

          <div className="flex items-center gap-6 rounded-sm border border-white/10 bg-white/5 p-4 backdrop-blur-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-white/10 bg-[#050608]">
              <User size={24} style={{ color: accent }} />
            </div>
            <div>
              <p className="text-sm font-black uppercase leading-tight tracking-wider text-white">{username}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/40">Status: System Active</p>
            </div>
            <div className="ml-6 border-l border-white/10 pl-6">
              <button className="rounded-sm p-2 text-white/40 transition-all hover:bg-white/5 hover:text-red-400">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_1fr]">
          <nav className="space-y-1.5">
            <div className="relative mb-6">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Filter settings..."
                className="w-full rounded-sm border border-white/10 bg-white/5 py-3 pl-10 pr-4 text-xs font-bold text-white outline-none transition-all focus:border-white/30"
              />
            </div>

            {roleData.sections.map(({ id, name, icon: Icon }) => {
              const on = activeId === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveId(id)}
                  style={{ borderLeftColor: on ? accent : 'transparent', backgroundColor: on ? `${accent}10` : undefined }}
                  className={`group flex w-full items-center justify-between rounded-sm border-l-4 px-5 py-4 text-left transition-all ${
                    on ? 'text-white' : 'text-white/40 hover:bg-white/[0.03] hover:text-white/70'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon size={18} strokeWidth={on ? 2.5 : 2} />
                    <span className="text-[11px] font-black uppercase tracking-widest">{name}</span>
                  </div>
                  <ChevronRight size={14} className={`opacity-0 transition-all group-hover:opacity-100 ${on ? 'opacity-30' : ''}`} />
                </button>
              );
            })}
          </nav>

          <main className="relative min-h-[600px] overflow-hidden rounded-sm border border-white/5 bg-white/[0.02] p-12 shadow-2xl">
            <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 bg-[radial-gradient(circle,rgba(255,255,255,0.02),transparent)]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-12"
              >
                <div>
                  <h2 className="mb-2 text-3xl font-black uppercase italic tracking-tighter text-white">{active.name}</h2>
                  <p className="max-w-xl text-sm font-medium leading-relaxed text-white/40">
                    {active.description}. Configure your parameters to optimize your {role} experience on the system.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {[1, 2].map((i) => (
                      <div key={i} className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/30">Parameter Configuration {i}</label>
                        <input type="text" defaultValue={`Setting_V${i}.config`} className="w-full rounded-sm border border-white/10 bg-[#050608] px-5 py-4 text-sm text-white outline-none transition-all focus:border-white/30" />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between rounded-sm border border-white/10 bg-white/5 p-8 transition-all hover:border-white/20">
                    <div>
                      <p className="mb-1 text-sm font-black uppercase tracking-widest text-white">Advanced Mode Configuration</p>
                      <p className="text-xs font-medium text-white/40">Toggle high-density interface and full system logs</p>
                    </div>
                    <div className="h-6 w-12 cursor-pointer rounded-full bg-white/10 p-1 transition-all hover:bg-white/20">
                      <div className="h-4 w-4 rounded-full bg-white/30" />
                    </div>
                  </div>

                  <div className="rounded-sm border border-white/10 bg-white/5 p-8">
                    <div className="mb-6 flex items-start gap-4">
                      <div className="rounded-sm border border-yellow-500/20 bg-yellow-500/10 p-2 text-yellow-500">
                        <Shield size={20} />
                      </div>
                      <div>
                        <p className="mb-1 text-sm font-black uppercase tracking-widest text-white">Critical Verification Required</p>
                        <p className="max-w-md text-xs font-medium leading-relaxed text-white/40">
                          Some settings in this sequence require hardware key authorization or 2FA syncing. Consult global security logs.
                        </p>
                      </div>
                    </div>
                    <button className="border-b border-yellow-500/20 text-[10px] font-black uppercase tracking-widest text-yellow-500/80 transition-all hover:text-yellow-500">
                      Initialize Security Check
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-6 border-t border-white/5 pt-12">
                  <button
                    style={{ backgroundColor: accent }}
                    className="flex items-center gap-3 rounded-sm px-10 py-4 text-[11px] font-black uppercase tracking-widest text-black shadow-xl transition-all hover:brightness-110"
                  >
                    Apply Settings <CheckCircle2 size={16} />
                  </button>
                  <button className="text-[11px] font-black uppercase tracking-widest text-white/30 transition-all hover:text-white">Discard Changes</button>
                </div>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        <div className="mt-20 border-t border-white/5 pt-10 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-white/20">System Terminal v4.2.0-STABLE — Role: {role}</p>
        </div>
      </div>

      <div className="pointer-events-none fixed right-0 top-0 -z-10 h-[80vh] w-[80vw] -translate-y-1/2 translate-x-1/2 bg-[radial-gradient(circle,rgba(26,115,232,0.05),transparent)] blur-[100px]" />
    </div>
  );
}