import { Heart, ShoppingCart, Trash2, BookOpen } from 'lucide-react';
import { Book, Page } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { StarRating } from '../components/StarRating';

interface Props {
  books: Book[];
  wishlist: string[];
  navigateTo: (page: Page, bookId?: string) => void;
  onBuy: (book: Book) => void;
  onToggleWishlist: (bookId: string) => void;
}

export function WishlistPage({ books, wishlist, navigateTo, onBuy, onToggleWishlist }: Props) {
  const wishlistBooks = books.filter(b => wishlist.includes(b.id));

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-5xl">
        <Breadcrumb items={[{ label: 'Favoritos' }]} navigateTo={navigateTo} />

        <div className="mb-8 flex items-center gap-3 animate-[fadeInUp_0.5s_ease-out]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
            <Heart size={24} className="text-red-400 fill-current" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Meus Favoritos</h1>
            <p className="text-sm text-slate-400">{wishlistBooks.length} {wishlistBooks.length === 1 ? 'e-book salvo' : 'e-books salvos'}</p>
          </div>
        </div>

        {wishlistBooks.length > 0 ? (
          <div className="space-y-4">
            {wishlistBooks.map((book, i) => (
              <div
                key={book.id}
                className="group flex flex-col sm:flex-row items-start gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 sm:p-5 transition-all hover:border-violet-500/20 animate-[fadeInUp_0.4s_ease-out_both]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="h-32 w-24 rounded-xl object-cover flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => navigateTo('book-detail', book.id)}
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-medium uppercase tracking-wider text-violet-400">{book.category}</span>
                  <h3
                    className="mt-1 text-lg font-bold text-white cursor-pointer hover:text-violet-300 transition-colors"
                    onClick={() => navigateTo('book-detail', book.id)}
                  >
                    {book.title}
                  </h3>
                  <p className="text-sm text-slate-400">{book.author}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <StarRating rating={book.rating} size={14} />
                    <span className="text-xs text-slate-500">({book.totalReviews})</span>
                  </div>
                  <div className="mt-3 flex items-center gap-3 flex-wrap">
                    <div>
                      {book.originalPrice && (
                        <span className="text-xs text-slate-500 line-through mr-2">R$ {book.originalPrice.toFixed(2)}</span>
                      )}
                      <span className="text-lg font-bold text-emerald-400">R$ {book.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => onBuy(book)}
                    className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:shadow-lg transition-all"
                  >
                    <ShoppingCart size={16} />
                    Comprar
                  </button>
                  <button
                    onClick={() => onToggleWishlist(book.id)}
                    className="flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-red-500/20 px-5 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
                  >
                    <Trash2 size={16} />
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center animate-[fadeInUp_0.5s_ease-out]">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/5">
              <BookOpen size={40} className="text-slate-600" />
            </div>
            <h3 className="text-lg font-semibold text-white">Sua lista de favoritos está vazia</h3>
            <p className="mt-2 text-sm text-slate-400">Explore nosso catálogo e salve seus e-books preferidos!</p>
            <button
              onClick={() => navigateTo('catalog')}
              className="mt-6 rounded-xl bg-violet-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-600 transition-colors"
            >
              Explorar Catálogo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
