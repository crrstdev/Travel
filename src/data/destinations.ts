export type DestinationCategory =
  | 'Wisata Alam'
  | 'Wisata Keluarga'
  | 'Wisata Edukasi'
  | 'Wisata Kuliner'
  | 'Wisata Sejarah'
  | 'Wisata Populer';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  location: string;
  address: string;
  area: 'Kota Malang' | 'Kota Batu' | 'Malang Selatan' | 'Kabupaten Malang';
  categories: DestinationCategory[];
  primaryCategory: DestinationCategory;
  shortDescription: string;
  fullDescription: string;
  ticketPrice: string;
  ticketNumericEstimate: number;
  operatingHours: string;
  isVerified: boolean;
  verificationNote: string;
  facilities: string[];
  distanceFromCenterKm: number;
  recommendedDuration: string;
  bestTimeToVisit: string;
  mapQuery: string;
  imageUrl?: string;
  visualPreset:
    | 'coban'
    | 'balekambang'
    | 'kayutangan'
    | 'jodipan'
    | 'alun'
    | 'hawai'
    | 'museum'
    | 'jatimpark'
    | 'selecta'
    | 'bns';
  galleryNotes: string[];
}

export const DESTINATION_CATEGORIES: DestinationCategory[] = [
  'Wisata Alam',
  'Wisata Keluarga',
  'Wisata Edukasi',
  'Wisata Kuliner',
  'Wisata Sejarah',
  'Wisata Populer',
];

