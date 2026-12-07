import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../services/apiClient';
import { PasswordInput } from '../components/common/PasswordInput';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const redirect = searchParams.get('redirect') || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await login({ email, password });
      if (user.role === 'ADMIN') {
        navigate(redirect && redirect.startsWith('/admin') ? redirect : '/admin');
      } else {
        navigate(redirect || '/');
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.messages.join('. '));
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F6F0]">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-[#D9CABE]/50">
        <div className="text-center">
          <Link to="/" className="inline-block mb-4 focus:outline-hidden">
            <img
              src="/logo.jpg"
              alt="Kannimar Agro Processing"
              className="h-12 w-auto object-contain mx-auto"
            />
          </Link>
          <h2 className="text-2xl font-serif font-bold text-[#2C190F]">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-[#6B5E51]">
            Access your shopping cart, order tracking, or admin workspace
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">{error}</div>
          </div>
        )}

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email-address"
              className="block text-sm font-semibold text-[#2C190F] mb-1.5"
            >
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#D9CABE] text-[#2C190F] placeholder-[#8A7E72] focus:outline-none focus:ring-2 focus:ring-[#496845] focus:border-transparent transition-all bg-[#FCFBF8]"
              placeholder="customer@kannimar.com or admin@kannimar.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-[#2C190F] mb-1.5"
            >
              Password
            </label>
            <PasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="py-3"
              placeholder="••••••••••••"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#496845] hover:bg-[#3C5638] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#496845] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Sign In
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-[#D9CABE]/40">
          <p className="text-sm text-[#6B5E51]">
            Don't have an account yet?{' '}
            <Link
              to={redirect ? `/register?redirect=${encodeURIComponent(redirect)}` : '/register'}
              className="font-semibold text-[#496845] hover:text-[#3C5638] transition-colors"
            >
              Create Customer Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

