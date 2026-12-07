import { siteConfig } from '../config/siteConfig';

export interface BookingSummaryPayload {
  fullName: string;
  whatsapp: string;
  carName: string;
  startDate: string;
  endDate: string;
  durationDays: number;
  pickupLocation: string;
  serviceType: 'Dengan Sopir' | 'Lepas Kunci';
  estimatedTotal: number;
  notes?: string;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildBookingWhatsAppMessage(payload: BookingSummaryPayload): string {
  const lines = [
    `Halo Admin ${siteConfig.brandName}, saya ingin melakukan pemesanan rental mobil dengan detail berikut:`,
    '',
    `*Nama Lengkap:* ${payload.fullName}`,
    `*No. WhatsApp:* ${payload.whatsapp}`,
    `*Pilihan Kendaraan:* ${payload.carName}`,
    `*Jenis Layanan:* ${payload.serviceType}`,
    `*Tanggal Mulai:* ${payload.startDate}`,
    `*Tanggal Selesai:* ${payload.endDate} (${payload.durationDays} hari)`,
    `*Lokasi Penjemputan:* ${payload.pickupLocation}`,
    `*Estimasi Total Sewa:* ${formatRupiah(payload.estimatedTotal)}`,
  ];

  if (payload.notes && payload.notes.trim().length > 0) {
    lines.push(`*Catatan Tambahan:* ${payload.notes.trim()}`);
  }

  lines.push('', 'Mohon konfirmasi ketersediaan unit dan proses selanjutnya. Terima kasih.');
  return lines.join('\n');
}

export function getWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappAdminNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(topic?: string): string {
  const text = topic
    ? `Halo Admin ${siteConfig.brandName}, saya ingin bertanya mengenai ${topic}.`
    : `Halo Admin ${siteConfig.brandName}, saya ingin berkonsultasi mengenai wisata dan rental mobil di Malang.`;
  return getWhatsAppUrl(text);
}
