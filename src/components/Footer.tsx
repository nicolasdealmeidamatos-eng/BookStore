import { useState } from 'react';
import { BookOpen, Heart, Mail, Instagram, MessageCircle, Send, Shield, FileText } from 'lucide-react';
import { Page } from '../types';

interface Props {
  navigateTo: (page: Page) => void;
  onSubscribeNewsletter?: (email: string) => void;
}

export function Footer({ navigateTo, onSubscribeNewsletter }: Props) {
  const [nlEmail, setNlEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlEmail.trim()) return;
    onSubscribeNewsletter?.(nlEmail);
    setNlEmail('');
  };

  return (
    <footer className="border-t border-white/5 bg-slate-950 text-slate-400" role="contentinfo">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
                <Mail size={20} className="text-violet-400" />
                Receba novidades no seu email
              </h3>
              <p className="mt-1 text-sm text-slate-400">Promoções exclusivas e lançamentos de e-books</p>
            </div>
            <form onSubmit={handleNewsletter} className="flex w-full max-w-md gap-2">
              <label htmlFor="newsletter-email" className="sr-only">Email para newsletter</label>
              <input
                id="newsletter-email"
                type="email"
                value={nlEmail}
                onChange={e => setNlEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-violet-500 transition-all"
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-600 transition-all hover:scale-105"
                aria-label="Inscrever-se na newsletter"
              >
                <Send size={16} />
                <span className="hidden sm:inline">Inscrever</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
                <BookOpen size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold text-white">BookStore<span className="font-light text-violet-400">Digital</span></span>
            </div>
            <p className="text-sm leading-relaxed">
              Sua livraria digital com os melhores e-books para impulsionar sua carreira e vida pessoal.
            </p>
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-emerald-400" />
              <span className="text-xs text-emerald-400 font-medium">Site 100% Seguro</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Navegação</h4>
            <ul className="space-y-2.5">
              <li><button onClick={() => navigateTo('home')} className="text-sm hover:text-violet-400 transition-colors">Início</button></li>
              <li><button onClick={() => navigateTo('catalog')} className="text-sm hover:text-violet-400 transition-colors">Catálogo</button></li>
              <li><button onClick={() => navigateTo('reviews')} className="text-sm hover:text-violet-400 transition-colors">Avaliações</button></li>
              <li><button onClick={() => navigateTo('about')} className="text-sm hover:text-violet-400 transition-colors">Sobre Nós</button></li>
              <li><button onClick={() => navigateTo('faq')} className="text-sm hover:text-violet-400 transition-colors">Perguntas Frequentes</button></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Institucional</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigateTo('privacy')} className="flex items-center gap-1.5 text-sm hover:text-violet-400 transition-colors">
                  <Shield size={12} /> Política de Privacidade
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('terms')} className="flex items-center gap-1.5 text-sm hover:text-violet-400 transition-colors">
                  <FileText size={12} /> Termos de Uso
                </button>
              </li>
              <li><span className="text-sm">Política de Reembolso</span></li>
              <li><span className="text-sm">Central de Ajuda</span></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contato</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm"><Mail size={14} /> contato@bookstore.com</li>
              <li className="flex items-center gap-2 text-sm"><Instagram size={14} /> @bookstoredigital</li>
              <li className="flex items-center gap-2 text-sm"><MessageCircle size={14} /> WhatsApp</li>
            </ul>
            {/* Trust seals */}
            <div className="mt-6 flex flex-wrap gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5">
                <Shield size={14} className="text-emerald-400" />
                <span className="text-[10px] font-bold text-emerald-400">SSL</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-1.5">
                <Shield size={14} className="text-blue-400" />
                <span className="text-[10px] font-bold text-blue-400">KIWIFY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs">© {new Date().getFullYear()} BookStore Digital. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1 text-xs">
            Feito com <Heart size={12} className="fill-red-500 text-red-500" /> no Brasil
          </p>
        </div>
      </div>
    </footer>
  );
}
