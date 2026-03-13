'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface FooterLink {
  href: string;
  label: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  brand?: ReactNode;
  brandName?: string | ReactNode;
  brandDescription?: string | ReactNode;
  brandLogo?: ReactNode;
  sections?: FooterSection[];
  copyright?: string;
  className?: string;
  bottomLinks?: FooterLink[];
}

export default function Footer({
  brand,
  brandName = "",
  brandDescription = "",
  brandLogo,
  sections = [],
  copyright,
  className = "",
  bottomLinks = []
}: FooterProps) {
  const currentYear = new Date().getFullYear();
  const effectiveCopyright = copyright || (brandName ? `© ${currentYear} ${typeof brandName === 'string' ? brandName : ''}. All rights reserved.` : "");

  const brandContent = brand || (
    <div className="space-y-4">
      {(brandLogo || brandName) && (
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          {brandLogo}
          {brandName && <span>{brandName}</span>}
        </Link>
      )}
      {brandDescription && (
        <div className="text-muted-foreground text-sm leading-relaxed max-w-xs">
          {brandDescription}
        </div>
      )}
    </div>
  );
  return (
    <footer className={`bg-background border-t border-border ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Brand Column */}
          {(brandContent) && (
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              {brandContent}
            </div>
          )}

          {/* Dynamic Link Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-3 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
          {effectiveCopyright && (
            <p className="text-sm text-muted-foreground order-2 md:order-1">
              {effectiveCopyright}
            </p>
          )}
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 order-1 md:order-2">
            {bottomLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
