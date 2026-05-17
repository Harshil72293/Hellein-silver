'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { GlassButton } from '@/components/ui/GlassButton';
import { motion } from 'framer-motion';

export function PriveClub() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark" />

      {/* Ambient effects */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage/10 rounded-full blur-3xl"
      />

      <div className="container-main relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-label text-sage/80 mb-4">Exclusive Access</p>
            <h2 className="heading-section text-cream mb-6">
              HELLEIN SILVER
              <br />
              <span className="italic text-sage-light">Privé Club</span>
            </h2>
            <p className="text-cream/40 max-w-lg mx-auto mb-10 leading-relaxed">
              Join an exclusive circle of skincare connoisseurs. Members receive early access
              to new launches, personalized AI consultations, and complimentary luxury samples.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
              {[
                { value: '25%', label: 'Member Discount' },
                { value: 'VIP', label: 'Early Access' },
                { value: 'Free', label: 'AI Consultations' },
              ].map((perk) => (
                <div key={perk.label} className="liquid-glass-dark rounded-2xl p-6">
                  <p className="text-2xl font-serif text-cream mb-1">{perk.value}</p>
                  <p className="text-xs text-cream/40 tracking-wider">{perk.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <GlassButton variant="primary" size="lg" href="/membership" className="bg-sage hover:bg-sage/90 text-cream">
              Become a Member
            </GlassButton>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
