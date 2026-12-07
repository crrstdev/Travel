import { Link } from 'react-router-dom';
import { Compass, Instagram, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { DESTINATION_CATEGORIES } from '../data/destinations';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white font-bold text-lg">
              <span className="w-8 h-8 rounded-lg bg-[#2448E8] text-white flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </span>
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Platform informasi destinasi wisata Kota Malang dan Batu serta layanan penyewaan
              mobil terpercaya untuk perjalanan liburan maupun bisnis Anda.
            </p>
            <p className="text-xs text-slate-500">{siteConfig.officeAddress}</p>
          </div>

          {/* Navigasi Website */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigasi</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinasi" className="hover:text-white transition-colors">
                  Destinasi Wisata
                </Link>
              </li>
              <li>
                <Link to="/rental-mobil" className="hover:text-white transition-colors">
                  Rental Mobil
                </Link>
              </li>
              <li>
                <Link to="/panduan-wisata" className="hover:text-white transition-colors">
                  Panduan Wisata
                </Link>
              </li>
              <li>
                <Link to="/tentang-kami" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-white transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Kategori Destinasi */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Kategori Destinasi</h3>
            <ul className="space-y-2.5 text-sm">
              {DESTINATION_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/destinasi?kategori=${encodeURIComponent(category)}`}
                    className="hover:text-white transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi Rental & Kontak */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Layanan &amp; Kontak</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/booking" className="hover:text-white transition-colors">
                  Form Booking Rental
                </Link>
              </li>
              <li>
                <Link to="/rental-mobil?layanan=Dengan+Sopir" className="hover:text-white transition-colors">
                  Sewa Mobil Dengan Sopir
                </Link>
              </li>
              <li>
                <Link to="/rental-mobil?layanan=Lepas+Kunci" className="hover:text-white transition-colors">
                  Sewa Mobil Lepas Kunci
                </Link>
              </li>
            </ul>

            <div className="pt-3 space-y-2 text-sm">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#60A5FA]" />
                <span className="tabular-nums">{siteConfig.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#60A5FA]" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#60A5FA]" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} {siteConfig.brandName}. Seluruh hak cipta dilindungi.</p>
          <p>{siteConfig.operatingHours}</p>
        </div>
      </div>
    </footer>
  );
}
