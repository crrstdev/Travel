import { useState, useMemo, useEffect, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { rentalCars, type ServiceOption } from '../data/cars';
import {
  buildBookingWhatsAppMessage,
  formatRupiah,
  getWhatsAppUrl,
  type BookingSummaryPayload,
} from '../utils/whatsapp';
import { siteConfig } from '../config/siteConfig';

function getTodayISO(): string {
  return new Date().toISOString().split('T')[0];
}

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

const PICKUP_SUGGESTIONS = [
  'Stasiun Malang Kota Baru',
  'Bandara Abdul Rachman Saleh',
  'Hotel Area Pusat Kota Malang',
  'Hotel / Villa Area Kota Batu',
  'Terminal Arjosari Malang',
];

export function Booking() {
  const [searchParams] = useSearchParams();
  const initialCarSlug = searchParams.get('car') ?? rentalCars[0].slug;
  const initialNotes = searchParams.get('catatan') ?? '';

  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [carSlug, setCarSlug] = useState(
    rentalCars.some((c) => c.slug === initialCarSlug) ? initialCarSlug : rentalCars[0].slug
  );
  const [startDate, setStartDate] = useState(getTodayISO());
  const [endDate, setEndDate] = useState(getTomorrowISO());
  const [pickupLocation, setPickupLocation] = useState('Stasiun Malang Kota Baru');
  const [serviceType, setServiceType] = useState<ServiceOption>('Dengan Sopir');
  const [notes, setNotes] = useState(initialNotes);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedSummary, setConfirmedSummary] = useState<BookingSummaryPayload | null>(null);

  const selectedCar = useMemo(
    () => rentalCars.find((c) => c.slug === carSlug) ?? rentalCars[0],
    [carSlug]
  );

  // Enforce Dengan Sopir if vehicle only supports driver
  useEffect(() => {
    if (!selectedCar.servicesSupported.includes(serviceType)) {
      setServiceType(selectedCar.servicesSupported[0]);
    }
  }, [selectedCar, serviceType]);

  const durationDays = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffMs = end.getTime() - start.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ? Math.max(1, diffDays) : 0;
  }, [startDate, endDate]);

  const dailyRate = useMemo(() => {
    const base = selectedCar.pricePerDay;
    const driverExtra =
      serviceType === 'Dengan Sopir' ? selectedCar.driverFeePerDay : 0;
    return base + driverExtra;
  }, [selectedCar, serviceType]);

  const estimatedTotal = Math.max(1, durationDays) * dailyRate;

  function validateForm(): boolean {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 3) {
      nextErrors.fullName = 'Nama lengkap wajib diisi minimal 3 karakter.';
    }

    const cleanedPhone = whatsapp.replace(/[\s\-()]/g, '');
    if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(cleanedPhone)) {
      nextErrors.whatsapp =
        'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).';
    }

    if (!startDate) {
      nextErrors.startDate = 'Tanggal mulai sewa wajib dipilih.';
    }

    if (!endDate) {
      nextErrors.endDate = 'Tanggal selesai sewa wajib dipilih.';
    } else if (startDate && new Date(endDate) < new Date(startDate)) {
      nextErrors.endDate = 'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.';
    }

    if (!pickupLocation.trim() || pickupLocation.trim().length < 4) {
      nextErrors.pickupLocation = 'Lokasi penjemputan wajib diisi dengan jelas.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const payload: BookingSummaryPayload = {
        fullName: fullName.trim(),
        whatsapp: whatsapp.trim(),
        carName: `${selectedCar.name} (${selectedCar.category})`,
        startDate,
        endDate,
        durationDays: Math.max(1, durationDays),
        pickupLocation: pickupLocation.trim(),
        serviceType,
        estimatedTotal,
        notes: notes.trim(),
      };
      setConfirmedSummary(payload);
      setIsSubmitting(false);
    }, 220);
  }

  const whatsappMessage = confirmedSummary
    ? buildBookingWhatsAppMessage(confirmedSummary)
    : '';
  const whatsappUrl = confirmedSummary ? getWhatsAppUrl(whatsappMessage) : '#';

  return (
    <div className="bg-slate-50/50 min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-[#2448E8] mb-2">
            Pemesanan Rental Mobil Malang
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Form Booking Kendaraan
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Lengkapi detail jadwal dan penjemputan di bawah ini. Ringkasan pesanan akan otomatis
            disusun untuk konfirmasi cepat melalui WhatsApp admin.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form or Confirmation Summary */}
          <div className="lg:col-span-7">
            {confirmedSummary ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Ringkasan Pesanan Siap Dikirim
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Periksa kembali detail pemesanan Anda lalu klik tombol konfirmasi untuk
                      mengirimkan pesan ke WhatsApp {siteConfig.brandName}.
                    </p>
                  </div>
                </div>

                <dl className="border-y border-slate-200 py-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Nama Lengkap</dt>
                    <dd className="font-semibold text-slate-900 text-right">
                      {confirmedSummary.fullName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Nomor WhatsApp</dt>
                    <dd className="font-semibold text-slate-900 tabular-nums text-right">
                      {confirmedSummary.whatsapp}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Pilihan Kendaraan</dt>
                    <dd className="font-semibold text-slate-900 text-right">
                      {confirmedSummary.carName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Jenis Layanan</dt>
                    <dd className="font-semibold text-slate-900 text-right">
                      {confirmedSummary.serviceType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Periode Sewa</dt>
                    <dd className="font-semibold text-slate-900 tabular-nums text-right">
                      {confirmedSummary.startDate} s/d {confirmedSummary.endDate} (
                      {confirmedSummary.durationDays} hari)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Lokasi Penjemputan</dt>
                    <dd className="font-semibold text-slate-900 text-right">
                      {confirmedSummary.pickupLocation}
                    </dd>
                  </div>
                  {confirmedSummary.notes && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Catatan</dt>
                      <dd className="font-medium text-slate-700 text-right max-w-xs">
                        {confirmedSummary.notes}
                      </dd>
                    </div>
                  )}
                  <div className="pt-3 border-t border-slate-100 flex justify-between gap-4 items-center">
                    <dt className="font-semibold text-slate-900">Estimasi Total Sewa</dt>
                    <dd className="text-lg font-extrabold text-[#2448E8] tabular-nums">
                      {formatRupiah(confirmedSummary.estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-semibold text-slate-500 mb-2">
                    Pratinjau Pesan WhatsApp:
                  </div>
                  <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                    {whatsappMessage}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Konfirmasi via WhatsApp Sekarang</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedSummary(null)}
                    className="px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                  >
                    Ubah Data
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nama Lengkap <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="Nama pemesan"
                        className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg focus:outline-none ${
                          errors.fullName
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-slate-200 focus:border-[#2448E8]'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="whatsapp"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Nomor WhatsApp <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="whatsapp"
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (errors.whatsapp) setErrors((p) => ({ ...p, whatsapp: '' }));
                        }}
                        placeholder="0812xxxxxxxx"
                        className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg tabular-nums focus:outline-none ${
                          errors.whatsapp
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-slate-200 focus:border-[#2448E8]'
                        }`}
                      />
                    </div>
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-rose-600">{errors.whatsapp}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="carSlug"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Pilihan Kendaraan <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <Car className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      id="carSlug"
                      value={carSlug}
                      onChange={(e) => setCarSlug(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                    >
                      {rentalCars.map((car) => (
                        <option key={car.id} value={car.slug}>
                          {car.name} ({car.category} · {car.capacity} orang) —{' '}
                          {formatRupiah(car.pricePerDay)}/hari
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Jenis Layanan */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    Jenis Layanan <span className="text-rose-600">*</span>
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['Dengan Sopir', 'Lepas Kunci'] as const).map((option) => {
                      const supported = selectedCar.servicesSupported.includes(option);
                      const active = serviceType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={!supported}
                          onClick={() => setServiceType(option)}
                          className={`p-3.5 rounded-xl border text-left transition-all ${
                            !supported
                              ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                              : active
                              ? 'border-[#2448E8] bg-[#EEF2FF]/60 text-slate-900 cursor-pointer'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 cursor-pointer'
                          }`}
                        >
                          <div className="text-sm font-bold">{option}</div>
                          <div className="mt-0.5 text-xs text-slate-500">
                            {!supported
                              ? 'Tidak tersedia untuk unit ini'
                              : option === 'Dengan Sopir'
                              ? selectedCar.driverFeePerDay > 0
                                ? `+ ${formatRupiah(selectedCar.driverFeePerDay)} / hari`
                                : 'Sudah termasuk jasa sopir'
                              : 'Syarat KTP & SIM A aktif'}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="startDate"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Tanggal Mulai Sewa <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="startDate"
                        type="date"
                        min={getTodayISO()}
                        value={startDate}
                        onChange={(e) => {
                          setStartDate(e.target.value);
                          if (errors.startDate) setErrors((p) => ({ ...p, startDate: '' }));
                        }}
                        className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg tabular-nums focus:outline-none focus:border-[#2448E8]"
                      />
                    </div>
                    {errors.startDate && (
                      <p className="mt-1 text-xs text-rose-600">{errors.startDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="endDate"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Tanggal Selesai Sewa <span className="text-rose-600">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="endDate"
                        type="date"
                        min={startDate || getTodayISO()}
                        value={endDate}
                        onChange={(e) => {
                          setEndDate(e.target.value);
                          if (errors.endDate) setErrors((p) => ({ ...p, endDate: '' }));
                        }}
                        className={`w-full pl-10 pr-3 py-2.5 text-sm border rounded-lg tabular-nums focus:outline-none ${
                          errors.endDate
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-slate-200 focus:border-[#2448E8]'
                        }`}
                      />
                    </div>
                    {errors.endDate && (
                      <p className="mt-1 text-xs text-rose-600">{errors.endDate}</p>
                    )}
                  </div>
                </div>

                {/* Lokasi Penjemputan */}
                <div>
                  <label
                    htmlFor="pickupLocation"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Lokasi Penjemputan <span className="text-rose-600">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="pickupLocation"
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => {
                        setPickupLocation(e.target.value);
                        if (errors.pickupLocation)
                          setErrors((p) => ({ ...p, pickupLocation: '' }));
                      }}
                      placeholder="Masukkan stasiun, bandara, hotel, atau alamat..."
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg focus:outline-none ${
                        errors.pickupLocation
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-200 focus:border-[#2448E8]'
                      }`}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PICKUP_SUGGESTIONS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setPickupLocation(loc);
                          if (errors.pickupLocation)
                            setErrors((p) => ({ ...p, pickupLocation: '' }));
                        }}
                        className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                          pickupLocation === loc
                            ? 'bg-[#EEF2FF] border-[#2448E8] text-[#2448E8] font-medium'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                  {errors.pickupLocation && (
                    <p className="mt-1 text-xs text-rose-600">{errors.pickupLocation}</p>
                  )}
                </div>

                {/* Catatan Tambahan */}
                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Jam kedatangan kereta pukul 08.15 WIB, ingin rute ke Coban Rondo dan Jatim Park 2..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] disabled:opacity-70 rounded-lg transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Menyiapkan Ringkasan Pesanan...' : 'Buat Ringkasan & Booking'}
                </button>
              </form>
            )}
          </div>

          {/* Right Live Cost Estimator Sidebar */}
          <aside className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 sticky top-24">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">Estimasi Biaya Sewa</h2>
                <Link
                  to={`/rental-mobil/${selectedCar.slug}`}
                  className="text-xs font-semibold text-[#2448E8] hover:underline"
                >
                  Lihat detail mobil
                </Link>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="text-xs font-medium text-[#2448E8]">{selectedCar.category}</div>
                <div className="text-lg font-bold text-slate-900">{selectedCar.name}</div>
                <div className="text-xs text-slate-500">
                  {selectedCar.capacity} Penumpang · {selectedCar.transmission}
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Tarif unit per hari</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {formatRupiah(selectedCar.pricePerDay)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Layanan ({serviceType})</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {serviceType === 'Dengan Sopir'
                      ? selectedCar.driverFeePerDay > 0
                        ? `+ ${formatRupiah(selectedCar.driverFeePerDay)}/hari`
                        : 'Termasuk'
                      : 'Rp 0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Durasi sewa</span>
                  <span className="font-semibold text-slate-900 tabular-nums">
                    {Math.max(1, durationDays)} hari
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Estimasi Total</span>
                <span className="text-xl font-extrabold text-[#2448E8] tabular-nums">
                  {formatRupiah(estimatedTotal)}
                </span>
              </div>

              <div className="pt-2 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#2448E8] shrink-0 mt-0.5" />
                <span>
                  Belum termasuk BBM, tol, dan parkir. Pembayaran dapat dikonfirmasi langsung
                  setelah admin mengecek ketersediaan unit di tanggal pilihan Anda.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
