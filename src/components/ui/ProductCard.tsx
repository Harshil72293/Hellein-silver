'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Product } from '@/utils/products';
import { useCartStore } from '@/store/cartStore';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    openCart();
  };

  return (
    <motion.div
      className="group"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="liquid-glass rounded-2xl overflow-hidden relative">
          {/* Product Image */}
          <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-b from-chrome to-silver/30">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-48 rounded-full bg-gradient-to-b from-sage/20 to-transparent blur-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-32 mx-auto bg-gradient-to-b from-dark/10 to-dark/5 rounded-lg relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </div>
                </div>
              </div>
            </div>
            {/* Reflection sweep on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-4 left-4 px-3 py-1.5 text-label bg-dark/80 text-cream rounded-full backdrop-blur-sm text-[10px]">
                {product.badge}
              </div>
            )}

            {/* Quick Add */}
            <motion.button
              onClick={handleAddToCart}
              className="absolute bottom-4 left-4 right-4 py-3 bg-dark/90 backdrop-blur-sm text-cream text-xs tracking-widest uppercase rounded-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 cursor-pointer"
            >
              Add to Bag
            </motion.button>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <p className="text-label text-sage mb-1.5">{product.tagline}</p>
            <h3 className="heading-card text-dark mb-2">{product.name}</h3>
            <div className="flex items-center gap-3">
              <span className="text-lg font-medium text-dark">${product.price}</span>
              {product.comparePrice && (
                <span className="text-sm text-sage line-through">${product.comparePrice}</span>
              )}
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-sage' : 'text-silver'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-sage/70">({product.reviewCount})</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
