import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Settings, User, LogOut, ChevronDown, Zap, Search } from 'lucide-react';
import { setSearchQuery, clearCart, clearWishlist } from '../redux/shopSlice';
import { setLanguage } from '../redux/languageSlice';
import type { RootState, AppDispatch } from '../redux/store';
import { t } from './i18n';
import type { Language } from './i18n'

const LANGS: Record<Language, string> = { en: 'EN', fr: 'FR' };
const HIDDEN_ON = ['/Login', '/Registration'];
type UserRole = "admin" | "publisher" | "customer" | null;

const ROLE_MENUS: Record<string, { label: string; items: [string, string][] }> = {
  admin: {
    label: 'adminConsole',
    items: [['/admin/games', 'inventoryManagement'], ['/admin/audit', 'auditLog'], ['/admin/pricing', 'pricingSettings']],
  },
  publisher: {
    label: 'providerPortal',
    items: [['/publisher/my-games', 'myGames'], ['/publisher/analytics', 'analytics'], ['/publisher/settings', 'settings']],
  },
  customer: {
    label: 'clientPortal',
    items: [['/customer/purchases', 'myPurchases'], ['/customer/wishlist', 'myWishlist']],
  },
};

function NavBar({ isLoggedIn, setIsLoggedIn, username, setUsername, role, setRole }: { isLoggedIn: boolean, setIsLoggedIn: (value: boolean) => void, username: string, setUsername: (value: string) => void, role: UserRole, setRole: (value: UserRole) => void }) {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lang = useSelector((s: RootState) => s.language.lang);

  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState<'role' | 'user' | null>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      dispatch(setSearchQuery(query));
    }, 180);

    return () => window.clearTimeout(timeoutId);
  }, [dispatch, query]);

  function handleLogout() {
    setIsLoggedIn(false)
    setUsername('')
    setRole(null)
    dispatch(clearCart());
    dispatch(clearWishlist());
    localStorage.removeItem('token')
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/')
  }

  if (HIDDEN_ON.includes(pathname) || pathname.includes('/admin')) return null;

  const closeAll = () => {
    setDropdown(null);
    setMenuOpen(false);
  };
  const roleMenu = ROLE_MENUS[role as string];

  return (
    <nav
      className="fixed inset-x-0 top-0 z-[1000] border-b border-[#2a3f55] bg-[#171a21] font-sans shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-[18px]"
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-6">
        <Link to="/" onClick={closeAll} className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xl font-extrabold tracking-tight text-white no-underline transition-opacity hover:opacity-85 rtl:flex-row-reverse">
          <span className="leading-none text-[var(--primary)]"><Zap size={22} fill="currentColor" /></span>
          <span>STEEM</span>
        </Link>

        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="hidden h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded-lg border border-white/10 bg-white/[0.07] p-0 max-[900px]:flex"
        >
          <span className={`h-0.5 w-5 rounded-sm bg-white transition-all duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 rounded-sm bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 rounded-sm bg-white transition-all duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>

        <div
          className={`flex flex-1 items-center justify-between gap-2 max-[900px]:fixed max-[900px]:inset-x-0 max-[900px]:bottom-0 max-[900px]:top-16 max-[900px]:z-[999] max-[900px]:flex-col max-[900px]:items-start max-[900px]:justify-start max-[900px]:gap-6 max-[900px]:overflow-y-auto max-[900px]:bg-[#07070e]/[0.97] max-[900px]:px-6 max-[900px]:py-8 max-[900px]:backdrop-blur-[20px] ${menuOpen ? '' : 'max-[900px]:hidden'}`}
        >
          <div className="flex flex-wrap items-center gap-1 max-[900px]:w-full max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-2 rtl:max-[900px]:items-end">
            {[['/', 'home'], ['/Shop', 'shop'], ['/Contact', 'contact']].map(([to, key]) => (
              <Link key={to} to={to} onClick={closeAll} className='whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium no-underline transition max-[900px]:w-full max-[900px]:px-4 max-[900px]:py-2.5 max-[900px]:text-[1.1rem] text-white/75 hover:bg-white/10 hover:text-white'>{t(lang, key)}</Link>
            ))}

            {roleMenu && (
              <div className="relative inline-block" ref={roleRef}>
                <button className='on max-[900px]:w-full max-[900px]:px-4 max-[900px]:py-2.5 max-[900px]:text-[1.1rem] flex cursor-pointer items-center gap-2 border border-[#66c0f4]/30 bg-transparent text-[#66c0f4] hover:border-[#66c0f4] hover:bg-[#66c0f4]/10 hover:text-white' onClick={() => setDropdown(dropdown === 'role' ? null : 'role')}>
                  {t(lang, roleMenu.label)} {dropdown === 'role' ? '▴' : '▾'}
                </button>
                {dropdown === 'role' && (
                  <div className="absolute right-0 top-[calc(100%+10px)] z-[1100] flex min-w-[220px] flex-col gap-1 rounded border border-[#2a3f55] bg-[#171a21] p-3 shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-[25px]">
                    {roleMenu.items.map(([to, key]) => (
                      <Link key={to} to={to} onClick={closeAll} className="whitespace-nowrap rounded-lg px-4 py-2.5 text-[0.85rem] font-medium text-white/70 no-underline transition-all hover:bg-white/[0.06] hover:pl-5 hover:text-white">
                        {t(lang, key)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3 max-[900px]:w-full max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-4 rtl:max-[900px]:items-end">
            {pathname === '/Shop' && (
              <div className="flex w-[350px] items-center rounded border border-[#2a3f55] bg-[#1b2838]">
                <Search className="ml-4 text-[#66c0f4]" size={18} />
                <input
                  type="text"
                  placeholder={t(lang, 'universalSearch')}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                  }}
                  className="w-full border-none bg-transparent p-3.5 text-xs font-bold text-white outline-none"
                />
              </div>
            )}

            <div className="flex items-center overflow-hidden rounded border border-[#2a3f55] bg-[#1b2838] p-0.5">
              {(Object.keys(LANGS) as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => { dispatch(setLanguage(l)); setMenuOpen(false); }}
                  aria-label={`Switch to ${l}`}
                  className={`min-w-[40px] cursor-pointer rounded-sm border px-3 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-wider transition-all ${lang === l ? 'border-[#66c0f4] bg-[#66c0f4] text-[#0e141b]' : 'border-transparent bg-transparent text-[#8f98a0] hover:bg-[#16202d] hover:text-white'
                    }`}
                >
                  {LANGS[l]}
                </button>
              ))}
            </div>

            {isLoggedIn ? (
              <div className="flex items-center gap-2 rounded border border-[#2a3f55] bg-[#1b2838] py-0.5 pl-2.5 pr-1">
                <Link to="/Settings" title="System Settings" className="flex items-center justify-center rounded-sm p-1.5 text-[#8f98a0] transition hover:bg-[#16202d] hover:text-white">
                  <Settings size={18} />
                </Link>

                <div className="relative" ref={userRef}>
                  <button
                    onClick={() => setDropdown(dropdown === 'user' ? null : 'user')}
                    className="flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#2a3f55] bg-[#16202d] py-1 pl-1 pr-2 transition hover:border-[#66c0f4] hover:bg-[#1b2838]"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#0e141b] text-[#66c0f4]">
                      <User size={16} />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#c7d5e0]">{username}</span>
                    <ChevronDown size={14} className={`text-[#8f98a0] transition-transform ${dropdown === 'user' ? 'rotate-180' : ''}`} />
                  </button>

                  {dropdown === 'user' && (
                    <div className="absolute right-0 top-[calc(100%+8px)] z-[1000] flex min-w-[180px] flex-col gap-0.5 rounded border border-[#2a3f55] bg-[#171a21] p-2 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                      <div className="mb-1 border-b border-[#2a3f55] px-2.5 py-1.5">
                        <p className="text-[0.6rem] font-black uppercase tracking-[0.2em] text-[#66c0f4]">{role}</p>
                      </div>
                      <Link to={`/${role}`} onClick={() => setDropdown(null)} className='flex w-full cursor-pointer items-center gap-2.5 rounded-sm border-none bg-transparent px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-[#8f98a0] no-underline transition hover:bg-[#1b2838] hover:text-white'>
                        <User size={14} /> {t(lang, 'viewProfile')}
                      </Link>
                      <Link to="/Settings" onClick={() => setDropdown(null)} className='flex w-full cursor-pointer items-center gap-2.5 rounded-sm border-none bg-transparent px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-[#8f98a0] no-underline transition hover:bg-[#1b2838] hover:text-white'>
                        <Settings size={14} /> {t(lang, 'preferences')}
                      </Link>
                      <div className="my-1 h-px bg-[#2a3f55]" />
                      <button onClick={handleLogout} className='flex w-full cursor-pointer items-center gap-2.5 rounded-sm border-none bg-transparent px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-[#8f98a0] no-underline transition hover:bg-[#1b2838] hover:text-white hover:!text-[#d94141]'>
                        <LogOut size={14} /> {t(lang, 'logout')}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 max-[900px]:w-full">
                <Link to="/Login" onClick={() => setMenuOpen(false)} className="whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.08] px-3.5 py-1.5 text-[0.85rem] font-semibold text-white no-underline transition-all hover:border-white/25 hover:bg-white/15 max-[900px]:w-full max-[900px]:text-center">
                  {t(lang, 'signIn')}
                </Link>
                <Link to="/Registration" onClick={() => setMenuOpen(false)} className="whitespace-nowrap rounded border border-transparent bg-[#66c0f4] px-4 py-1.5 text-[0.85rem] font-extrabold uppercase text-[#0e141b] no-underline transition-all hover:bg-[#1999ff] hover:text-white max-[900px]:w-full max-[900px]:text-center">
                  {t(lang, 'register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;