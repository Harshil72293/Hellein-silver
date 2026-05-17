'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GlassButton } from '@/components/ui/GlassButton';
import { useMousePosition } from '@/hooks/useMousePosition';

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const bottleX = ((mouse.x / (typeof window !== 'undefined' ? window.innerWidth : 1)) - 0.5) * 15;
  const bottleY = ((mouse.y / (typeof window !== 'undefined' ? window.innerHeight : 1)) - 0.5) * 10;

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <motion.div style={{ y: heroY, opacity: heroOpacity }} className="container-main relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          {/* Left - Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-label text-sage mb-6">The Future of Skincare</p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="heading-hero text-dark mb-6"
            >
              The Luxury
              <br />
              <span className="italic">of Beauty.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-body max-w-md mb-10"
            >
              Where molecular science meets luxury aesthetics. HELLEIN SILVER harnesses biotech
              innovation to create skincare that transforms at the cellular level.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4"
            >
              <GlassButton variant="primary" size="lg" href="/shop">
                Explore Collection
              </GlassButton>
              <GlassButton variant="outline" size="lg" href="/ai-diagnostics">
                AI Skin Analysis
              </GlassButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="flex gap-12 mt-16"
            >
              {[
                { value: '97%', label: 'Saw Results' },
                { value: '4.9', label: 'Star Rating' },
                { value: '50K+', label: 'Happy Clients' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-serif font-normal text-dark">{stat.value}</p>
                  <p className="text-xs text-sage/70 mt-1 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Bottle */}
          <div className="order-1 lg:order-2 flex items-center justify-center relative">
            <motion.div
              initial={{ y: 300, opacity: 0, filter: 'blur(10px)', scale: 0.9 }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)', scale: 1 }}
              transition={{ duration: 2.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Ambient glow behind bottle */}
              <div className="absolute inset-0 -m-20">
                <div className="w-full h-full bg-gradient-radial from-sage/10 via-transparent to-transparent rounded-full blur-3xl animate-pulse-glow" />
              </div>

              {/* Main bottle container */}
              <motion.div
                animate={{
                  y: [-10, 10, -10],
                  rotate: [-1, 1, -1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  x: bottleX,
                  y: bottleY,
                }}
                className="relative z-10"
              >
                {/* Bottle visual */}
                <div className="w-48 h-72 sm:w-56 sm:h-80 lg:w-64 lg:h-96 mx-auto relative">
                  {/* Bottle body */}
                  <div className="absolute inset-x-8 bottom-0 top-16 rounded-lg bg-gradient-to-b from-dark/90 via-dark/85 to-dark/95 overflow-hidden">
                    {/* Chrome reflection */}
                    <motion.div
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                    />
                    {/* Label area */}
                    <div className="absolute inset-x-4 top-1/3 bottom-1/3 flex flex-col items-center justify-center">
                      <div className="w-8 h-px bg-sage/40 mb-3" />
                      <p className="text-[8px] tracking-[3px] text-cream/60 uppercase">Hellein</p>
                      <p className="text-[6px] tracking-[4px] text-cream/40 uppercase mt-1">Silver</p>
                      <div className="w-8 h-px bg-sage/40 mt-3" />
                    </div>
                  </div>

                  {/* Bottle cap */}
                  <div className="absolute inset-x-12 top-0 h-20 rounded-t-md bg-gradient-to-b from-chrome via-silver to-chrome overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                  </div>

                  {/* Dropper */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-4 w-1 h-8 bg-gradient-to-b from-silver via-chrome to-silver rounded-full" />

                  {/* Shadow */}
                  <div className="absolute -bottom-8 inset-x-6 h-8 bg-dark/10 rounded-full blur-xl" />
                </div>
              </motion.div>

              {/* Floating particles around bottle */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -20, 0],
                    x: [0, (i % 2 === 0 ? 10 : -10), 0],
                    opacity: [0.2, 0.5, 0.2],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                  className="absolute w-1 h-1 bg-sage/30 rounded-full"
                  style={{
                    top: `${20 + i * 15}%`,
                    left: `${10 + i * 18}%`,
                  }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
