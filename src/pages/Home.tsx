import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Car,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { DestinationCard } from '../components/DestinationCard';
import { CarCard } from '../components/CarCard';
import { Testimonial } from '../components/Testimonial';
import { FAQ } from '../components/FAQ';
import { DestinationVisual } from '../components/VisualMedia';
import {
  destinations,
  DESTINATION_CATEGORIES,
  type DestinationCategory,
} from '../data/destinations';
import {
  rentalCars,
  CAR_CATEGORIES,
  type CarCategory,
  type ServiceOption,
} from '../data/cars';
import { itineraries, type ItineraryPlan } from '../data/itineraries';

const ADVANTAGES = [
  {
    number: '01.',
    icon: BookOpen,
    title: 'Informasi Wisata Terlengkap',
    description:
      'Data destinasi di Kota Malang, Kota Batu, hingga pesisir Malang Selatan tersusun rapi beserta estimasi tiket, jam buka, dan fasilitas.',
  },
  {
    number: '02.',
    icon: Compass,
    title: 'Rekomendasi Destinasi Terbaik',
    description:
      'Kurasi rute wisata harian berdasarkan kedekatan lokasi agar waktu perjalanan Anda efisien tanpa terjebak rute berputar.',
  },
  {
    number: '03.',
    icon: Car,
    title: 'Rental Mobil Praktis dan Mudah',
    description:
      'Pilihan armada City Car, MPV, SUV, hingga Minibus terawat dengan opsi fleksibel lepas kunci atau bersama sopir lokal.',
  },
  {
    number: '04.',
    icon: MessageCircle,
    title: 'Booking Cepat Melalui WhatsApp',
    description:
      'Formulir pemesanan otomatis menyusun ringkasan jadwal dan estimasi biaya untuk langsung dikonfirmasi ke admin via WhatsApp.',
  },
];

