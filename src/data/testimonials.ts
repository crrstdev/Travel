export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  serviceUsed: string;
  quote: string;
  initials: string;
  accentColor: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Nadia Kusumawardhani',
    role: 'Wisatawan Keluarga',
    city: 'Surabaya',
    rating: 5,
    serviceUsed: 'Toyota Innova Zenix + Dengan Sopir',
    quote:
      'Rute One Day Trip yang direkomendasikan sangat membantu perjalanan keluarga kami dengan orang tua. Mobil bersih, sopir paham jalan alternatif Batu tanpa macet, dan konfirmasi WhatsApp-nya cepat.',
    initials: 'NK',
    accentColor: 'bg-[#2448E8] text-white',
  },
  {
    id: 'testi-2',
    name: 'Dimas Prasetyo',
    role: 'Product Manager',
    city: 'Jakarta',
    rating: 5,
    serviceUsed: 'Honda Brio · Lepas Kunci',
    quote:
      'Sangat praktis untuk urusan kerja sekaligus kulineran malam di Kayutangan. Proses serah terima unit tepat waktu di Stasiun Malang Kota Baru dan syarat sewanya transparan sejak awal.',
    initials: 'DP',
    accentColor: 'bg-slate-900 text-white',
  },
  {
    id: 'testi-3',
    name: 'Rizka Amelia Putri',
    role: 'Koordinator Outing Tim',
    city: 'Yogyakarta',
    rating: 5,
    serviceUsed: 'Toyota Hiace Commuter · Paket 2H1M',
    quote:
      'Kami menyewa Hiace untuk 12 orang menuju Coban Rondo dan Pantai Balekambang. AC kabin dingin merata, jadwal penjemputan sesuai kesepakatan, dan rincian biayanya jelas tanpa biaya tersembunyi.',
    initials: 'RA',
    accentColor: 'bg-sky-700 text-white',
  },
];
