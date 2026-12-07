import { useState, type FormEvent } from 'react';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getGeneralWhatsAppUrl, getWhatsAppUrl } from '../utils/whatsapp';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Pertanyaan Rental Mobil');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Harap lengkapi nama dan pesan Anda sebelum mengirim.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Format email tidak valid.');
      return;
    }
    setError('');

    const waText = [
      `Halo Admin ${siteConfig.brandName},`,
      `Nama: ${name.trim()}`,
      email ? `Email: ${email.trim()}` : '',
      `Topik: ${topic}`,
      `Pesan: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedUrl(getWhatsAppUrl(waText));
  }

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-[#2448E8] mb-2">Hubungi Kami</div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Kontak &amp; Lokasi Operasional
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Tim kami siap membantu pertanyaan seputar ketersediaan armada, rute wisata, dan
            penjemputan di area Malang Raya.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-slate-200 rounded-2xl p-6 space-y-5 bg-slate-50/50">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#2448E8] mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">WhatsApp Admin</div>
                  <a
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-slate-900 hover:text-[#2448E8] tabular-nums"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#2448E8] mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Email</div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm font-bold text-slate-900 hover:text-[#2448E8]"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#2448E8] mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Instagram</div>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-slate-900 hover:text-[#2448E8]"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#2448E8] mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Kantor Operasional</div>
                  <p className="text-sm font-medium text-slate-800">{siteConfig.officeAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#2448E8] mt-1 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500">Jam Layanan</div>
                  <p className="text-sm font-medium text-slate-800">{siteConfig.operatingHours}</p>
                </div>
              </div>
            </div>

            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200">
              <iframe
                title="Lokasi Kantor Malang Explore"
                src="https://maps.google.com/maps?q=Jalan+Besar+Ijen+Malang&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-white space-y-5"
            >
              <h2 className="text-xl font-bold text-slate-900">Kirim Pesan Langsung</h2>

              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {error}
                </div>
              )}

              {submittedUrl && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Pesan Anda siap diteruskan ke WhatsApp Admin</span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Buka WhatsApp Sekarang</span>
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Nama Lengkap <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email (Opsional)
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Topik Pertanyaan
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                >
                  <option value="Pertanyaan Rental Mobil">Pertanyaan Rental Mobil</option>
                  <option value="Konsultasi Rute Wisata">Konsultasi Rute Wisata</option>
                  <option value="Sewa Rombongan / Korporasi">Sewa Rombongan / Korporasi</option>
                  <option value="Pembaruan Informasi Destinasi">Pembaruan Informasi Destinasi</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Pesan <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan pertanyaan atau rencana perjalanan Anda di Malang..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim via WhatsApp Admin</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
