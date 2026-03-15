'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPONENT_REGISTRY, ComponentCategory } from '@/lib/registry';
import { motion } from 'framer-motion';

const CATEGORIES: ComponentCategory[] = ['Base UI', 'Layout', 'Auth', 'AI & Tools', 'Real-Time', 'Search & Data', 'Payment'];

export const LibrarySidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto bg-background/50 backdrop-blur-xl p-6 no-scrollbar">
      <div className="space-y-8">
        {CATEGORIES.map((category) => {
          const components = COMPONENT_REGISTRY.filter(c => c.category === category);
          if (components.length === 0) return null;

          return (
            <div key={category} className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/50 px-3">
                {category === 'Real-Time' ? 'Real-Time Components' : category}
              </h3>
              <div className="space-y-1">
                {components.map((comp) => {
                  const isActive = pathname === `/docs/${comp.id}`;
                  return (
                    <Link
                      key={comp.id}
                      href={`/docs/${comp.id}`}
                      className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all duration-300 relative ${
                        isActive 
                          ? 'text-primary font-bold bg-primary/5' 
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                      }`}
                    >
                      {isActive && (
                        <motion.div 
                          layoutId="sidebar-pill"
                          className="absolute left-0 w-1 h-4 bg-primary rounded-full"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                      <comp.icon size={16} className={isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'} />
                      {comp.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
