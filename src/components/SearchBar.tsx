import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { DESTINATION_CATEGORIES } from '../data/destinations';

interface SearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  onSearchSubmit?: (query: string, category: string) => void;
}

export function SearchBar({
  initialQuery = '',
  initialCategory = 'Semua',
  onSearchSubmit,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(query, category);
      return;
    }

    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category && category !== 'Semua') params.set('kategori', category);
    const qs = params.toString();
    navigate(qs ? `/destinasi?${qs}` : '/destinasi');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl shadow-[0_12px_36px_rgba(15,23,42,0.07)] p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
      role="search"
      aria-label="Pencarian destinasi wisata Malang"
    >
      <div className="flex-1 flex items-center gap-2.5 px-3 py-2">
        <Search className="w-4 h-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari destinasi (mis. Coban Rondo, Museum Angkut)..."
          aria-label="Kata kunci destinasi wisata"
          className="w-full text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
        />
      </div>

      <div className="hidden sm:block w-px h-7 bg-slate-200 shrink-0" />

      <div className="relative sm:w-48 px-3 py-2 border-t sm:border-t-0 border-slate-100">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Pilih kategori wisata"
          className="w-full appearance-none bg-transparent pr-6 text-sm font-medium text-slate-700 focus:outline-none cursor-pointer"
        >
          <option value="Semua">Semua Kategori</option>
          {DESTINATION_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
      </div>

      <button
        type="submit"
        className="px-5 py-2.5 bg-[#2448E8] hover:bg-[#1D3AC4] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2448E8]"
      >
        Cari Destinasi
      </button>
    </form>
  );
}
