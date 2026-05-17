'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';

const tiers = [
  {
    name: 'Silver',
    price: 'Free',
    period: '',
    features: [
      'Access to all products',
      'Standard shipping',
      'Basic AI skin analysis',
      'Newsletter updates',
    ],
    cta: 'Get Started',
    featured: false,
  },
  {
    name: 'Privé',
    price: '$29',
    period: '/month',
    features: [
      'Everything in Silver',
      '25% member discount',
      'Free express shipping',
      'Advanced AI diagnostics',
      'Early access to new launches',
      'Complimentary samples',
      'Exclusive member events',
    ],
    cta: 'Join Privé',
    featured: true,
  },
  {
    name: 'Platinum',
    price: '$79',
    period: '/month',
    features: [
      'Everything in Privé',
      '35% member discount',
      'Dedicated skin advisor',
      'Custom formulation access',
      'Quarterly luxury gift box',
      'Priority customer support',
      'Annual skin consultation',
      'Complimentary full-size products',
    ],
    cta: 'Join Platinum',
    featured: false,
  },
];

export default function MembershipPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container-main">
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">Membership</p>
          <h1 className="heading-page text-dark mb-6">
            HELLEIN SILVER
            <br />
            <span className="italic">Privé Club</span>
          </h1>
          <p className="text-body max-w-xl mx-auto">
            Join an exclusive circle of skincare connoisseurs and unlock premium benefits, personalized service, and member-only access.
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              >
                <GlassCard
                  variant={tier.featured ? 'strong' : 'default'}
                  className={`p-8 h-full flex flex-col ${tier.featured ? 'ring-1 ring-sage/20' : ''}`}
                  glow={tier.featured}
                >
                  {tier.featured && (
                    <div className="text-center mb-4">
                      <span className="px-3 py-1 rounded-full bg-sage/10 text-sage text-[10px] tracking-widest uppercase">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-serif text-dark mb-2">{tier.name}</h3>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-serif text-dark">{tier.price}</span>
                      {tier.period && <span className="text-sm text-dark/40">{tier.period}</span>}
                    </div>
                  </div>

                  <div className="flex-1 space-y-3 mb-8">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded-full bg-sage/10 flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-2.5 h-2.5 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm text-dark/60">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <GlassButton
                    variant={tier.featured ? 'primary' : 'outline'}
                    size="md"
                    className="w-full"
                  >
                    {tier.cta}
                  </GlassButton>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        {/* FAQ */}
        <FadeIn delay={0.4} className="max-w-2xl mx-auto mt-24">
          <h2 className="heading-section text-dark text-center mb-10">
            Frequently Asked
            <span className="italic"> Questions</span>
          </h2>
          {[
            { q: 'Can I cancel my membership anytime?', a: 'Yes, you can cancel your membership at any time from your account dashboard. Your benefits will remain active until the end of your billing period.' },
            { q: 'What happens to my discount if I cancel?', a: 'Your member discount will no longer apply after your membership ends. Any existing orders placed during your membership will retain their discounted pricing.' },
            { q: 'Can I upgrade my membership?', a: 'Absolutely! You can upgrade from Silver to Privé or Platinum at any time. The price difference will be prorated for the remaining billing period.' },
          ].map((faq, i) => (
            <GlassCard key={i} className="p-6 mb-3">
              <h3 className="font-medium text-dark mb-2">{faq.q}</h3>
              <p className="text-sm text-dark/50 leading-relaxed">{faq.a}</p>
            </GlassCard>
          ))}
        </FadeIn>
      </div>
    </div>
  );
}
