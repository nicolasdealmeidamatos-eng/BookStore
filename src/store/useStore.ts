import { useState, useCallback, useEffect, useRef } from 'react';
import { User, Book, Review, Page, Purchase } from '../types';
import { books as initialBooks, initialReviews } from '../data/books';
import {
  subscribeToBooks, subscribeToReviews, subscribeToUsers,
  addBookToSupabase, updateBookInSupabase, deleteBookFromSupabase,
  addReviewToSupabase, deleteReviewFromSupabase,
  saveUserToSupabase, updateUserInSupabase,
  saveNewsletterEmail,
  seedInitialData, checkConnection
} from '../supabase/services';
import { RealtimeChannel } from '@supabase/supabase-js';

const ADMIN_EMAIL = 'nicolasdealmeidamatos@gmail.com';

const ADMIN_USER: User = {
  id: 'admin1',
  name: 'Nicolas Almeida',
  email: ADMIN_EMAIL,
  password: '20231701',
  role: 'admin',
  purchases: [],
  wishlist: [],
  createdAt: '2024-01-01'
};

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveState(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useStore() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [users, setUsers] = useState<User[]>([ADMIN_USER]);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const u = loadState<User | null>('bs_currentUser', null);
    if (u) return { ...u, wishlist: u.wishlist || [] };
    return null;
  });
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(loadState('bs_newsletter', []));
  const [confirmModal, setConfirmModal] = useState<{ message: string; onConfirm: () => void } | null>(null);
  const [supabaseConnected, setSupabaseConnected] = useState(false);

  const channelsRef = useRef<RealtimeChannel[]>([]);

  // Initialize Supabase on mount
  useEffect(() => {
    let mounted = true;

    async function init() {
      const connected = await checkConnection();
      
      if (!mounted) return;

      if (connected) {
        setSupabaseConnected(true);

        // Seed initial data if empty
        await seedInitialData(initialBooks, initialReviews, ADMIN_USER);

        // Subscribe to real-time updates
        const booksSub = subscribeToBooks((sbBooks: Book[]) => {
          if (mounted && sbBooks.length > 0) setBooks(sbBooks);
        });

        const reviewsSub = subscribeToReviews((sbReviews: Review[]) => {
          if (mounted) setReviews(sbReviews);
        });

        const usersSub = subscribeToUsers((sbUsers: User[]) => {
          if (!mounted) return;
          const ensured = sbUsers.map((u: User) => ({
            ...u,
            wishlist: u.wishlist || [],
            purchases: u.purchases || []
          }));
          setUsers(ensured);
        });

        channelsRef.current = [booksSub, reviewsSub, usersSub];
      } else {
        // Fallback to localStorage
        setBooks(loadState('bs_books', initialBooks));
        setReviews(loadState('bs_reviews', initialReviews));
        setUsers(loadState('bs_users', [ADMIN_USER]));
      }
    }

    init();

    return () => {
      mounted = false;
      channelsRef.current.forEach(ch => ch.unsubscribe());
    };
  }, []);

  const showNotification = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    if (!message) { setNotification(null); return; }
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  }, []);

  const navigateTo = useCallback((page: Page, bookId?: string) => {
    setCurrentPage(page);
    if (bookId) setSelectedBookId(bookId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // ====== AUTH ======

  const login = useCallback((email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const u = { ...user, wishlist: user.wishlist || [] };
      setCurrentUser(u);
      saveState('bs_currentUser', u);
      showNotification(`Bem-vindo de volta, ${u.name}! 👋`);
      return true;
    }
    showNotification('Email ou senha incorretos.', 'error');
    return false;
  }, [users, showNotification]);

  const register = useCallback((name: string, email: string, password: string): boolean => {
    if (users.find(u => u.email === email)) {
      showNotification('Este email já está cadastrado.', 'error');
      return false;
    }
    const isAdmin = email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const newUser: User = {
      id: `user_${Date.now()}`,
      name, email, password,
      role: isAdmin ? 'admin' : 'client',
      purchases: [],
      wishlist: [],
      createdAt: new Date().toISOString().split('T')[0]
    };

    if (supabaseConnected) {
      saveUserToSupabase(newUser).catch(console.error);
    } else {
      const updated = [...users, newUser];
      setUsers(updated);
      saveState('bs_users', updated);
    }

    setCurrentUser(newUser);
    saveState('bs_currentUser', newUser);
    showNotification('Conta criada com sucesso! 🎉');
    return true;
  }, [users, showNotification, supabaseConnected]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('bs_currentUser');
    setCurrentPage('home');
    showNotification('Você saiu da sua conta.', 'info');
  }, [showNotification]);

  // ====== PURCHASES ======

  const addPurchase = useCallback((book: Book) => {
    if (!currentUser) return;
    const purchase: Purchase = {
      id: `pur_${Date.now()}`,
      bookId: book.id,
      bookTitle: book.title,
      price: book.price,
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    };
    const updatedUser = { ...currentUser, purchases: [...currentUser.purchases, purchase] };
    setCurrentUser(updatedUser);
    saveState('bs_currentUser', updatedUser);

    if (supabaseConnected) {
      updateUserInSupabase(updatedUser.id, { purchases: updatedUser.purchases }).catch(console.error);
    } else {
      const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
      setUsers(updatedUsers);
      saveState('bs_users', updatedUsers);
    }
  }, [currentUser, users, supabaseConnected]);

  // ====== WISHLIST ======

  const toggleWishlist = useCallback((bookId: string) => {
    if (!currentUser) {
      showNotification('Faça login para adicionar aos favoritos.', 'error');
      return;
    }
    const isInWishlist = currentUser.wishlist.includes(bookId);
    const newWishlist = isInWishlist
      ? currentUser.wishlist.filter(id => id !== bookId)
      : [...currentUser.wishlist, bookId];
    const updatedUser = { ...currentUser, wishlist: newWishlist };
    setCurrentUser(updatedUser);
    saveState('bs_currentUser', updatedUser);

    if (supabaseConnected) {
      updateUserInSupabase(updatedUser.id, { wishlist: newWishlist }).catch(console.error);
    } else {
      const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
      setUsers(updatedUsers);
      saveState('bs_users', updatedUsers);
    }

    showNotification(
      isInWishlist ? 'Removido dos favoritos.' : 'Adicionado aos favoritos! ❤️',
      isInWishlist ? 'info' : 'success'
    );
  }, [currentUser, users, showNotification, supabaseConnected]);

  // ====== NEWSLETTER ======

  const subscribeNewsletter = useCallback((email: string) => {
    if (newsletterEmails.includes(email)) {
      showNotification('Este email já está inscrito na newsletter.', 'info');
      return;
    }
    const updated = [...newsletterEmails, email];
    setNewsletterEmails(updated);
    saveState('bs_newsletter', updated);

    if (supabaseConnected) {
      saveNewsletterEmail(email).catch(console.error);
    }

    showNotification('Inscrito na newsletter com sucesso! 📧');
  }, [newsletterEmails, showNotification, supabaseConnected]);

  // ====== REVIEWS ======

  const addReview = useCallback((bookId: string, rating: number, comment: string) => {
    if (!currentUser) return;
    const newReview: Review = {
      id: `rev_${Date.now()}`,
      bookId,
      userId: currentUser.id,
      userName: currentUser.name,
      rating, comment,
      date: new Date().toISOString().split('T')[0]
    };

    if (supabaseConnected) {
      addReviewToSupabase(newReview).catch(console.error);
    } else {
      const updated = [...reviews, newReview];
      setReviews(updated);
      saveState('bs_reviews', updated);
    }

    showNotification('Avaliação enviada com sucesso! ⭐');
  }, [currentUser, reviews, showNotification, supabaseConnected]);

  const deleteReview = useCallback((reviewId: string) => {
    if (supabaseConnected) {
      deleteReviewFromSupabase(reviewId).catch(console.error);
    } else {
      const updated = reviews.filter(r => r.id !== reviewId);
      setReviews(updated);
      saveState('bs_reviews', updated);
    }
    showNotification('Avaliação removida.', 'info');
  }, [reviews, showNotification, supabaseConnected]);

  // ====== BOOKS ======

  const addBook = useCallback((book: Omit<Book, 'id'>) => {
    const newBook: Book = { ...book, id: `book_${Date.now()}` };

    if (supabaseConnected) {
      addBookToSupabase(newBook).catch(console.error);
    } else {
      const updated = [...books, newBook];
      setBooks(updated);
      saveState('bs_books', updated);
    }

    showNotification('Livro adicionado com sucesso! 📚');
  }, [books, showNotification, supabaseConnected]);

  const updateBook = useCallback((bookId: string, data: Partial<Book>) => {
    if (supabaseConnected) {
      updateBookInSupabase(bookId, data).catch(console.error);
    } else {
      const updated = books.map(b => b.id === bookId ? { ...b, ...data } : b);
      setBooks(updated);
      saveState('bs_books', updated);
    }
    showNotification('Livro atualizado!');
  }, [books, showNotification, supabaseConnected]);

  const deleteBook = useCallback((bookId: string) => {
    if (supabaseConnected) {
      deleteBookFromSupabase(bookId).catch(console.error);
    } else {
      const updated = books.filter(b => b.id !== bookId);
      setBooks(updated);
      saveState('bs_books', updated);
    }
    showNotification('Livro removido.', 'info');
  }, [books, showNotification, supabaseConnected]);

  // ====== BUY ======

  const handleBuy = useCallback((book: Book) => {
    if (currentUser) {
      addPurchase(book);
    }
    window.open(book.kiwifyUrl, '_blank');
  }, [currentUser, addPurchase]);

  // ====== SHARE ======

  const shareBook = useCallback((book: Book) => {
    const url = window.location.origin;
    const text = `Confira o e-book "${book.title}" por apenas R$ ${book.price.toFixed(2)}! ${url}`;
    if (navigator.share) {
      navigator.share({ title: book.title, text, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      showNotification('Link copiado para a área de transferência! 📋');
    }
  }, [showNotification]);

  return {
    currentPage, navigateTo,
    selectedBookId, setSelectedBookId,
    books, addBook, updateBook, deleteBook,
    reviews, addReview, deleteReview,
    users,
    currentUser, login, register, logout,
    notification, showNotification,
    handleBuy,
    toggleWishlist, shareBook,
    subscribeNewsletter, newsletterEmails,
    confirmModal, setConfirmModal,
    supabaseConnected,
  };
}
