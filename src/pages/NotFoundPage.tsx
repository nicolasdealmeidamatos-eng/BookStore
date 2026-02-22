import { Home, BookOpen, Search } from 'lucide-react';
import { Page } from '../types';

interface Props {
  navigateTo: (page: Page) => void;
}

export function NotFoundPage({ navigateTo }: Props) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12 page-transition">
      <div className="text-center animate-[fadeInUp_0.5s_ease-out]">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <h1 className="text-[140px] sm:text-[180px] font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-violet-500/20 to-indigo-500/20 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-500/10 animate-[float_3s_ease-in-out_infinite]">
              <Search size={40} className="text-violet-400" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white sm:text-3xl mb-3">
          Página não encontrada
        </h2>
        <p className="text-slate-400 max-w-md mx-auto mb-8 leading-relaxed">
          Oops! A página que você está procurando não existe ou foi movida. 
          Que tal explorar nosso catálogo de e-books?
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-105"
          >
            <Home size={18} />
            Voltar ao Início
          </button>
          <button
            onClick={() => navigateTo('catalog')}
            className="flex items-center gap-2 rounded-2xl border border-white/10 px-8 py-3.5 text-sm font-medium text-slate-300 hover:bg-white/5 transition-all"
          >
            <BookOpen size={18} />
            Ver Catálogo
          </button>
        </div>
      </div>
    </div>
  );
}
