import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogIn } from 'lucide-react';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { t } from '../components/i18n';

const input =
  'w-full box-border rounded-[10px] border border-white/10 bg-white/5 px-3.5 py-2.5 text-[0.95rem] text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#66c0f4] focus:bg-[#1b2838]/80 rtl:text-right';
const label = 'mb-1.5 block text-[0.82rem] font-semibold uppercase tracking-wide text-white/50';
const ROLES = ['admin', 'publisher', 'customer'] as const;

const Register = () => {
  const navigate = useNavigate();
  const lang = useSelector((s: RootState) => s.language.lang);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({ username: '', email: '', password: '', confirmPassword: '', role: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setData((p) => ({ ...p, [e.target.id]: e.target.value }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (data.password !== data.confirmPassword) return setError(t(lang, 'passMatchError'));
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) navigate('/login');
      else setError(result.message);
    } catch {
      setError(t(lang, 'serverError'));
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
        <h2 className="mb-6 text-[1.6rem] font-extrabold tracking-tight">{t(lang, 'register2')}</h2>

        <form onSubmit={handleRegister}>
          <div className="mb-4 flex flex-col">
            <label htmlFor="username" className={label}>{t(lang, 'username')}</label>
            <input id="username" type="text" value={data.username} onChange={handleChange} className={input} required autoComplete="username" />
          </div>

          <div className="mb-4 flex flex-col">
            <label htmlFor="email" className={label}>{t(lang, 'email')}</label>
            <input id="email" type="email" value={data.email} onChange={handleChange} className={input} required autoComplete="email" />
          </div>

          <div className="mb-4 space-y-4 border-t border-white/5 pt-6">
            <p className="text-center text-[10px] font-black uppercase tracking-[3px] text-gray-600">{t(lang, 'chooseRole')}</p>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setData((p) => ({ ...p, role: r }))}
                  className={`rounded-xl py-2 text-[10px] font-black transition-all ${data.role === r
                      ? 'bg-[#6366f1] text-white'
                      : 'border border-[#6366f1]/20 bg-[#6366f1]/10 text-[#6366f1] hover:bg-[#6366f1] hover:text-white'
                    }`}
                >
                  {t(lang, r)}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 flex flex-col">
            <label htmlFor="password" className={label}>{t(lang, 'password')}</label>
            <input id="password" type={showPassword ? 'text' : 'password'} value={data.password} onChange={handleChange} className={input} required autoComplete="new-password" />
          </div>

          <div className="mb-4 flex flex-col">
            <label htmlFor="confirmPassword" className={label}>{t(lang, 'confirmPassword')}</label>
            <input id="confirmPassword" type={showPassword ? 'text' : 'password'} value={data.confirmPassword} onChange={handleChange} className={input} required autoComplete="new-password" />
          </div>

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

          {error && (
            <p className="mt-2.5 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-[0.82rem] text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full cursor-pointer rounded bg-[#66c0f4] py-3 text-[0.85rem] font-extrabold uppercase tracking-widest text-[#0e141b] transition hover:bg-[#1999ff] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? '...' : t(lang, 'createAccount')}
          </button>

          <div className="mt-5 flex items-center justify-center gap-2 text-[0.88rem] text-white/45 rtl:flex-row-reverse">
            <p className="m-0">{t(lang, 'alreadyAccount')}</p>
            <button
              type="button"
              aria-label="Go to login"
              onClick={() => navigate('/Login')}
              className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-indigo-500/15 text-indigo-400 transition-all duration-300 hover:rotate-[360deg] hover:scale-110 hover:bg-indigo-500 hover:text-white"
            >
              <LogIn size={18} />
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Register;