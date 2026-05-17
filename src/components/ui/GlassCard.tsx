'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  variant?: 'default' | 'strong' | 'dark';
}

export function GlassCard({
  children,
  className = '',
  hover = true,
  glow = false,
  variant = 'default',
}: GlassCardProps) {
  const glassClass = {
    default: 'liquid-glass',
    strong: 'liquid-glass-strong',
    dark: 'liquid-glass-dark',
  };

  return (
    <motion.div
      className={`${glassClass[variant]} rounded-2xl overflow-hidden ${glow ? 'glow-border' : ''} ${className}`}
      whileHover={hover ? {
        y: -4,
        transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
      } : undefined}
    >
      {children}
    </motion.div>
  );
}
