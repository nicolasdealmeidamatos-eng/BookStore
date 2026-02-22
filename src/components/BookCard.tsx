import { ShoppingCart, Eye, Heart, Share2 } from 'lucide-react';
import { Book, Page } from '../types';
import { StarRating } from './StarRating';

interface Props {
  book: Book;
  navigateTo: (page: Page, bookId?: string) => void;
  onBuy: (book: Book) => void;
  onToggleWishlist?: (bookId: string) => void;
  onShare?: (book: Book) => void;
  isInWishlist?: boolean;
  index?: number;
}

export function BookCard({ book, navigateTo, onBuy, onToggleWishlist, onShare, isInWishlist = false, index = 0 }: Props) {
  const discount = book.originalPrice
    ? Math.round((1 - book.price / book.originalPrice) * 100)
    : 0;

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-slate-800/50 border border-white/5 backdrop-blur-sm transition-all duration-500 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/10 hover:-translate-y-1 animate-[fadeInUp_0.5s_ease-out_both]"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {book.badge && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
          {book.badge}
        </div>
      )}
      {discount > 0 && (
        <div className="absolute right-3 top-3 z-10 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white">
          -{discount}%
        </div>
      )}

      {/* Action buttons */}
      <div className="absolute right-3 top-12 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        {onToggleWishlist && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(book.id); }}
            className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all hover:scale-110 ${
              isInWishlist ? 'bg-red-500/90 text-white' : 'bg-white/15 text-white hover:bg-white/25'
            }`}
            aria-label={isInWishlist ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            <Heart size={16} className={isInWishlist ? 'fill-current' : ''} />
          </button>
        )}
        {onShare && (
          <button
            onClick={(e) => { e.stopPropagation(); onShare(book); }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white/25 transition-all hover:scale-110"
            aria-label="Compartilhar"
          >
            <Share2 size={16} />
          </button>
        )}
      </div>

      <div className="relative aspect-[3/4] overflow-hidden bg-slate-700/50">
        <img
          src={book.cover}
          alt={`Capa do e-book ${book.title}`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button
            onClick={() => navigateTo('book-detail', book.id)}
            className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-white hover:bg-white/30 transition-all translate-y-4 group-hover:translate-y-0"
          >
            <Eye size={16} />
            Ver Detalhes
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <span className="text-xs font-medium uppercase tracking-wider text-violet-400">{book.category}</span>
          <h3
            className="mt-1 text-base font-bold text-white leading-snug line-clamp-2 cursor-pointer hover:text-violet-300 transition-colors"
            onClick={() => navigateTo('book-detail', book.id)}
          >
            {book.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{book.author}</p>
        </div>

        <div className="flex items-center gap-2">
          <StarRating rating={book.rating} size={14} />
          <span className="text-xs text-slate-500">({book.totalReviews})</span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            {book.originalPrice && (
              <span className="text-xs text-slate-500 line-through">
                R$ {book.originalPrice.toFixed(2)}
              </span>
            )}
            <div className="text-xl font-bold text-emerald-400">
              R$ {book.price.toFixed(2)}
            </div>
          </div>
          <button
            onClick={() => onBuy(book)}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 transition-all"
            aria-label={`Comprar ${book.title}`}
          >
            <ShoppingCart size={14} />
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
