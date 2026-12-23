import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, Megaphone } from 'lucide-react';
import { NccLogo, SdgCellLogo, SrmTrpLogo, YuvaUdaanLogo } from './BrandLogos';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { label: 'Home', hash: '#home' },
  { label: '11 Contests', hash: '#contests' },
  { label: 'Problem Bank', hash: '#problem-bank' },
  { label: 'Event Schedule', hash: '#schedule' },
  { label: 'Live Stats', hash: '#live-stats' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { settings, isLiveFirebase } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Optional Announcement Banner or Demo Preview hint */}
      {settings.announcementBanner ? (
        <div className="border-b border-[#FFFFFF]/30 bg-gradient-to-r from-[#71717A]/25 via-[#FFFFFF]/20 to-[#71717A]/25 px-4 py-1.5 text-center text-xs font-medium text-[#F4F4F5] backdrop-blur-md">
          <span className="inline-flex items-center gap-2">
            <Megaphone className="h-3.5 w-3.5 text-[#FFFFFF]" />
            {settings.announcementBanner}
          </span>
        </div>
      ) : !isLiveFirebase && location.pathname.startsWith('/admin') ? (
        <div className="border-b border-blue-400/25 bg-blue-950/80 px-4 py-1 text-center text-[11px] text-blue-200 backdrop-blur-md">
          Preview Mode (Local Storage) — Add your Firebase keys to <code className="text-[#FFFFFF]">.env</code> to go live with Firestore &amp; Auth
        </div>
      ) : null}

      <div className="mx-auto w-[94%] pt-2.5 lg:w-[80%]">
        <motion.nav
          animate={{
            paddingTop: scrolled ? '0.5rem' : '0.65rem',
            paddingBottom: scrolled ? '0.5rem' : '0.65rem',
          }}
          transition={{ duration: 0.25 }}
          className={`flex items-center justify-between rounded-2xl px-3.5 transition-all duration-300 sm:px-5 ${scrolled
            ? 'border border-[#FFFFFF]/30 bg-[#09090B]/88 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'border border-[#FFFFFF]/18 bg-[#121215]/58 backdrop-blur-md'
            }`}
        >
          {/* Left: Institutional & Event Logos */}
          <Link
            to="/"
            onClick={() => handleNavClick('#home')}
            className="flex shrink-0 items-center gap-2.5"
          >
            <div className="hidden items-center gap-2 border-r border-white/15 pr-3 xl:flex">
              <SrmTrpLogo />
              <SdgCellLogo />
              <NccLogo />
            </div>
            <YuvaUdaanLogo />
          </Link>

          {/* Center Links */}
          <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.hash}
                onClick={() => handleNavClick(item.hash)}
                className="whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#F4F4F5] transition hover:bg-white/6 hover:text-[#FFFFFF] xl:px-3 xl:text-sm"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right CTA Buttons */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              to="/register"
              className="btn-gold inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs xl:text-sm"
            >
              Register Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/register"
              className="btn-gold whitespace-nowrap rounded-xl px-3 py-1.5 text-xs"
            >
              Register
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFFFFF]/25 bg-[#121215]/80 text-zinc-100"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile & Tablet Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 w-[94%] overflow-hidden rounded-2xl border border-[#FFFFFF]/30 bg-[#09090B]/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="mb-3 flex items-center justify-center gap-2.5 border-b border-white/10 pb-3">
              <SrmTrpLogo compact />
              <SdgCellLogo />
              <NccLogo />
            </div>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.hash}
                  onClick={() => handleNavClick(item.hash)}
                  className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#F4F4F5] transition hover:bg-[#FFFFFF]/12 hover:text-[#FFFFFF]"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm"
              >
                Register Your Team (Free)
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
