import { useState } from 'react';
import { Car, Compass, MapPin, Mountain, Palmtree, Landmark, Sparkles } from 'lucide-react';
import type { Destination } from '../data/destinations';
import type { RentalCar } from '../data/cars';

interface DestinationVisualProps {
  preset: Destination['visualPreset'];
  imageUrl?: string;
  alt: string;
  className?: string;
}

const DESTINATION_THEMES: Record<
  Destination['visualPreset'],
  { bg: string; accent: string; label: string; kind: 'nature' | 'urban' | 'family' | 'night' }
> = {
  coban: {
    bg: 'from-emerald-50 via-teal-50 to-slate-100',
    accent: 'text-emerald-700',
    label: 'Dataran Tinggi Pujon',
    kind: 'nature',
  },
  balekambang: {
    bg: 'from-sky-50 via-cyan-50 to-blue-100',
    accent: 'text-sky-700',
    label: 'Pesisir Selatan',
    kind: 'nature',
  },
  kayutangan: {
    bg: 'from-amber-50 via-stone-50 to-slate-100',
    accent: 'text-amber-800',
    label: 'Koridor Heritage 1920',
    kind: 'urban',
  },
  jodipan: {
    bg: 'from-blue-50 via-indigo-50 to-sky-100',
    accent: 'text-[#2448E8]',
    label: 'Tepi Sungai Brantas',
    kind: 'urban',
  },
  alun: {
    bg: 'from-slate-50 via-blue-50 to-indigo-50',
    accent: 'text-[#2448E8]',
    label: 'Pusat Kota Malang',
    kind: 'urban',
  },
  hawai: {
    bg: 'from-cyan-50 via-sky-50 to-blue-100',
    accent: 'text-sky-700',
    label: 'Taman Air & Rekreasi',
    kind: 'family',
  },
  museum: {
    bg: 'from-indigo-50 via-slate-100 to-blue-50',
    accent: 'text-[#2448E8]',
    label: 'Museum Transportasi',
    kind: 'urban',
  },
  jatimpark: {
    bg: 'from-emerald-50 via-sky-50 to-indigo-50',
    accent: 'text-teal-700',
    label: 'Edukasi & Konservasi',
    kind: 'family',
  },
  selecta: {
    bg: 'from-sky-50 via-emerald-50 to-indigo-50',
    accent: 'text-emerald-700',
    label: 'Taman Bunga Bumiaji',
    kind: 'nature',
  },
  bns: {
    bg: 'from-slate-900 via-indigo-950 to-blue-950',
    accent: 'text-sky-300',
    label: 'Taman Lampion Malam',
    kind: 'night',
  },
};

