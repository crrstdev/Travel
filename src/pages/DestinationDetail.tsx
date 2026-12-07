import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Ticket,
  Car,
} from 'lucide-react';
import { getDestinationBySlug, getNearbyDestinations } from '../data/destinations';
import { DestinationVisual } from '../components/VisualMedia';
import { DestinationCard } from '../components/DestinationCard';

export function DestinationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  if (!destination) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Destinasi Tidak Ditemukan</h1>
        <p className="mt-2 text-sm text-slate-600">
          Maaf, halaman destinasi yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/destinasi"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Destinasi</span>
        </Link>
      </div>
    );
  }

  const nearby = getNearbyDestinations(destination, 3);
  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    destination.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const mapDirectUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    destination.mapQuery
  )}`;

  return (
    <div className="bg-white py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-slate-900">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/destinasi" className="hover:text-slate-900">
            Destinasi Wisata
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium truncate">{destination.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                <span className="text-[#2448E8]">{destination.categories.join(' · ')}</span>
                <span aria-hidden="true">·</span>
                <span>{destination.area}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                {destination.name}
              </h1>
              <p className="mt-2 text-sm text-slate-600 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{destination.address}</span>
              </p>
            </div>

            {/* Interactive Photo Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <DestinationVisual
                  preset={destination.visualPreset}
                  imageUrl={activeGalleryIdx === 0 ? destination.imageUrl : undefined}
                  alt={`${destination.name} — ${destination.galleryNotes[activeGalleryIdx] ?? ''}`}
                  className="w-full h-full"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-slate-900/75 text-white text-xs backdrop-blur-xs">
                  {destination.galleryNotes[activeGalleryIdx]}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {destination.galleryNotes.map((note, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveGalleryIdx(idx)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      activeGalleryIdx === idx
                        ? 'border-[#2448E8] bg-[#EEF2FF]/60 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#2448E8]">
                      Galeri 0{idx + 1}
                    </div>
                    <div className="mt-0.5 text-xs line-clamp-1">{note}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Tentang Destinasi</h2>
              <p className="text-base text-slate-700 leading-relaxed">
                {destination.fullDescription}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-800">Waktu Kunjungan Terbaik:</span>{' '}
                {destination.bestTimeToVisit} (Durasi rekomendasi: {destination.recommendedDuration})
              </p>
            </section>

            {/* Facilities */}
            <section className="space-y-3 pt-4 border-t border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Fasilitas Tersedia</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {destination.facilities.map((facility) => (
                  <li key={facility} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2448E8] shrink-0" />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Google Maps */}
            <section className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-900">Lokasi di Google Maps</h2>
                <a
                  href={mapDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2448E8] hover:underline"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <iframe
                  title={`Peta lokasi ${destination.name}`}
                  src={mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </section>
          </div>

          {/* Right Info Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/60 space-y-5 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900">Informasi Kunjungan</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Ticket className="w-4 h-4 text-[#2448E8] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Harga Tiket</div>
                    <div className="font-semibold text-slate-900 tabular-nums">
                      {destination.ticketPrice}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#2448E8] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Jam Operasional</div>
                    <div className="font-semibold text-slate-900 tabular-nums">
                      {destination.operatingHours}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2448E8] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Jarak dari Pusat Kota Malang</div>
                    <div className="font-semibold text-slate-900 tabular-nums">
                      ± {destination.distanceFromCenterKm} km
                    </div>
                  </div>
                </div>
              </div>

              {/* Explicit Verification Marker */}
              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  destination.isVerified
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                    : 'bg-amber-50/70 border-amber-200 text-amber-900'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5 mb-1">
                  {destination.isVerified ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  )}
                  <span>
                    {destination.isVerified
                      ? 'Informasi Terverifikasi'
                      : 'Data Contoh — Belum Diverifikasi Loket'}
                  </span>
                </div>
                <p>{destination.verificationNote}</p>
              </div>

              <div className="pt-2 space-y-2.5">
                <Link
                  to={`/booking?catatan=${encodeURIComponent(
                    `Tujuan wisata: ${destination.name}`
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors"
                >
                  <Car className="w-4 h-4" />
                  <span>Sewa Mobil ke Destinasi Ini</span>
                </Link>
                <Link
                  to="/destinasi"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
                >
                  Lihat Destinasi Lain
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Rekomendasi Destinasi Terdekat */}
        <section className="mt-16 pt-12 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">
            Rekomendasi Destinasi Terdekat
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Destinasi lain yang searah dan mudah dikombinasikan dalam satu rute perjalanan.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearby.map((item) => (
              <DestinationCard key={item.id} destination={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
