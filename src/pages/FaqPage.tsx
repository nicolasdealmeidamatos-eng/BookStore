import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { Page } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props {
  navigateTo: (page: Page) => void;
}

const faqs = [
  {
    q: 'Como funciona a compra de e-books?',
    a: 'Ao clicar em "Comprar", você será redirecionado para a plataforma Kiwify, onde poderá finalizar o pagamento de forma segura. Após a confirmação, o acesso ao e-book é liberado imediatamente.'
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Aceitamos cartão de crédito (até 12x), PIX, boleto bancário e PayPal. Todas as transações são processadas pela Kiwify com total segurança.'
  },
  {
    q: 'Existe garantia de satisfação?',
    a: 'Sim! Todos os nossos e-books possuem garantia incondicional de 7 dias. Se não gostar do conteúdo, basta solicitar o reembolso dentro desse prazo.'
  },
  {
    q: 'Em qual formato os e-books são entregues?',
    a: 'Os e-books são entregues em formato PDF, compatível com qualquer dispositivo (computador, tablet, celular). Alguns também estão disponíveis em formato EPUB.'
  },
  {
    q: 'Posso acessar os e-books em vários dispositivos?',
    a: 'Sim! Após a compra, você pode baixar e acessar o e-book em quantos dispositivos quiser, sem limite.'
  },
  {
    q: 'Como faço para deixar uma avaliação?',
    a: 'Basta criar uma conta gratuita no nosso site, acessar a página do e-book que deseja avaliar e escrever seu comentário com a nota. Valorizamos muito o feedback dos nossos clientes!'
  },
  {
    q: 'Os e-books são atualizados?',
    a: 'Sim! Nossos autores atualizam regularmente o conteúdo. Quando há uma atualização significativa, os compradores recebem acesso à nova versão gratuitamente.'
  },
  {
    q: 'Como entro em contato com o suporte?',
    a: 'Você pode nos contatar pelo email contato@bookstore.com ou pelo nosso WhatsApp. Nossa equipe responde em até 24 horas úteis.'
  },
];

export function FaqPage({ navigateTo }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: 'Perguntas Frequentes' }]} navigateTo={navigateTo} />

        <div className="text-center mb-12 animate-[fadeInUp_0.5s_ease-out]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/20">
            <HelpCircle size={28} className="text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Perguntas Frequentes</h1>
          <p className="mt-3 text-slate-400">Tire suas dúvidas sobre a BookStore Digital</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-white/5 overflow-hidden transition-all hover:border-violet-500/20 animate-[fadeInUp_0.4s_ease-out_both]"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-5 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-white pr-4">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-violet-500/20 bg-violet-500/5 p-8 text-center animate-[fadeInUp_0.5s_ease-out]">
          <h3 className="text-lg font-bold text-white mb-2">Ainda tem dúvidas?</h3>
          <p className="text-sm text-slate-400 mb-4">Nossa equipe está pronta para ajudar você!</p>
          <a
            href="mailto:contato@bookstore.com"
            className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-600 transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </div>
  );
}