export function DestinationVisual({
  preset,
  imageUrl,
  alt,
  className = 'w-full h-full',
}: DestinationVisualProps) {
  const [imgError, setImgError] = useState(false);
  const theme = DESTINATION_THEMES[preset];

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  const isNight = theme.kind === 'night';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.bg} flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Curated editorial vector scene */}
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${preset}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isNight ? '#1E293B' : '#2448E8'} stopOpacity={isNight ? '0.5' : '0.12'} />
            <stop offset="100%" stopColor={isNight ? '#2448E8' : '#60A5FA'} stopOpacity={isNight ? '0.35' : '0.22'} />
          </linearGradient>
        </defs>

        {/* Soft architectural grid */}
        <path
          d="M0 220 Q 100 185 200 215 T 400 200 L 400 300 L 0 300 Z"
          fill={`url(#grad-${preset})`}
        />
        <path
          d="M0 248 Q 140 225 260 245 T 400 235 L 400 300 L 0 300 Z"
          fill={isNight ? '#2448E8' : '#2448E8'}
          fillOpacity={isNight ? '0.28' : '0.09'}
        />

        {preset === 'jodipan' && (
          <g>
            <rect x="65" y="135" width="48" height="72" rx="4" fill="#2448E8" fillOpacity="0.82" />
            <rect x="118" y="118" width="54" height="89" rx="4" fill="#38BDF8" fillOpacity="0.85" />
            <rect x="177" y="128" width="48" height="79" rx="4" fill="#F59E0B" fillOpacity="0.8" />
            <rect x="230" y="112" width="56" height="95" rx="4" fill="#10B981" fillOpacity="0.78" />
            <rect x="291" y="138" width="44" height="69" rx="4" fill="#2448E8" fillOpacity="0.65" />
            <line x1="40" y1="210" x2="360" y2="210" stroke="#0F172A" strokeOpacity="0.15" strokeWidth="3" />
          </g>
        )}

        {preset === 'alun' && (
          <g>
            <circle cx="200" cy="145" r="56" fill="#2448E8" fillOpacity="0.08" />
            <rect x="155" y="125" width="90" height="70" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M170 125 Q 200 80 230 125 Z" fill="#2448E8" fillOpacity="0.85" />
            <circle cx="110" cy="165" r="24" fill="#10B981" fillOpacity="0.25" />
            <circle cx="290" cy="165" r="24" fill="#10B981" fillOpacity="0.25" />
          </g>
        )}

        {preset === 'hawai' && (
          <g>
            <path d="M90 190 C 130 110, 210 110, 250 185" fill="none" stroke="#2448E8" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.75" />
            <path d="M150 190 C 190 130, 270 130, 310 185" fill="none" stroke="#0EA5E9" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.75" />
            <path d="M40 212 Q 120 198 200 212 T 360 212" fill="none" stroke="#0284C7" strokeWidth="4" strokeOpacity="0.45" />
          </g>
        )}

        {preset === 'museum' && (
          <g>
            <rect x="75" y="110" width="250" height="90" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <rect x="95" y="130" width="60" height="45" rx="4" fill="#EEF2FF" />
            <rect x="170" y="130" width="60" height="45" rx="4" fill="#2448E8" fillOpacity="0.16" />
            <rect x="245" y="130" width="60" height="45" rx="4" fill="#EEF2FF" />
            <path d="M125 186 L 275 186" stroke="#2448E8" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {preset === 'jatimpark' && (
          <g>
            <rect x="105" y="115" width="190" height="82" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="130" y1="115" x2="130" y2="197" stroke="#2448E8" strokeWidth="5" strokeOpacity="0.6" />
            <line x1="165" y1="115" x2="165" y2="197" stroke="#2448E8" strokeWidth="5" strokeOpacity="0.6" />
            <line x1="235" y1="115" x2="235" y2="197" stroke="#2448E8" strokeWidth="5" strokeOpacity="0.6" />
            <line x1="270" y1="115" x2="270" y2="197" stroke="#2448E8" strokeWidth="5" strokeOpacity="0.6" />
            <polygon points="95,115 200,78 305,115" fill="#2448E8" fillOpacity="0.82" />
          </g>
        )}

        {preset === 'selecta' && (
          <g>
            <path d="M40 205 L 150 115 L 245 185 L 305 130 L 370 205 Z" fill="#10B981" fillOpacity="0.16" />
            <circle cx="130" cy="175" r="14" fill="#F43F5E" fillOpacity="0.55" />
            <circle cx="170" cy="168" r="16" fill="#F59E0B" fillOpacity="0.6" />
            <circle cx="215" cy="174" r="14" fill="#2448E8" fillOpacity="0.55" />
            <circle cx="255" cy="170" r="15" fill="#10B981" fillOpacity="0.55" />
          </g>
        )}

        {preset === 'bns' && (
          <g>
            <circle cx="120" cy="120" r="22" fill="#FBBF24" fillOpacity="0.85" />
            <circle cx="200" cy="100" r="28" fill="#38BDF8" fillOpacity="0.85" />
            <circle cx="280" cy="126" r="20" fill="#60A5FA" fillOpacity="0.85" />
            <circle cx="200" cy="100" r="52" fill="none" stroke="#60A5FA" strokeOpacity="0.25" strokeWidth="2" />
            <path d="M90 210 Q 200 165 310 210" fill="none" stroke="#93C5FD" strokeWidth="3" strokeOpacity="0.5" />
          </g>
        )}
      </svg>

      <div
        className={`absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-sm ${
          isNight ? 'bg-slate-900/75 text-slate-200 border border-white/10' : 'bg-white/90 text-slate-700 border border-slate-200/70'
        }`}
      >
        {theme.kind === 'nature' ? (
          <Mountain className="w-3.5 h-3.5 text-[#2448E8]" />
        ) : theme.kind === 'night' ? (
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
        ) : theme.kind === 'family' ? (
          <Compass className="w-3.5 h-3.5 text-[#2448E8]" />
        ) : (
          <Landmark className="w-3.5 h-3.5 text-[#2448E8]" />
        )}
        <span>{theme.label}</span>
      </div>
    </div>
  );
}

