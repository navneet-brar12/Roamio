import { Activity, Booking, BookingStatus } from '../types';

const BASE_URL = 'http://localhost:5000/api';

/* ---------------- AUTH HEADER ---------------- */

const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const userStr = localStorage.getItem('roamio_user');
  if (userStr) {
    try {
      const { token } = JSON.parse(userStr);
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    } catch {
      console.warn('Invalid user in localStorage');
    }
  }

  return headers;
};

/* ---------------- ACTIVITIES ---------------- */

export const getActivities = async (): Promise<Activity[]> => {
  const res = await fetch(`${BASE_URL}/activities`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error('Failed to fetch activities');
  }

  const json = await res.json();
  return json.data; // ✅ FIX: extract real array
};

export const getActivityById = async (id: string): Promise<Activity> => {
  const res = await fetch(`${BASE_URL}/activities/${id}`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error('Activity not found');
  }

  const json = await res.json();
  return json.data; // ✅ FIX
};

export const addActivity = async (
  activity: Partial<Activity>
): Promise<Activity> => {
  const res = await fetch(`${BASE_URL}/activities`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(activity),
  });

  if (!res.ok) {
    throw new Error('Failed to add activity');
  }

  const json = await res.json();
  return json.data; // ✅ FIX
};

/* ---------------- BOOKINGS ---------------- */

export const createBooking = async (
  booking: Omit<Booking, 'id' | 'status'>
): Promise<Booking> => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(booking),
  });

  if (!res.ok) {
    throw new Error('Failed to create booking');
  }

  const json = await res.json();
  return json.data; // ✅ FIX
};

export const getBookings = async (): Promise<Booking[]> => {
  const res = await fetch(`${BASE_URL}/bookings`, {
    headers: getHeaders(),
  });

  if (!res.ok) {
    throw new Error('Failed to fetch bookings');
  }

  const json = await res.json();
  return json.data; // ✅ FIX
};

export const updateBookingStatus = async (
  id: string,
  status: BookingStatus
): Promise<void> => {
  const res = await fetch(`${BASE_URL}/bookings/${id}`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });

  if (!res.ok) {
    throw new Error('Failed to update booking status');
  }
};

/* ---------------- AUTH ---------------- */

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
    throw new Error('Invalid credentials');
  }

  return res.json();
};
