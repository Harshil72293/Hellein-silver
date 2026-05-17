'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';
import { motion } from 'framer-motion';

const results = [
  {
    duration: '2 Weeks',
    metric: 'Hydration',
    improvement: '+340%',
    description: 'Deep cellular hydration measured via corneometer analysis',
  },
  {
    duration: '4 Weeks',
    metric: 'Fine Lines',
    improvement: '-67%',
    description: 'Visible reduction in periorbital wrinkle depth',
  },
  {
    duration: '8 Weeks',
    metric: 'Elasticity',
    improvement: '+89%',
    description: 'Improved skin firmness and bounce-back response',
  },
  {
    duration: '12 Weeks',
    metric: 'Radiance',
    improvement: '+156%',
    description: 'Clinically measured luminosity and even tone',
  },
];

export function BeforeAfter() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">Clinical Results</p>
          <h2 className="heading-section text-dark">
            Science-Backed
            <br />
            <span className="italic">Transformation</span>
          </h2>
          <p className="text-body max-w-lg mx-auto mt-4">
            Results from our double-blind clinical study with 500+ participants.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {results.map((result) => (
            <motion.div key={result.metric} variants={staggerItemVariants}>
              <GlassCard className="p-6 text-center h-full">
                <p className="text-label text-sage/60 mb-3 text-[10px]">{result.duration}</p>
                <p className="text-3xl font-serif text-dark mb-1">{result.improvement}</p>
                <p className="font-medium text-sm text-dark mb-2">{result.metric}</p>
                <p className="text-xs text-dark/40 leading-relaxed">{result.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
