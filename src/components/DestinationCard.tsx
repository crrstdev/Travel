import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Destination } from '../data/destinations';
import { DestinationVisual } from './VisualMedia';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <article className="group bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
      <Link
        to={`/destinasi/${destination.slug}`}
        className="block relative aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <DestinationVisual
          preset={destination.visualPreset}
          imageUrl={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        {/* Zero-pill quiet metadata line */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-2">
          <span className="text-[#2448E8]">{destination.primaryCategory}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
            <span className="truncate">{destination.location}</span>
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#2448E8] transition-colors">
          <Link to={`/destinasi/${destination.slug}`}>{destination.name}</Link>
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
          {destination.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs text-slate-500">Estimasi Tiket</div>
            <div className="text-sm font-semibold text-slate-900 tabular-nums truncate">
              {destination.ticketPrice}
            </div>
          </div>

          <Link
            to={`/destinasi/${destination.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2448E8] bg-[#EEF2FF] hover:bg-[#2448E8] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Lihat Detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
