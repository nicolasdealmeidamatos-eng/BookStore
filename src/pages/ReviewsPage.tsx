import { Star, MessageSquare, CheckCircle } from 'lucide-react';
import { Review, Book, Page } from '../types';
import { StarRating } from '../components/StarRating';

interface Props {
  reviews: Review[];
  books: Book[];
  navigateTo: (page: Page, bookId?: string) => void;
}

export function ReviewsPage({ reviews, books, navigateTo }: Props) {
  const getBook = (bookId: string) => books.find(b => b.id === bookId);

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0';

  const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    pct: reviews.length > 0 ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 : 0,
  }));

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center animate-[fadeInUp_0.5s_ease-out]">
          <h1 className="text-3xl font-bold text-white sm:text-4xl flex items-center justify-center gap-3">
            <MessageSquare size={32} className="text-violet-400" />
            Avaliações dos Clientes
          </h1>
          <p className="mt-2 text-slate-400">Veja o que nossos clientes estão dizendo</p>
        </div>

        {/* Summary */}
        <div className="mb-10 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
          <div className="flex flex-col items-center gap-8 sm:flex-row">
            <div className="text-center">
              <div className="text-5xl font-bold text-white">{avgRating}</div>
              <StarRating rating={Math.round(Number(avgRating))} size={20} />
              <p className="mt-1 text-sm text-slate-500">{reviews.length} avaliações</p>
            </div>
            <div className="flex-1 space-y-2 w-full">
              {ratingCounts.map(rc => (
                <div key={rc.star} className="flex items-center gap-3">
                  <span className="w-8 text-right text-sm font-medium text-slate-400 flex items-center justify-end gap-1">
                    {rc.star} <Star size={12} className="fill-amber-400 text-amber-400" />
                  </span>
                  <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-700"
                      style={{ width: `${rc.pct}%` }}
                    />
                  </div>
                  <span className="w-8 text-xs text-slate-500">{rc.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews.length > 0 ? (
            [...reviews].reverse().map((review, i) => {
              const book = getBook(review.bookId);
              return (
                <div
                  key={review.id}
                  className="rounded-2xl border border-white/5 bg-white/5 p-5 sm:p-6 transition-all hover:border-violet-500/20 animate-[fadeInUp_0.4s_ease-out]"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-bold text-white flex-shrink-0">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{review.userName}</p>
                        <p className="text-xs text-slate-500">{review.date}</p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} size={16} />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{review.comment}</p>

                  {book && (
                    <button
                      onClick={() => navigateTo('book-detail', book.id)}
                      className="mt-4 flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 hover:border-violet-500/20 transition-all"
                    >
                      <img src={book.cover} alt="" className="h-12 w-9 rounded object-cover" />
                      <div className="text-left">
                        <p className="text-sm font-medium text-white hover:text-violet-300 transition-colors">{book.title}</p>
                        <p className="text-xs text-slate-500">{book.author}</p>
                      </div>
                    </button>
                  )}

                  <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400">
                    <CheckCircle size={12} />
                    Compra verificada
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-20 text-center">
              <MessageSquare size={40} className="mx-auto text-slate-600" />
              <h3 className="mt-4 text-lg font-semibold text-white">Nenhuma avaliação ainda</h3>
              <p className="mt-1 text-sm text-slate-400">Seja o primeiro a avaliar um e-book!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
