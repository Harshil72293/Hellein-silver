'use client';

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassCard } from '@/components/ui/GlassCard';

const ingredients = [
  {
    name: 'Nano-Silver Complex',
    origin: 'Biotech Lab',
    benefit: 'Antimicrobial defense & cellular repair at molecular scale',
    concentration: '2.5%',
  },
  {
    name: 'Hyaluronic Acid 4D',
    origin: 'Bio-Fermented',
    benefit: 'Multi-weight hydration across all skin layers',
    concentration: '4%',
  },
  {
    name: 'Peptide Matrix VII',
    origin: 'Synthetic Biology',
    benefit: 'Stimulates collagen synthesis and elastin production',
    concentration: '3%',
  },
  {
    name: 'Bio-Retinal Complex',
    origin: 'Encapsulated',
    benefit: 'Time-release renewal without irritation',
    concentration: '0.5%',
  },
  {
    name: 'Centella Stem Cells',
    origin: 'Plant-Derived',
    benefit: 'Barrier repair and anti-inflammatory protection',
    concentration: '5%',
  },
  {
    name: 'Marine Collagen',
    origin: 'Sustainably Sourced',
    benefit: 'Deep structural support and elasticity restoration',
    concentration: '3.5%',
  },
];

export function Ingredients() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sage/3 via-transparent to-sage/3" />

      <div className="container-main relative z-10">
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">Biotech Ingredients</p>
          <h2 className="heading-section text-dark">
            Engineered for
            <br />
            <span className="italic">Transformation</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ingredients.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.1}>
              <GlassCard className="p-6 h-full">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-dark">{item.name}</h3>
                    <p className="text-xs text-sage/70 mt-1">{item.origin}</p>
                  </div>
                  <span className="text-label text-sage bg-sage/8 px-2.5 py-1 rounded-full text-[10px]">
                    {item.concentration}
                  </span>
                </div>
                <p className="text-sm text-dark/50 leading-relaxed">{item.benefit}</p>
                <div className="mt-4 h-1 rounded-full bg-sage/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${60 + i * 7}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-sage/30 to-sage/60 rounded-full"
                  />
                </div>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
