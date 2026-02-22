import { Shield, FileText } from 'lucide-react';
import { Page } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface Props {
  navigateTo: (page: Page) => void;
}

export function PrivacyPage({ navigateTo }: Props) {
  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: 'Política de Privacidade' }]} navigateTo={navigateTo} />

        <div className="flex items-center gap-3 mb-8 animate-[fadeInUp_0.5s_ease-out]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
            <Shield size={24} className="text-emerald-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Política de Privacidade</h1>
        </div>

        <div className="prose prose-invert max-w-none space-y-6 animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
          {[
            { title: '1. Coleta de Dados', content: 'Coletamos informações pessoais como nome, email e dados de pagamento exclusivamente para processar suas compras e melhorar sua experiência em nossa plataforma. Utilizamos cookies para análise de navegação e personalização de conteúdo.' },
            { title: '2. Uso das Informações', content: 'Suas informações são utilizadas para: processar pedidos e pagamentos, enviar atualizações sobre suas compras, personalizar sua experiência, enviar newsletters (apenas com seu consentimento) e melhorar nossos serviços.' },
            { title: '3. Proteção de Dados', content: 'Utilizamos criptografia SSL/TLS para proteger todas as comunicações. Os pagamentos são processados de forma segura pela Kiwify. Não armazenamos dados de cartão de crédito em nossos servidores.' },
            { title: '4. Compartilhamento', content: 'Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto quando necessário para processar pagamentos (Kiwify) ou quando exigido por lei.' },
            { title: '5. Seus Direitos', content: 'Você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento. Também pode cancelar sua inscrição em nossa newsletter. Entre em contato pelo email contato@bookstore.com para exercer seus direitos.' },
            { title: '6. Cookies', content: 'Utilizamos cookies essenciais para o funcionamento do site e cookies analíticos para entender como os visitantes interagem com nosso conteúdo. Você pode configurar seu navegador para recusar cookies.' },
            { title: '7. Atualizações', content: 'Esta política pode ser atualizada periodicamente. Recomendamos que você a revise regularmente. A última atualização foi realizada em janeiro de 2024.' },
          ].map((section, i) => (
            <div key={i} className="rounded-xl border border-white/5 bg-white/5 p-5">
              <h2 className="text-lg font-bold text-white mb-2">{section.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TermsPage({ navigateTo }: Props) {
  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6 page-transition">
      <div className="mx-auto max-w-3xl">
        <Breadcrumb items={[{ label: 'Termos de Uso' }]} navigateTo={navigateTo} />

        <div className="flex items-center gap-3 mb-8 animate-[fadeInUp_0.5s_ease-out]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
            <FileText size={24} className="text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold text-white">Termos de Uso</h1>
        </div>

        <div className="space-y-6 animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
          {[
            { title: '1. Aceitação dos Termos', content: 'Ao acessar e usar a BookStore Digital, você concorda com estes termos de uso. Se não concordar, por favor, não utilize nossos serviços.' },
            { title: '2. Produtos Digitais', content: 'Todos os produtos vendidos são e-books digitais. Após a compra, o acesso é liberado imediatamente. Os e-books são para uso pessoal e intransferível.' },
            { title: '3. Propriedade Intelectual', content: 'Todo o conteúdo dos e-books é protegido por direitos autorais. É proibida a reprodução, distribuição ou compartilhamento não autorizado do material adquirido.' },
            { title: '4. Política de Reembolso', content: 'Oferecemos garantia de satisfação de 7 dias. Dentro desse prazo, você pode solicitar o reembolso integral sem necessidade de justificativa. O reembolso é processado pela Kiwify.' },
            { title: '5. Conta do Usuário', content: 'Você é responsável por manter a confidencialidade das credenciais da sua conta. Qualquer atividade realizada na sua conta é de sua responsabilidade.' },
            { title: '6. Avaliações', content: 'Ao publicar avaliações, você garante que o conteúdo é verdadeiro e baseado em sua experiência real. Reservamos o direito de remover avaliações que violem nossas diretrizes.' },
            { title: '7. Limitação de Responsabilidade', content: 'Não nos responsabilizamos por resultados específicos obtidos com o uso dos e-books. O conteúdo é informativo e educacional.' },
            { title: '8. Modificações', content: 'Reservamos o direito de modificar estes termos a qualquer momento. As alterações entram em vigor imediatamente após a publicação.' },
          ].map((section, i) => (
            <div key={i} className="rounded-xl border border-white/5 bg-white/5 p-5">
              <h2 className="text-lg font-bold text-white mb-2">{section.title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
