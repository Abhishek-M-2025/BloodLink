import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartPulse, Menu, X } from 'lucide-react';
import { BloodLinkLogo } from './BloodLinkLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/find-donors', label: 'Find Donors', end: false },
  { to: '/blood-requests', label: 'Blood Requests', end: false },
  { to: '/donate', label: 'Donate Blood', end: false },
  { to: '/about', label: 'About Us', end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-navy/10 bg-white/95 shadow-[0_8px_28px_-12px_rgba(20,36,58,0.14)] backdrop-blur-md'
          : 'border-b border-iceblue-border/70 bg-white/85 backdrop-blur-sm'
      }`}
    >
      <div className="container-app flex min-h-[76px] items-center justify-between gap-4 py-3">
        <Link
          to="/"
          className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
          aria-label="BloodLink home"
        >
          <BloodLinkLogo variant="dark" size="md" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `group relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-crimson bg-rosewash/85'
                    : 'text-navy-muted hover:text-navy hover:bg-iceblue-soft'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-crimson"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-iceblue-border bg-iceblue px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            Demo Mode
          </span>
          <Link
            to="/blood-requests?action=new"
            className="btn-primary rounded-xl px-5 py-2.5 text-sm shadow-crimson ring-1 ring-crimson-light/30"
          >
            <HeartPulse className="h-4 w-4 animate-heartbeat" />
            <span>Request Blood</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy shadow-soft transition hover:bg-iceblue-soft lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-200 bg-cream lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="container-app flex flex-col gap-1.5 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-rosewash text-crimson ring-1 ring-crimson/15'
                        : 'text-navy hover:bg-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/blood-requests?action=new"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-2 w-full py-3"
              >
                <HeartPulse className="h-4 w-4" />
                <span>Request Blood</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