export const destinations: Destination[] = [
  {
    id: 'dest-1',
    slug: 'kampung-warna-warni-jodipan',
    name: 'Kampung Warna-Warni Jodipan',
    location: 'Blimbing, Kota Malang',
    address: 'Jl. Ir. H. Juanda Gg. 6, Jodipan, Kec. Blimbing, Kota Malang, Jawa Timur 65127',
    area: 'Kota Malang',
    categories: ['Wisata Populer', 'Wisata Keluarga'],
    primaryCategory: 'Wisata Populer',
    shortDescription:
      'Permukiman tepi Sungai Brantas yang ditata artistik dengan cat warna cerah, jembatan kaca ikonik, dan lorong mural.',
    fullDescription:
      'Kampung Warna-Warni Jodipan merupakan ikon wisata urban Kota Malang yang berada di tepian Sungai Brantas, tidak jauh dari Stasiun Malang Kota Baru. Pengunjung dapat menyusuri tangga berundak penuh mural, berfoto di Jembatan Kaca Ngalam Indonesia, hingga menikmati jajanan lokal warga setempat.',
    ticketPrice: 'Rp 5.000 / orang (Estimasi)',
    ticketNumericEstimate: 5000,
    operatingHours: '07.00 – 18.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Tarif tiket masuk dan parkir dapat berubah sesuai kebijakan pengelola kampung wisata.',
    facilities: ['Jembatan Kaca', 'Spot Foto Mural', 'Kios Souvenir', 'Toilet Umum', 'Area Parkir Motor & Mobil'],
    distanceFromCenterKm: 1.5,
    recommendedDuration: '1 – 2 jam',
    bestTimeToVisit: 'Pagi hari (07.30 – 10.00 WIB) agar pencahayaan cerah dan belum terlalu ramai.',
    mapQuery: 'Kampung Warna Warni Jodipan Malang',
    visualPreset: 'jodipan',
    galleryNotes: [
      'Panorama rumah warna-warni dari sisi jembatan Sungai Brantas',
      'Jembatan kaca penghubung ke Kampung Tridi',
      'Lorong mural dan payung hias di area tengah kampung',
    ],
  },
  {
    id: 'dest-2',
    slug: 'alun-alun-kota-malang',
    name: 'Alun-Alun Kota Malang',
    location: 'Klojen, Kota Malang',
    address: 'Jl. Merdeka Selatan, Kiduldalem, Kec. Klojen, Kota Malang, Jawa Timur 65119',
    area: 'Kota Malang',
    categories: ['Wisata Populer', 'Wisata Keluarga', 'Wisata Kuliner'],
    primaryCategory: 'Wisata Kuliner',
    shortDescription:
      'Ruang terbuka hijau di jantung kota yang dikelilingi Masjid Agung Jami, pusat kuliner legendaris, dan area bermain.',
    fullDescription:
      'Alun-Alun Merdeka Kota Malang menjadi titik nol aktivitas warga dan wisatawan. Diteduhi pepohonan rindang dengan air mancur di bagian tengah, kawasan ini dikelilingi kuliner klasik Malang seperti Bakso Presiden cabang pusat kota, Toko Oen (jarak jalan kaki), hingga jajanan kaki lima di malam hari.',
    ticketPrice: 'Gratis (Parkir terpisah)',
    ticketNumericEstimate: 0,
    operatingHours: 'Buka 24 Jam (Kuliner sore mulai 16.00 WIB)',
    isVerified: true,
    verificationNote: 'Akses ruang publik gratis setiap hari; tarif parkir mengikuti perda Kota Malang.',
    facilities: ['Taman Bermain Anak', 'Air Mancur', 'Masjid Agung Jami', 'Sentra Kuliner Sekitar', 'Bangku Taman'],
    distanceFromCenterKm: 0.2,
    recommendedDuration: '1 – 2 jam',
    bestTimeToVisit: 'Sore menjelang malam (16.30 – 20.30 WIB) untuk suasana santai dan wisata kuliner.',
    mapQuery: 'Alun Alun Kota Malang',
    visualPreset: 'alun',
    galleryNotes: [
      'Taman terbuka hijau di pusat Kota Malang',
      'Fasad Masjid Agung Jami di sisi barat alun-alun',
      'Deretan kuliner malam di sekitar Jl. Merdeka',
    ],
  },
  {
    id: 'dest-3',
    slug: 'hawai-waterpark-malang',
    name: 'Hawai Waterpark',
    location: 'Karanglo, Kota Malang',
    address: 'Jl. Graha Kencana Utara V, Karanglo, Banjararum, Kec. Singosari, Malang 65153',
    area: 'Kota Malang',
    categories: ['Wisata Keluarga', 'Wisata Populer'],
    primaryCategory: 'Wisata Keluarga',
    shortDescription:
      'Taman rekreasi air terbesar di Malang dengan kolam ombak Waikiki Beach, seluncuran ekstrem, dan area bermain anak.',
    fullDescription:
      'Hawai Waterpark menghadirkan wahana air berskala besar di sisi utara Kota Malang, sangat dekat dari exit tol Singosari. Daya tarik utamanya meliputi kolam tsunami Waikiki Beach, Jet Coaster Slide, serta Malang Night Paradise yang berada dalam satu kompleks untuk wisata malam.',
    ticketPrice: 'Rp 85.000 – Rp 110.000 / orang (Estimasi)',
    ticketNumericEstimate: 95000,
    operatingHours: '09.00 – 17.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Harga tiket weekday dan weekend berbeda; silakan konfirmasi promo terbaru sebelum berkunjung.',
    facilities: ['Kolam Ombak', 'Loker & Ruang Bilas', 'Food Court', 'Gazebo Keluarga', 'Penyewaan Ban', 'Parkir Luas'],
    distanceFromCenterKm: 8.5,
    recommendedDuration: '4 – 5 jam',
    bestTimeToVisit: 'Pagi hari saat gerbang buka untuk menikmati wahana seluncuran tanpa antrean panjang.',
    mapQuery: 'Hawai Waterpark Malang',
    visualPreset: 'hawai',
    galleryNotes: [
      'Kolam ombak Waikiki Beach dengan nuansa tropis',
      'Menara seluncuran air Jet Coaster Slide',
      'Area kolam dangkal ramah balita dan keluarga',
    ],
  },
  {
    id: 'dest-4',
    slug: 'museum-angkut',
    name: 'Museum Angkut',
    location: 'Ngaglik, Kota Batu',
    address: 'Jl. Terusan Sultan Agung No. 2, Ngaglik, Kec. Batu, Kota Batu, Jawa Timur 65314',
    area: 'Kota Batu',
    categories: ['Wisata Edukasi', 'Wisata Sejarah', 'Wisata Populer'],
    primaryCategory: 'Wisata Edukasi',
    shortDescription:
      'Museum transportasi modern dengan ratusan koleksi kendaraan antik dan zona tematik kota dunia seperti Eropa dan Hollywood.',
    fullDescription:
      'Museum Angkut merupakan museum transportasi terbesar di Asia Tenggara yang memadukan edukasi sejarah otomotif dengan tata panggung sinematik. Pengunjung dapat melihat koleksi mobil klasik, pesawat kepresidenan, hingga replika jalanan London, Paris, dan Pasar Apung Nusantara.',
    ticketPrice: 'Rp 100.000 – Rp 120.000 / orang (Estimasi)',
    ticketNumericEstimate: 110000,
    operatingHours: '12.00 – 20.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Jadwal parade sore dan tarif tiket masuk akhir pekan dapat berubah mengikuti kalender musim liburan.',
    facilities: ['Zona Tematik Eropa & Amerika', 'Pasar Apung Kuliner', 'Shuttle Disabilitas', 'Mushola', 'Area Parkir Terpadu'],
    distanceFromCenterKm: 19.5,
    recommendedDuration: '3 – 4 jam',
    bestTimeToVisit: 'Siang menjelang sore (13.30 WIB) agar sempat menyaksikan parade kostum & kendaraan.',
    mapQuery: 'Museum Angkut Batu Malang',
    visualPreset: 'museum',
    galleryNotes: [
      'Hall utama koleksi mobil antik lintas era',
      'Zona jalanan klasik Eropa & Buckingham Palace',
      'Area kuliner Pasar Apung Nusantara di sisi luar',
    ],
  },
  {
    id: 'dest-5',
    slug: 'jatim-park-2',
    name: 'Jatim Park 2 (Batu Secret Zoo)',
    location: 'Oro-Oro Ombo, Kota Batu',
    address: 'Jl. Oro-Oro Ombo No. 9, Temas, Kec. Batu, Kota Batu, Jawa Timur 65315',
    area: 'Kota Batu',
    categories: ['Wisata Edukasi', 'Wisata Keluarga', 'Wisata Populer'],
    primaryCategory: 'Wisata Keluarga',
    shortDescription:
      'Kompleks kebun binatang modern dan Museum Satwa yang dirancang edukatif, bersih, dan ramah untuk liburan keluarga.',
    fullDescription:
      'Jatim Park 2 menggabungkan Batu Secret Zoo, Museum Satwa, dan Eco Green Park dalam satu kawasan wisata terpadu. Dengan jalur pejalan kaki yang tertata rapi, pengunjung dapat berinteraksi dengan beragam satwa internasional sekaligus mempelajari konservasi lingkungan.',
    ticketPrice: 'Rp 140.000 – Rp 170.000 / orang (Estimasi)',
    ticketNumericEstimate: 150000,
    operatingHours: '08.30 – 16.30 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Tarif paket terusan dengan Eco Green Park atau Drive Thru Park bersifat estimasi sementara.',
    facilities: ['Batu Secret Zoo', 'Museum Satwa', 'E-Bike Rental', 'Restoran & Kafe', 'Ruang Laktasi', 'Parkir Bus & Mobil'],
    distanceFromCenterKm: 18.2,
    recommendedDuration: '4 – 6 jam',
    bestTimeToVisit: 'Pagi hari (08.30 WIB) karena area sangat luas dan sejuk.',
    mapQuery: 'Jatim Park 2 Batu Secret Zoo',
    visualPreset: 'jatimpark',
    galleryNotes: [
      'Fasad pilar klasik Museum Satwa Jatim Park 2',
      'Zona savana dan akuarium di Batu Secret Zoo',
      'Area wahana bermain keluarga di Fantasy Land',
    ],
  },
  {
    id: 'dest-6',
    slug: 'coban-rondo',
    name: 'Air Terjun Coban Rondo',
    location: 'Pujon, Kabupaten Malang',
    address: 'Jl. Coban Rondo, Pandesari, Kec. Pujon, Kabupaten Malang, Jawa Timur 65391',
    area: 'Kabupaten Malang',
    categories: ['Wisata Alam', 'Wisata Populer'],
    primaryCategory: 'Wisata Alam',
    shortDescription:
      'Air terjun setinggi 84 meter di lereng Gunung Panderman dengan hutan pinus sejuk, taman labirin, dan area berkemah.',
    fullDescription:
      'Coban Rondo terletak di dataran tinggi Pujon pada ketinggian sekitar 1.135 mdpl, menawarkan udara pegunungan yang segar dan akses jalan aspal yang nyaman untuk mobil keluarga. Selain menikmati debit air terjun utama, pengunjung dapat mencoba Taman Labirin, memanah, atau bersantai di kafe hutan pinus.',
    ticketPrice: 'Rp 35.000 – Rp 40.000 / orang (Estimasi)',
    ticketNumericEstimate: 35000,
    operatingHours: '08.00 – 17.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Tiket wahana tambahan seperti Taman Labirin dan ATV dijual terpisah di lokasi.',
    facilities: ['Jalur Pejalan Kaki Beraspal', 'Taman Labirin', 'Area Camping', 'Warung Kuliner Hangat', 'Mushola & Toilet'],
    distanceFromCenterKm: 26.0,
    recommendedDuration: '2 – 3 jam',
    bestTimeToVisit: 'Pagi hari (08.00 – 11.00 WIB) saat kabut tipis mulai terbuka dan sinar matahari masuk ke tebing.',
    mapQuery: 'Air Terjun Coban Rondo Pujon Malang',
    imageUrl: '/src/assets/images/dest_coban_rondo_1796619450088.jpg',
    visualPreset: 'coban',
    galleryNotes: [
      'Pemandangan air terjun Coban Rondo di tengah hutan pinus',
      'Jalur setapak berpagar kayu menuju titik pandang utama',
      'Taman Labirin hijau di kawasan wisata Pujon',
    ],
  },
  {
    id: 'dest-7',
    slug: 'pantai-balekambang',
    name: 'Pantai Balekambang',
    location: 'Bantur, Malang Selatan',
    address: 'Dusun Sumber Jambe, Desa Srigonco, Kec. Bantur, Kabupaten Malang, Jawa Timur 65179',
    area: 'Malang Selatan',
    categories: ['Wisata Alam', 'Wisata Populer'],
    primaryCategory: 'Wisata Alam',
    shortDescription:
      'Pantai pasir putih di pesisir selatan Malang dengan ikon Pura Amerta Jati di atas pulau karang yang terhubung jembatan.',
    fullDescription:
      'Pantai Balekambang sering dijuluki Tanah Lot-nya Jawa Timur berkat keberadaan Pura Amerta Jati yang berdiri di Pulau Ismoyo dan dihubungkan jembatan sepanjang sekitar 70 meter. Akses jalur lintas selatan kini semakin mulus untuk ditempuh menggunakan MPV maupun SUV dari pusat Kota Malang dalam waktu sekitar 2 jam.',
    ticketPrice: 'Rp 20.000 / orang (Estimasi)',
    ticketNumericEstimate: 20000,
    operatingHours: 'Buka 24 Jam (Akses loket aktif 06.00 – 18.00 WIB)',
    isVerified: false,
    verificationNote: 'Tarif retribusi pantai dan parkir kendaraan wisata selatan dapat berubah sewaktu-waktu.',
    facilities: ['Jembatan Pulau Ismoyo', 'Area Parkir Luas', 'Kios Kuliner Laut', 'Kamar Mandi Bilas', 'Mushola', 'Gazebo Pantai'],
    distanceFromCenterKm: 62.0,
    recommendedDuration: '3 – 4 jam',
    bestTimeToVisit: 'Sore hari (15.30 – 17.45 WIB) untuk panorama matahari terbenam di balik pulau karang.',
    mapQuery: 'Pantai Balekambang Malang Selatan',
    imageUrl: '/src/assets/images/dest_balekambang_1796619450313.jpg',
    visualPreset: 'balekambang',
    galleryNotes: [
      'Pura Amerta Jati di atas batu karang dengan jembatan penghubung',
      'Garis pantai pasir putih yang landai menghadap Samudra Hindia',
      'Cahaya senja keemasan di pesisir Malang Selatan',
    ],
  },
  {
    id: 'dest-8',
    slug: 'kayutangan-heritage',
    name: 'Kayutangan Heritage',
    location: 'Klojen, Kota Malang',
    address: 'Jl. Jenderal Basuki Rahmat, Kauman, Kec. Klojen, Kota Malang, Jawa Timur 65119',
    area: 'Kota Malang',
    categories: ['Wisata Sejarah', 'Wisata Kuliner', 'Wisata Populer'],
    primaryCategory: 'Wisata Sejarah',
    shortDescription:
      'Koridor jalan bersejarah dengan arsitektur kolonial terawat, kafe kopi artisan, dan kampung tematik tempo dulu.',
    fullDescription:
      'Kayutangan Heritage menghidupkan kembali atmosfer Kota Malang era 1920–1930-an di sepanjang koridor Jalan Basuki Rahmat hingga masuk ke gang kampung heritage di baliknya. Trotoar pedestrian yang lebar, bangku klasik, lampu jalan antik, serta deretan kedai kopi legendaris menjadikannya destinasi favorit untuk jalan santai.',
    ticketPrice: 'Koridor Jalan Gratis · Masuk Kampung Rp 5.000 (Estimasi)',
    ticketNumericEstimate: 5000,
    operatingHours: 'Koridor 24 Jam · Kampung Heritage 07.00 – 21.00 WIB',
    isVerified: true,
    verificationNote: 'Koridor pedestrian dapat diakses bebas; tiket Rp 5.000 berlaku jika masuk area wisata dalam gang kampung.',
    facilities: ['Pedestrian Luas', 'Kedai Kopi & Kuliner', 'Bangku Antik', 'Spot Foto Arsitektur Kolonial', 'Parkir Tepi Jalan'],
    distanceFromCenterKm: 0.6,
    recommendedDuration: '1.5 – 3 jam',
    bestTimeToVisit: 'Pagi hari untuk foto arsitektur tanpa keramaian atau malam hari untuk menikmati lampu kota.',
    mapQuery: 'Kayutangan Heritage Malang',
    imageUrl: '/src/assets/images/dest_kayutangan_1796619450952.jpg',
    visualPreset: 'kayutangan',
    galleryNotes: [
      'Deretan bangunan heritage dengan trotoar pedestrian rapi',
      'Lampu jalan bergaya klasik dan bangku biru ikonik',
      'Suasana kafe kopi dan kuliner di koridor Basuki Rahmat',
    ],
  },
  {
    id: 'dest-9',
    slug: 'taman-rekreasi-selecta',
    name: 'Taman Rekreasi Selecta',
    location: 'Bumiaji, Kota Batu',
    address: 'Jl. Raya Selecta No. 1, Tulungrejo, Kec. Bumiaji, Kota Batu, Jawa Timur 65336',
    area: 'Kota Batu',
    categories: ['Wisata Alam', 'Wisata Keluarga'],
    primaryCategory: 'Wisata Alam',
    shortDescription:
      'Taman bunga bersejarah sejak 1930 dengan hamparan bunga warna-warni, udara pegunungan sejuk, dan wahana sepeda udara.',
    fullDescription:
      'Taman Rekreasi Selecta terletak di lereng Gunung Arjuno-Welirang dan terkenal dengan taman bunganya yang luas serta kolam renang air pegunungan yang jernih. Destinasi ini sangat cocok untuk wisata lintas generasi bersama orang tua maupun anak-anak karena kontur tamannya rapi dan nyaman.',
    ticketPrice: 'Rp 50.000 / orang (Estimasi)',
    ticketNumericEstimate: 50000,
    operatingHours: '06.00 – 17.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Wahana berbayar di dalam area (Sky Bike, Bianglala, Flying Fox) memiliki tarif terpisah.',
    facilities: ['Taman Bunga Terbuka', 'Kolam Renang', 'Sky Bike', 'Restoran Keluarga', 'Pasar Buah & Oleh-Oleh', 'Parkir Luas'],
    distanceFromCenterKm: 24.5,
    recommendedDuration: '2.5 – 4 jam',
    bestTimeToVisit: 'Pagi hari (07.00 – 10.00 WIB) saat kabut pegunungan masih segar dan bunga mekar cerah.',
    mapQuery: 'Taman Rekreasi Selecta Batu',
    visualPreset: 'selecta',
    galleryNotes: [
      'Hamparan kebun bunga warna-warni di dataran tinggi Bumiaji',
      'Lintasan Sky Bike melintasi taman bunga',
      'Kolam renang alami dengan latar perbukitan',
    ],
  },
  {
    id: 'dest-10',
    slug: 'batu-night-spectacular',
    name: 'Batu Night Spectacular (BNS)',
    location: 'Oro-Oro Ombo, Kota Batu',
    address: 'Jl. Hayam Wuruk No. 1, Oro-Oro Ombo, Kec. Batu, Kota Batu, Jawa Timur 65316',
    area: 'Kota Batu',
    categories: ['Wisata Keluarga', 'Wisata Populer', 'Wisata Kuliner'],
    primaryCategory: 'Wisata Populer',
    shortDescription:
      'Taman hiburan malam hari dengan Lampion Garden tematik, air mancur menari, food court, dan wahana keluarga.',
    fullDescription:
      'Batu Night Spectacular (BNS) melengkapi agenda liburan di Malang Raya pada malam hari. Menggabungkan pasar malam modern, Lampion Garden yang fotogenik, bioskop 4D, dan puluhan wahana ringan hingga menantang, BNS menjadi penutup ideal setelah seharian berkeliling Malang dan Batu.',
    ticketPrice: 'Rp 35.000 – Rp 110.000 / orang (Estimasi)',
    ticketNumericEstimate: 45000,
    operatingHours: '15.00 – 23.00 WIB (Estimasi)',
    isVerified: false,
    verificationNote: 'Tersedia tiket reguler (bayar per wahana) dan tiket terusan; verifikasi harga langsung di loket.',
    facilities: ['Lampion Garden', 'Air Mancur Menari', 'Food Court Luas', 'Sepeda Udara', 'Mushola', 'Area Parkir'],
    distanceFromCenterKm: 17.5,
    recommendedDuration: '2.5 – 3.5 jam',
    bestTimeToVisit: 'Malam hari (18.30 – 21.30 WIB) ketika seluruh instalasi lampu dan lampion menyala penuh.',
    mapQuery: 'Batu Night Spectacular BNS',
    visualPreset: 'bns',
    galleryNotes: [
      'Instalasi Lampion Garden bercahaya di malam hari',
      'Pertunjukan air mancur menari dan cahaya laser',
      'Deretan wahana pasar malam modern dan area kuliner',
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getNearbyDestinations(current: Destination, limit = 3): Destination[] {
  return destinations
    .filter((d) => d.id !== current.id)
    .sort((a, b) => {
      const aSameArea = a.area === current.area ? 0 : 1;
      const bSameArea = b.area === current.area ? 0 : 1;
      if (aSameArea !== bSameArea) return aSameArea - bSameArea;
      return (
        Math.abs(a.distanceFromCenterKm - current.distanceFromCenterKm) -
        Math.abs(b.distanceFromCenterKm - current.distanceFromCenterKm)
      );
    })
    .slice(0, limit);
}
