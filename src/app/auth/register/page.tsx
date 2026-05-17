'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/GlassButton';
import Link from 'next/link';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'register', name, email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Registration failed');
      } else {
        setSuccess(true);
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
          <h2 className="text-4xl font-serif text-cream mb-4">Join the Future</h2>
          <p className="text-cream/40 max-w-sm mx-auto">
            Create your account to unlock personalized AI diagnostics, exclusive offers, and the HELLEIN SILVER Privé experience.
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
            <h1 className="heading-section text-dark mt-6 mb-2">Create Account</h1>
            <p className="text-body">Join the future of beauty</p>
          </div>

          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-medium text-dark mb-2">Account Created</h2>
              <p className="text-sm text-dark/50 mb-6">Check your email to verify your account.</p>
              <GlassButton variant="primary" href="/auth/login">Sign In</GlassButton>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-600 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="text-label text-dark/40 block mb-2">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-5 py-3.5 rounded-xl liquid-glass text-sm outline-none focus:ring-1 focus:ring-sage/30 transition-all placeholder:text-dark/25"
                    required
                  />
                </div>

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
                  <label className="text-label text-dark/40 block mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-5 py-3.5 rounded-xl liquid-glass text-sm outline-none focus:ring-1 focus:ring-sage/30 transition-all placeholder:text-dark/25"
                    required
                    minLength={8}
                  />
                </div>

                <GlassButton variant="primary" size="lg" type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </GlassButton>
              </form>

              <p className="text-center text-sm text-dark/40 mt-8">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-sage hover:text-sage-dark transition-colors font-medium">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
