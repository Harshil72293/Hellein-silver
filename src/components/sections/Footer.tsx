'use client';

import Link from 'next/link';
import { FadeIn } from '@/components/animations/FadeIn';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/shop' },
    { label: 'Serums', href: '/shop?category=serums' },
    { label: 'Moisturizers', href: '/shop?category=moisturizers' },
    { label: 'Cleansers', href: '/shop?category=cleansers' },
    { label: 'Eye Care', href: '/shop?category=eye-care' },
  ],
  Science: [
    { label: 'Our Technology', href: '/science' },
    { label: 'Ingredients', href: '/science#ingredients' },
    { label: 'Research', href: '/science#research' },
    { label: 'Clinical Studies', href: '/science#clinical' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Membership', href: '/membership' },
    { label: 'Careers', href: '/about#careers' },
    { label: 'Press', href: '/about#press' },
    { label: 'Contact', href: '/about#contact' },
  ],
  Support: [
    { label: 'Help Center', href: '/support' },
    { label: 'Shipping', href: '/support#shipping' },
    { label: 'Returns', href: '/support#returns' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-dark text-cream/80 overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-sage/30 to-transparent" />

      <div className="container-main py-20">
        <FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
            {/* Brand */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
              <h3 className="text-label text-cream tracking-[3px] text-sm mb-4">HELLEIN SILVER</h3>
              <p className="text-sm text-cream/40 max-w-xs leading-relaxed">
                Where molecular science meets luxury aesthetics. The future of skincare, today.
              </p>
              <div className="flex gap-4 mt-6">
                {['Instagram', 'Twitter', 'TikTok'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-9 h-9 rounded-full border border-cream/10 flex items-center justify-center hover:border-sage/50 hover:bg-sage/10 transition-all duration-300 text-xs text-cream/40 hover:text-cream/70"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-label text-cream/60 mb-4 text-[10px]">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-cream/40 hover:text-cream/80 transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bottom */}
        <div className="border-t border-cream/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-cream/30">
            &copy; {new Date().getFullYear()} HELLEIN SILVER. All rights reserved.
          </p>
          <p className="text-xs text-cream/20">
            Engineered for the future of beauty.
          </p>
        </div>
      </div>
    </footer>
  );
}
