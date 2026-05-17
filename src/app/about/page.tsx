'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';

const values = [
  {
    title: 'Science First',
    description: 'Every product is born from rigorous molecular research and clinical validation.',
  },
  {
    title: 'Luxury Without Compromise',
    description: 'Premium ingredients, elegant formulations, and an experience that delights every sense.',
  },
  {
    title: 'Sustainable Innovation',
    description: 'Advanced biotechnology that delivers results while respecting our planet.',
  },
  {
    title: 'Personalized Care',
    description: 'AI-driven diagnostics that understand your unique skin at the molecular level.',
  },
];

const team = [
  { name: 'Dr. Elena Vasquez', role: 'Founder & Chief Scientist', bio: 'PhD in Molecular Biology from MIT' },
  { name: 'James Park', role: 'Creative Director', bio: 'Former Design Lead at Apple' },
  { name: 'Dr. Sarah Chen', role: 'Head of AI', bio: 'Stanford AI Lab, skin intelligence pioneer' },
  { name: 'Marcus Laurent', role: 'Chief Product Officer', bio: '15 years in luxury beauty innovation' },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-main">
        {/* Hero */}
        <FadeIn className="text-center mb-24">
          <p className="text-label text-sage mb-4">Our Story</p>
          <h1 className="heading-page text-dark mb-6">
            Where Science
            <br />
            <span className="italic">Meets Beauty</span>
          </h1>
          <p className="text-body max-w-2xl mx-auto">
            HELLEIN SILVER was born from a singular vision: to create skincare that operates at the molecular level,
            combining the precision of biotechnology with the elegance of luxury aesthetics.
          </p>
        </FadeIn>

        {/* Mission */}
        <FadeIn className="mb-24">
          <GlassCard variant="strong" className="p-12 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-label text-sage mb-4">Our Mission</p>
                <h2 className="heading-section text-dark mb-4">
                  Redefining
                  <span className="italic"> Skincare</span>
                </h2>
                <p className="text-body">
                  We believe skincare should be a science, not a guessing game. Our laboratory develops
                  formulations at the atomic level, using nano-technology and AI to create products that
                  truly transform skin from within.
                </p>
              </div>
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-sage/10 via-chrome to-silver/20 flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="w-32 h-32 border border-sage/15 rounded-full"
                />
                <div className="absolute w-8 h-8 rounded-full bg-sage/20" />
              </div>
            </div>
          </GlassCard>
        </FadeIn>

        {/* Values */}
        <div className="mb-24">
          <FadeIn className="text-center mb-12">
            <p className="text-label text-sage mb-4">Our Values</p>
            <h2 className="heading-section text-dark">
              What We
              <span className="italic"> Stand For</span>
            </h2>
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value) => (
              <motion.div key={value.title} variants={staggerItemVariants}>
                <GlassCard className="p-8 h-full">
                  <h3 className="heading-card text-dark mb-3">{value.title}</h3>
                  <p className="text-sm text-dark/50 leading-relaxed">{value.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>

        {/* Team */}
        <div className="mb-24">
          <FadeIn className="text-center mb-12">
            <p className="text-label text-sage mb-4">The Team</p>
            <h2 className="heading-section text-dark">
              Led by
              <span className="italic"> Visionaries</span>
            </h2>
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <motion.div key={member.name} variants={staggerItemVariants}>
                <GlassCard className="p-6 text-center h-full">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sage/15 to-chrome mx-auto mb-4 flex items-center justify-center">
                    <span className="text-lg font-serif text-sage">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-medium text-dark mb-1">{member.name}</h3>
                  <p className="text-xs text-sage tracking-wider uppercase mb-2">{member.role}</p>
                  <p className="text-xs text-dark/40">{member.bio}</p>
                </GlassCard>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>

        {/* CTA */}
        <FadeIn className="text-center">
          <h2 className="heading-section text-dark mb-6">
            Ready to
            <span className="italic"> Transform?</span>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <GlassButton variant="primary" size="lg" href="/shop">
              Explore Products
            </GlassButton>
            <GlassButton variant="outline" size="lg" href="/ai-diagnostics">
              Try AI Analysis
            </GlassButton>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
