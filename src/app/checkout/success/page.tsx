'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';

export default function CheckoutSuccessPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen flex items-center">
      <div className="container-main">
        <FadeIn>
          <GlassCard variant="strong" className="max-w-lg mx-auto p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-20 h-20 rounded-full bg-sage/10 flex items-center justify-center mx-auto mb-6"
            >
              <svg className="w-10 h-10 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>

            <h1 className="heading-section text-dark mb-3">Order Confirmed</h1>
            <p className="text-body mb-2">Thank you for your purchase.</p>
            <p className="text-sm text-dark/40 mb-8">
              You&apos;ll receive an order confirmation email shortly with tracking details.
            </p>

            <div className="space-y-3">
              <GlassButton variant="primary" size="lg" href="/shop" className="w-full">
                Continue Shopping
              </GlassButton>
              <GlassButton variant="outline" size="md" href="/account" className="w-full">
                View Orders
              </GlassButton>
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}
