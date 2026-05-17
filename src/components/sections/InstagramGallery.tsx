'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { motion } from 'framer-motion';

export function InstagramGallery() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <FadeIn className="text-center mb-12">
          <p className="text-label text-sage mb-4">@helleinsilver</p>
          <h2 className="heading-section text-dark">
            Follow the
            <span className="italic"> Movement</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  i % 4 === 0 ? 'from-sage/20 to-silver/30' :
                  i % 4 === 1 ? 'from-chrome to-cream' :
                  i % 4 === 2 ? 'from-silver/40 to-sage/10' :
                  'from-dark/5 to-chrome'
                }`} />
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-colors duration-500 flex items-center justify-center">
                  <span className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-xs tracking-widest uppercase">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
