import { BookOpen, User, LogOut, Shield, Menu, X, Home, Grid3X3, MessageSquare, Heart } from 'lucide-react';
import { useState } from 'react';
import { Page, User as UserType } from '../types';

interface Props {
  currentUser: UserType | null;
  currentPage: Page;
  navigateTo: (page: Page) => void;
  logout: () => void;
  supabaseConnected?: boolean;
}

export function Header({ currentUser, currentPage, navigateTo, logout, supabaseConnected }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; page: Page; icon: React.ReactNode }[] = [
    { label: 'Início', page: 'home', icon: <Home size={18} /> },
    { label: 'Catálogo', page: 'catalog', icon: <Grid3X3 size={18} /> },
    { label: 'Avaliações', page: 'reviews', icon: <MessageSquare size={18} /> },
  ];

  const handleNav = (page: Page) => {
    navigateTo(page);
    setMobileOpen(false);
  };

  const wishlistCount = currentUser?.wishlist?.length || 0;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl" role="banner">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button onClick={() => handleNav('home')} className="flex items-center gap-2.5 group" aria-label="BookStore Digital - Ir para página inicial">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-shadow">
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white tracking-tight">BookStore</span>
            <span className="text-lg font-light text-violet-400">Digital</span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Navegação principal">
          {navItems.map(item => (
            <button
              key={item.page}
              onClick={() => handleNav(item.page)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                currentPage === item.page
                  ? 'bg-violet-500/20 text-violet-300'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
              aria-current={currentPage === item.page ? 'page' : undefined}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {currentUser ? (
            <>
              {/* Wishlist */}
              <button
                onClick={() => handleNav('wishlist')}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  currentPage === 'wishlist'
                    ? 'bg-red-500/20 text-red-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-red-300'
                }`}
                aria-label={`Favoritos (${wishlistCount} itens)`}
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {currentUser.role === 'admin' && (
                <button
                  onClick={() => handleNav('admin')}
                  className={`relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                    currentPage === 'admin'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-amber-300'
                  }`}
                >
                  <Shield size={18} />
                  Admin
                  {supabaseConnected && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3" title="Firebase conectado">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                  )}
                </button>
              )}
              <button
                onClick={() => handleNav('profile')}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  currentPage === 'profile'
                    ? 'bg-violet-500/20 text-violet-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-xs font-bold text-white">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="max-w-[100px] truncate">{currentUser.name}</span>
              </button>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
                aria-label="Sair da conta"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button
              onClick={() => handleNav('login')}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:scale-[1.02]"
            >
              <User size={16} />
              Entrar
            </button>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg p-2 text-slate-300 hover:bg-white/5"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/5 bg-slate-900/95 backdrop-blur-xl animate-[slideDown_0.2s_ease-out]">
          <nav className="space-y-1 px-4 py-3" role="navigation" aria-label="Menu mobile">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  currentPage === item.page
                    ? 'bg-violet-500/20 text-violet-300'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            {currentUser ? (
              <>
                <button onClick={() => handleNav('wishlist')} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-300 hover:bg-white/5">
                  <Heart size={18} /> Favoritos {wishlistCount > 0 && `(${wishlistCount})`}
                </button>
                {currentUser.role === 'admin' && (
                  <button onClick={() => handleNav('admin')} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-amber-300 hover:bg-white/5">
                    <Shield size={18} /> Painel Admin
                  </button>
                )}
                <button onClick={() => handleNav('profile')} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-300 hover:bg-white/5">
                  <User size={18} /> Meu Perfil
                </button>
                <button onClick={() => { logout(); setMobileOpen(false); }} className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10">
                  <LogOut size={18} /> Sair
                </button>
              </>
            ) : (
              <button onClick={() => handleNav('login')} className="flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-4 py-3 text-sm font-semibold text-white mt-2">
                <User size={18} /> Entrar / Criar Conta
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
