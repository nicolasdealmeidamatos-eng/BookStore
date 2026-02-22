import { supabase } from './client';
import { Book, Review, User } from '../types';
import { RealtimeChannel } from '@supabase/supabase-js';

// ====== BOOKS ======

export async function fetchBooks(): Promise<Book[]> {
  const { data, error } = await supabase.from('books').select('*').order('title');
  if (error) { console.error('fetchBooks error:', error); return []; }
  return (data || []).map(mapBook);
}

export async function addBookToSupabase(book: Book): Promise<boolean> {
  const { error } = await supabase.from('books').upsert({
    id: book.id,
    title: book.title,
    author: book.author,
    description: book.description,
    price: book.price,
    original_price: book.originalPrice || null,
    cover: book.cover,
    category: book.category,
    rating: book.rating,
    total_reviews: book.totalReviews,
    kiwify_url: book.kiwifyUrl,
    featured: book.featured || false,
    badge: book.badge || null,
  });
  if (error) { console.error('addBook error:', error); return false; }
  return true;
}

export async function updateBookInSupabase(bookId: string, data: Partial<Book>): Promise<boolean> {
  const updateData: Record<string, unknown> = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.author !== undefined) updateData.author = data.author;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.price !== undefined) updateData.price = data.price;
  if (data.originalPrice !== undefined) updateData.original_price = data.originalPrice;
  if (data.cover !== undefined) updateData.cover = data.cover;
  if (data.category !== undefined) updateData.category = data.category;
  if (data.rating !== undefined) updateData.rating = data.rating;
  if (data.totalReviews !== undefined) updateData.total_reviews = data.totalReviews;
  if (data.kiwifyUrl !== undefined) updateData.kiwify_url = data.kiwifyUrl;
  if (data.featured !== undefined) updateData.featured = data.featured;
  if (data.badge !== undefined) updateData.badge = data.badge;

  const { error } = await supabase.from('books').update(updateData).eq('id', bookId);
  if (error) { console.error('updateBook error:', error); return false; }
  return true;
}

export async function deleteBookFromSupabase(bookId: string): Promise<boolean> {
  const { error } = await supabase.from('books').delete().eq('id', bookId);
  if (error) { console.error('deleteBook error:', error); return false; }
  return true;
}

// ====== REVIEWS ======

export async function fetchReviews(): Promise<Review[]> {
  const { data, error } = await supabase.from('reviews').select('*').order('date', { ascending: false });
  if (error) { console.error('fetchReviews error:', error); return []; }
  return (data || []).map(mapReview);
}

export async function addReviewToSupabase(review: Review): Promise<boolean> {
  const { error } = await supabase.from('reviews').upsert({
    id: review.id,
    book_id: review.bookId,
    user_id: review.userId,
    user_name: review.userName,
    rating: review.rating,
    comment: review.comment,
    date: review.date,
  });
  if (error) { console.error('addReview error:', error); return false; }
  return true;
}

export async function deleteReviewFromSupabase(reviewId: string): Promise<boolean> {
  const { error } = await supabase.from('reviews').delete().eq('id', reviewId);
  if (error) { console.error('deleteReview error:', error); return false; }
  return true;
}

// ====== USERS ======

export async function fetchUsers(): Promise<User[]> {
  const { data, error } = await supabase.from('users').select('*');
  if (error) { console.error('fetchUsers error:', error); return []; }
  return (data || []).map(mapUser);
}

export async function saveUserToSupabase(user: User): Promise<boolean> {
  const { error } = await supabase.from('users').upsert({
    id: user.id,
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
    purchases: user.purchases || [],
    wishlist: user.wishlist || [],
    created_at: user.createdAt,
  });
  if (error) { console.error('saveUser error:', error); return false; }
  return true;
}

export async function updateUserInSupabase(userId: string, data: Partial<{ purchases: unknown[]; wishlist: string[] }>): Promise<boolean> {
  const { error } = await supabase.from('users').update(data).eq('id', userId);
  if (error) { console.error('updateUser error:', error); return false; }
  return true;
}

// ====== NEWSLETTER ======

export async function saveNewsletterEmail(email: string): Promise<boolean> {
  const { error } = await supabase.from('newsletter').upsert({
    email,
    date: new Date().toISOString(),
  });
  if (error) { console.error('saveNewsletter error:', error); return false; }
  return true;
}

// ====== REAL-TIME SUBSCRIPTIONS ======

export function subscribeToBooks(callback: (books: Book[]) => void): RealtimeChannel {
  // Fetch initial data
  fetchBooks().then(callback);

  return supabase
    .channel('books-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'books' }, () => {
      fetchBooks().then(callback);
    })
    .subscribe();
}

export function subscribeToReviews(callback: (reviews: Review[]) => void): RealtimeChannel {
  fetchReviews().then(callback);

  return supabase
    .channel('reviews-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'reviews' }, () => {
      fetchReviews().then(callback);
    })
    .subscribe();
}

export function subscribeToUsers(callback: (users: User[]) => void): RealtimeChannel {
  fetchUsers().then(callback);

  return supabase
    .channel('users-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, () => {
      fetchUsers().then(callback);
    })
    .subscribe();
}

// ====== SEED INITIAL DATA ======

export async function seedInitialData(books: Book[], reviews: Review[], adminUser: User): Promise<void> {
  // Check if books exist
  const { data: existingBooks } = await supabase.from('books').select('id').limit(1);
  
  if (!existingBooks || existingBooks.length === 0) {
    console.log('🌱 Seeding initial data to Supabase...');
    
    // Seed books
    for (const book of books) {
      await addBookToSupabase(book);
    }
    
    // Seed reviews
    for (const review of reviews) {
      await addReviewToSupabase(review);
    }
    
    // Seed admin user
    await saveUserToSupabase(adminUser);
    
    console.log('✅ Supabase seeded with initial data');
  } else {
    // Ensure admin exists
    const { data: existingAdmin } = await supabase.from('users').select('id').eq('email', adminUser.email).limit(1);
    if (!existingAdmin || existingAdmin.length === 0) {
      await saveUserToSupabase(adminUser);
    }
  }
}

// ====== CHECK CONNECTION ======

export async function checkConnection(): Promise<boolean> {
  try {
    const { error } = await supabase.from('books').select('id').limit(1);
    return !error;
  } catch {
    return false;
  }
}

// ====== MAPPERS (snake_case → camelCase) ======

function mapBook(row: Record<string, unknown>): Book {
  return {
    id: row.id as string,
    title: row.title as string,
    author: row.author as string,
    description: row.description as string,
    price: row.price as number,
    originalPrice: row.original_price as number | undefined,
    cover: row.cover as string,
    category: row.category as string,
    rating: row.rating as number,
    totalReviews: (row.total_reviews as number) || 0,
    kiwifyUrl: (row.kiwify_url as string) || 'https://kiwify.com.br',
    featured: (row.featured as boolean) || false,
    badge: row.badge as string | undefined,
  };
}

function mapReview(row: Record<string, unknown>): Review {
  return {
    id: row.id as string,
    bookId: row.book_id as string,
    userId: row.user_id as string,
    userName: row.user_name as string,
    rating: row.rating as number,
    comment: row.comment as string,
    date: row.date as string,
  };
}

function mapUser(row: Record<string, unknown>): User {
  return {
    id: row.id as string,
    name: row.name as string,
    email: row.email as string,
    password: row.password as string,
    role: row.role as 'client' | 'admin',
    purchases: (row.purchases as User['purchases']) || [],
    wishlist: (row.wishlist as string[]) || [],
    createdAt: (row.created_at as string) || '',
  };
}
