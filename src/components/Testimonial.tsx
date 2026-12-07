import { Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export function Testimonial() {
  return (
    <section className="py-20 bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Pengalaman Perjalanan Bersama Malang Explore
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Gambaran skenario layanan wisata dan penyewaan mobil di Malang Raya.
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Catatan: Ulasan di bawah ini merupakan data contoh simulasi untuk pratinjau antarmuka.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200/90 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#2448E8]" aria-label={`Rating ${item.rating} dari 5`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm text-slate-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${item.accentColor}`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{item.name}</div>
                  <div className="text-xs text-slate-500 truncate">
                    {item.role} · {item.city}
                  </div>
                  <div className="text-xs font-medium text-[#2448E8] truncate mt-0.5">
                    {item.serviceUsed}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
