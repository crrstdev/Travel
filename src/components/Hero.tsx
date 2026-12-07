import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Car, Compass, MapPin, Star } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { siteConfig } from '../config/siteConfig';

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section className="relative bg-white overflow-hidden pt-12 sm:pt-16 lg:pt-20">
      {/* Centered Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Quiet unboxed rating / label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-600 mb-5"
        >
          <span className="inline-flex items-center gap-0.5 text-[#2448E8]" aria-hidden="true">
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
            <Star className="w-3.5 h-3.5 fill-current" />
          </span>
          <span>Explore The Beauty of Malang</span>
        </motion.div>

        {/* Bold Centered Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-[clamp(2.15rem,4.3vw,3.65rem)] font-extrabold tracking-tight text-slate-900 leading-[1.12] max-w-4xl mx-auto"
        >
          Jelajahi Keindahan Malang, Temukan Pengalaman Perjalanan Terbaikmu.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto"
        >
          Temukan destinasi wisata terbaik di Malang dan nikmati perjalanan lebih nyaman dengan
          layanan rental mobil terpercaya.
        </motion.p>

        {/* Centered Modern Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-8"
        >
          <SearchBar />
        </motion.div>

        {/* Quiet Shortcut Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#2448E8]"
        >
          <Link
            to="/destinasi?sort=terdekat"
            className="inline-flex items-center gap-1.5 hover:text-[#1D3AC4] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Wisata Terdekat</span>
          </Link>
          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <Link
            to="/rental-mobil"
            className="inline-flex items-center gap-1.5 hover:text-[#1D3AC4] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            <Car className="w-3.5 h-3.5" />
            <span>Rental Mobil</span>
          </Link>
          <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <Link
            to="/panduan-wisata"
            className="inline-flex items-center gap-1.5 hover:text-[#1D3AC4] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Rekomendasi Wisata</span>
          </Link>
        </motion.div>
      </div>

      {/* 3D Isometric Malang Diorama Focal Point */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="relative max-w-6xl mx-auto mt-4 sm:-mt-2 lg:-mt-6 px-2 sm:px-6"
      >
        <div className="relative aspect-[16/8.2] sm:aspect-[16/7.2] w-full overflow-hidden rounded-b-2xl">
          {!heroImgError ? (
            <img
              src={siteConfig.heroImage}
              alt="Ilustrasi 3D isometric Kota Malang dengan Tugu Malang dan mobil wisata biru"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-white via-[#EEF2FF]/60 to-slate-50 flex items-center justify-center">
              <div className="text-center text-slate-400 text-sm">
                Ilustrasi Kota Malang Isometric
              </div>
            </div>
          )}
          {/* Seamless top & side fade into white canvas so headline & search never lose contrast */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-white via-white/80 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </section>
  );
}
