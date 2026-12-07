export interface ItineraryStep {
  time: string;
  stopName: string;
  destinationSlug?: string;
  note: string;
}

export interface ItineraryPlan {
  id: string;
  slug: string;
  title: string;
  duration: string;
  pace: string;
  destinationsList: string[];
  description: string;
  recommendedCarSlug: string;
  recommendedCarLabel: string;
  estimatedTransportCost: string;
  visualPreset: 'kayutangan' | 'coban' | 'jatimpark' | 'alun' | 'balekambang';
  imageUrl?: string;
  steps: ItineraryStep[];
}

export const itineraries: ItineraryPlan[] = [
  {
    id: 'itin-1',
    slug: 'one-day-trip-malang',
    title: 'One Day Trip Malang',
    duration: '1 Hari (08.00 – 21.00 WIB)',
    pace: 'Efisien & Padat',
    destinationsList: [
      'Kampung Warna-Warni Jodipan',
      'Kayutangan Heritage',
      'Museum Angkut',
      'Alun-Alun Kota Malang',
    ],
    description:
      'Rute singkat paling populer untuk wisatawan yang tiba pagi di Stasiun Malang dan ingin merasakan ikon kota sekaligus kemeriahan Batu.',
    recommendedCarSlug: 'toyota-avanza',
    recommendedCarLabel: 'Toyota Avanza / Honda Brio',
    estimatedTransportCost: 'Mulai Rp 350.000 / hari',
    visualPreset: 'kayutangan',
    imageUrl: '/src/assets/images/dest_kayutangan_1796619450952.jpg',
    steps: [
      {
        time: '08.00 WIB',
        stopName: 'Penjemputan Stasiun Malang Kota Baru & Kampung Jodipan',
        destinationSlug: 'kampung-warna-warni-jodipan',
        note: 'Foto pagi hari di jembatan kaca sebelum matahari terlalu terik.',
      },
      {
        time: '10.30 WIB',
        stopName: 'Jalan Kaki & Ngopi di Kayutangan Heritage',
        destinationSlug: 'kayutangan-heritage',
        note: 'Menelusuri arsitektur kolonial dan makan siang kuliner khas Malang.',
      },
      {
        time: '14.00 WIB',
        stopName: 'Eksplorasi Museum Angkut Kota Batu',
        destinationSlug: 'museum-angkut',
        note: 'Menikmati koleksi kendaraan klasik hingga parade tematik sore.',
      },
      {
        time: '19.00 WIB',
        stopName: 'Kuliner Malam di Sekitar Alun-Alun Kota Malang',
        destinationSlug: 'alun-alun-kota-malang',
        note: 'Menutup perjalanan dengan bakso Malang hangat atau ketan legenda.',
      },
    ],
  },
  {
    id: 'itin-2',
    slug: 'wisata-malang-2-hari-1-malam',
    title: 'Wisata Malang 2 Hari 1 Malam',
    duration: '2 Hari 1 Malam',
    pace: 'Seimbang',
    destinationsList: [
      'Air Terjun Coban Rondo',
      'Jatim Park 2',
      'Batu Night Spectacular',
      'Kayutangan Heritage',
      'Pantai Balekambang',
    ],
    description:
      'Kombinasi lengkap pesona pegunungan sejuk Kota Batu pada hari pertama dan panorama pantai ikonik Malang Selatan di hari kedua.',
    recommendedCarSlug: 'mitsubishi-xpander',
    recommendedCarLabel: 'Mitsubishi Xpander / Innova Zenix',
    estimatedTransportCost: 'Mulai Rp 850.000 / 2 hari',
    visualPreset: 'balekambang',
    imageUrl: '/src/assets/images/dest_balekambang_1796619450313.jpg',
    steps: [
      {
        time: 'Hari 1 · 08.30',
        stopName: 'Udara Segar Hutan Pinus Coban Rondo',
        destinationSlug: 'coban-rondo',
        note: 'Menikmati air terjun 84m dan Taman Labirin di Pujon.',
      },
      {
        time: 'Hari 1 · 12.30',
        stopName: 'Jatim Park 2 & Batu Secret Zoo',
        destinationSlug: 'jatim-park-2',
        note: 'Wisata edukasi satwa dan beristirahat di hotel area Kota Batu.',
      },
      {
        time: 'Hari 1 · 19.00',
        stopName: 'Lampion Garden Batu Night Spectacular',
        destinationSlug: 'batu-night-spectacular',
        note: 'Wahana malam dan kuliner hangat di udara sejuk Batu.',
      },
      {
        time: 'Hari 2 · 08.00',
        stopName: 'Perjalanan Menuju Pantai Balekambang',
        destinationSlug: 'pantai-balekambang',
        note: 'Menikmati pesisir selatan Malang sebelum kembali menuju pusat kota.',
      },
      {
        time: 'Hari 2 · 17.00',
        stopName: 'Singgah Oleh-Oleh & Kayutangan Heritage',
        destinationSlug: 'kayutangan-heritage',
        note: 'Belanja keripik tempe/apel Malang sebelum drop-off stasiun atau bandara.',
      },
    ],
  },
  {
    id: 'itin-3',
    slug: 'family-trip-malang',
    title: 'Family Trip Malang',
    duration: '1 – 2 Hari Ramah Anak',
    pace: 'Santai & Ramah Lansia',
    destinationsList: [
      'Jatim Park 2',
      'Taman Rekreasi Selecta',
      'Hawai Waterpark',
      'Alun-Alun Kota Malang',
    ],
    description:
      'Dirancang khusus bagi keluarga yang membawa anak-anak maupun orang tua dengan akses parkir dekat wahana dan ritme santai.',
    recommendedCarSlug: 'toyota-innova-zenix',
    recommendedCarLabel: 'Toyota Innova Zenix / Toyota Hiace',
    estimatedTransportCost: 'Mulai Rp 650.000 / hari',
    visualPreset: 'jatimpark',
    steps: [
      {
        time: '08.00 WIB',
        stopName: 'Taman Bunga Selecta di Pagi Hari',
        destinationSlug: 'taman-rekreasi-selecta',
        note: 'Jalur landai dan udara sejuk sangat nyaman untuk lansia dan balita.',
      },
      {
        time: '11.30 WIB',
        stopName: 'Jatim Park 2 & Museum Satwa',
        destinationSlug: 'jatim-park-2',
        note: 'Tersedia fasilitas sewa e-bike agar tidak lelah berjalan jauh.',
      },
      {
        time: '15.30 WIB',
        stopName: 'Bermain Air di Hawai Waterpark atau Santai di Kota',
        destinationSlug: 'hawai-waterpark-malang',
        note: 'Pilih Hawai Waterpark untuk anak aktif atau istirahat kuliner di Alun-Alun.',
      },
    ],
  },
  {
    id: 'itin-4',
    slug: 'city-tour-malang',
    title: 'City Tour Malang',
    duration: 'Half / Full Day (6–8 Jam)',
    pace: 'Santai Dalam Kota',
    destinationsList: [
      'Alun-Alun Kota Malang',
      'Kayutangan Heritage',
      'Kampung Warna-Warni Jodipan',
    ],
    description:
      'Menyusuri jejak sejarah kolonial, kawasan heritage estetik, dan spot kuliner legendaris di radius kurang dari 5 km dari pusat kota.',
    recommendedCarSlug: 'honda-brio',
    recommendedCarLabel: 'Honda Brio (Lincah Dalam Kota)',
    estimatedTransportCost: 'Mulai Rp 280.000 / hari',
    visualPreset: 'alun',
    steps: [
      {
        time: '08.30 WIB',
        stopName: 'Sarapan Legendaris & Alun-Alun Kota Malang',
        destinationSlug: 'alun-alun-kota-malang',
        note: 'Mulai dari titik nol Kota Malang dan menyapa fasad Masjid Agung Jami.',
      },
      {
        time: '10.30 WIB',
        stopName: 'Kampung Warna-Warni Jodipan',
        destinationSlug: 'kampung-warna-warni-jodipan',
        note: 'Menyeberangi Jembatan Kaca dan memotret lanskap Sungai Brantas.',
      },
      {
        time: '15.00 WIB',
        stopName: 'Sore Santai di Kayutangan Heritage',
        destinationSlug: 'kayutangan-heritage',
        note: 'Berburu kopi lokal dan foto arsitektur di sepanjang Jl. Basuki Rahmat.',
      },
    ],
  },
  {
    id: 'itin-5',
    slug: 'wisata-alam-malang',
    title: 'Wisata Alam Malang',
    duration: '1 Hari Penuh (07.00 – 18.00 WIB)',
    pace: 'Petualangan Alam',
    destinationsList: [
      'Taman Rekreasi Selecta',
      'Air Terjun Coban Rondo',
      'Pantai Balekambang',
    ],
    description:
      'Pilihan rute alam terbaik dari kesejukan hutan pinus dataran tinggi hingga deburan ombak Samudra Hindia di selatan.',
    recommendedCarSlug: 'toyota-fortuner',
    recommendedCarLabel: 'Toyota Fortuner / Mitsubishi Xpander',
    estimatedTransportCost: 'Mulai Rp 425.000 / hari',
    visualPreset: 'coban',
    imageUrl: '/src/assets/images/dest_coban_rondo_1796619450088.jpg',
    steps: [
      {
        time: '07.30 WIB',
        stopName: 'Air Terjun Coban Rondo Pujon',
        destinationSlug: 'coban-rondo',
        note: 'Datang paling awal saat udara masih berkabut dan alami.',
      },
      {
        time: '10.30 WIB',
        stopName: 'Kebun Bunga Taman Rekreasi Selecta',
        destinationSlug: 'taman-rekreasi-selecta',
        note: 'Menikmati lanskap perbukitan dan makan siang khas dataran tinggi.',
      },
      {
        time: '14.30 WIB',
        stopName: 'Sunset di Pantai Balekambang Selatan',
        destinationSlug: 'pantai-balekambang',
        note: 'Menyusuri jalur lintas selatan untuk menikmati senja di Pulau Ismoyo.',
      },
    ],
  },
];
