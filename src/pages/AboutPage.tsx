import { BookOpen, Target, Users, Award, Heart, Zap } from 'lucide-react';
import { Page } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props {
  navigateTo: (page: Page) => void;
}

export function AboutPage({ navigateTo }: Props) {
  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-4xl">
        <Breadcrumb items={[{ label: 'Sobre Nós' }]} navigateTo={navigateTo} />

        {/* Hero */}
        <div className="text-center mb-16 animate-[fadeInUp_0.5s_ease-out]">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-xl shadow-violet-500/25">
            <BookOpen size={36} className="text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
            Sobre a <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">BookStore Digital</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Somos apaixonados por educação e tecnologia. Nossa missão é democratizar o acesso ao conhecimento de qualidade através de e-books cuidadosamente selecionados.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid gap-6 sm:grid-cols-3 mb-16">
          {[
            { icon: <Target size={28} />, title: 'Missão', desc: 'Transformar vidas através do conhecimento digital acessível e de alta qualidade.' },
            { icon: <BookOpen size={28} />, title: 'Visão', desc: 'Ser a maior referência em e-books educacionais da América Latina.' },
            { icon: <Heart size={28} />, title: 'Valores', desc: 'Qualidade, transparência, compromisso com o sucesso do cliente e inovação contínua.' },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-white/5 p-8 text-center transition-all hover:border-violet-500/20 animate-[fadeInUp_0.5s_ease-out_both]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 p-8 sm:p-12 mb-16 animate-[fadeInUp_0.5s_ease-out]">
          <h2 className="text-2xl font-bold text-white text-center mb-10">Nossos Números</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { value: '12.000+', label: 'Clientes', icon: <Users size={24} /> },
              { value: '50+', label: 'E-books', icon: <BookOpen size={24} /> },
              { value: '4.8', label: 'Nota Média', icon: <Award size={24} /> },
              { value: '98%', label: 'Satisfação', icon: <Zap size={24} /> },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="text-center mb-16 animate-[fadeInUp_0.5s_ease-out]">
          <h2 className="text-2xl font-bold text-white mb-4">Nosso Compromisso</h2>
          <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Cada e-book da BookStore Digital passa por um rigoroso processo de seleção. Trabalhamos apenas com autores reconhecidos e conteúdo que realmente entrega resultados. Nossa garantia de 7 dias é prova da confiança que temos na qualidade dos nossos produtos.
          </p>
          <button
            onClick={() => navigateTo('catalog')}
            className="mt-8 rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:shadow-violet-500/40 transition-all hover:scale-105"
          >
            Conheça Nossos E-books
          </button>
        </div>
      </div>
    </div>
  );
}
