export type CarCategory = 'City Car' | 'MPV' | 'SUV' | 'Minibus';
export type ServiceOption = 'Dengan Sopir' | 'Lepas Kunci';

export interface RentalCar {
  id: string;
  slug: string;
  name: string;
  category: CarCategory;
  capacity: number;
  transmission: 'Manual' | 'Automatic' | 'Manual / Automatic';
  fuelType: string;
  pricePerDay: number;
  driverFeePerDay: number;
  availability: 'Tersedia' | 'Terbatas';
  availabilityNote: string;
  servicesSupported: ServiceOption[];
  facilities: string[];
  luggageCapacity: string;
  yearRange: string;
  shortDescription: string;
  imageUrl?: string;
  visualPreset: 'avanza' | 'xpander' | 'zenix' | 'hiace' | 'fortuner' | 'brio';
  recommendedFor: string[];
}

export const CAR_CATEGORIES: CarCategory[] = ['City Car', 'MPV', 'SUV', 'Minibus'];

export const rentalCars: RentalCar[] = [
  {
    id: 'car-1',
    slug: 'toyota-avanza',
    name: 'Toyota Avanza',
    category: 'MPV',
    capacity: 7,
    transmission: 'Manual / Automatic',
    fuelType: 'Bensin',
    pricePerDay: 350000,
    driverFeePerDay: 150000,
    availability: 'Tersedia',
    availabilityNote: 'Data simulasi ketersediaan · 4 unit siap jalan',
    servicesSupported: ['Dengan Sopir', 'Lepas Kunci'],
    facilities: ['AC Double Blower', 'Audio Bluetooth', 'Port Charger USB', 'Airbag Ganda', 'Bagasi Fleksibel'],
    luggageCapacity: '3 koper medium',
    yearRange: '2022 – 2024',
    shortDescription:
      'MPV andalan keluarga yang irit bahan bakar dan tangguh untuk rute dalam kota maupun tanjakan menuju Kota Batu.',
    imageUrl: '/src/assets/images/car_mpv_studio_1796619451153.jpg',
    visualPreset: 'avanza',
    recommendedFor: ['Liburan keluarga kecil', 'City tour Malang – Batu', 'Perjalanan dinas hemat'],
  },
  {
    id: 'car-2',
    slug: 'mitsubishi-xpander',
    name: 'Mitsubishi Xpander',
    category: 'MPV',
    capacity: 7,
    transmission: 'Automatic',
    fuelType: 'Bensin',
    pricePerDay: 425000,
    driverFeePerDay: 150000,
    availability: 'Tersedia',
    availabilityNote: 'Data simulasi ketersediaan · 3 unit siap jalan',
    servicesSupported: ['Dengan Sopir', 'Lepas Kunci'],
    facilities: ['Suspensi Nyaman', 'Head Unit Touchscreen', 'AC Digital', 'Kamera Mundur', 'Cruise Control'],
    luggageCapacity: '3 – 4 koper medium',
    yearRange: '2023 – 2024',
    shortDescription:
      'Kabin senyap dengan suspensi empuk untuk perjalanan jarak menengah menuju pantai Malang Selatan atau wisata Batu.',
    visualPreset: 'xpander',
    recommendedFor: ['Wisata keluarga nyaman', 'Rute Pantai Balekambang', 'Perjalanan bisnis'],
  },
  {
    id: 'car-3',
    slug: 'toyota-innova-zenix',
    name: 'Toyota Innova Zenix',
    category: 'MPV',
    capacity: 7,
    transmission: 'Automatic',
    fuelType: 'Bensin / Hybrid',
    pricePerDay: 650000,
    driverFeePerDay: 175000,
    availability: 'Tersedia',
    availabilityNote: 'Data simulasi ketersediaan · 2 unit siap jalan',
    servicesSupported: ['Dengan Sopir', 'Lepas Kunci'],
    facilities: ['Captain Seat (Varian Q/V)', 'Panoramic Sunroof*', 'AC Dual Zone', 'Wireless Charger', 'Toyota Safety Sense'],
    luggageCapacity: '4 koper besar',
    yearRange: '2023 – 2025',
    shortDescription:
      'Kenyamanan kelas eksekutif dengan ruang kaki ekstra lega untuk perjalanan wisata premium maupun tamu korporasi.',
    imageUrl: '/src/assets/images/car_mpv_studio_1796619451153.jpg',
    visualPreset: 'zenix',
    recommendedFor: ['Kunjungan VIP & tamu perusahaan', 'Liburan keluarga premium', 'Antar-jemput Bandara Juanda / Malang'],
  },
  {
    id: 'car-4',
    slug: 'toyota-hiace',
    name: 'Toyota Hiace Commuter',
    category: 'Minibus',
    capacity: 14,
    transmission: 'Manual',
    fuelType: 'Diesel',
    pricePerDay: 1150000,
    driverFeePerDay: 0,
    availability: 'Tersedia',
    availabilityNote: 'Data simulasi ketersediaan · Sudah termasuk sopir berpengalaman',
    servicesSupported: ['Dengan Sopir'],
    facilities: ['14 Kursi Reclining', 'AC Plafon Merata', 'Audio & Mikrofon', 'Bagasi Belakang Luas', 'Sopir Berpengalaman'],
    luggageCapacity: '10+ koper / ransel rombongan',
    yearRange: '2022 – 2024',
    shortDescription:
      'Solusi ideal rombongan keluarga besar, outing kantor, dan wisata edukasi sekolah dengan kabin tinggi dan lega.',
    visualPreset: 'hiace',
    recommendedFor: ['Rombongan keluarga besar', 'Study tour & outing kantor', 'Ziarah & wisata multi-destinasi'],
  },
  {
    id: 'car-5',
    slug: 'toyota-fortuner',
    name: 'Toyota Fortuner',
    category: 'SUV',
    capacity: 7,
    transmission: 'Automatic',
    fuelType: 'Diesel',
    pricePerDay: 1050000,
    driverFeePerDay: 200000,
    availability: 'Terbatas',
    availabilityNote: 'Data simulasi ketersediaan · Sisa 1 unit akhir pekan ini',
    servicesSupported: ['Dengan Sopir', 'Lepas Kunci'],
    facilities: ['Jok Kulit Premium', 'Ground Clearance Tinggi', 'Hill Start Assist', 'AC 3 Baris', 'Kamera 360'],
    luggageCapacity: '4 koper besar',
    yearRange: '2023 – 2024',
    shortDescription:
      'SUV bertenaga diesel dengan karakter tangguh dan elegan untuk medan perbukitan, jalur Bromo transit, dan acara formal.',
    imageUrl: '/src/assets/images/car_suv_studio_1796619451642.jpg',
    visualPreset: 'fortuner',
    recommendedFor: ['Medan perbukitan & luar kota', 'Acara pernikahan & VIP', 'Eksplorasi Malang Raya'],
  },
  {
    id: 'car-6',
    slug: 'honda-brio',
    name: 'Honda Brio',
    category: 'City Car',
    capacity: 5,
    transmission: 'Automatic',
    fuelType: 'Bensin',
    pricePerDay: 280000,
    driverFeePerDay: 150000,
    availability: 'Tersedia',
    availabilityNote: 'Data simulasi ketersediaan · 5 unit siap jalan',
    servicesSupported: ['Dengan Sopir', 'Lepas Kunci'],
    facilities: ['Irit BBM Ekstra', 'AC Sejuk', 'Audio Bluetooth', 'Dimensi Ringkas', 'Sensor Parkir'],
    luggageCapacity: '2 koper kabin',
    yearRange: '2022 – 2024',
    shortDescription:
      'City car lincah dan sangat hemat bahan bakar untuk menjelajahi sudut kafe, kuliner, dan jalanan pusat Kota Malang.',
    visualPreset: 'brio',
    recommendedFor: ['Pasangan atau solo traveler', 'Kuliner & Kayutangan City Tour', 'Mobilitas kerja harian'],
  },
];

export function getCarBySlug(slug: string): RentalCar | undefined {
  return rentalCars.find((c) => c.slug === slug);
}
