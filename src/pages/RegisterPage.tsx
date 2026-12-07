import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserPlus, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ApiError } from '../services/apiClient';
import { PasswordInput } from '../components/common/PasswordInput';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const redirect = searchParams.get('redirect') || '';

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 12) {
      setError('Password must be at least 12 characters long');
      return;
    }

    setLoading(true);

    try {
      await register({
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        password,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate(redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login');
      }, 1500);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.messages.join('. '));
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Registration failed. Please review your details.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F6F0]">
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
            Create a Customer Account
          </h2>
          <p className="mt-2 text-sm text-[#6B5E51]">
            Order verified agricultural ingredients, request bulk quotes, and track deliveries
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">{error}</div>
          </div>
        )}

        {success && (
          <div className="rounded-lg bg-green-50 border border-green-200 p-4 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <div className="text-sm text-green-800">
              Account created successfully! Redirecting to login...
            </div>
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-[#2C190F] mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#D9CABE] text-[#2C190F] focus:outline-none focus:ring-2 focus:ring-[#496845] bg-[#FCFBF8]"
              placeholder="e.g. Aadhya Kannan"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2C190F] mb-1">
              Mobile Number (10 to 15 digits)
            </label>
            <input
              type="tel"
              required
              pattern="^\+?[0-9]{10,15}$"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#D9CABE] text-[#2C190F] focus:outline-none focus:ring-2 focus:ring-[#496845] bg-[#FCFBF8]"
              placeholder="e.g. 9876543210"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2C190F] mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#D9CABE] text-[#2C190F] focus:outline-none focus:ring-2 focus:ring-[#496845] bg-[#FCFBF8]"
              placeholder="customer@company.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2C190F] mb-1">
              Password (min. 12 characters)
            </label>
            <PasswordInput
              required
              minLength={12}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 12 secure characters"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2C190F] mb-1">
              Confirm Password
            </label>
            <PasswordInput
              required
              minLength={12}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || success}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#496845] hover:bg-[#3C5638] focus:outline-none focus:ring-2 focus:ring-[#496845] transition-colors disabled:opacity-60"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Register Account
                </>
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-[#D9CABE]/40">
          <p className="text-sm text-[#6B5E51]">
            Already have an account?{' '}
            <Link
              to={redirect ? `/login?redirect=${encodeURIComponent(redirect)}` : '/login'}
              className="font-semibold text-[#496845] hover:text-[#3C5638] transition-colors"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

