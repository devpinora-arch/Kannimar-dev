import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, CheckCircle2, AlertCircle, ArrowLeft, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthService } from '../services/authService';
import { ApiError } from '../services/apiClient';
import { PasswordInput } from '../components/common/PasswordInput';

interface ChangePasswordPageProps {
  isAdminView?: boolean;
}

export const ChangePasswordPage: React.FC<ChangePasswordPageProps> = ({ isAdminView = false }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validations
    if (newPassword.length < 12) {
      setError('New password must be at least 12 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation password do not match');
      return;
    }

    if (newPassword === currentPassword) {
      setError('New password cannot be identical to the current password');
      return;
    }

    setLoading(true);

    try {
      const res = await AuthService.changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });

      setSuccessMessage(
        res.message || 'Password changed successfully. Please sign in with your new password.',
      );
      // Revoke and clear local session state
      await logout();
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setError(err.messages.join('. '));
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to change password. Please check your current password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`py-10 px-4 sm:px-6 lg:px-8 ${isAdminView ? '' : 'min-h-[75vh] bg-[#F8F6F0] flex items-center justify-center'}`}>
      <div className="max-w-md w-full mx-auto bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-[#D9CABE]/60 space-y-6">
        <div>
          <Link
            to={isAdminView ? '/admin' : '/orders'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B5E51] hover:text-[#496845] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isAdminView ? 'Back to Admin Dashboard' : 'Back to Order History'}
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#496845]/10 text-[#496845] flex items-center justify-center">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-[#2C190F]">
                Change Password
              </h1>
              <p className="text-xs text-[#6B5E51]">
                {user ? `Update credentials for ${user.email}` : 'Update your account password'}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div className="text-sm text-red-800">{error}</div>
          </div>
        )}

        {successMessage ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-emerald-900">Success!</h3>
                <p className="text-xs text-emerald-800 mt-1">{successMessage}</p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate(isAdminView ? '/login?redirect=/admin' : '/login')}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#496845] text-white text-sm font-semibold hover:bg-[#3C5638] transition-colors shadow-xs"
              >
                <LogIn className="w-4 h-4" />
                Sign In With New Password
              </button>
            </div>
          </div>
        ) : (
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="current-password"
                className="block text-xs font-semibold text-[#2C190F] mb-1.5 uppercase tracking-wider"
              >
                Current Password <span className="text-red-500">*</span>
              </label>
              <PasswordInput
                id="current-password"
                name="currentPassword"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                autoComplete="current-password"
              />
            </div>

            <div>
              <label
                htmlFor="new-password"
                className="block text-xs font-semibold text-[#2C190F] mb-1.5 uppercase tracking-wider"
              >
                New Password (min 12 characters) <span className="text-red-500">*</span>
              </label>
              <PasswordInput
                id="new-password"
                name="newPassword"
                required
                minLength={12}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 12 secure characters"
                autoComplete="new-password"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-password"
                className="block text-xs font-semibold text-[#2C190F] mb-1.5 uppercase tracking-wider"
              >
                Confirm New Password <span className="text-red-500">*</span>
              </label>
              <PasswordInput
                id="confirm-password"
                name="confirmPassword"
                required
                minLength={12}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                autoComplete="new-password"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#496845] hover:bg-[#3C5638] focus:outline-none focus:ring-2 focus:ring-[#496845] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    Update Password
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

