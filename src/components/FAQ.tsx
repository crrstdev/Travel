import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Bagaimana cara booking rental mobil?',
    answer:
      'Pilih armada melalui halaman Rental Mobil atau langsung buka halaman Booking, lengkapi nama, nomor WhatsApp, pilihan kendaraan, tanggal sewa, lokasi penjemputan, dan jenis layanan. Setelah mengirim formulir, ringkasan pesanan otomatis siap dikonfirmasi langsung ke WhatsApp admin kami.',
  },
  {
    question: 'Apakah tersedia layanan lepas kunci?',
    answer:
      'Ya, layanan lepas kunci tersedia untuk kategori City Car, MPV, dan SUV (Toyota Avanza, Xpander, Innova Zenix, Fortuner, dan Honda Brio) dengan persyaratan verifikasi KTP, SIM A aktif, dan bukti tiket kedatangan atau domisili. Unit Minibus Toyota Hiace hanya tersedia dengan layanan sopir.',
  },
  {
    question: 'Apakah rental mobil tersedia untuk luar Kota Malang?',
    answer:
      'Tersedia. Selain area Kota Malang, Kabupaten Malang, dan Kota Batu, unit kami dapat digunakan untuk perjalanan menuju kawasan wisata Bromo (transit Tosari/Tumpang), Surabaya, Bandara Juanda, hingga area Jawa Timur lainnya dengan penyesuaian tarif luar kota.',
  },
  {
    question: 'Bagaimana cara mendapatkan informasi harga tiket wisata?',
    answer:
      'Setiap halaman detail destinasi di Malang Explore mencantumkan estimasi harga tiket masuk dan jam operasional terbaru. Informasi yang masih bersifat estimasi kami tandai dengan jelas agar Anda dapat mengonfirmasi ulang tarif hari libur sebelum berangkat.',
  },
  {
    question: 'Apakah tersedia paket wisata Malang?',
    answer:
      'Tersedia rekomendasi rute fleksibel seperti One Day Trip Malang, Paket 2 Hari 1 Malam, Family Trip, City Tour, dan Wisata Alam di halaman Panduan Wisata. Anda dapat menyesuaikan daftar destinasi bersama tim sopir kami tanpa terikat jadwal rombongan besar.',
  },
  {
    question: 'Bagaimana cara menghubungi admin?',
    answer:
      'Anda dapat menghubungi admin melalui tombol WhatsApp yang tersedia di halaman Booking maupun halaman Kontak setiap hari pukul 06.00 – 22.00 WIB, atau mengirimkan pertanyaan melalui email resmi kami.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Informasi cepat mengenai prosedur pemesanan kendaraan, syarat lepas kunci, dan panduan wisata Malang.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2448E8] rounded-md"
                >
                  <span className="text-base font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#2448E8]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
