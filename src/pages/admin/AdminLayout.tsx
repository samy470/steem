import { Link, Outlet, useLocation } from 'react-router-dom';
import { Users, Gamepad2, LayoutDashboard, ShieldCheck, Banknote, LogOut, User } from 'lucide-react';

const navItems = [
  { name: 'Overview', path: '/admin', icon: LayoutDashboard, exact: true },
  { name: 'Operator Profile', path: '/admin/profile', icon: Users },
  { name: 'User Management', path: '/admin/users', icon: Users },
  { name: 'Game Catalog', path: '/admin/games', icon: Gamepad2 },
  { name: 'Pricing Engine', path: '/admin/pricing', icon: Banknote },
  { name: 'Audit Logs', path: '/admin/audit', icon: ShieldCheck },
];

export default function AdminLayout({username}: {username: string}) {
  const { pathname } = useLocation();

  const isActive = (path: string, exact?: boolean) => (exact ? pathname === path : pathname.startsWith(path));
  const current = navItems.find((i) => isActive(i.path, i.exact));

  return (
    <div className="relative flex min-h-screen bg-[#0e141b] text-white">
      <aside className="fixed bottom-0 left-0 top-0 z-40 flex w-72 flex-col border-r border-[#2a3f55] bg-[#16202d]">
        <div className="border-b border-[#2a3f55] p-8 pt-10">
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] transition-all group-hover:border-[#66c0f4]">
              <ShieldCheck size={20} className="text-[#66c0f4]" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-[#c7d5e0]">SYSTEM <span className="text-[#66c0f4]">ADMIN</span></h1>
              <p className="-mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#8f98a0]">Control Center</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-6">
          {navItems.map(({ name, path, icon: Icon, exact }) => {
            const active = isActive(path, exact);
            return (
              <Link
                key={path}
                to={path}
                className={`group flex items-center gap-3 border-l-4 px-5 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  active ? 'border-l-[#66c0f4] bg-[#1b2838] text-white' : 'border-l-transparent text-[#8f98a0] hover:bg-[#1b2838]/50 hover:text-white'
                }`}
              >
                <Icon size={18} className={active ? 'text-[#66c0f4]' : 'text-[#8f98a0] group-hover:text-gray-300'} />
                {name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="relative z-10 ml-72 flex min-h-screen flex-1 flex-col">
        <header className="fixed left-72 right-0 z-30 flex h-20 items-center justify-between border-b border-[#2a3f55] bg-[#16202d]/80 px-10 backdrop-blur-md">
          <h3 className="text-sm font-black uppercase tracking-widest text-[#c7d5e0]">{current?.name || 'Dashboard'}</h3>

          <div className="flex items-center gap-6">
            <div className="h-8 w-px bg-[#2a3f55]" />
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#8f98a0]">Root Access</p>
                <p className="text-xs font-black text-white">{username || 'ADMIN_USER'}</p>
              </div>
              <Link to="/admin/profile" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838] text-[#66c0f4] transition-all hover:border-[#66c0f4]">
                <User size={20} />
              </Link>
              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = '/Login';
                }}
                title="Sign Out"
                className="rounded-sm border border-red-500/20 bg-red-500/10 p-2.5 text-red-500 transition-all hover:bg-red-500 hover:text-white"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </header>

        <main className="mt-20 min-w-0 flex-1 overflow-x-hidden p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}