import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Zap, Users, TrendingUp, Sparkles, ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Book, Page } from '../types';
import { BookCard } from '../components/BookCard';
import { StarRating } from '../components/StarRating';
import { testimonials } from '../data/testimonials';

interface Props {
  books: Book[];
  navigateTo: (page: Page, bookId?: string) => void;
  onBuy: (book: Book) => void;
  onToggleWishlist: (bookId: string) => void;
  onShare: (book: Book) => void;
  wishlist: string[];
}

export function HomePage({ books, navigateTo, onBuy, onToggleWishlist, onShare, wishlist }: Props) {
  const featuredBooks = books.filter(b => b.featured);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonialSlide, setTestimonialSlide] = useState(0);

  const heroSlides = featuredBooks.length > 0 ? featuredBooks.slice(0, 3) : books.slice(0, 3);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  }, [heroSlides.length]);

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const nextTestimonial = () => {
    setTestimonialSlide(prev => (prev + 1) % Math.ceil(testimonials.length / 2));
  };

  const prevTestimonial = () => {
    setTestimonialSlide(prev => (prev - 1 + Math.ceil(testimonials.length / 2)) % Math.ceil(testimonials.length / 2));
  };

  const visibleTestimonials = testimonials.slice(testimonialSlide * 2, testimonialSlide * 2 + 2);

  const stats = [
    { icon: <Users size={24} />, value: '12.000+', label: 'Clientes Satisfeitos' },
    { icon: <BookOpen size={24} />, value: `${books.length}+`, label: 'E-books Disponíveis' },
    { icon: <TrendingUp size={24} />, value: '4.8', label: 'Nota Média' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-950/50 to-slate-900 px-4 py-16 sm:px-6 sm:py-24 lg:py-32" aria-label="Destaques">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Text side */}
            <div className="text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 animate-[fadeInUp_0.6s_ease-out]">
                <Sparkles size={14} />
                Mais de 12.000 clientes satisfeitos
              </div>
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
                Transforme sua vida com{' '}
                <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                  conhecimento digital
                </span>
              </h1>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed sm:text-xl animate-[fadeInUp_0.6s_ease-out_0.2s_both]">
                E-books selecionados para impulsionar sua carreira, finanças e desenvolvimento pessoal. Conteúdo premium com acesso imediato.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center animate-[fadeInUp_0.6s_ease-out_0.3s_both]">
                <button
                  onClick={() => navigateTo('catalog')}
                  className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-105"
                >
                  Explorar Catálogo
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => navigateTo('about')}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 px-8 py-4 text-base font-medium text-slate-300 hover:bg-white/5 hover:border-white/20 transition-all"
                >
                  Sobre Nós
                </button>
              </div>
            </div>

            {/* Carousel side */}
            <div className="relative animate-[fadeIn_0.8s_ease-out_0.4s_both]">
              <div className="relative mx-auto max-w-sm">
                {heroSlides.map((book, i) => (
                  <div
                    key={book.id}
                    className={`transition-all duration-700 ${
                      i === currentSlide 
                        ? 'opacity-100 scale-100 relative' 
                        : 'opacity-0 scale-95 absolute inset-0'
                    }`}
                  >
                    <div
                      className="cursor-pointer rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-violet-500/20 hover:shadow-violet-500/30 transition-shadow"
                      onClick={() => navigateTo('book-detail', book.id)}
                    >
                      <img src={book.cover} alt={book.title} className="w-full aspect-[3/4] object-cover" />
                      <div className="bg-slate-800/90 backdrop-blur-sm p-4">
                        <h3 className="font-bold text-white text-sm truncate">{book.title}</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-lg font-bold text-emerald-400">R$ {book.price.toFixed(2)}</span>
                          {book.badge && (
                            <span className="rounded-full bg-violet-500/20 px-3 py-0.5 text-xs font-bold text-violet-300">{book.badge}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {/* Controls */}
                <button 
                  onClick={prevSlide} 
                  className="absolute left-[-20px] top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                  aria-label="Slide anterior"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={nextSlide} 
                  className="absolute right-[-20px] top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 transition-all"
                  aria-label="Próximo slide"
                >
                  <ChevronRight size={20} />
                </button>
                {/* Dots */}
                <div className="flex justify-center gap-2 mt-4">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? 'w-6 bg-violet-400' : 'w-2 bg-white/20'
                      }`}
                      aria-label={`Ir para slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3 animate-[fadeInUp_0.6s_ease-out_0.5s_both]">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm px-6 py-5 hover:border-violet-500/20 transition-all">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="bg-slate-900 px-4 py-20 sm:px-6" aria-label="E-books em destaque">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-violet-500/10 px-4 py-1 text-sm font-medium text-violet-400 mb-4">Destaques</span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">E-books em Destaque</h2>
            <p className="mt-3 text-slate-400">Os mais vendidos e bem avaliados da nossa loja</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBooks.map((book, i) => (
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

          <div className="mt-12 text-center">
            <button
              onClick={() => navigateTo('catalog')}
              className="group inline-flex items-center gap-2 rounded-2xl border border-violet-500/30 px-8 py-3.5 text-sm font-semibold text-violet-400 hover:bg-violet-500/10 transition-all"
            >
              Ver Todos os E-books
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-950/50 px-4 py-20 sm:px-6" aria-label="Depoimentos de clientes">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <span className="inline-block rounded-full bg-amber-500/10 px-4 py-1 text-sm font-medium text-amber-400 mb-4">Depoimentos</span>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">O que nossos clientes dizem</h2>
            <p className="mt-3 text-slate-400">Histórias reais de quem transformou sua vida com nossos e-books</p>
          </div>

          <div className="relative">
            <div className="grid gap-6 sm:grid-cols-2">
              {visibleTestimonials.map((t, i) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-white/5 bg-white/5 p-6 sm:p-8 transition-all hover:border-violet-500/20 animate-[fadeInUp_0.4s_ease-out_both]"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <Quote size={24} className="text-violet-500/30 mb-4" />
                  <p className="text-base leading-relaxed text-slate-300 mb-6">{t.text}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-sm text-slate-400">{t.role}</p>
                    </div>
                    <div className="ml-auto">
                      <StarRating rating={t.rating} size={14} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={prevTestimonial}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:bg-white/5 transition-all"
                aria-label="Depoimentos anteriores"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialSlide(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === testimonialSlide ? 'w-6 bg-violet-400' : 'w-2 bg-white/20'
                    }`}
                    aria-label={`Grupo de depoimentos ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white hover:bg-white/5 transition-all"
                aria-label="Próximos depoimentos"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-slate-900 px-4 py-20 sm:px-6" aria-label="Benefícios">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Por que escolher a BookStore Digital?</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Zap size={28} />, title: 'Acesso Imediato', desc: 'Receba seu e-book instantaneamente após a compra. Sem espera, sem complicações.' },
              { icon: <ShieldCheck size={28} />, title: 'Pagamento Seguro', desc: 'Transações processadas pela Kiwify com total segurança e garantia de 7 dias.' },
              { icon: <BookOpen size={28} />, title: 'Conteúdo Premium', desc: 'E-books escritos por especialistas com conteúdo atualizado e prático.' },
              { icon: <Star size={28} />, title: 'Avaliações Reais', desc: 'Veja avaliações de clientes verificados antes de fazer sua compra.' },
              { icon: <Users size={28} />, title: 'Comunidade Ativa', desc: 'Junte-se a milhares de leitores que estão transformando suas vidas.' },
              { icon: <TrendingUp size={28} />, title: 'Resultados Comprovados', desc: 'Nossos clientes relatam resultados reais após aplicar o conteúdo dos e-books.' },
            ].map((feat, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-white/5 bg-white/5 p-8 transition-all hover:border-violet-500/30 hover:bg-violet-500/5 animate-[fadeInUp_0.5s_ease-out_both]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 text-violet-400 group-hover:from-violet-500/30 group-hover:to-indigo-500/30 transition-colors">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-16 sm:px-6" aria-label="Call to action">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Pronto para começar?</h2>
          <p className="mt-4 text-lg text-violet-100">
            Junte-se a milhares de pessoas que já transformaram suas vidas com nossos e-books.
          </p>
          <button
            onClick={() => navigateTo('catalog')}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-violet-600 shadow-2xl hover:bg-violet-50 transition-all hover:scale-105"
          >
            Explorar Agora
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
