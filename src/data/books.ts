import { Book, Review } from '../types';

export const books: Book[] = [
  {
    id: '1',
    title: 'Dominando React: Do Zero ao Avançado',
    author: 'Carlos Silva',
    description: 'Aprenda React do absoluto zero até conceitos avançados como hooks customizados, context API, performance optimization e muito mais. Este guia completo vai transformar você em um desenvolvedor React profissional, com projetos práticos e exemplos do mundo real.',
    price: 47.90,
    originalPrice: 97.00,
    cover: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=560&fit=crop',
    category: 'Programação',
    rating: 4.8,
    totalReviews: 234,
    kiwifyUrl: 'https://kiwify.com.br',
    featured: true,
    badge: 'Mais Vendido'
  },
  {
    id: '2',
    title: 'Marketing Digital: Estratégias que Funcionam',
    author: 'Ana Beatriz',
    description: 'Descubra as estratégias de marketing digital que realmente geram resultados. Desde funis de venda até tráfego pago, este e-book cobre tudo que você precisa saber para escalar seu negócio online e alcançar milhares de clientes.',
    price: 39.90,
    originalPrice: 79.00,
    cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=560&fit=crop',
    category: 'Marketing',
    rating: 4.6,
    totalReviews: 189,
    kiwifyUrl: 'https://kiwify.com.br',
    featured: true,
    badge: 'Novo'
  },
  {
    id: '3',
    title: 'Python para Data Science',
    author: 'Roberto Mendes',
    description: 'Um guia prático e completo sobre Python aplicado à ciência de dados. Aprenda pandas, numpy, matplotlib, machine learning e muito mais com exemplos reais e datasets do mundo corporativo.',
    price: 54.90,
    originalPrice: 120.00,
    cover: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=560&fit=crop',
    category: 'Programação',
    rating: 4.9,
    totalReviews: 312,
    kiwifyUrl: 'https://kiwify.com.br',
    featured: true,
    badge: 'Top Rated'
  },
  {
    id: '4',
    title: 'Finanças Pessoais: Liberdade Financeira',
    author: 'Juliana Costa',
    description: 'Transforme sua relação com o dinheiro. Aprenda a investir, economizar e criar múltiplas fontes de renda. Este e-book vai te ensinar o passo a passo para alcançar a tão sonhada liberdade financeira.',
    price: 29.90,
    originalPrice: 59.00,
    cover: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=560&fit=crop',
    category: 'Finanças',
    rating: 4.7,
    totalReviews: 156,
    kiwifyUrl: 'https://kiwify.com.br'
  },
  {
    id: '5',
    title: 'Design UI/UX: Interfaces que Convertem',
    author: 'Marina Oliveira',
    description: 'Aprenda os princípios fundamentais de UI/UX Design e crie interfaces que não apenas são bonitas, mas que convertem visitantes em clientes. Com estudos de caso reais e templates exclusivos.',
    price: 44.90,
    originalPrice: 89.00,
    cover: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=560&fit=crop',
    category: 'Design',
    rating: 4.5,
    totalReviews: 98,
    kiwifyUrl: 'https://kiwify.com.br'
  },
  {
    id: '6',
    title: 'Copywriting: A Arte de Vender com Palavras',
    author: 'Pedro Almeida',
    description: 'Domine a arte do copywriting e aprenda a escrever textos que vendem. Desde headlines magnéticas até CTAs irresistíveis, este e-book vai transformar suas habilidades de escrita persuasiva.',
    price: 34.90,
    originalPrice: 69.00,
    cover: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=560&fit=crop',
    category: 'Marketing',
    rating: 4.4,
    totalReviews: 145,
    kiwifyUrl: 'https://kiwify.com.br'
  },
  {
    id: '7',
    title: 'JavaScript Moderno: ES6+ na Prática',
    author: 'Lucas Ferreira',
    description: 'Domine JavaScript moderno com ES6+, async/await, modules, destructuring e muito mais. Projetos práticos que vão consolidar seu conhecimento e te preparar para o mercado de trabalho.',
    price: 42.90,
    originalPrice: 85.00,
    cover: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=560&fit=crop',
    category: 'Programação',
    rating: 4.7,
    totalReviews: 201,
    kiwifyUrl: 'https://kiwify.com.br',
    badge: 'Popular'
  },
  {
    id: '8',
    title: 'Produtividade Extrema: Faça Mais em Menos Tempo',
    author: 'Fernanda Lima',
    description: 'Descubra técnicas comprovadas de produtividade usadas por CEOs e empreendedores de sucesso. Aprenda a gerenciar seu tempo, eliminar distrações e alcançar seus objetivos mais rápido.',
    price: 27.90,
    originalPrice: 55.00,
    cover: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=560&fit=crop',
    category: 'Desenvolvimento Pessoal',
    rating: 4.3,
    totalReviews: 178,
    kiwifyUrl: 'https://kiwify.com.br'
  }
];

export const initialReviews: Review[] = [
  {
    id: '1',
    bookId: '1',
    userId: 'user1',
    userName: 'Maria Santos',
    rating: 5,
    comment: 'Incrível! O melhor material sobre React que já li. Muito didático e com exemplos práticos excelentes.',
    date: '2024-12-15'
  },
  {
    id: '2',
    bookId: '1',
    userId: 'user2',
    userName: 'João Pedro',
    rating: 4,
    comment: 'Muito bom! Conteúdo completo e bem organizado. Recomendo para quem quer aprender React de verdade.',
    date: '2024-12-10'
  },
  {
    id: '3',
    bookId: '2',
    userId: 'user3',
    userName: 'Camila Rodrigues',
    rating: 5,
    comment: 'Transformou minha forma de fazer marketing. Já estou aplicando as estratégias e tendo resultados!',
    date: '2024-12-08'
  },
  {
    id: '4',
    bookId: '3',
    userId: 'user1',
    userName: 'Maria Santos',
    rating: 5,
    comment: 'Perfeito para quem quer entrar na área de Data Science. Conteúdo super atualizado.',
    date: '2024-12-05'
  },
  {
    id: '5',
    bookId: '4',
    userId: 'user4',
    userName: 'Ricardo Souza',
    rating: 4,
    comment: 'Ótimo e-book! Me ajudou muito a organizar minhas finanças e começar a investir.',
    date: '2024-11-28'
  },
  {
    id: '6',
    bookId: '5',
    userId: 'user5',
    userName: 'Larissa Mendes',
    rating: 5,
    comment: 'Conteúdo excepcional sobre design. Os templates inclusos são um bônus incrível!',
    date: '2024-11-25'
  },
  {
    id: '7',
    bookId: '7',
    userId: 'user2',
    userName: 'João Pedro',
    rating: 5,
    comment: 'JavaScript nunca fez tanto sentido! Excelente didática e exemplos práticos.',
    date: '2024-12-12'
  },
  {
    id: '8',
    bookId: '6',
    userId: 'user3',
    userName: 'Camila Rodrigues',
    rating: 4,
    comment: 'Melhorei muito minha escrita depois desse e-book. Vale cada centavo investido.',
    date: '2024-12-01'
  }
];

export const categories = ['Todos', 'Programação', 'Marketing', 'Finanças', 'Design', 'Desenvolvimento Pessoal'];
