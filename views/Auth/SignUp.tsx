
import React, { useState } from 'react';
import { useApp } from '../../state/store';
import { useNavigate, Link } from 'react-router-dom';
import { APP_NAME } from '../../constants';

const SignUp: React.FC = () => {
  const { register } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const user = register(email, password);
    if (user) {
      navigate('/');
    } else {
      setError('An account with this email already exists.');
    }
  };

  return (
    <div className="w-full max-w-md p-8 glass rounded-3xl shadow-2xl space-y-8">
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white text-3xl mb-4 shadow-lg shadow-blue-200">
          <i className="fas fa-user-plus"></i>
        </div>
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">{APP_NAME}</h1>
        <p className="text-slate-500 mt-2 font-medium">Create your account and start earning</p>
      </div>
      
      {error && (
        <div className="p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-100 flex items-center">
          <i className="fas fa-exclamation-circle mr-3"></i>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
              placeholder="name@example.com"
              required
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
          <div className="relative">
            <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
              placeholder="••••••••"
              required
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
          <div className="relative">
            <i className="fas fa-shield-alt absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-100 bg-slate-50/50 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
              placeholder="••••••••"
              required
            />
          </div>
        </div>
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-100 active:scale-[0.98]"
          >
            Create Account
          </button>
        </div>
      </form>

      <div className="text-center">
        <p className="text-slate-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
