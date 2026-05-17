'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { motion } from 'framer-motion';

export function AIDiagnosticsPreview() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <FadeIn>
              <p className="text-label text-sage mb-4">AI-Powered</p>
              <h2 className="heading-section text-dark mb-6">
                Your Personal
                <br />
                <span className="italic">Skin Scientist</span>
              </h2>
              <p className="text-body max-w-md mb-8">
                Our AI analyzes your unique skin profile to create personalized routines
                backed by molecular science. Get custom recommendations in seconds.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-3 mb-8">
                {[
                  'Deep skin type analysis',
                  'Personalized morning & night routines',
                  'Ingredient compatibility mapping',
                  'Progress tracking over time',
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-sage" />
                    </div>
                    <span className="text-sm text-dark/70">{feature}</span>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <GlassButton variant="primary" size="lg" href="/ai-diagnostics">
                Start AI Analysis
              </GlassButton>
            </FadeIn>
          </div>

          {/* Right - AI Panel Preview */}
          <FadeIn direction="right">
            <GlassCard variant="strong" className="p-8 relative overflow-hidden">
              {/* Scan lines effect */}
              <div className="absolute inset-0 opacity-5">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="h-px bg-sage" style={{ marginTop: `${i * 20}px` }} />
                ))}
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-sage animate-pulse" />
                  <span className="text-label text-sage text-[10px]">AI Diagnostics Active</span>
                </div>

                {/* Mock skin analysis */}
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-dark/50">Hydration Level</span>
                      <span className="text-xs font-medium text-sage">87%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-dark/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '87%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-sage/50 to-sage rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-dark/50">Elasticity Score</span>
                      <span className="text-xs font-medium text-sage">92%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-dark/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '92%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-sage/50 to-sage rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-dark/50">Barrier Strength</span>
                      <span className="text-xs font-medium text-sage">78%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-dark/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '78%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-sage/50 to-sage rounded-full"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-dark/5">
                    <p className="text-xs text-dark/40 mb-3">Recommended Focus Areas</p>
                    <div className="flex flex-wrap gap-2">
                      {['Barrier Repair', 'Deep Hydration', 'UV Protection'].map((tag) => (
                        <span key={tag} className="px-3 py-1.5 text-[10px] tracking-wider uppercase bg-sage/8 text-sage rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
