import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Book, Page } from '../types';
import { BookCard } from '../components/BookCard';
import { BookCardSkeleton } from '../components/Skeleton';
import { Breadcrumb } from '../components/Breadcrumb';
import { categories } from '../data/books';

interface Props {
  books: Book[];
  navigateTo: (page: Page, bookId?: string) => void;
  onBuy: (book: Book) => void;
  onToggleWishlist: (bookId: string) => void;
  onShare: (book: Book) => void;
  wishlist: string[];
  onAddToCart?: (bookId: string) => void;
}

export function CatalogPage({ books, navigateTo, onBuy, onToggleWishlist, onShare, wishlist }: Props) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState<'relevant' | 'price-asc' | 'price-desc' | 'rating'>('relevant');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  let filtered = books.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'Todos' || b.category === category;
    return matchSearch && matchCat;
  });

  filtered = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-7xl">
        <Breadcrumb items={[{ label: 'Catálogo' }]} navigateTo={navigateTo} />

        <div className="mb-8 animate-[fadeInUp_0.5s_ease-out]">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Catálogo de E-books</h1>
          <p className="mt-2 text-slate-400">Encontre o e-book perfeito para você</p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <label htmlFor="catalog-search" className="sr-only">Buscar e-books</label>
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                id="catalog-search"
                type="text"
                placeholder="Buscar por título ou autor..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-slate-500" />
              <label htmlFor="catalog-sort" className="sr-only">Ordenar por</label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={e => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-violet-500 transition-all"
              >
                <option value="relevant">Relevância</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="rating">Melhor Avaliação</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro por categoria">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  category === cat
                    ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/25'
                    : 'border border-white/10 text-slate-400 hover:border-violet-500/30 hover:text-violet-300'
                }`}
                aria-pressed={category === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 text-sm text-slate-500" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'} encontrado{filtered.length !== 1 ? 's' : ''}
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <BookCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((book, i) => (
              <BookCard
                key={book.id}
                book={book}
                navigateTo={navigateTo}
                onBuy={onBuy}
                onToggleWishlist={onToggleWishlist}
                onShare={onShare}
                isInWishlist={wishlist.includes(book.id)}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
              <Search size={32} className="text-slate-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">Nenhum e-book encontrado</h3>
            <p className="mt-1 text-sm text-slate-400">Tente ajustar sua busca ou filtros</p>
          </div>
        )}
      </div>
    </div>
  );
}
