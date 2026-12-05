import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Send, User, ChevronRight, CheckCircle2, Globe, Home, ArrowLeft } from 'lucide-react';

const INFO = [
  { icon: Mail, title: 'Email', detail: 'support@platform.dz', link: 'Draft Email' },
  { icon: Globe, title: 'Social Feed', detail: '@insta-facebook-X', link: 'Follow Us' },
];

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="mb-2 block text-[10px] font-black tracking-[1.5px] text-slate-500">{label}</label>
    <div className="relative flex items-center">{children}</div>
  </div>
);

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      <div className="container relative z-10 mx-auto px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <Link
              to="/"
              className="flex items-center gap-2 rounded border border-[#2a3f55] bg-[#1b2838] px-5 py-2.5 text-[11px] font-extrabold uppercase text-[#8f98a0] no-underline transition-all duration-300 hover:border-[#1a73e8] hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-20 space-y-6 text-center">
            <div className="mb-8 flex flex-col items-center gap-4">
              <div className="h-1 w-16 rounded-sm bg-[#1a73e8]" />
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/40">Customer Service</p>
            </div>
            <h1 className="text-6xl font-black uppercase italic leading-none tracking-tighter text-white lg:text-8xl">
              DIRECT <span className="text-[#1a73e8]">SUPPORT</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-[#8f98a0]">
              Our support agents are ready to assist with technical queries, publisher inquiries, or platform feedback.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              {INFO.map(({ icon: Icon, title, detail, link }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-5 rounded border border-[#2a3f55] bg-[#16202d] p-[30px] transition-all duration-300 hover:border-[#1a73e8] hover:bg-white/5"
                >
                  <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-sm border border-[#2a3f55] bg-[#1b2838]">
                    <Icon className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase italic text-white">{title}</h3>
                    <p className="text-sm font-bold text-gray-500">{detail}</p>
                    <div className="mt-[15px] flex cursor-pointer items-center gap-[5px] text-xs font-black uppercase text-red-600/90">
                      {link} <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div className="lg:col-span-8" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="rounded border border-[#2a3f55] bg-[#16202d] p-[50px] shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-20 text-center">
                      <div className="mx-auto mb-[30px] flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-green-500/20 bg-green-500/10">
                        <CheckCircle2 className="h-16 w-16 text-green-500" />
                      </div>
                      <h2 className="mb-4 text-4xl font-extrabold uppercase italic text-white">Message Received</h2>
                      <p className="mx-auto mb-10 max-w-md text-gray-400">
                        Your message has been sent to our administration. Check your inbox for a confirmation.
                      </p>
                      <div className="flex flex-col justify-center gap-4 sm:flex-row">
                        <button
                          onClick={() => setSubmitted(false)}
                          className='flex items-center gap-2.5 rounded-sm px-[30px] py-3 text-[11px] font-black uppercase tracking-wide no-underline transition-all duration-300 cursor-pointer border border-[#2a3f55] bg-[#1b2838] text-[#8f98a0] hover:border-[#1a73e8] hover:bg-white/5 hover:text-white'
                        >
                          New message
                        </button>
                        <Link to="/" className='flex items-center gap-2.5 rounded-sm px-[30px] py-3 text-[11px] font-black uppercase tracking-wide no-underline transition-all duration-300 bg-[#1a73e8] text-white hover:bg-[#1999ff]'>
                          <Home className="h-4 w-4" />
                          Go home
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <Field label="Name">
                          <User className="absolute left-5 h-[18px] w-[18px] text-slate-600" />
                          <input required type="text" placeholder=" " className='w-full rounded bg-[#1b2838] border border-[#2a3f55] py-[18px] pr-5 font-semibold text-white outline-none transition-all duration-200 focus:border-[#1a73e8] focus:bg-white/5 pl-[50px]' />
                        </Field>
                        <Field label="Your Email">
                          <Mail className="absolute left-5 h-[18px] w-[18px] text-slate-600" />
                          <input required type="email" placeholder=" " className='w-full rounded bg-[#1b2838] border border-[#2a3f55] py-[18px] pr-5 font-semibold text-white outline-none transition-all duration-200 focus:border-[#1a73e8] focus:bg-white/5 pl-[50px]' />
                        </Field>
                      </div>

                      <Field label="Subject">
                        <input required type="text" placeholder=" " className='w-full rounded bg-[#1b2838] border border-[#2a3f55] py-[18px] pr-5 font-semibold text-white outline-none transition-all duration-200 focus:border-[#1a73e8] focus:bg-white/5 pl-5' />
                      </Field>

                      <Field label="Message">
                        <textarea required rows={5} placeholder=" " className='w-full rounded bg-[#1b2838] border border-[#2a3f55] py-[18px] pr-5 font-semibold text-white outline-none transition-all duration-200 focus:border-[#1a73e8] focus:bg-white/5 resize-none pl-5' />
                      </Field>

                      <button
                        disabled={loading}
                        type="submit"
                        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded border-none bg-[#1a73e8] p-[22px] font-black uppercase tracking-[2px] text-white transition-all duration-300 hover:bg-[#1999ff] hover:shadow-[0_0_30px_rgba(26,115,232,0.3)]"
                      >
                        {loading ? (
                          <div className="h-6 w-6 animate-spin rounded-full border-[3px] border-white/30 border-t-white" />
                        ) : (
                          <>
                            <Send className="h-5 w-5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;