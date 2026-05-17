'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/GlassButton';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/" className="text-label tracking-[3px] text-dark text-sm">HELLEIN SILVER</Link>
          <h1 className="heading-section text-dark mt-6 mb-2">Reset Password</h1>
          <p className="text-body">Enter your email to receive a reset link.</p>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-xl font-medium text-dark mb-2">Check Your Email</h2>
            <p className="text-sm text-dark/50 mb-6">
              If an account exists with that email, we&apos;ve sent password reset instructions.
            </p>
            <GlassButton variant="outline" href="/auth/login">Back to Sign In</GlassButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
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

            <GlassButton variant="primary" size="lg" type="submit" className="w-full">
              Send Reset Link
            </GlassButton>

            <p className="text-center text-sm text-dark/40">
              Remember your password?{' '}
              <Link href="/auth/login" className="text-sage hover:text-sage-dark transition-colors font-medium">
                Sign in
              </Link>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
