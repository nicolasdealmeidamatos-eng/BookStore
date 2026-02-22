export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  originalPrice?: number;
  cover: string;
  category: string;
  rating: number;
  totalReviews: number;
  kiwifyUrl: string;
  featured?: boolean;
  badge?: string;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'client' | 'admin';
  avatar?: string;
  purchases: Purchase[];
  wishlist: string[];
  createdAt: string;
}

export interface Purchase {
  id: string;
  bookId: string;
  bookTitle: string;
  price: number;
  date: string;
  status: 'pending' | 'completed' | 'refunded';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export type Page = 
  | 'home' | 'catalog' | 'book-detail' | 'login' | 'register' 
  | 'profile' | 'admin' | 'reviews' | 'wishlist' | 'about'
  | 'faq' | 'privacy' | 'terms' | 'not-found';
