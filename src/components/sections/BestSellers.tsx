'use client';

import { FadeIn } from '@/components/animations/FadeIn';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';
import { ProductCard } from '@/components/ui/ProductCard';
import { products } from '@/utils/products';
import { GlassButton } from '@/components/ui/GlassButton';
import { motion } from 'framer-motion';

export function BestSellers() {
  const bestSellers = products.filter(p => p.badge === 'Bestseller' || p.rating >= 4.9).slice(0, 4);

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container-main">
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">Curated for You</p>
          <h2 className="heading-section text-dark">Best Sellers</h2>
          <p className="text-body max-w-lg mx-auto mt-4">
            Our most celebrated formulations, trusted by thousands worldwide.
          </p>
        </FadeIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <motion.div key={product.id} variants={staggerItemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.4} className="text-center mt-12">
          <GlassButton variant="outline" size="md" href="/shop">
            View All Products
          </GlassButton>
        </FadeIn>
      </div>
    </section>
  );
}
