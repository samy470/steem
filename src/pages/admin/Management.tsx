import { motion } from 'framer-motion';
import { Search, Filter, Check, X, MoreVertical } from 'lucide-react';

type Role = 'admin' | 'publisher' | 'customer';

const USERS: { id: string; username: string; email: string; role: Role; status: 'active' | 'banned'; joined: string }[] = [
  { id: '1', username: 'KenzITech', email: 'kenzi@example.com', role: 'admin', status: 'active', joined: '2024-01-12' },
  { id: '2', username: 'Samy_Dev', email: 'samy@pfe.dz', role: 'publisher', status: 'active', joined: '2024-01-20' },
  { id: '3', username: 'client_03', email: 'client.03@platform.dz', role: 'customer', status: 'banned', joined: '2024-02-05' },
  { id: '4', username: 'waselkouz', email: 'waselkouz@gmail.com', role: 'customer', status: 'active', joined: '2024-02-15' },
];

const ROLE_BADGE: Record<Role, string> = {
  admin: 'bg-[#66c0f4]/15 text-[#66c0f4] border border-[#66c0f4]/30',
  publisher: 'bg-amber-500/10 text-amber-500/80 border border-amber-500/20',
  customer: 'bg-[#1b2838] text-[#8f98a0] border border-[#2a3f55]',
};

const HEADERS = ['User Profile', 'Access Level', 'Join Date', 'Status', 'Actions'];
const iconBtn = 'rounded-sm p-2.5 transition-all hover:bg-[#1b2838]';

export default function Management() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="relative w-full p-8 pt-24 md:p-12">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="h-10 w-1 rounded-sm bg-[#66c0f4]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8f98a0]">Access Control</p>
            </div>
            <h1 className="text-5xl font-extrabold uppercase leading-none tracking-tight text-[#c7d5e0]">User Management</h1>
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8f98a0]" size={18} />
              <input
                type="text"
                placeholder="Search by name or email"
                className="w-64 rounded-sm border border-[#2a3f55] bg-[#1b2838] py-3.5 pl-12 pr-5 text-sm text-[#c7d5e0] shadow-inner outline-none transition-all placeholder:text-[#8f98a0] focus:border-[#66c0f4]/60"
              />
            </div>
            <button className="rounded-sm border border-[#2a3f55] bg-[#1b2838] px-5 py-3.5 transition-all hover:border-[#66c0f4]/30 hover:bg-[#16202d]">
              <Filter size={18} className="text-[#8f98a0]" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-sm border border-[#2a3f55] bg-[#16202d]"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#2a3f55] bg-[#0e141b]/50">
                  {HEADERS.map((h, i) => (
                    <th key={h} className={`px-8 py-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8f98a0] ${i === HEADERS.length - 1 ? 'text-right' : ''}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {USERS.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="group border-b border-[#2a3f55]/30 transition-colors last:border-0 hover:bg-[#1b2838]"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-sm font-bold text-[#66c0f4]">{user.username[0]}</div>
                        <div>
                          <div className="text-sm font-semibold text-[#c7d5e0]">{user.username}</div>
                          <div className="font-mono text-[11px] text-[#8f98a0]">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`rounded-sm px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${ROLE_BADGE[user.role]}`}>{user.role}</span>
                    </td>
                    <td className="px-8 py-5 font-mono text-[12px] text-[#8f98a0]">{user.joined}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${user.status === 'active' ? 'bg-[#5ba32b]' : 'bg-[#d94141]'}`} />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8f98a0]">{user.status}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-1">
                        <button title="Approve" className={`${iconBtn} text-[#5ba32b]`}><Check size={16} /></button>
                        <button title="Suspend" className={`${iconBtn} text-[#d94141]`}><X size={16} /></button>
                        <button className={`${iconBtn} text-[#8f98a0]`}><MoreVertical size={16} /></button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <div className="mt-8 flex items-center justify-between text-[11px] font-semibold text-gray-500">
          <p>Displaying {USERS.length} users</p>
          <div className="flex gap-4">
            {['Previous', 'Next'].map((l) => (
              <button key={l} className="rounded-lg px-3 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-white">{l}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}