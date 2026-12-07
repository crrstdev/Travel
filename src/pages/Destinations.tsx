import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import {
  destinations,
  DESTINATION_CATEGORIES,
  type DestinationCategory,
} from '../data/destinations';
import { DestinationCard } from '../components/DestinationCard';

export function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') ?? '';
  const initialCatParam = searchParams.get('kategori') ?? 'Semua';
  const initialSortParam = searchParams.get('sort') === 'terdekat' ? 'terdekat' : 'populer';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | DestinationCategory>(
    DESTINATION_CATEGORIES.includes(initialCatParam as DestinationCategory)
      ? (initialCatParam as DestinationCategory)
      : 'Semua'
  );
  const [sortBy, setSortBy] = useState<'populer' | 'terdekat'>(initialSortParam);
  const [isLoading, setIsLoading] = useState(false);

  // Sync URL query changes
  useEffect(() => {
    const qParam = searchParams.get('q') ?? '';
    const cParam = searchParams.get('kategori') ?? 'Semua';
    const sParam = searchParams.get('sort') === 'terdekat' ? 'terdekat' : 'populer';
    setQuery(qParam);
    setSelectedCategory(
      DESTINATION_CATEGORIES.includes(cParam as DestinationCategory)
        ? (cParam as DestinationCategory)
        : 'Semua'
    );
    setSortBy(sParam);
  }, [searchParams]);

  function triggerBriefLoading() {
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 180);
  }

  function handleCategoryChange(cat: 'Semua' | DestinationCategory) {
    setSelectedCategory(cat);
    triggerBriefLoading();
    const next = new URLSearchParams(searchParams);
    if (cat === 'Semua') next.delete('kategori');
    else next.set('kategori', cat);
    setSearchParams(next, { replace: true });
  }

  function handleSortChange(nextSort: 'populer' | 'terdekat') {
    setSortBy(nextSort);
    triggerBriefLoading();
    const next = new URLSearchParams(searchParams);
    if (nextSort === 'populer') next.delete('sort');
    else next.set('sort', nextSort);
    setSearchParams(next, { replace: true });
  }

  function handleReset() {
    setQuery('');
    setSelectedCategory('Semua');
    setSortBy('populer');
    setSearchParams({}, { replace: true });
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = destinations.filter((d) => {
      const matchesCat =
        selectedCategory === 'Semua' || d.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.area.toLowerCase().includes(q) ||
        d.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'terdekat') {
      return [...filtered].sort((a, b) => a.distanceFromCenterKm - b.distanceFromCenterKm);
    }
    return filtered;
  }, [query, selectedCategory, sortBy]);

  return (
    <div className="bg-white min-h-[70vh] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-semibold text-[#2448E8] mb-2">
            Direktori Wisata Malang Raya
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Destinasi Wisata Malang &amp; Batu
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Temukan destinasi alam, keluarga, edukasi, sejarah, dan kuliner populer lengkap dengan
            estimasi harga tiket serta rute lokasi.
          </p>
        </div>

        {/* Filter & Live Search Toolbar */}
        <div className="mt-8 bg-slate-50/80 border border-slate-200/80 rounded-xl p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari destinasi wisata (mis. Jodipan, Balekambang, Batu)..."
                aria-label="Cari destinasi wisata"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2448E8]"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <label htmlFor="dest-sort" className="text-xs font-medium text-slate-600">
                Urutkan:
              </label>
              <select
                id="dest-sort"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as 'populer' | 'terdekat')}
                className="text-sm font-medium text-slate-800 bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-[#2448E8]"
              >
                <option value="populer">Rekomendasi Populer</option>
                <option value="terdekat">Terdekat dari Pusat Kota</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCategoryChange('Semua')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'Semua'
                  ? 'bg-[#2448E8] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Kategori
            </button>
            {DESTINATION_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#2448E8] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
          <span className="tabular-nums">
            Menampilkan {results.length} dari {destinations.length} destinasi wisata
          </span>
          {(query || selectedCategory !== 'Semua' || sortBy !== 'populer') && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-[#2448E8] font-semibold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        {/* Loading Skeleton State */}
        {isLoading ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="border border-slate-200 rounded-xl overflow-hidden animate-pulse bg-white"
              >
                <div className="aspect-[4/3] bg-slate-100" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-32 bg-slate-100 rounded" />
                  <div className="h-5 w-3/4 bg-slate-100 rounded" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-slate-200 rounded-2xl p-12 text-center bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-900">Destinasi tidak ditemukan</h2>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Pencarian “{query}” pada kategori {selectedCategory} belum menemukan hasil. Coba kata
              kunci lain atau reset filter.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#2448E8] hover:bg-[#1D3AC4] rounded-lg transition-colors cursor-pointer"
            >
              Lihat Semua Destinasi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
