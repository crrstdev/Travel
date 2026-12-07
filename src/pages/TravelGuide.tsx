import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Compass, MapPin, Sun, Utensils, Car } from 'lucide-react';
import { itineraries } from '../data/itineraries';
import { DestinationVisual } from '../components/VisualMedia';

const TRAVEL_TIPS = [
  {
    icon: Sun,
    title: 'Waktu Terbaik Berkunjung',
    detail:
      'Bulan Mei hingga September cenderung cerah untuk wisata pantai selatan maupun air terjun. Berangkat menuju Kota Batu sebelum pukul 09.00 WIB sangat disarankan pada akhir pekan.',
  },
  {
    icon: Car,
    title: 'Strategi Transportasi',
    detail:
      'Destinasi Malang Raya tersebar dari pegunungan Batu di utara hingga pesisir Bantur di selatan (±60 km). Rental mobil dengan sopir lokal menghemat waktu navigasi di jalur alternatif.',
  },
  {
    icon: Utensils,
    title: 'Rekomendasi Kuliner Wajib',
    detail:
      'Jangan lewatkan Bakso Malang hangat di pusat kota, Pos Ketan Legenda di Alun-Alun Batu, Rawon Nguling/Brintik, serta kopi klasik di koridor Kayutangan Heritage.',
  },
];

export function TravelGuide() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>(itineraries[0].id);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold text-[#2448E8] mb-2">
            Panduan &amp; Rute Perjalanan
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Panduan Wisata &amp; Itinerary Malang Raya
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Susunan rute perjalanan teruji untuk membantu Anda memaksimalkan waktu liburan di
            Kota Malang, Kota Batu, dan Kabupaten Malang.
          </p>
        </div>

        {/* Travel Tips Triad */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAVEL_TIPS.map((tip) => {
            const Icon = tip.icon;
            return (
              <div
                key={tip.title}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5"
              >
                <span className="w-9 h-9 rounded-lg bg-[#EEF2FF] text-[#2448E8] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <h2 className="text-base font-bold text-slate-900">{tip.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{tip.detail}</p>
              </div>
            );
          })}
        </div>

        {/* All 5 Itineraries Interactive Detail */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900">
            5 Pilihan Rekomendasi Itinerary
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Pilih salah satu paket rute di bawah untuk melihat rincian jadwal pemberhentiannya.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {itineraries.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedPlanId === plan.id
                    ? 'bg-[#2448E8] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                {plan.title}
              </button>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {itineraries
              .filter((p) => p.id === selectedPlanId)
              .map((plan) => (
                <article
                  key={plan.id}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full bg-slate-100">
                    <DestinationVisual
                      preset={plan.visualPreset}
                      imageUrl={plan.imageUrl}
                      alt={plan.title}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#2448E8]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {plan.duration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5" />
                          {plan.pace}
                        </span>
                      </div>
                      <h3 className="mt-2 text-2xl font-bold text-slate-900">{plan.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-slate-100 pt-5">
                      {plan.steps.map((step, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="w-24 shrink-0 text-xs font-mono font-semibold text-[#2448E8] pt-0.5 tabular-nums">
                            {step.time}
                          </div>
                          <div className="flex-1 pb-3 border-b border-slate-100 last:border-b-0">
                            <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              {step.destinationSlug ? (
                                <Link
                                  to={`/destinasi/${step.destinationSlug}`}
                                  className="hover:text-[#2448E8] hover:underline"
                                >
                                  {step.stopName}
                                </Link>
                              ) : (
                                <span>{step.stopName}</span>
                              )}
                            </div>
                            <p className="mt-1 text-xs text-slate-600">{step.note}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-slate-500">Rekomendasi Armada</div>
                        <div className="text-sm font-bold text-slate-900">
                          {plan.recommendedCarLabel} · {plan.estimatedTransportCost}
                        </div>
                      </div>
                      <Link
                        to={`/booking?car=${plan.recommendedCarSlug}&catatan=${encodeURIComponent(
                          `Rencana rute: ${plan.title}`
                        )}`}
                        className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap"
                      >
                        Booking Mobil untuk Rute Ini
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
