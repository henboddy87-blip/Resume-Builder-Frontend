import React, { useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../api/authApi';
import { User, Shield, AlertTriangle, Key, LogOut, Camera, Upload } from 'lucide-react';

export default function ProfilePage() {
  const { user, logout, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [uploading, setUploading] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user.provider !== 'local') return;
    setStatus('loading');
    try {
      await authApi.changePassword({ old_password: oldPassword, new_password: newPassword });
      setStatus('success');
      setMessage('Password changed successfully');
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      setStatus('error');
      setMessage(err.response?.data?.detail || 'Failed to change password');
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await authApi.deleteAccount();
        logout();
        navigate('/');
      } catch (err) {
        console.error('Failed to delete account', err);
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await authApi.uploadAvatar(file);
      await checkAuthStatus(); // Refresh user data to get new avatar URL
    } catch (err) {
      console.error('Failed to upload avatar', err);
      alert('Failed to upload avatar. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-indigo-500/30 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6 lg:p-8 space-y-8 animate-fade-in relative z-10">
        
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex justify-between items-end border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-3xl font-display font-bold text-white">Profile Settings</h1>
            <p className="text-slate-400 mt-1">Manage your account settings and preferences.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h2 className="text-lg font-medium text-white flex items-center gap-2">
              <User size={20} className="text-indigo-400" />
              Personal Info
            </h2>
            <p className="text-sm text-slate-400 mt-1">Your basic account information and linked identities.</p>
          </div>
          <div className="md:col-span-2 bg-slate-900/50 border border-slate-800 shadow-xl rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-6 mb-8">
              <div className="relative group">
                <div className="h-20 w-20 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-2xl overflow-hidden shadow-inner ring-4 ring-slate-900">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    user.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  title="Upload avatar"
                >
                  <Camera size={24} />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleAvatarUpload}
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{user.full_name || user.username || 'Anonymous User'}</h3>
                <p className="text-slate-400">{user.role.toUpperCase()} • {user.status}</p>
                {uploading && <p className="text-indigo-400 text-xs mt-1 animate-pulse">Uploading image...</p>}
              </div>
            </div>
        
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-500">Username</label>
                <div className="mt-1 text-slate-300 font-medium">{user.username || 'Not set'}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500">Email Address</label>
                <div className="mt-1 text-slate-300 font-medium flex items-center gap-2">
                  {user.email}
                  {user.is_verified === 1 && (
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
                      Verified
                    </span>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500">Sign In Method</label>
                <div className="mt-1 text-slate-300 font-medium capitalize flex items-center gap-2">
                  {user.provider}
                  {user.google_id && <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded">Google Linked</span>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500">Account ID</label>
                <div className="mt-1 text-slate-400 font-mono text-sm">{user.id}</div>
              </div>
            </div>
          </div>
        </div>

        {user.provider === 'local' && (
          <>
            <div className="py-2 border-t border-slate-800" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <h2 className="text-lg font-medium text-white flex items-center gap-2">
                  <Key size={20} className="text-indigo-400" />
                  Security
                </h2>
                <p className="text-sm text-slate-400 mt-1">Update your password to keep your account secure.</p>
              </div>
              <div className="md:col-span-2 bg-slate-900/50 border border-slate-800 shadow-xl rounded-2xl p-6 backdrop-blur-sm">
                <form onSubmit={handleChangePassword} className="space-y-4">
                  {status === 'success' && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm p-4 rounded-lg flex items-center gap-2">
                      <Shield size={16} />
                      {message}
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-4 rounded-lg flex items-center gap-2">
                      <AlertTriangle size={16} />
                      {message}
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="block w-full bg-slate-950/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">New Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="block w-full bg-slate-950/50 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                    />
                  </div>
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex justify-center py-2.5 px-4 border border-transparent shadow-lg shadow-indigo-600/20 text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-900 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:transform-none"
                    >
                      {status === 'loading' ? 'Saving...' : 'Change Password'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}

        <div className="py-2 border-t border-slate-800" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          <div className="md:col-span-1">
            <h2 className="text-lg font-medium text-red-500 flex items-center gap-2">
              <AlertTriangle size={20} />
              Danger Zone
            </h2>
            <p className="text-sm text-slate-400 mt-1">Permanently delete your account and all associated data.</p>
          </div>
          <div className="md:col-span-2 bg-red-500/5 border border-red-500/20 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-red-400 font-medium">Delete Account</h3>
                <p className="text-sm text-red-400/80 mt-1">Once you delete your account, there is no going back. Please be certain.</p>
              </div>
              <button
                onClick={handleDeleteAccount}
                className="inline-flex items-center justify-center py-2.5 px-4 border border-red-500/30 shadow-sm text-sm font-medium rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500/20 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-slate-900 transition-colors shrink-0"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
