'use client';

import { Hero } from '@/components/sections/Hero';
import { BestSellers } from '@/components/sections/BestSellers';
import { MolecularScience } from '@/components/sections/MolecularScience';
import { Ingredients } from '@/components/sections/Ingredients';
import { AIDiagnosticsPreview } from '@/components/sections/AIDiagnosticsPreview';
import { BeforeAfter } from '@/components/sections/BeforeAfter';
import { Testimonials } from '@/components/sections/Testimonials';
import { PriveClub } from '@/components/sections/PriveClub';
import { InstagramGallery } from '@/components/sections/InstagramGallery';
import { Newsletter } from '@/components/sections/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <BestSellers />
      <MolecularScience />
      <Ingredients />
      <AIDiagnosticsPreview />
      <BeforeAfter />
      <Testimonials />
      <PriveClub />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
