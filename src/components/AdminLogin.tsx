import React, { useState } from 'react';
import { Shield, Lock, User, Sparkles, ArrowLeft, Eye, EyeOff } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBackToStore: () => void;
}

export default function AdminLogin({ onLoginSuccess, onBackToStore }: AdminLoginProps) {
  const [email, setEmail] = useState('admin@immortal.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Realistic simulation of secure login validation
    setTimeout(() => {
      if (email.trim().toLowerCase() === 'admin@immortal.com' && password === 'admin123') {
        onLoginSuccess();
      } else {
        setError('Invalid admin credentials. Please use admin@immortal.com and admin123.');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-6 left-6">
        <button
          onClick={onBackToStore}
          className="inline-flex items-center gap-2 text-xs font-black text-gray-400 hover:text-white transition-colors bg-neutral-900/80 border border-neutral-800 px-4 py-2.5 rounded-xl backdrop-blur-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Store
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex flex-col items-center">
          {/* Logo element */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 mb-2">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-black tracking-tighter text-white">
              IMMORTAL
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] font-extrabold text-blue-500 leading-none mt-1">
              SYSTEM PORTAL
            </span>
          </div>
          <h2 className="text-center text-xl font-black text-white tracking-tight">
            Sign in to Administration
          </h2>
          <p className="mt-1 text-center text-xs text-neutral-500 max-w-sm">
            Access secure controls to manage live products, inventory, customer orders, and store parameters.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        <div className="bg-neutral-900/90 border border-neutral-800 py-8 px-4 shadow-2xl rounded-3xl sm:px-10 backdrop-blur-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Error alerts */}
            {error && (
              <div className="p-3.5 bg-red-950/50 border border-red-900/40 text-red-400 rounded-2xl text-xs flex items-start gap-2.5">
                <span className="text-base leading-none">⚠️</span>
                <span className="font-semibold">{error}</span>
              </div>
            )}

            {/* Email input */}
            <div>
              <label htmlFor="email" className="block text-xs font-black text-neutral-400 uppercase tracking-wider">
                Admin Email
              </label>
              <div className="mt-2 relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-600">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium"
                  placeholder="admin@immortal.com"
                />
              </div>
            </div>

            {/* Passcode input */}
            <div>
              <label htmlFor="passcode" className="block text-xs font-black text-neutral-400 uppercase tracking-wider">
                Passcode
              </label>
              <div className="mt-2 relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-600">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="passcode"
                  name="passcode"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-10 pr-12 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-500 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Demo Notice */}
            <div className="p-3 bg-blue-950/30 border border-blue-900/30 rounded-2xl text-[11px] text-blue-400 leading-relaxed font-medium">
              <span className="font-bold flex items-center gap-1 mb-0.5">
                <Sparkles className="w-3.5 h-3.5" /> Portal Credentials
              </span>
              Use the loaded demo parameters above to sign in. These credentials represent the primary admin access token.
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl text-xs font-black uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-50"
              >
                {loading ? 'Authenticating Terminal...' : 'Unlock Dashboard'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
