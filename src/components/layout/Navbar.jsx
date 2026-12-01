import { useState } from 'react';
import { Menu, ShieldCheck } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import tLogo from '../../assets/t-logo.png';
import MobileMenu from './MobileMenu';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Riders', to: '/riders' },
  { label: 'Drivers', to: '/drivers' },
  { label: 'Safety', to: '/safety' },
  { label: 'Support', to: '/support' },
  { label: 'Legal', to: '/legal' },
];

export default function Navbar({ onOpenDownload }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 sm:h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo Lockup */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-[#019934]/20 group-hover:ring-[#019934]/50 transition-all">
              <img
                src={tLogo}
                alt="Victoria Rides VT logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                Victoria Rides
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#006B23] mt-0.5">
                <ShieldCheck className="h-3 w-3 text-[#019934]" />
                VT Rides Mobility Platform
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#019934]/10 text-[#006B23]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenDownload('driver')}
              className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-slate-800 hover:border-[#019934]/40 hover:text-[#006B23] transition-colors"
            >
              Drive &amp; Earn
            </button>
            <button
              type="button"
              onClick={() => onOpenDownload('rider')}
              className="hidden sm:inline-flex items-center rounded-full bg-[#006B23] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#019934] transition-colors"
            >
              Get Rider App
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenDownload={onOpenDownload}
      />
    </>
  );
}