export function Home() {
  const [selectedDestCat, setSelectedDestCat] = useState<'Semua' | DestinationCategory>('Semua');
  const [destQuery, setDestQuery] = useState('');
  const [selectedCarCat, setSelectedCarCat] = useState<'Semua Mobil' | CarCategory>('Semua Mobil');
  const [selectedService, setSelectedService] = useState<'Semua Layanan' | ServiceOption>('Semua Layanan');
  const [activeItinerary, setActiveItinerary] = useState<ItineraryPlan | null>(null);

  const filteredDestinations = useMemo(() => {
    return destinations
      .filter((d) => {
        const matchCategory =
          selectedDestCat === 'Semua' || d.categories.includes(selectedDestCat);
        const q = destQuery.trim().toLowerCase();
        const matchQuery =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.shortDescription.toLowerCase().includes(q);
        return matchCategory && matchQuery;
      })
      .slice(0, 6);
  }, [selectedDestCat, destQuery]);

  const filteredCars = useMemo(() => {
    return rentalCars.filter((car) => {
      const matchCat = selectedCarCat === 'Semua Mobil' || car.category === selectedCarCat;
      const matchService =
        selectedService === 'Semua Layanan' || car.servicesSupported.includes(selectedService);
      return matchCat && matchService;
    });
  }, [selectedCarCat, selectedService]);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Section Destinasi Wisata */}
      <section id="destinasi" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Temukan Destinasi Wisata Favorit di Malang
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Jelajahi berbagai tempat menarik untuk pengalaman liburan yang tidak terlupakan.
              </p>
            </div>

            <Link
              to="/destinasi"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2448E8] hover:text-[#1D3AC4] whitespace-nowrap shrink-0"
            >
              <span>Lihat semua {destinations.length} destinasi</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Category Tabs + Quick Filter */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setSelectedDestCat('Semua')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedDestCat === 'Semua'
                    ? 'bg-white text-[#2448E8] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua
              </button>
              {DESTINATION_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedDestCat(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedDestCat === category
                      ? 'bg-white text-[#2448E8] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={destQuery}
                onChange={(e) => setDestQuery(e.target.value)}
                placeholder="Filter nama atau area..."
                aria-label="Filter destinasi cepat"
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
              />
            </div>
          </div>

          {filteredDestinations.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </motion.div>
          ) : (
            <div className="mt-10 border border-slate-200 rounded-xl p-10 text-center bg-slate-50/50">
              <p className="text-base font-semibold text-slate-900">
                Tidak ada destinasi yang sesuai filter
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Coba ubah kata kunci atau pilih kategori wisata lainnya.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDestCat('Semua');
                  setDestQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Section Rental Mobil Malang */}
      <section id="rental-mobil" className="py-20 bg-slate-50/70 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Perjalanan Lebih Nyaman dengan Rental Mobil Malang
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Temukan kendaraan terbaik untuk menemani perjalanan wisata, perjalanan bisnis,
                maupun kebutuhan transportasi harian Anda.
              </p>
            </div>

            <Link
              to="/rental-mobil"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2448E8] hover:text-[#1D3AC4] whitespace-nowrap shrink-0"
            >
              <span>Jelajahi semua armada</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Vehicle & Service Filters */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200/90 rounded-xl w-fit">
              <button
                type="button"
                onClick={() => setSelectedCarCat('Semua Mobil')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCarCat === 'Semua Mobil'
                    ? 'bg-[#2448E8] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Semua Mobil
              </button>
              {CAR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCarCat(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCarCat === cat
                      ? 'bg-[#2448E8] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200/90 rounded-xl w-fit">
              {(['Semua Layanan', 'Dengan Sopir', 'Lepas Kunci'] as const).map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedService === srv
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>
          </div>

          {filteredCars.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </motion.div>
          ) : (
            <div className="mt-10 border border-slate-200 rounded-xl p-10 text-center bg-white">
              <p className="text-base font-semibold text-slate-900">
                Tidak ada unit yang cocok dengan filter layanan ini
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Unit Minibus Toyota Hiace tersedia khusus dengan layanan Dengan Sopir.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCarCat('Semua Mobil');
                  setSelectedService('Semua Layanan');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors cursor-pointer"
              >
                Tampilkan Semua Mobil
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Section Rekomendasi Itinerary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Rencanakan Petualanganmu di Malang
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Pilihan rekomendasi itinerary populer agar eksplorasi Kota Malang, Batu, dan pesisir
                selatan lebih terarah.
              </p>
            </div>
            <Link
              to="/panduan-wisata"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2448E8] hover:text-[#1D3AC4] whitespace-nowrap shrink-0"
            >
              <span>Buka Panduan Wisata Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {itineraries.map((plan, index) => (
              <article
                key={plan.id}
                className={`bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] ${
                  index === 0 ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                <div
                  className={`relative bg-slate-100 overflow-hidden ${
                    index === 0 ? 'aspect-[4/3] lg:aspect-auto lg:col-span-5 lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  <DestinationVisual
                    preset={plan.visualPreset}
                    imageUrl={plan.imageUrl}
                    alt={plan.title}
                    className="w-full h-full"
                  />
                </div>

                <div className={`p-6 flex flex-col justify-between ${index === 0 ? 'lg:col-span-7' : 'flex-1'}`}>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="text-[#2448E8] inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{plan.duration}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{plan.pace}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">{plan.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="text-xs font-semibold text-slate-500 mb-1.5">
                        Daftar Destinasi Utama:
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {plan.destinationsList.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-500 truncate">
                      Rekomendasi: <span className="font-semibold text-slate-800">{plan.recommendedCarLabel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveItinerary(plan)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Lihat Rute
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Section Keunggulan */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Mengapa Memilih Malang Explore?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Dirancang untuk memudahkan wisatawan merencanakan rute sekaligus memesan transportasi
              dalam satu alur yang ringkas.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="pt-6 border-t border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-mono font-semibold text-[#2448E8]">
                        {item.number}
                      </span>
                      <span className="w-9 h-9 rounded-lg bg-[#EEF2FF] text-[#2448E8] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Testimonial */}
      <Testimonial />

      {/* 7. FAQ */}
      <FAQ />

      {/* 8. Conversion CTA Strip */}
      <section className="py-16 bg-[#2448E8] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-100 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Siap Menjelajahi Malang Raya?</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Atur Jadwal Perjalanan &amp; Armada Pilihanmu Sekarang
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100">
              Cek estimasi biaya sewa dan kirim konfirmasi pesanan langsung ke WhatsApp admin kami.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/booking"
              className="px-5 py-3 text-sm font-semibold text-[#2448E8] bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
            >
              Pesan Mobil Sekarang
            </Link>
            <Link
              to="/destinasi"
              className="px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              Lihat Destinasi
            </Link>
          </div>
        </div>
      </section>

      {/* Modal Rute Itinerary */}
      {activeItinerary && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="itinerary-modal-title"
          onClick={() => setActiveItinerary(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#2448E8]">
                  {activeItinerary.duration} · {activeItinerary.pace}
                </div>
                <h3 id="itinerary-modal-title" className="mt-1 text-2xl font-bold text-slate-900">
                  {activeItinerary.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItinerary(null)}
                aria-label="Tutup detail rute"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {activeItinerary.description}
            </p>

            <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
              {activeItinerary.steps.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-24 shrink-0 text-xs font-mono font-semibold text-[#2448E8] pt-0.5 tabular-nums">
                    {step.time}
                  </div>
                  <div className="flex-1 pb-4 border-b border-slate-100 last:border-b-0">
                    <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {step.destinationSlug ? (
                        <Link
                          to={`/destinasi/${step.destinationSlug}`}
                          className="hover:text-[#2448E8] hover:underline"
                        >
                          {step.stopName}
                        </Link>
                      ) : (
                        <span>{step.stopName}</span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{step.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500">Armada Disarankan</div>
                <div className="text-sm font-bold text-slate-900">
                  {activeItinerary.recommendedCarLabel} · {activeItinerary.estimatedTransportCost}
                </div>
              </div>
              <Link
                to={`/booking?car=${activeItinerary.recommendedCarSlug}&catatan=${encodeURIComponent(
                  `Rencana rute: ${activeItinerary.title}`
                )}`}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap"
              >
                Pesan Mobil untuk Rute Ini
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
