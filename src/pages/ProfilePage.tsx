import { User as UserIcon, ShoppingBag, Calendar, BookOpen, CheckCircle } from 'lucide-react';
import { User, Book, Page } from '../types';

interface Props {
  currentUser: User;
  books: Book[];
  navigateTo: (page: Page, bookId?: string) => void;
}

export function ProfilePage({ currentUser, books, navigateTo }: Props) {
  const getBookCover = (bookId: string) => {
    const book = books.find(b => b.id === bookId);
    return book?.cover || '';
  };

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl animate-[fadeInUp_0.5s_ease-out]">
        {/* Profile Header */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-6 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-3xl font-bold text-white shadow-xl shadow-violet-500/25">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-white">{currentUser.name}</h1>
              <p className="mt-1 text-slate-400 flex items-center gap-2 justify-center sm:justify-start">
                <UserIcon size={14} />
                {currentUser.email}
              </p>
              <div className="mt-2 flex items-center gap-4 justify-center sm:justify-start">
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Calendar size={12} /> Membro desde {currentUser.createdAt}
                </span>
                <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                  currentUser.role === 'admin'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-violet-500/20 text-violet-300'
                }`}>
                  {currentUser.role === 'admin' ? 'Administrador' : 'Cliente'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/5 bg-white/5 p-5 text-center">
            <ShoppingBag size={22} className="mx-auto text-violet-400" />
            <div className="mt-2 text-2xl font-bold text-white">{currentUser.purchases.length}</div>
            <div className="text-xs text-slate-500">Compras</div>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/5 p-5 text-center">
            <BookOpen size={22} className="mx-auto text-emerald-400" />
            <div className="mt-2 text-2xl font-bold text-white">
              R$ {currentUser.purchases.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
            </div>
            <div className="text-xs text-slate-500">Total Investido</div>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-2xl border border-white/5 bg-white/5 p-5 text-center">
            <CheckCircle size={22} className="mx-auto text-amber-400" />
            <div className="mt-2 text-2xl font-bold text-white">
              {currentUser.purchases.filter(p => p.status === 'completed').length}
            </div>
            <div className="text-xs text-slate-500">Concluídas</div>
          </div>
        </div>

        {/* Purchase History */}
        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-white flex items-center gap-2">
            <ShoppingBag size={20} className="text-violet-400" />
            Histórico de Compras
          </h2>

          {currentUser.purchases.length > 0 ? (
            <div className="space-y-3">
              {[...currentUser.purchases].reverse().map(purchase => (
                <div
                  key={purchase.id}
                  className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 transition-all hover:border-violet-500/20 cursor-pointer"
                  onClick={() => navigateTo('book-detail', purchase.bookId)}
                >
                  <div className="h-16 w-12 overflow-hidden rounded-lg bg-slate-700 flex-shrink-0">
                    <img src={getBookCover(purchase.bookId)} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate group-hover:text-violet-300 transition-colors">
                      {purchase.bookTitle}
                    </h3>
                    <p className="text-xs text-slate-500">{purchase.date}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-emerald-400">R$ {purchase.price.toFixed(2)}</div>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                      purchase.status === 'completed'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : purchase.status === 'pending'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {purchase.status === 'completed' ? 'Concluída' : purchase.status === 'pending' ? 'Pendente' : 'Reembolsada'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/5 bg-white/5 py-16 text-center">
              <ShoppingBag size={40} className="mx-auto text-slate-600" />
              <h3 className="mt-4 text-lg font-semibold text-white">Nenhuma compra ainda</h3>
              <p className="mt-1 text-sm text-slate-400">Explore nosso catálogo e encontre o e-book perfeito!</p>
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
    </div>
  );
}
