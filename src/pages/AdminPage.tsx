import { useState, useMemo } from 'react';
import { Shield, BookOpen, Users, MessageSquare, Plus, Pencil, Trash2, X, BarChart3, DollarSign, Download, TrendingUp, Eye, CheckCircle, Database, Wifi, WifiOff } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { Book, Review, User } from '../types';
import { StarRating } from '../components/StarRating';
import { categories } from '../data/books';

interface Props {
  books: Book[];
  reviews: Review[];
  users: User[];
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, data: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  deleteReview: (id: string) => void;
  supabaseConnected: boolean;
}

type Tab = 'overview' | 'books' | 'reviews' | 'users' | 'database';

const CHART_COLORS = ['#8b5cf6', '#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'];

export function AdminPage({ books, reviews, users, addBook, updateBook, deleteBook, deleteReview, supabaseConnected }: Props) {
  const [tab, setTab] = useState<Tab>('overview');
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const [form, setForm] = useState({
    title: '', author: '', description: '', price: '', originalPrice: '',
    cover: '', category: 'Programação', kiwifyUrl: 'https://kiwify.com.br',
    rating: '4.5', totalReviews: '0', badge: '', featured: false
  });

  const totalRevenue = users.reduce((sum, u) => sum + u.purchases.reduce((s, p) => s + p.price, 0), 0);
  const totalPurchases = users.reduce((sum, u) => sum + u.purchases.length, 0);
  const clientUsers = users.filter(u => u.role === 'client');

  // Chart data
  const categoryData = useMemo(() => {
    const catMap = new Map<string, { count: number; revenue: number }>();
    books.forEach(b => {
      const existing = catMap.get(b.category) || { count: 0, revenue: 0 };
      catMap.set(b.category, { count: existing.count + 1, revenue: existing.revenue + b.price });
    });
    return Array.from(catMap.entries()).map(([name, data]) => ({
      name: name.length > 12 ? name.slice(0, 12) + '...' : name,
      quantidade: data.count,
      receita: Number(data.revenue.toFixed(2))
    }));
  }, [books]);

  const ratingDistribution = useMemo(() => {
    return [5, 4, 3, 2, 1].map(star => ({
      name: `${star}★`,
      quantidade: reviews.filter(r => r.rating === star).length
    }));
  }, [reviews]);

  const salesByMonth = useMemo(() => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const data = months.map(m => ({ name: m, vendas: 0, receita: 0 }));
    users.forEach(u => {
      u.purchases.forEach(p => {
        const date = new Date(p.date);
        const monthIdx = date.getMonth();
        if (monthIdx >= 0 && monthIdx < 12) {
          data[monthIdx].vendas += 1;
          data[monthIdx].receita += p.price;
        }
      });
    });
    return data;
  }, [users]);

  const topBooks = useMemo(() => {
    const bookSales = new Map<string, number>();
    users.forEach(u => {
      u.purchases.forEach(p => {
        bookSales.set(p.bookId, (bookSales.get(p.bookId) || 0) + 1);
      });
    });
    return books
      .map(b => ({ name: b.title.length > 20 ? b.title.slice(0, 20) + '...' : b.title, vendas: bookSales.get(b.id) || 0 }))
      .sort((a, b) => b.vendas - a.vendas)
      .slice(0, 5);
  }, [books, users]);

  // Export functions
  const exportCSV = (type: 'books' | 'users' | 'reviews' | 'sales') => {
    let csv = '';
    let filename = '';

    switch (type) {
      case 'books':
        csv = 'ID,Título,Autor,Categoria,Preço,Preço Original,Avaliação,Total Avaliações,Link Kiwify\n';
        books.forEach(b => {
          csv += `${b.id},"${b.title}","${b.author}","${b.category}",${b.price},${b.originalPrice || ''},${b.rating},${b.totalReviews},"${b.kiwifyUrl}"\n`;
        });
        filename = 'ebooks_catalogo.csv';
        break;
      case 'users':
        csv = 'ID,Nome,Email,Tipo,Compras,Total Gasto,Data Cadastro\n';
        users.forEach(u => {
          const totalSpent = u.purchases.reduce((s, p) => s + p.price, 0);
          csv += `${u.id},"${u.name}","${u.email}","${u.role}",${u.purchases.length},${totalSpent.toFixed(2)},${u.createdAt}\n`;
        });
        filename = 'usuarios.csv';
        break;
      case 'reviews':
        csv = 'ID,Livro,Usuário,Nota,Comentário,Data\n';
        reviews.forEach(r => {
          const book = books.find(b => b.id === r.bookId);
          csv += `${r.id},"${book?.title || 'N/A'}","${r.userName}",${r.rating},"${r.comment.replace(/"/g, '""')}",${r.date}\n`;
        });
        filename = 'avaliacoes.csv';
        break;
      case 'sales':
        csv = 'ID Compra,Cliente,Email,Livro,Preço,Status,Data\n';
        users.forEach(u => {
          u.purchases.forEach(p => {
            csv += `${p.id},"${u.name}","${u.email}","${p.bookTitle}",${p.price},${p.status},${p.date}\n`;
          });
        });
        filename = 'vendas_relatorio.csv';
        break;
    }

    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const openAddForm = () => {
    setEditingBook(null);
    setForm({
      title: '', author: '', description: '', price: '', originalPrice: '',
      cover: '', category: 'Programação', kiwifyUrl: 'https://kiwify.com.br',
      rating: '4.5', totalReviews: '0', badge: '', featured: false
    });
    setShowForm(true);
  };

  const openEditForm = (book: Book) => {
    setEditingBook(book);
    setForm({
      title: book.title, author: book.author, description: book.description,
      price: book.price.toString(), originalPrice: book.originalPrice?.toString() || '',
      cover: book.cover, category: book.category, kiwifyUrl: book.kiwifyUrl,
      rating: book.rating.toString(), totalReviews: book.totalReviews.toString(),
      badge: book.badge || '', featured: book.featured || false
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bookData = {
      title: form.title, author: form.author, description: form.description,
      price: parseFloat(form.price), originalPrice: form.originalPrice ? parseFloat(form.originalPrice) : undefined,
      cover: form.cover, category: form.category, kiwifyUrl: form.kiwifyUrl,
      rating: parseFloat(form.rating), totalReviews: parseInt(form.totalReviews),
      badge: form.badge || undefined, featured: form.featured
    };
    if (editingBook) {
      updateBook(editingBook.id, bookData);
    } else {
      addBook(bookData);
    }
    setShowForm(false);
  };

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Visão Geral', icon: <BarChart3 size={18} /> },
    { key: 'books', label: 'E-books', icon: <BookOpen size={18} /> },
    { key: 'reviews', label: 'Avaliações', icon: <MessageSquare size={18} /> },
    { key: 'users', label: 'Usuários', icon: <Users size={18} /> },
    { key: 'database', label: 'Banco de Dados', icon: <Database size={18} /> },
  ];

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-white/10 bg-slate-800 p-3 shadow-xl">
          <p className="text-sm font-semibold text-white mb-1">{label}</p>
          {payload.map((p, i) => (
            <p key={i} className="text-xs" style={{ color: p.color }}>
              {p.name}: {typeof p.value === 'number' && p.name.toLowerCase().includes('receita') ? `R$ ${p.value.toFixed(2)}` : p.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-[fadeInUp_0.5s_ease-out]">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg">
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Painel Administrativo</h1>
              <p className="text-sm text-slate-400">Gerencie sua loja digital</p>
            </div>
          </div>
          {/* Export buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => exportCSV('sales')}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors"
            >
              <Download size={14} /> Relatório de Vendas
            </button>
            <button
              onClick={() => exportCSV('books')}
              className="flex items-center gap-1.5 rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-400 hover:bg-violet-500/20 transition-colors"
            >
              <Download size={14} /> Catálogo
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
                tab === t.key
                  ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/25'
                  : 'border border-white/10 text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === 'overview' && (
          <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out]">
            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'E-books', value: books.length, icon: <BookOpen size={22} />, bg: 'from-violet-500/20 to-violet-600/20', text: 'text-violet-400' },
                { label: 'Usuários', value: clientUsers.length, icon: <Users size={22} />, bg: 'from-blue-500/20 to-blue-600/20', text: 'text-blue-400' },
                { label: 'Avaliações', value: reviews.length, icon: <MessageSquare size={22} />, bg: 'from-emerald-500/20 to-emerald-600/20', text: 'text-emerald-400' },
                { label: 'Vendas', value: totalPurchases, icon: <TrendingUp size={22} />, bg: 'from-amber-500/20 to-amber-600/20', text: 'text-amber-400' },
              ].map((stat, i) => (
                <div key={i} className="rounded-2xl border border-white/5 bg-white/5 p-5 hover:border-white/10 transition-all">
                  <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.bg} ${stat.text}`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Revenue Card */}
            <div className="rounded-2xl border border-white/5 bg-gradient-to-r from-emerald-500/5 to-emerald-600/5 p-6">
              <div className="flex items-center gap-3 mb-1">
                <DollarSign size={20} className="text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Receita Total Estimada</h3>
              </div>
              <p className="text-4xl font-bold text-emerald-400">R$ {totalRevenue.toFixed(2)}</p>
              <p className="mt-1 text-sm text-slate-500">Baseado em {totalPurchases} compras registradas</p>
            </div>

            {/* Charts Row 1: Sales over time + Category distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Monthly Sales Chart */}
              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <TrendingUp size={18} className="text-violet-400" />
                  Vendas por Mês
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={salesByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                      <Line type="monotone" dataKey="vendas" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} name="Vendas" />
                      <Line type="monotone" dataKey="receita" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Receita (R$)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Category Pie Chart */}
              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <Eye size={18} className="text-violet-400" />
                  E-books por Categoria
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        innerRadius={50}
                        paddingAngle={3}
                        dataKey="quantidade"
                        nameKey="name"
                        label={(props) => `${props.name || ''} ${((props.percent || 0) * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {categoryData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Charts Row 2: Rating Distribution + Top Books */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Rating Distribution */}
              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <MessageSquare size={18} className="text-amber-400" />
                  Distribuição de Avaliações
                </h3>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ratingDistribution} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis type="number" stroke="#64748b" fontSize={12} />
                      <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={40} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="quantidade" fill="#f59e0b" radius={[0, 6, 6, 0]} name="Quantidade" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Books */}
              <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <BookOpen size={18} className="text-emerald-400" />
                  Top 5 E-books Mais Vendidos
                </h3>
                <div className="h-52">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topBooks}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={10} interval={0} angle={-15} textAnchor="end" height={50} />
                      <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="vendas" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Vendas" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Books Management */}
        {tab === 'books' && (
          <div className="animate-[fadeInUp_0.3s_ease-out]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">{books.length} E-books cadastrados</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => exportCSV('books')}
                  className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-medium text-slate-400 hover:bg-white/5 transition-colors"
                >
                  <Download size={14} /> Exportar CSV
                </button>
                <button
                  onClick={openAddForm}
                  className="flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-600 transition-colors"
                >
                  <Plus size={16} /> Adicionar
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {books.map(book => (
                <div key={book.id} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 transition-all hover:border-white/10">
                  <img src={book.cover} alt="" className="h-16 w-12 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">{book.title}</h3>
                    <p className="text-xs text-slate-500">{book.author} · {book.category}</p>
                    <p className="text-sm font-bold text-emerald-400 mt-0.5">R$ {book.price.toFixed(2)}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => openEditForm(book)}
                      className="rounded-lg bg-blue-500/20 p-2 text-blue-400 hover:bg-blue-500/30 transition-colors"
                      aria-label={`Editar ${book.title}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => { if (confirm('Remover este e-book?')) deleteBook(book.id); }}
                      className="rounded-lg bg-red-500/20 p-2 text-red-400 hover:bg-red-500/30 transition-colors"
                      aria-label={`Excluir ${book.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Management */}
        {tab === 'reviews' && (
          <div className="space-y-3 animate-[fadeInUp_0.3s_ease-out]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">{reviews.length} Avaliações</h2>
              <button
                onClick={() => exportCSV('reviews')}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-medium text-slate-400 hover:bg-white/5 transition-colors"
              >
                <Download size={14} /> Exportar CSV
              </button>
            </div>
            {reviews.map(review => {
              const book = books.find(b => b.id === review.bookId);
              return (
                <div key={review.id} className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500/20 text-sm font-bold text-violet-300 flex-shrink-0">
                    {review.userName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-white">{review.userName}</span>
                      <StarRating rating={review.rating} size={12} />
                      <span className="text-xs text-slate-500">{review.date}</span>
                    </div>
                    <p className="mt-1 text-sm text-slate-300">{review.comment}</p>
                    {book && <p className="mt-1 text-xs text-violet-400">📖 {book.title}</p>}
                  </div>
                  <button
                    onClick={() => { if (confirm('Remover esta avaliação?')) deleteReview(review.id); }}
                    className="rounded-lg bg-red-500/20 p-2 text-red-400 hover:bg-red-500/30 transition-colors flex-shrink-0"
                    aria-label="Remover avaliação"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Users */}
        {tab === 'users' && (
          <div className="space-y-3 animate-[fadeInUp_0.3s_ease-out]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">{users.length} Usuários</h2>
              <button
                onClick={() => exportCSV('users')}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2.5 text-xs font-medium text-slate-400 hover:bg-white/5 transition-colors"
              >
                <Download size={14} /> Exportar CSV
              </button>
            </div>
            {users.map(user => (
              <div key={user.id} className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 text-sm font-bold text-white flex-shrink-0">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                    user.role === 'admin' ? 'bg-amber-500/20 text-amber-300' : 'bg-violet-500/20 text-violet-300'
                  }`}>
                    {user.role === 'admin' ? 'Admin' : 'Cliente'}
                  </span>
                  <p className="mt-1 text-xs text-slate-500">{user.purchases.length} compras</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Database Status */}
        {tab === 'database' && (
          <div className="space-y-6 animate-[fadeInUp_0.3s_ease-out]">
            {/* Status Card */}
            <div className={`rounded-2xl border p-6 ${
              supabaseConnected
                ? 'border-emerald-500/20 bg-emerald-500/5'
                : 'border-amber-500/20 bg-amber-500/5'
            }`}>
              <div className="flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                  supabaseConnected ? 'bg-emerald-500/20' : 'bg-amber-500/20'
                }`}>
                  {supabaseConnected ? <Wifi size={28} className="text-emerald-400" /> : <WifiOff size={28} className="text-amber-400" />}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {supabaseConnected ? (
                      <>
                        <CheckCircle size={20} className="text-emerald-400" />
                        Supabase Conectado
                      </>
                    ) : (
                      <>
                        <WifiOff size={20} className="text-amber-400" />
                        Modo Offline
                      </>
                    )}
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    {supabaseConnected
                      ? 'Dados sincronizados em tempo real via Supabase. Alterações no painel admin são visíveis para todos os visitantes instantaneamente.'
                      : 'O site está usando armazenamento local (localStorage). As alterações são visíveis apenas no seu navegador.'}
                  </p>
                </div>
              </div>

              {supabaseConnected && (
                <div className="mt-4 flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="text-sm text-emerald-400 font-medium">Tempo real ativo</span>
                </div>
              )}
            </div>

            {/* Connection Info */}
            <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Database size={18} className="text-violet-400" />
                Informações da Conexão
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500 mb-1">Status</p>
                  <p className={`text-sm font-semibold ${supabaseConnected ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {supabaseConnected ? '● Conectado' : '● Offline'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500 mb-1">Banco de Dados</p>
                  <p className="text-sm font-semibold text-white">Supabase (PostgreSQL)</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500 mb-1">E-books cadastrados</p>
                  <p className="text-sm font-semibold text-white">{books.length} registros</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-xs text-slate-500 mb-1">Sincronização</p>
                  <p className="text-sm font-semibold text-white">
                    {supabaseConnected ? 'Tempo real (Realtime)' : 'localStorage'}
                  </p>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="rounded-2xl border border-white/5 bg-white/5 p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                {supabaseConnected ? '✅ Como funciona' : '📋 Modo atual'}
              </h3>
              <ul className="space-y-3">
                {(supabaseConnected ? [
                  'Adicione, edite ou remova e-books — todos os visitantes veem em tempo real',
                  'Avaliações dos clientes são salvas permanentemente no Supabase',
                  'Novos cadastros de usuários ficam salvos no banco de dados',
                  'Dados nunca se perdem (mesmo se limpar o cache do navegador)',
                  'Tudo funciona automaticamente, sem nenhuma configuração extra',
                ] : [
                  'Dados são salvos apenas no seu navegador (localStorage)',
                  'Outros visitantes não veem suas alterações',
                  'Se limpar o cache, os dados podem ser perdidos',
                  'Os e-books iniciais sempre estarão disponíveis para todos (estão no código)',
                ]).map((text, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle size={16} className={`mt-0.5 flex-shrink-0 ${supabaseConnected ? 'text-emerald-400' : 'text-amber-400'}`} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Book Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-slate-800 p-6 animate-[fadeInUp_0.3s_ease-out]">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  {editingBook ? 'Editar E-book' : 'Novo E-book'}
                </h2>
                <button onClick={() => setShowForm(false)} className="rounded-lg p-1 text-slate-400 hover:bg-white/5" aria-label="Fechar formulário">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-300">Título *</label>
                  <input type="text" required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-300">Autor *</label>
                    <input type="text" required value={form.author} onChange={e => setForm({...form, author: e.target.value})}
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-300">Categoria</label>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all">
                      {categories.filter(c => c !== 'Todos').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-300">Descrição *</label>
                  <textarea required rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-300">Preço (R$) *</label>
                    <input type="number" step="0.01" required value={form.price} onChange={e => setForm({...form, price: e.target.value})}
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-300">Preço Original</label>
                    <input type="number" step="0.01" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})}
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-300">URL da Capa (imagem)</label>
                  <input type="url" value={form.cover} onChange={e => setForm({...form, cover: e.target.value})}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-300">Link Kiwify *</label>
                  <input type="url" required value={form.kiwifyUrl} onChange={e => setForm({...form, kiwifyUrl: e.target.value})}
                    className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-300">Badge</label>
                    <input type="text" value={form.badge} onChange={e => setForm({...form, badge: e.target.value})}
                      placeholder="Ex: Mais Vendido"
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-violet-500 transition-all" />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})}
                        className="h-4 w-4 rounded border-white/10 bg-white/5 text-violet-500 focus:ring-violet-500" />
                      <span className="text-sm text-slate-300">Destaque</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)}
                    className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-medium text-slate-400 hover:bg-white/5 transition-all">
                    Cancelar
                  </button>
                  <button type="submit"
                    className="flex-1 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 py-3 text-sm font-bold text-white hover:shadow-lg transition-all">
                    {editingBook ? 'Salvar' : 'Adicionar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
