'use client';

import { ReactNode } from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { AIChatbot } from '@/components/ui/AIChatbot';
import { CinematicBackground } from '@/components/sections/CinematicBackground';
import { useLenis } from '@/hooks/useLenis';

export function ClientLayout({ children }: { children: ReactNode }) {
  useLenis();

  return (
    <div className="grain-overlay">
      <CinematicBackground />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <CartDrawer />
      <AIChatbot />
    </div>
  );
}
