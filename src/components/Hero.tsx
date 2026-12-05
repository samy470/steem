import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { t } from './i18n';
import { CoverBackground } from './CoverBackground';

const Hero = () => {
  const lang = useSelector((s: RootState) => s.language.lang);

  return (
    <section className="relative flex h-screen min-h-[800px] w-full items-center justify-center overflow-hidden bg-[#0e141b]">
      <div className="absolute inset-0 z-[1]">
        <CoverBackground />
      </div>

      <div className="pointer-events-none relative z-10 h-full w-full [&_*]:pointer-events-auto">
        <div className="container mx-auto flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex max-w-4xl flex-col items-center space-y-6"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="h-1 w-12 rounded-sm bg-[#66c0f4]" />
              <p className="text-xs font-bold uppercase tracking-[0.5em] text-[#8f98a0]">
                {t(lang, 'officialDistribution')}
              </p>
              <div className="h-1 w-12 rounded-sm bg-[#66c0f4]" />
            </div>

            <h1 className="mb-6 text-6xl font-black uppercase leading-[0.9] tracking-tighter text-white md:text-8xl">
              {t(lang, 'discover')} <span className="text-[#66c0f4]">{t(lang, 'download')}</span> <br />
              {t(lang, 'dominate')}
            </h1>

            <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-[#8f98a0] lg:text-xl">
              {t(lang, 'heroDesc')}
            </p>

            <div className="flex flex-col items-center justify-center gap-6 pt-10 sm:flex-row">
              <Link
                to="/Shop"
                className="group flex items-center gap-4 rounded-sm bg-[#66c0f4] px-10 py-4 text-xs font-black uppercase tracking-widest text-[#0e141b] shadow-xl transition-all hover:bg-[#1999ff] hover:text-white"
              >
                <span>{t(lang, 'exploreStore')}</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
