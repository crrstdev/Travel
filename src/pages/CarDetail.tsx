import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CheckCircle2,
  Fuel,
  Settings2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { getCarBySlug, rentalCars } from '../data/cars';
import { formatRupiah } from '../utils/whatsapp';
import { CarVisual } from '../components/VisualMedia';
import { CarCard } from '../components/CarCard';

export function CarDetail() {
  const { slug } = useParams<{ slug: string }>();
  const car = slug ? getCarBySlug(slug) : undefined;

  if (!car) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Kendaraan Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Armada yang Anda pilih tidak tersedia di daftar kami.
        </p>
        <Link
          to="/rental-mobil"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Mobil</span>
        </Link>
      </div>
    );
  }

  const otherCars = rentalCars.filter((item) => item.id !== car.id).slice(0, 3);

  return (
    <div className="bg-white py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-slate-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/rental-mobil" className="hover:text-slate-900">
            Rental Mobil
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium">{car.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Visual & Specs */}
          <div className="lg:col-span-7 space-y-8">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              <CarVisual
                preset={car.visualPreset}
                category={car.category}
                imageUrl={car.imageUrl}
                alt={car.name}
                className="w-full h-full"
              />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">Spesifikasi &amp; Fasilitas</h2>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <Users className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Kapasitas</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    {car.capacity} Penumpang
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <Settings2 className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Transmisi</div>
                  <div className="text-sm font-bold text-slate-900">{car.transmission}</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <Fuel className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Bahan Bakar</div>
                  <div className="text-sm font-bold text-slate-900">{car.fuelType}</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <Briefcase className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Bagasi</div>
                  <div className="text-sm font-bold text-slate-900">{car.luggageCapacity}</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <Calendar className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Tahun Unit</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    {car.yearRange}
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <ShieldCheck className="w-4 h-4 text-[#2448E8] mb-1.5" />
                  <div className="text-xs text-slate-500">Layanan</div>
                  <div className="text-sm font-bold text-slate-900">
                    {car.servicesSupported.join(' / ')}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Fasilitas Unit</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {car.facilities.map((fac) => (
                    <li key={fac} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#2448E8] shrink-0" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Cocok Untuk</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {car.recommendedFor.map((rec) => (
                    <li key={rec} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Booking Card */}
          <aside className="lg:col-span-5">
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-slate-50/60 space-y-6 sticky top-24">
              <div>
                <div className="text-xs font-semibold text-[#2448E8]">
                  {car.category} · {car.availabilityNote}
                </div>
                <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {car.name}
                </h1>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{car.shortDescription}</p>
              </div>

              <div className="border-y border-slate-200 py-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    {car.servicesSupported.includes('Lepas Kunci')
                      ? 'Sewa Unit (Lepas Kunci / Dasar)'
                      : 'Sewa Unit + Sopir'}
                  </span>
                  <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                    {formatRupiah(car.pricePerDay)}
                    <span className="text-xs font-normal text-slate-500"> / hari</span>
                  </span>
                </div>

                {car.driverFeePerDay > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Tambahan Jasa Sopir</span>
                    <span className="font-semibold text-slate-800 tabular-nums">
                      + {formatRupiah(car.driverFeePerDay)} / hari
                    </span>
                  </div>
                )}
              </div>

              <div className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                <p>• Durasi sewa harian standar 12 jam atau full-day (06.00 – 22.00 WIB) sesuai kesepakatan.</p>
                <p>• Harga belum termasuk BBM, tol, parkir, dan tiket masuk objek wisata.</p>
                <p>• Gratis antar-jemput unit di area pusat Kota Malang &amp; Stasiun Malang Kota Baru.</p>
              </div>

              <div className="space-y-3">
                <Link
                  to={`/booking?car=${car.slug}`}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors"
                >
                  Booking {car.name} Sekarang
                </Link>
                <Link
                  to="/rental-mobil"
                  className="w-full inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
                >
                  Bandingkan Armada Lain
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Other Fleet */}
        <section className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Pilihan Armada Lainnya</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherCars.map((item) => (
              <CarCard key={item.id} car={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
