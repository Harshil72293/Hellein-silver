'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';
import { GlassButton } from '@/components/ui/GlassButton';

const researchAreas = [
  {
    title: 'Nano-Delivery Systems',
    description: 'Our proprietary nanoparticle technology enables ingredients to penetrate 10 layers deeper than conventional formulations.',
    stat: '10x',
    statLabel: 'Deeper Penetration',
  },
  {
    title: 'Bio-Adaptive Formulas',
    description: 'Smart release mechanisms that respond to skin pH, temperature, and hydration levels in real-time.',
    stat: '24/7',
    statLabel: 'Adaptive Response',
  },
  {
    title: 'Circadian Skincare',
    description: 'Formulations designed to work with your body\'s natural rhythms, maximizing repair during sleep cycles.',
    stat: '3x',
    statLabel: 'Night Repair Rate',
  },
  {
    title: 'Microbiome Balance',
    description: 'Prebiotic and postbiotic complexes that nurture beneficial skin flora for a resilient barrier.',
    stat: '89%',
    statLabel: 'Barrier Improvement',
  },
];

const labStats = [
  { value: '7+', label: 'Years Research' },
  { value: '50+', label: 'Scientists' },
  { value: '200+', label: 'Clinical Trials' },
  { value: '15', label: 'Patents Filed' },
];

const ingredientSpotlights = [
  {
    name: 'Silver Nanoparticles',
    formula: 'Ag NPs',
    description: 'Antimicrobial defense without disrupting beneficial microbiome. Particle size optimized at 20nm for maximum efficacy.',
    purity: '99.99%',
  },
  {
    name: 'Hyaluronic Acid 4D',
    formula: 'HA-4D',
    description: 'Four molecular weights work across all skin layers — from surface hydration to deep dermal plumping.',
    purity: '98.5%',
  },
  {
    name: 'Peptide Matrix VII',
    formula: 'PM-VII',
    description: 'Seventh-generation peptide complex that signals fibroblasts to increase collagen and elastin synthesis.',
    purity: '99.2%',
  },
];

export default function SciencePage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-main">
        {/* Hero */}
        <FadeIn className="text-center mb-20">
          <p className="text-label text-sage mb-4">The Laboratory</p>
          <h1 className="heading-page text-dark mb-6">
            Science That
            <br />
            <span className="italic">Transforms</span>
          </h1>
          <p className="text-body max-w-2xl mx-auto">
            At HELLEIN SILVER, every product begins in our molecular research laboratory. We engineer skincare
            at the atomic level, combining biotechnology with luxury aesthetics.
          </p>
        </FadeIn>

        {/* Lab Stats */}
        <FadeIn delay={0.2} className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {labStats.map((stat) => (
              <GlassCard key={stat.label} className="p-6 text-center">
                <p className="text-3xl font-serif text-dark mb-1">{stat.value}</p>
                <p className="text-xs text-sage/70 tracking-wider uppercase">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </FadeIn>

        {/* Molecule Visualization */}
        <div className="mb-24">
          <FadeIn className="text-center mb-12">
            <p className="text-label text-sage mb-4">Molecular Architecture</p>
            <h2 className="heading-section text-dark">
              Built at the
              <span className="italic"> Atomic Level</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <GlassCard variant="strong" className="p-12 relative overflow-hidden">
              <div className="flex items-center justify-center min-h-[300px] relative">
                {/* Molecule animation */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                  className="relative w-64 h-64"
                >
                  {/* Orbital rings */}
                  {[0, 60, 120].map((angle) => (
                    <div
                      key={angle}
                      className="absolute inset-0 border border-sage/10 rounded-full"
                      style={{ transform: `rotate(${angle}deg) scaleY(0.4)` }}
                    />
                  ))}
                </motion.div>

                {/* Center element */}
                <div className="absolute flex flex-col items-center gap-2">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center border border-sage/15">
                    <span className="text-sage text-xl font-serif">Ag</span>
                  </div>
                  <p className="text-xs text-dark/40 tracking-wider">Silver Complex</p>
                </div>

                {/* Floating electrons */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      x: [0, Math.cos(i * 60 * Math.PI / 180) * 100, 0],
                      y: [0, Math.sin(i * 60 * Math.PI / 180) * 50, 0],
                    }}
                    transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-2 h-2 bg-sage/30 rounded-full"
                    style={{ top: '50%', left: '50%' }}
                  />
                ))}
              </div>

              {/* Scan lines */}
              <div className="absolute inset-0 opacity-3 pointer-events-none">
                {[...Array(30)].map((_, i) => (
                  <div key={i} className="h-px bg-sage/5" style={{ marginTop: `${i * 14}px` }} />
                ))}
              </div>
            </GlassCard>
          </FadeIn>
        </div>

        {/* Research Areas */}
        <div className="mb-24">
          <FadeIn className="text-center mb-12">
            <p className="text-label text-sage mb-4">Research & Innovation</p>
            <h2 className="heading-section text-dark">
              Breakthrough
              <span className="italic"> Technology</span>
            </h2>
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {researchAreas.map((area) => (
              <motion.div key={area.title} variants={staggerItemVariants}>
                <GlassCard className="p-8 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="heading-card text-dark">{area.title}</h3>
                    <div className="text-right shrink-0 ml-4">
                      <p className="text-2xl font-serif text-sage">{area.stat}</p>
                      <p className="text-[10px] text-sage/60 tracking-wider uppercase">{area.statLabel}</p>
                    </div>
                  </div>
                  <p className="text-sm text-dark/50 leading-relaxed">{area.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>

        {/* Ingredient Spotlights */}
        <div className="mb-24">
          <FadeIn className="text-center mb-12">
            <p className="text-label text-sage mb-4">Key Compounds</p>
            <h2 className="heading-section text-dark">
              Ingredient
              <span className="italic"> Spotlight</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ingredientSpotlights.map((item, i) => (
              <FadeIn key={item.name} delay={i * 0.15}>
                <GlassCard className="p-8 h-full relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-4xl font-serif text-sage/8">
                    {item.formula}
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center mb-4">
                      <span className="text-sm font-serif text-sage">{item.formula}</span>
                    </div>
                    <h3 className="heading-card text-dark mb-2">{item.name}</h3>
                    <p className="text-sm text-dark/50 leading-relaxed mb-4">{item.description}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] tracking-wider uppercase text-sage/60">Purity</span>
                      <span className="text-sm font-medium text-sage">{item.purity}</span>
                    </div>
                  </div>
                </GlassCard>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeIn className="text-center">
          <GlassCard variant="strong" className="p-12 max-w-2xl mx-auto">
            <h2 className="heading-section text-dark mb-4">
              Experience the
              <span className="italic"> Science</span>
            </h2>
            <p className="text-body max-w-md mx-auto mb-8">
              Discover how our molecular innovations can transform your skin.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <GlassButton variant="primary" size="lg" href="/shop">
                Shop Now
              </GlassButton>
              <GlassButton variant="outline" size="lg" href="/ai-diagnostics">
                AI Skin Analysis
              </GlassButton>
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}
