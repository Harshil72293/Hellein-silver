'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/GlassButton';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Login failed');
      } else {
        window.location.href = '/account';
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = '/api/auth?provider=google';
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-dark items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/95 to-sage-dark/30" />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute w-96 h-96 bg-sage/10 rounded-full blur-3xl"
        />
        <div className="relative z-10 text-center px-12">
          <h2 className="text-4xl font-serif text-cream mb-4">Welcome Back</h2>
          <p className="text-cream/40 max-w-sm mx-auto">
            Sign in to access your personalized skincare dashboard, saved routines, and exclusive member benefits.
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-10">
            <Link href="/" className="text-label tracking-[3px] text-dark text-sm">HELLEIN SILVER</Link>
            <h1 className="heading-section text-dark mt-6 mb-2">Sign In</h1>
            <p className="text-body">Access your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-label text-dark/40 block mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-5 py-3.5 rounded-xl liquid-glass text-sm outline-none focus:ring-1 focus:ring-sage/30 transition-all placeholder:text-dark/25"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-label text-dark/40">Password</label>
                <Link href="/auth/forgot-password" className="text-xs text-sage hover:text-sage-dark transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-5 py-3.5 rounded-xl liquid-glass text-sm outline-none focus:ring-1 focus:ring-sage/30 transition-all placeholder:text-dark/25"
                required
              />
            </div>

            <GlassButton variant="primary" size="lg" type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </GlassButton>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-dark/5" />
            <span className="text-xs text-dark/30 uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-dark/5" />
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-3.5 rounded-xl liquid-glass text-sm font-medium text-dark flex items-center justify-center gap-3 hover:bg-white/60 transition-colors cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-sm text-dark/40 mt-8">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-sage hover:text-sage-dark transition-colors font-medium">
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
