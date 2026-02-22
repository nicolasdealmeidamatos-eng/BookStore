import { useStore } from './store/useStore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Notification } from './components/Notification';
import { ConfirmModal } from './components/ConfirmModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AdminPage } from './pages/AdminPage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  const store = useStore();
  const {
    currentPage, navigateTo, selectedBookId,
    books, reviews, users, currentUser,
    login, register, logout,
    addBook, updateBook, deleteBook,
    addReview, deleteReview,
    handleBuy, notification,
    toggleWishlist, shareBook,
    subscribeNewsletter,
    confirmModal, setConfirmModal,
    supabaseConnected,
  } = store;

  const selectedBook = books.find(b => b.id === selectedBookId);
  const wishlist = currentUser?.wishlist || [];

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            books={books}
            navigateTo={navigateTo}
            onBuy={handleBuy}
            onToggleWishlist={toggleWishlist}
            onShare={shareBook}
            wishlist={wishlist}
          />
        );
      case 'catalog':
        return (
          <CatalogPage
            books={books}
            navigateTo={navigateTo}
            onBuy={handleBuy}
            onToggleWishlist={toggleWishlist}
            onShare={shareBook}
            wishlist={wishlist}
          />
        );
      case 'book-detail':
        return (
          <BookDetailPage
            book={selectedBook}
            reviews={reviews}
            currentUser={currentUser}
            navigateTo={navigateTo}
            onBuy={handleBuy}
            addReview={addReview}
            onToggleWishlist={toggleWishlist}
            onShare={shareBook}
            isInWishlist={selectedBook ? wishlist.includes(selectedBook.id) : false}
          />
        );
      case 'login':
        return <LoginPage navigateTo={navigateTo} login={login} register={register} />;
      case 'profile':
        return currentUser ? (
          <ProfilePage currentUser={currentUser} books={books} navigateTo={navigateTo} />
        ) : (
          <LoginPage navigateTo={navigateTo} login={login} register={register} />
        );
      case 'reviews':
        return <ReviewsPage reviews={reviews} books={books} navigateTo={navigateTo} />;
      case 'wishlist':
        return currentUser ? (
          <WishlistPage
            books={books}
            wishlist={wishlist}
            navigateTo={navigateTo}
            onBuy={handleBuy}
            onToggleWishlist={toggleWishlist}
          />
        ) : (
          <LoginPage navigateTo={navigateTo} login={login} register={register} />
        );
      case 'about':
        return <AboutPage navigateTo={navigateTo} />;
      case 'faq':
        return <FaqPage navigateTo={navigateTo} />;
      case 'privacy':
        return <PrivacyPage navigateTo={navigateTo} />;
      case 'terms':
        return <TermsPage navigateTo={navigateTo} />;
      case 'admin':
        return currentUser?.role === 'admin' ? (
          <AdminPage
            books={books}
            reviews={reviews}
            users={users}
            addBook={addBook}
            updateBook={updateBook}
            deleteBook={deleteBook}
            deleteReview={deleteReview}
            supabaseConnected={supabaseConnected}
          />
        ) : (
          <NotFoundPage navigateTo={navigateTo} />
        );
      case 'not-found':
        return <NotFoundPage navigateTo={navigateTo} />;
      default:
        return <NotFoundPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-900">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => store.showNotification('', 'success')}
        />
      )}

      {confirmModal && (
        <ConfirmModal
          message={confirmModal.message}
          onConfirm={confirmModal.onConfirm}
          onCancel={() => setConfirmModal(null)}
        />
      )}

      <Header
        currentUser={currentUser}
        currentPage={currentPage}
        navigateTo={navigateTo}
        logout={logout}
        supabaseConnected={supabaseConnected}
      />
      <main id="main-content" className="flex-1" role="main">
        <div className="page-transition">
          {renderPage()}
        </div>
      </main>
      <Footer navigateTo={navigateTo} onSubscribeNewsletter={subscribeNewsletter} />
    </div>
  );
}
