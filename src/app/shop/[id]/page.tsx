'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { GlassButton } from '@/components/ui/GlassButton';
import { useCartStore } from '@/store/cartStore';
import { getProductBySlug, products } from '@/utils/products';
import { ProductCard } from '@/components/ui/ProductCard';
import Link from 'next/link';

export default function ProductPage() {
  const params = useParams();
  const slug = params.id as string;
  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'benefits' | 'how-to'>('ingredients');
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center container-main">
        <h1 className="heading-page text-dark mb-4">Product Not Found</h1>
        <p className="text-body mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
        <GlassButton variant="primary" href="/shop">Back to Shop</GlassButton>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
      });
    }
    openCart();
  };

  const relatedProducts = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <div className="pt-32 pb-20">
      <div className="container-main">
        {/* Breadcrumb */}
        <FadeIn>
          <nav className="flex items-center gap-2 text-sm text-dark/40 mb-10">
            <Link href="/" className="hover:text-dark transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-dark transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-dark/70">{product.name}</span>
          </nav>
        </FadeIn>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Gallery */}
          <FadeIn direction="left">
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden liquid-glass relative group">
                <div className="absolute inset-0 bg-gradient-to-b from-chrome/50 to-silver/30 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                  >
                    <div className="w-40 h-60 bg-gradient-to-b from-dark/10 to-dark/5 rounded-lg relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                      <div className="absolute inset-x-6 top-1/3 bottom-1/3 flex flex-col items-center justify-center">
                        <div className="w-6 h-px bg-sage/40 mb-2" />
                        <p className="text-[6px] tracking-[2px] text-dark/40 uppercase">Hellein Silver</p>
                        <div className="w-6 h-px bg-sage/40 mt-2" />
                      </div>
                    </div>
                    {/* Floating reflection */}
                    <div className="absolute -inset-8 bg-gradient-radial from-sage/5 to-transparent rounded-full" />
                  </motion.div>
                </div>
                {product.badge && (
                  <div className="absolute top-6 left-6 px-3 py-1.5 text-label bg-dark/80 text-cream rounded-full text-[10px]">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden liquid-glass cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-full h-full bg-gradient-to-b from-chrome/30 to-silver/20 flex items-center justify-center">
                      <div className="w-8 h-12 bg-gradient-to-b from-dark/8 to-dark/3 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right - Info */}
          <div>
            <FadeIn>
              <p className="text-label text-sage mb-3">{product.tagline}</p>
              <h1 className="heading-page text-dark mb-4">{product.name}</h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-medium text-dark">${product.price}</span>
                {product.comparePrice && (
                  <span className="text-lg text-sage line-through">${product.comparePrice}</span>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-sage' : 'text-silver'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-dark/50">{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              <p className="text-body mb-8">{product.description}</p>

              {/* Skin Types */}
              <div className="mb-8">
                <p className="text-label text-dark/40 mb-3">Ideal For</p>
                <div className="flex flex-wrap gap-2">
                  {product.skinType.map((type) => (
                    <span key={type} className="px-3 py-1.5 text-xs tracking-wider bg-sage/8 text-sage rounded-full">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-3 liquid-glass rounded-full px-2 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark/5 transition-colors cursor-pointer text-sm"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark/5 transition-colors cursor-pointer text-sm"
                  >
                    +
                  </button>
                </div>
                <div className="flex-1">
                  <GlassButton variant="primary" size="lg" onClick={handleAddToCart} className="w-full">
                    Add to Bag — ${product.price * quantity}
                  </GlassButton>
                </div>
              </div>

              <p className="text-xs text-dark/30 mb-10">Free shipping on orders over $150</p>
            </FadeIn>

            {/* Tabs */}
            <FadeIn delay={0.3}>
              <div className="border-t border-dark/5 pt-8">
                <div className="flex gap-6 mb-6">
                  {(['ingredients', 'benefits', 'how-to'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-sm tracking-wider uppercase pb-2 border-b-2 transition-colors cursor-pointer ${
                        activeTab === tab
                          ? 'border-sage text-dark'
                          : 'border-transparent text-dark/40 hover:text-dark/60'
                      }`}
                    >
                      {tab === 'how-to' ? 'How to Use' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {activeTab === 'ingredients' && (
                  <div className="space-y-2">
                    {product.ingredients.map((ing) => (
                      <div key={ing} className="flex items-center gap-3 py-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-sage/40" />
                        <span className="text-sm text-dark/70">{ing}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'benefits' && (
                  <div className="space-y-2">
                    {product.benefits.map((ben) => (
                      <div key={ben} className="flex items-center gap-3 py-2">
                        <div className="w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center">
                          <svg className="w-3 h-3 text-sage" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-sm text-dark/70">{ben}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'how-to' && (
                  <div className="space-y-4">
                    <p className="text-sm text-dark/60 leading-relaxed">
                      Apply 2-3 drops to cleansed skin morning and evening. Gently press into skin using upward motions. Follow with moisturizer and SPF during the day.
                    </p>
                    <p className="text-sm text-dark/60 leading-relaxed">
                      For best results, use consistently for 4-8 weeks. Can be layered with other HELLEIN SILVER products.
                    </p>
                  </div>
                )}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <FadeIn className="text-center mb-12">
              <h2 className="heading-section text-dark">You May Also Like</h2>
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <FadeIn key={p.id}>
                  <ProductCard product={p} />
                </FadeIn>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
