
import React, { Suspense, lazy, useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import HostBookings from "./pages/HostBookings";


// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Detail = lazy(() => import('./pages/Detail'));
const Booking = lazy(() => import('./pages/Booking'));
const Compare = lazy(() => import('./pages/Compare'));
const Tracking = lazy(() => import('./pages/Tracking'));
const Planner = lazy(() => import('./pages/Planner'));
const HostDashboard = lazy(() => import('./pages/HostDashboard'));
const Login = lazy(() => import('./pages/Login'));

const AppContent: React.FC<{ isDark: boolean; toggleTheme: () => void }> = ({ isDark, toggleTheme }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  const routes = (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activity/:id" element={<Detail />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/host" element={<HostDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/host/bookings" element={<HostBookings />} />

      </Routes>
    </Suspense>
  );

  // If login page, we don't use the main Layout (no navbar/footer)
  if (isLoginPage) return <div className="min-h-screen transition-colors">{routes}</div>;

  return (
    <Layout isDark={isDark} toggleTheme={toggleTheme}>
      {routes}
    </Layout>
  );
};

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('roamio_theme');
    return saved === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('roamio_theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <HashRouter>
      <AppContent isDark={isDark} toggleTheme={toggleTheme} />
    </HashRouter>
  );
};

export default App;