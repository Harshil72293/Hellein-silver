'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';

const scienceFeatures = [
  {
    title: 'Nano-Silver Technology',
    description: 'Particles 1000x smaller than a human cell penetrate deep into the skin matrix for targeted delivery.',
    icon: '◇',
  },
  {
    title: 'Bio-Adaptive AI',
    description: 'Smart formulations that read your skin\'s needs and adapt their release patterns in real-time.',
    icon: '⬡',
  },
  {
    title: 'Molecular Fusion',
    description: 'Proprietary bonding technology ensures ingredients work synergistically at the cellular level.',
    icon: '◈',
  },
];

export function MolecularScience() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sage/3 to-transparent" />

      <div className="container-main relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <FadeIn direction="left">
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Molecule visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  className="w-72 h-72 relative"
                >
                  {/* Orbital rings */}
                  <div className="absolute inset-0 border border-sage/10 rounded-full" />
                  <div className="absolute inset-8 border border-sage/15 rounded-full rotate-45" />
                  <div className="absolute inset-16 border border-sage/20 rounded-full rotate-90" />

                  {/* Orbital dots */}
                  {[0, 90, 180, 270].map((deg, i) => (
                    <motion.div
                      key={deg}
                      className="absolute w-2.5 h-2.5 bg-sage/40 rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${deg}deg) translateX(${140 - i * 15}px) translateY(-50%)`,
                      }}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                    />
                  ))}
                </motion.div>

                {/* Center nucleus */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sage/30 to-sage/10 flex items-center justify-center backdrop-blur-sm border border-sage/20">
                    <div className="w-6 h-6 rounded-full bg-sage/40" />
                  </div>
                </div>
              </div>

              {/* Ambient glow */}
              <div className="absolute inset-0 bg-gradient-radial from-sage/5 to-transparent" />
            </div>
          </FadeIn>

          {/* Right - Content */}
          <div>
            <FadeIn>
              <p className="text-label text-sage mb-4">The Science</p>
              <h2 className="heading-section text-dark mb-6">
                Molecular Innovation,
                <br />
                <span className="italic">Visible Results.</span>
              </h2>
              <p className="text-body max-w-md mb-10">
                Every HELLEIN SILVER product is engineered at the molecular level, combining breakthrough
                biotech with luxury aesthetics for transformative skincare.
              </p>
            </FadeIn>

            <div className="space-y-4">
              {scienceFeatures.map((feature, i) => (
                <FadeIn key={feature.title} delay={i * 0.15}>
                  <GlassCard className="p-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center shrink-0 text-sage">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-medium text-dark mb-1">{feature.title}</h3>
                        <p className="text-sm text-dark/50 leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.5} className="mt-8">
              <GlassButton variant="outline" size="md" href="/science">
                Explore Our Science
              </GlassButton>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
