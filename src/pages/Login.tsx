import type { JSX } from 'react/jsx-runtime';
import type { UserRole } from '../App';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { t } from '../components/i18n';

function Login({ setIsLoggedIn, setUsername, setRole }: { setIsLoggedIn: (value: boolean) => void, setUsername: (value: string) => void, setRole: (value: UserRole) => void }): JSX.Element {
  const navigate = useNavigate();
  const lang = useSelector((s: RootState) => s.language.lang);

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ username: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setData((p) => ({ ...p, [e.target.id]: e.target.value }));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        const role = result.user.role || 'customer';
        localStorage.setItem('token', result.token);
        localStorage.setItem('username', result.user.username);
        localStorage.setItem('role', role);

        setUsername(result.user.username);
        setRole(result.user.role)
        setIsLoggedIn(true);
        navigate('/');
      } else {
        setError(result.message || t(lang, 'invalidCreds'));
      }
    } catch {
      setError(t(lang, 'cannotConnect'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-screen flex-col items-center justify-center gap-8 overflow-hidden bg-transparent font-sans">
      <Link
        to="/"
        aria-label="Back to home"
        className="fixed left-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded border border-[#2a3f55] bg-[#1b2838] text-white transition hover:border-[#66c0f4] hover:bg-[#16202d] rtl:left-auto rtl:right-6"
      >
        <ArrowLeft size={24} />
      </Link>

      <div className="relative z-10 w-[min(400px,90vw)] rounded border border-[#2a3f55] bg-[#16202d]/70 p-10 text-white shadow-[0_40px_100px_rgba(0,0,0,0.5)] backdrop-blur-[20px] hover:border-[#66c0f4]">
        <h2 className="mb-6 text-[1.6rem] font-extrabold tracking-tight">{t(lang, 'login')}</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4 flex flex-col">
            <label htmlFor="username" className='mb-1.5 block text-[0.82rem] font-semibold uppercase tracking-wide text-white/50'>{t(lang, 'username')}</label>
            <input id="username" type="text" value={data.username} onChange={handleChange} className='w-full box-border rounded-[10px] border border-white/10 bg-white/5 px-3.5 py-2.5 text-[0.95rem] text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#66c0f4] focus:bg-[#1b2838]/80 rtl:text-right' required autoComplete="username" />
          </div>

          <div className="mb-4 flex flex-col">
            <label htmlFor="password" className='mb-1.5 block text-[0.82rem] font-semibold uppercase tracking-wide text-white/50'>{t(lang, 'password')}</label>
            <input id="password" type={showPassword ? 'text' : 'password'} value={data.password} onChange={handleChange} className='w-full box-border rounded-[10px] border border-white/10 bg-white/5 px-3.5 py-2.5 text-[0.95rem] text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#66c0f4] focus:bg-[#1b2838]/80 rtl:text-right' required autoComplete="current-password" />
            <div className="mt-2.5 flex items-center gap-2 rtl:flex-row-reverse">
              <input
                type="checkbox"
                id="showPassword"
                checked={showPassword}
                onChange={() => setShowPassword((v) => !v)}
                className="h-[17px] w-[17px] shrink-0 cursor-pointer accent-[#66c0f4]"
              />
              <label htmlFor="showPassword" className="cursor-pointer select-none text-[0.84rem] text-white/55">
                {t(lang, 'showPassword')}
              </label>
            </div>
          </div>

          {error && (
            <p className="mt-2.5 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-[0.82rem] text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full cursor-pointer rounded bg-[#66c0f4] py-3 text-[0.85rem] font-extrabold uppercase tracking-widest text-[#0e141b] transition hover:bg-[#1999ff] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? '...' : t(lang, 'signIn')}
          </button>

          <div className="mt-5 flex items-center justify-center gap-2 text-[0.88rem] text-white/45 rtl:flex-row-reverse">
            <p className="m-0">{t(lang, 'noAccount')}</p>
            <Link to="/Registration" className="font-semibold text-indigo-400 hover:text-indigo-300 hover:underline">
              {t(lang, 'registerHere')}
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Login;