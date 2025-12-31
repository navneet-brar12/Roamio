
export type Category = 'Adventure' | 'Culture' | 'Food' | 'Nature' | 'Workshops' | 'Nightlife';

export interface Activity {
  id: string;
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

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export enum BookingStatus {
  BOOKED = 'Booked',
  CONFIRMED = 'Confirmed',
  UPCOMING = 'Upcoming',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface Booking {
  id: string;
  activityId: string;
  activityTitle: string;
  date: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  userEmail: string;
}

// export interface ItineraryDay {
//   day: number;
//   title: string;
//   activities: {
//     time: string;
//     activity: string;
//     description: string;
//   }[];
// }

export interface ComparisonStore {
  items: Activity[];
}

// Global declaration for the platform's AI selection tools
// declare global {
//   // Define AIStudio interface separately to resolve type conflicts in the global Window declaration
//   interface AIStudio {
//     hasSelectedApiKey: () => Promise<boolean>;
//     openSelectKey: () => Promise<void>;
//   }

//   interface Window {
//     aistudio?: AIStudio;
//   }
// }
