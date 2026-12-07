import { Link } from 'react-router-dom';
import { Users, Settings2, CheckCircle2, AlertCircle } from 'lucide-react';
import type { RentalCar } from '../data/cars';
import { formatRupiah } from '../utils/whatsapp';
import { CarVisual } from './VisualMedia';

interface CarCardProps {
  car: RentalCar;
}

export function CarCard({ car }: CarCardProps) {
  const isAvailable = car.availability === 'Tersedia';

  return (
    <article className="group bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
      <Link
        to={`/rental-mobil/${car.slug}`}
        className="block relative aspect-[4/3] w-full overflow-hidden bg-slate-50 border-b border-slate-100"
      >
        <CarVisual
          preset={car.visualPreset}
          category={car.category}
          imageUrl={car.imageUrl}
          alt={car.name}
          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        {/* Clean unboxed vehicle metadata */}
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-2">
          <span className="text-[#2448E8]">{car.category}</span>
          <span
            className={`inline-flex items-center gap-1 ${
              isAvailable ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {isAvailable ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <AlertCircle className="w-3.5 h-3.5" />
            )}
            <span>{car.availability} (Simulasi)</span>
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#2448E8] transition-colors">
          <Link to={`/rental-mobil/${car.slug}`}>{car.name}</Link>
        </h3>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Users className="w-3.5 h-3.5 text-slate-400" />
            <span>{car.capacity} Penumpang</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Settings2 className="w-3.5 h-3.5 text-slate-400" />
            <span>{car.transmission}</span>
          </span>
        </div>

        <p className="mt-3 text-xs text-slate-500 leading-relaxed">
          Fasilitas: {car.facilities.slice(0, 3).join(' · ')}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
          <div>
            <div className="text-xs text-slate-500">Mulai dari</div>
            <div className="text-base font-bold text-slate-900 tabular-nums">
              {formatRupiah(car.pricePerDay)}
              <span className="text-xs font-normal text-slate-500"> / hari</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/rental-mobil/${car.slug}`}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap"
            >
              Detail
            </Link>
            <Link
              to={`/booking?car=${car.slug}`}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors whitespace-nowrap"
            >
              Booking Sekarang
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
