import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Compass, Menu, X } from 'lucide-react';
import { DESTINATION_CATEGORIES } from '../data/destinations';
import { siteConfig } from '../config/siteConfig';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      isActive
        ? 'text-[#2448E8] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2448E8]'
        : 'text-slate-600 hover:text-slate-900'
    }`;

  const isDestinationActive = location.pathname.startsWith('/destinasi');

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-900 font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2448E8] rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#2448E8] text-white flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4" />
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Navigasi Utama">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          {/* Dropdown Destinasi Wisata */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/destinasi"
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isDestinationActive
                    ? 'text-[#2448E8] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#2448E8]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Destinasi Wisata
              </Link>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-label="Kategori Destinasi Wisata"
                className="p-1 text-slate-500 hover:text-slate-900 transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2448E8]"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180 text-[#2448E8]' : ''
                  }`}
                />
              </button>
            </div>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1.5 w-56 z-50">
                <div className="bg-white border border-slate-200 rounded-xl shadow-[0_12px_32px_rgba(15,23,42,0.08)] py-1.5">
                  <Link
                    to="/destinasi"
                    className="block px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50 hover:text-[#2448E8] transition-colors"
                  >
                    Semua Destinasi
                  </Link>
                  <div className="my-1 border-t border-slate-100" />
                  {DESTINATION_CATEGORIES.map((category) => (
                    <Link
                      key={category}
                      to={`/destinasi?kategori=${encodeURIComponent(category)}`}
                      className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#2448E8] transition-colors"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/rental-mobil" className={navLinkClass}>
            Rental Mobil
          </NavLink>
          <NavLink to="/panduan-wisata" className={navLinkClass}>
            Panduan Wisata
          </NavLink>
          <NavLink to="/tentang-kami" className={navLinkClass}>
            Tentang Kami
          </NavLink>
          <NavLink to="/kontak" className={navLinkClass}>
            Kontak
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2448E8]"
          >
            Pesan Mobil
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2448E8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Home
          </NavLink>

          <div className="space-y-1">
            <NavLink
              to="/destinasi"
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Destinasi Wisata
            </NavLink>
            <div className="pl-4 grid grid-cols-2 gap-1 pb-1">
              {DESTINATION_CATEGORIES.map((category) => (
                <Link
                  key={category}
                  to={`/destinasi?kategori=${encodeURIComponent(category)}`}
                  className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-[#2448E8] rounded-md hover:bg-slate-50"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/rental-mobil"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Rental Mobil
          </NavLink>
          <NavLink
            to="/panduan-wisata"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Panduan Wisata
          </NavLink>
          <NavLink
            to="/tentang-kami"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Tentang Kami
          </NavLink>
          <NavLink
            to="/kontak"
            className={({ isActive }) =>
              `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive ? 'bg-[#EEF2FF] text-[#2448E8]' : 'text-slate-700 hover:bg-slate-50'
              }`
            }
          >
            Kontak
          </NavLink>

          <div className="pt-2">
            <Link
              to="/booking"
              className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors"
            >
              Pesan Mobil
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
