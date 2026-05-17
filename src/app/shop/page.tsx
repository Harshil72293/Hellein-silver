'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { StaggerChildren, staggerItemVariants } from '@/components/animations/StaggerChildren';
import { ProductCard } from '@/components/ui/ProductCard';
import { products, categories } from '@/utils/products';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <div className="pt-32 pb-20">
      <div className="container-main">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-label text-sage mb-4">The Collection</p>
          <h1 className="heading-page text-dark">Shop All Products</h1>
          <p className="text-body max-w-lg mx-auto mt-4">
            Discover our complete range of biotech-powered luxury skincare.
          </p>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={0.2} className="mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-dark text-cream'
                      : 'liquid-glass text-dark/60 hover:text-dark'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-full liquid-glass text-sm text-dark/70 outline-none cursor-pointer bg-transparent border-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </FadeIn>

        {/* Product Grid */}
        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedProducts.map((product) => (
            <motion.div key={product.id} variants={staggerItemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </StaggerChildren>

        {sortedProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-dark/40">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
