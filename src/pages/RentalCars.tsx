import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, RotateCcw } from 'lucide-react';
import {
  rentalCars,
  CAR_CATEGORIES,
  type CarCategory,
  type ServiceOption,
} from '../data/cars';
import { CarCard } from '../components/CarCard';

export function RentalCars() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialService = searchParams.get('layanan');

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua Mobil' | CarCategory>(
    'Semua Mobil'
  );
  const [selectedService, setSelectedService] = useState<'Semua Layanan' | ServiceOption>(
    initialService === 'Dengan Sopir' || initialService === 'Lepas Kunci'
      ? initialService
      : 'Semua Layanan'
  );

  useEffect(() => {
    const layanan = searchParams.get('layanan');
    if (layanan === 'Dengan Sopir' || layanan === 'Lepas Kunci') {
      setSelectedService(layanan);
    }
  }, [searchParams]);

  function handleReset() {
    setQuery('');
    setSelectedCategory('Semua Mobil');
    setSelectedService('Semua Layanan');
    setSearchParams({}, { replace: true });
  }

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rentalCars.filter((car) => {
      const matchCat = selectedCategory === 'Semua Mobil' || car.category === selectedCategory;
      const matchService =
        selectedService === 'Semua Layanan' || car.servicesSupported.includes(selectedService);
      const matchQuery =
        !q ||
        car.name.toLowerCase().includes(q) ||
        car.category.toLowerCase().includes(q) ||
        car.shortDescription.toLowerCase().includes(q);
      return matchCat && matchService && matchQuery;
    });
  }, [query, selectedCategory, selectedService]);

  return (
    <div className="bg-white min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#2448E8] mb-2">
              Armada Malang Explore
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Rental Mobil Malang &amp; Batu
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Pilih unit City Car, MPV keluarga, SUV tangguh, hingga Minibus rombongan. Tersedia
              layanan Dengan Sopir maupun Lepas Kunci.
            </p>
          </div>
          <Link
            to="/booking"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Langsung Isi Form Booking
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari mobil (mis. Avanza, Zenix, Hiace, Brio)..."
                aria-label="Cari kendaraan rental"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['Semua Layanan', 'Dengan Sopir', 'Lepas Kunci'] as const).map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedService === srv
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua Mobil')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'Semua Mobil'
                  ? 'bg-[#2448E8] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Mobil
            </button>
            {CAR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#2448E8] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
          <span className="tabular-nums">
            Menampilkan {filteredCars.length} dari {rentalCars.length} kendaraan
          </span>
          {(query || selectedCategory !== 'Semua Mobil' || selectedService !== 'Semua Layanan') && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[#2448E8] font-semibold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        {filteredCars.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-slate-200 rounded-2xl p-12 text-center bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900">Kendaraan tidak ditemukan</h2>
            <p className="mt-2 text-sm text-slate-600">
              Kombinasi filter kategori dan layanan belum memiliki unit yang sesuai.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors cursor-pointer"
            >
              Tampilkan Semua Armada
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
