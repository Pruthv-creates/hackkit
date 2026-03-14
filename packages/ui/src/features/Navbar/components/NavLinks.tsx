import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { NavLink } from '../hooks/useNavbar';

interface NavLinksProps {
  links: NavLink[];
  pathname: string;
  layoutId?: string;
  onLinkClick?: (href: string) => void;
}

export const NavLinks: React.FC<NavLinksProps> = ({ links, pathname, layoutId = "nav-pill", onLinkClick }) => {
  return (
    <div className="hidden md:flex items-center bg-secondary rounded-full p-1 mr-4 relative">
      {links.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== '/' && pathname.startsWith(`${link.href}/`));
        return (
          <Link
            key={`${link.href}-${link.label}`}
            href={link.href}
            onClick={(e) => {
              if (onLinkClick) {
                e.preventDefault();
                onLinkClick(link.href);
              }
            }}
            className={`relative px-4 py-1.5 rounded-full text-sm font-action transition-colors z-10 ${
              isActive 
                ? 'text-primary' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 bg-background rounded-full shadow-sm z-[-1]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            {link.label}
          </Link>
        );
      })}
    </div>
  );
};
