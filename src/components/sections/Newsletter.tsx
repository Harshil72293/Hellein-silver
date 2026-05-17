'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <FadeIn>
          <GlassCard variant="strong" className="max-w-2xl mx-auto p-12 text-center">
            <p className="text-label text-sage mb-4">Stay Connected</p>
            <h2 className="heading-section text-dark mb-4">
              Join the
              <span className="italic"> Future</span>
            </h2>
            <p className="text-body max-w-md mx-auto mb-8">
              Be the first to discover new innovations, exclusive offers, and skincare intelligence.
            </p>

            {submitted ? (
              <div className="py-4">
                <p className="text-sage font-medium">Welcome to the future of beauty.</p>
                <p className="text-sm text-dark/40 mt-2">Check your inbox for a confirmation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3.5 rounded-full bg-white/50 border border-dark/5 text-sm outline-none focus:border-sage/30 transition-colors placeholder:text-dark/30"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-dark text-cream text-xs tracking-widest uppercase rounded-full hover:bg-dark/90 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </GlassCard>
        </FadeIn>
      </div>
    </section>
  );
}