interface CarVisualProps {
  preset: RentalCar['visualPreset'];
  category: RentalCar['category'];
  imageUrl?: string;
  alt: string;
  className?: string;
}

export function CarVisual({
  preset,
  category,
  imageUrl,
  alt,
  className = 'w-full h-full',
}: CarVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  const silhouetteColor =
    preset === 'brio'
      ? '#2448E8'
      : preset === 'hiace'
      ? '#1E293B'
      : preset === 'xpander'
      ? '#334155'
      : '#2448E8';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 400 260"
        className="w-full h-full"
        aria-hidden="true"
      >
        <ellipse cx="200" cy="198" rx="138" ry="16" fill="#0F172A" fillOpacity="0.07" />

        {category === 'Minibus' ? (
          <g>
            <path
              d="M65 178 L 65 112 Q 65 92 86 92 L 290 92 Q 318 92 334 128 L 344 152 L 344 178 Z"
              fill={silhouetteColor}
            />
            <rect x="82" y="106" width="54" height="32" rx="4" fill="#E2E8F0" />
            <rect x="144" y="106" width="54" height="32" rx="4" fill="#E2E8F0" />
            <rect x="206" y="106" width="54" height="32" rx="4" fill="#E2E8F0" />
            <path d="M268 106 L 308 106 L 324 138 L 268 138 Z" fill="#CBD5E1" />
            <circle cx="122" cy="180" r="24" fill="#0F172A" />
            <circle cx="122" cy="180" r="12" fill="#E2E8F0" />
            <circle cx="290" cy="180" r="24" fill="#0F172A" />
            <circle cx="290" cy="180" r="12" fill="#E2E8F0" />
          </g>
        ) : category === 'City Car' ? (
          <g>
            <path
              d="M84 178 L 84 146 Q 88 128 112 124 L 154 102 Q 186 96 226 102 L 268 128 L 314 140 Q 324 146 324 162 L 324 178 Z"
              fill={silhouetteColor}
            />
            <path d="M126 128 L 158 108 L 200 108 L 200 132 L 126 132 Z" fill="#DBEAFE" />
            <path d="M208 108 L 234 108 L 264 132 L 208 132 Z" fill="#DBEAFE" />
            <circle cx="132" cy="180" r="23" fill="#0F172A" />
            <circle cx="132" cy="180" r="11" fill="#E2E8F0" />
            <circle cx="278" cy="180" r="23" fill="#0F172A" />
            <circle cx="278" cy="180" r="11" fill="#E2E8F0" />
          </g>
        ) : (
          <g>
            <path
              d="M68 178 L 72 142 Q 76 126 98 122 L 146 98 Q 194 92 246 98 L 296 128 L 330 142 Q 338 148 338 164 L 338 178 Z"
              fill={silhouetteColor}
            />
            <path d="M118 126 L 154 105 L 202 105 L 202 130 L 118 130 Z" fill="#E2E8F0" />
            <path d="M210 105 L 246 105 L 282 130 L 210 130 Z" fill="#E2E8F0" />
            <circle cx="128" cy="180" r="24" fill="#0F172A" />
            <circle cx="128" cy="180" r="12" fill="#E2E8F0" />
            <circle cx="284" cy="180" r="24" fill="#0F172A" />
            <circle cx="284" cy="180" r="12" fill="#E2E8F0" />
          </g>
        )}
      </svg>

      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-white/90 text-slate-700 border border-slate-200/70">
        <Car className="w-3.5 h-3.5 text-[#2448E8]" />
        <span>{category} · Unit Terawat</span>
      </div>
    </div>
  );
}

export function AreaIcon({ area }: { area: Destination['area'] }) {
  if (area === 'Malang Selatan') return <Palmtree className="w-3.5 h-3.5" />;
  if (area === 'Kota Batu') return <Mountain className="w-3.5 h-3.5" />;
  return <MapPin className="w-3.5 h-3.5" />;
}
