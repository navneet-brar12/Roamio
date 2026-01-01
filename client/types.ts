/* =========================================================
   CATEGORIES
   ========================================================= */

export type Category =
  | 'Adventure'
  | 'Culture'
  | 'Food'
  | 'Nature'
  | 'Workshops'
  | 'Nightlife';

/* =========================================================
   ACTIVITY
   ========================================================= */

export interface Activity {
  _id: string;
  // id?: string; 
  title: string;
  description: string;
  location: string;
  price: number;
  rating: number;
  reviewsCount: number;
  category: Category;
  duration: string;
  groupSize: string;
  cancellationPolicy: string;
  host: {
    name: string;
    avatar: string;
    description: string;
  };
  images: string[];
}

/* =========================================================
   REVIEW
   ========================================================= */

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

/* =========================================================
   BOOKING (REAL BACKEND MODEL)
   ========================================================= */

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface Booking {
  _id: string;

  activity: {
    title: string;
    location: string;
    price?: number;
    images?: string[];
  };

  date: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;

  createdAt: string;
}

/* =========================================================
   COMPARISON
   ========================================================= */

export interface ComparisonStore {
  items: Activity[];
}
