import React from 'react';
import Link from 'next/link';
import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  href?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  className, 
  size = 40, 
  showText = false, // Image already contains text
  href = "/"
}) => {
  return (
    <Link 
      href={href} 
      className={cn("flex items-center gap-2 group select-none outline-none", className)}
    >
      <div 
        className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
        style={{ height: size }}
      >
        <img 
          src="/logo_navbar.png" 
          alt="Hackathon Kit Logo" 
          className="h-full w-auto object-contain dark:invert transition-all duration-300"
          style={{ height: size }}
        />
      </div>

      {showText && (
        <span className="font-heading text-xl tracking-tighter text-foreground whitespace-nowrap">
          HACKATHON<span className="text-primary">KIT</span>
        </span>
      )}
    </Link>
  );
};
