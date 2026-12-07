import { Link } from 'react-router-dom';
import { Car, Compass, MapPin, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const PILLARS = [
  {
    icon: Compass,
    title: 'Kurasi Informasi Lokal yang Akurat',
    description:
      'Kami menyusun informasi destinasi wisata Kota Malang, Kota Batu, dan pesisir selatan dengan penandaan jelas antara tarif tetap dan tarif estimasi.',
  },
  {
    icon: Car,
    title: 'Standar Perawatan Armada Rutin',
    description:
      'Setiap kendaraan menjalani pengecekan mesin, kebersihan kabin, pendingin udara, serta kelengkapan keselamatan sebelum serah terima.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparansi Harga & Layanan',
    description:
      'Kalkulasi sewa unit, opsi sopir, maupun ketentuan lepas kunci dijelaskan sejak awal tanpa biaya kejutan di akhir perjalanan.',
  },
  {
    icon: MapPin,
    title: 'Penjemputan Fleksibel di Malang Raya',
    description:
      'Layanan pengantaran dan penjemputan tersedia di Stasiun Malang Kota Baru, Bandara Abdul Rachman Saleh, terminal, maupun hotel area Malang & Batu.',
  },
];

export function About() {
  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold text-[#2448E8] mb-2">
            Tentang {siteConfig.brandName}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Menghubungkan Perencanaan Wisata &amp; Transportasi di Malang dalam Satu Platform
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            {siteConfig.brandName} hadir untuk membantu wisatawan domestik maupun rombongan bisnis
            menemukan destinasi terbaik di Malang Raya sekaligus memesan kendaraan yang tepat
            dengan alur konfirmasi cepat dan transparan.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[16/7]">
          <img
            src={siteConfig.heroImage}
            alt="Ilustrasi Kota Malang — Malang Explore"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-xl border border-slate-200 bg-white space-y-2.5"
              >
                <span className="w-9 h-9 rounded-lg bg-[#EEF2FF] text-[#2448E8] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-bold text-slate-900">{pillar.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Butuh bantuan merencanakan rute?</h2>
            <p className="mt-1 text-sm text-slate-600">
              Jelajahi direktori wisata kami atau langsung konsultasikan kebutuhan kendaraan Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/destinasi"
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300"
            >
              Lihat Destinasi
            </Link>
            <Link
              to="/booking"
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg"
            >
              Pesan Mobil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
