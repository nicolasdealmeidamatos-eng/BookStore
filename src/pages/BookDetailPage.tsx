import { useState, useEffect } from 'react';
import { ShoppingCart, Star, CheckCircle, BookOpen, Clock, Shield, Heart, Share2 } from 'lucide-react';
import { Book, Review, Page, User } from '../types';
import { StarRating } from '../components/StarRating';
import { Breadcrumb } from '../components/Breadcrumb';
import { BookDetailSkeleton } from '../components/Skeleton';

interface Props {
  book: Book | undefined;
  reviews: Review[];
  currentUser: User | null;
  navigateTo: (page: Page, bookId?: string) => void;
  onBuy: (book: Book) => void;
  addReview: (bookId: string, rating: number, comment: string) => void;
  onToggleWishlist: (bookId: string) => void;
  onShare: (book: Book) => void;
  isInWishlist: boolean;
}

export function BookDetailPage({ book, reviews, currentUser, navigateTo, onBuy, addReview, onToggleWishlist, onShare, isInWishlist }: Props) {
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [book?.id]);

  if (!book) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 page-transition">
        <div className="text-center animate-[fadeInUp_0.5s_ease-out]">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-white/5">
            <BookOpen size={40} className="text-slate-600" />
          </div>
          <h2 className="text-xl font-bold text-white">E-book não encontrado</h2>
          <p className="mt-2 text-slate-400">O e-book que você procura não existe ou foi removido.</p>
          <button
            onClick={() => navigateTo('catalog')}
            className="mt-6 rounded-xl bg-violet-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-600 transition-colors"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </div>
    );
  }

  const bookReviews = reviews.filter(r => r.bookId === book.id);
  const discount = book.originalPrice ? Math.round((1 - book.price / book.originalPrice) * 100) : 0;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addReview(book.id, newRating, newComment);
    setNewComment('');
    setNewRating(5);
  };

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-6xl">
        <Breadcrumb
          items={[
            { label: 'Catálogo', page: 'catalog' },
            { label: book.title }
          ]}
          navigateTo={navigateTo}
        />

        {loading ? (
          <BookDetailSkeleton />
        ) : (
          <div className="grid gap-10 lg:grid-cols-[380px_1fr] animate-[fadeInUp_0.5s_ease-out]">
            {/* Cover */}
            <div className="relative">
              <div className="sticky top-24 space-y-4">
                <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-violet-500/10">
                  <img src={book.cover} alt={`Capa do e-book ${book.title}`} className="w-full aspect-[3/4] object-cover" />
                  {book.badge && (
                    <div className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-1.5 text-sm font-bold text-white shadow-lg">
                      {book.badge}
                    </div>
                  )}
                </div>
                {/* Action buttons under cover */}
                <div className="flex gap-3">
                  <button
                    onClick={() => onToggleWishlist(book.id)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition-all ${
                      isInWishlist
                        ? 'border-red-500/30 bg-red-500/10 text-red-400'
                        : 'border-white/10 text-slate-400 hover:border-red-500/20 hover:text-red-400'
                    }`}
                    aria-label={isInWishlist ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  >
                    <Heart size={18} className={isInWishlist ? 'fill-current' : ''} />
                    {isInWishlist ? 'Favoritado' : 'Favoritar'}
                  </button>
                  <button
                    onClick={() => onShare(book)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm font-medium text-slate-400 hover:border-blue-500/20 hover:text-blue-400 transition-all"
                    aria-label="Compartilhar este e-book"
                  >
                    <Share2 size={18} />
                    Compartilhar
                  </button>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <span className="inline-block rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-400">
                  {book.category}
                </span>
                <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl leading-tight">{book.title}</h1>
                <p className="mt-2 text-lg text-slate-400">por <span className="text-violet-300">{book.author}</span></p>
              </div>

              <div className="flex items-center gap-4">
                <StarRating rating={book.rating} size={20} />
                <span className="text-sm text-slate-400">{book.rating} ({book.totalReviews} avaliações)</span>
              </div>

              <p className="text-base leading-relaxed text-slate-300">{book.description}</p>

              {/* Price + Buy */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-bold text-emerald-400">R$ {book.price.toFixed(2)}</span>
                  {book.originalPrice && (
                    <span className="mb-1 text-lg text-slate-500 line-through">R$ {book.originalPrice.toFixed(2)}</span>
                  )}
                  {discount > 0 && (
                    <span className="mb-1 rounded-full bg-emerald-500/20 px-3 py-0.5 text-sm font-bold text-emerald-400">
                      -{discount}%
                    </span>
                  )}
                </div>
                <div className="mt-5">
                  <button
                    onClick={() => onBuy(book)}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 py-4 text-base font-bold text-white shadow-2xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-[1.02]"
                  >
                    <ShoppingCart size={20} />
                    Comprar Agora
                  </button>
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Você será redirecionado para a Kiwify para finalizar a compra
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { icon: <BookOpen size={18} />, text: 'Acesso Imediato' },
                  { icon: <Clock size={18} />, text: 'Garantia 7 dias' },
                  { icon: <Shield size={18} />, text: 'Pagamento Seguro' },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3">
                    <div className="text-violet-400">{f.icon}</div>
                    <span className="text-sm font-medium text-slate-300">{f.text}</span>
                  </div>
                ))}
              </div>

              {/* Reviews section */}
              <div className="border-t border-white/10 pt-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Star size={22} className="text-amber-400" />
                  Avaliações ({bookReviews.length})
                </h2>

                {currentUser ? (
                  <form onSubmit={handleSubmitReview} className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-300" id="rating-label">Sua avaliação</label>
                      <StarRating rating={newRating} interactive onRate={setNewRating} size={24} />
                    </div>
                    <div>
                      <label htmlFor="review-comment" className="sr-only">Comentário</label>
                      <textarea
                        id="review-comment"
                        value={newComment}
                        onChange={e => setNewComment(e.target.value)}
                        placeholder="Escreva seu comentário..."
                        rows={3}
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500 transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-xl bg-violet-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-600 transition-colors"
                    >
                      Enviar Avaliação
                    </button>
                  </form>
                ) : (
                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                    <p className="text-sm text-slate-400">
                      <button onClick={() => navigateTo('login')} className="text-violet-400 hover:underline font-medium">
                        Faça login
                      </button>{' '}
                      para deixar sua avaliação
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-4">
                  {bookReviews.length > 0 ? (
                    bookReviews.map(review => (
                      <div key={review.id} className="rounded-2xl border border-white/5 bg-white/5 p-5 transition-all hover:border-white/10">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-bold text-white">
                              {review.userName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-white">{review.userName}</p>
                              <p className="text-xs text-slate-500">{review.date}</p>
                            </div>
                          </div>
                          <StarRating rating={review.rating} size={14} />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">{review.comment}</p>
                        <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400">
                          <CheckCircle size={12} />
                          Compra verificada
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-sm text-slate-500">Nenhuma avaliação ainda. Seja o primeiro!</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
