
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Mail, Lock, ArrowRight, Github, Chrome, Eye, EyeOff, Shield } from 'lucide-react';
import { loginUser } from '../services/apiService';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await loginUser({ email, password });
      // data expects { token, user }
      localStorage.setItem('roamio_user', JSON.stringify(data));

      if (data.user.role === 'HOST') {
        navigate('/host');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row dark:bg-slate-950 transition-colors duration-300">
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 items-center justify-center p-12 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
          alt="Travel Adventure" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 max-w-lg text-center">
          <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <Compass className="w-6 h-6 text-teal-400" />
            <span className="text-xl font-bold text-white tracking-tight uppercase">Roamio</span>
          </div>
          <h1 className="text-5xl font-black text-white mb-6 leading-tight">Your Journey Starts Here.</h1>
          <p className="text-lg text-slate-300 font-medium">Join thousands of travelers discovering authentic local experiences across the globe.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-white dark:bg-slate-900 lg:rounded-l-[48px] z-10 lg:-ml-12 shadow-2xl transition-colors">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-10">Access your curated travel adventures.</p>

          {error && <div className="p-4 mb-6 bg-red-50 text-red-600 rounded-2xl text-sm font-bold">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  placeholder="name@company.com"
                  className="w-full pl-14 pr-5 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none font-bold text-slate-900 dark:text-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••"
                  className="w-full pl-14 pr-14 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none font-bold text-slate-900 dark:text-white"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-teal-600 text-white font-black text-lg rounded-[24px] hover:bg-teal-700 transition-all shadow-xl shadow-teal-900/20 disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Sign Up')}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium">
            {isLogin ? "Don't have an account?" : "Already have an account?"} {' '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-teal-600 font-black">
              {isLogin ? 'Join Roamio' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
