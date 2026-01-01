import { Activity, Booking } from '../types';

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/* =========================================================
   AUTH HEADER
   ========================================================= */

const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const stored = localStorage.getItem('roamio_user');

  if (stored) {
    try {
      const { token } = JSON.parse(stored);
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch {
      console.warn('Invalid token in storage');
    }
  }

  return headers;
};

/* =========================================================
   ACTIVITIES (PUBLIC)
   ========================================================= */

export const getActivities = async (): Promise<Activity[]> => {
  const res = await fetch(`${BASE_URL}/activities`, {
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error('Failed to fetch activities');

  const json = await res.json();
  return json.data;
};

export const getActivityById = async (id: string): Promise<Activity> => {
  const res = await fetch(`${BASE_URL}/activities/${id}`, {
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error('Activity not found');

  const json = await res.json();
  return json.data;
};

/* =========================================================
   ACTIVITIES (HOST)
   ========================================================= */

export const getMyActivities = async (): Promise<Activity[]> => {
  const res = await fetch(`${BASE_URL}/activities/my`, {
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error('Failed to fetch host activities');

  const json = await res.json();
  return json.data;
};

export const addActivity = async (
  activity: Partial<Activity>
): Promise<Activity> => {
  const res = await fetch(`${BASE_URL}/activities`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(activity),
  });

  if (!res.ok) throw new Error('Failed to add activity');

  const json = await res.json();
  return json.data;
};

export const updateActivity = async (
  id: string,
  activity: Partial<Activity>
): Promise<Activity> => {
  const res = await fetch(`${BASE_URL}/activities/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(activity),
  });

  if (!res.ok) throw new Error('Failed to update activity');

  const json = await res.json();
  return json.data;
};

export const deleteActivity = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE_URL}/activities/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error('Failed to delete activity');
};

/* =========================================================
   BOOKINGS
   ========================================================= */

export const createBooking = async (data: {
  activityId: string;
  date: string;
  guests: number;
}): Promise<Booking> => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error('Failed to create booking');

  const json = await res.json();
  return json.data;
};

export const getBookings = async (): Promise<Booking[]> => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    headers: getHeaders(),
  });

  if (!res.ok) throw new Error('Failed to fetch bookings');

  const json = await res.json();
  return json.data;
};

/**
 * Get bookings for logged-in host
 */
export const getHostBookings = async () => {
  const res = await fetch(`${BASE_URL}/bookings/host`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Failed to fetch host bookings');
  }

  const json = await res.json();
  return json.data;
};


export const updateBookingStatus = async (
  bookingId: string,
  status: 'CONFIRMED' | 'CANCELLED'
): Promise<Booking> => {
  const res = await fetch(`${BASE_URL}/bookings/${bookingId}`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });

  if (!res.ok) throw new Error('Failed to update booking status');

  const json = await res.json();
  return json.data;
};

/* =========================================================
   AUTH (LOGIN + SIGNUP)
   ========================================================= */

export const loginUser = async (credentials: {
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Invalid credentials');
  }

  return res.json();
};

export const signupUser = async (data: {
  email: string;
  password: string;
}) => {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || 'Signup failed');
  }

  return res.json();
};
