'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';
import { GlassCard } from '@/components/ui/GlassCard';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sophia Laurent',
    role: 'Beauty Editor, Vogue',
    text: 'HELLEIN SILVER has completely redefined what luxury skincare means. The Silver Veil Serum transformed my skin in just two weeks.',
    rating: 5,
  },
  {
    name: 'Dr. James Chen',
    role: 'Dermatologist',
    text: 'The molecular technology behind these products is genuinely impressive. I recommend HELLEIN SILVER to my patients with confidence.',
    rating: 5,
  },
  {
    name: 'Isabella Martinez',
    role: 'Model & Influencer',
    text: 'I\'ve tried every luxury brand out there. Nothing compares to the results I\'ve seen with HELLEIN SILVER. My skin has never looked this radiant.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">Testimonials</p>
          <h2 className="heading-section text-dark">
            Trusted by
            <br />
            <span className="italic">Those Who Know</span>
          </h2>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.name} variants={staggerItemVariants}>
              <GlassCard className="p-8 h-full">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-sage" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-dark/70 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="mt-auto">
                  <p className="font-medium text-sm text-dark">{testimonial.name}</p>
                  <p className="text-xs text-sage/70 mt-0.5">{testimonial.role}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
