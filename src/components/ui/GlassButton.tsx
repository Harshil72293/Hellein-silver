'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  href,
  type = 'button',
  disabled = false,
}: GlassButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-500 rounded-full cursor-pointer relative overflow-hidden';

  const variants = {
    primary: 'bg-dark text-cream hover:bg-dark/90 shadow-lg shadow-dark/10',
    secondary: 'liquid-glass text-dark hover:bg-white/60',
    dark: 'liquid-glass-dark text-cream hover:bg-dark/80',
    outline: 'bg-transparent border border-dark/20 text-dark hover:bg-dark/5',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-xs tracking-widest uppercase',
    md: 'px-8 py-3.5 text-sm tracking-wider uppercase',
    lg: 'px-10 py-4 text-sm tracking-widest uppercase',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const Comp = href ? 'a' : 'button';

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <Comp
        href={href}
        onClick={onClick}
        type={href ? undefined : type}
        disabled={disabled}
        className={classes}
      >
        <span className="relative z-10">{children}</span>
      </Comp>
    </motion.div>
  );
}
