'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, ReactNode } from 'react';
import { Search, User, LogOut, Menu, X } from 'lucide-react';
import { WipeToggler } from '../ui/WipeToggler';
import { motion } from 'framer-motion';

interface NavLink {
  href: string;
  label: string;
}

interface NavbarProps {
  logo?: ReactNode;
  brandName?: string | ReactNode;
  brandLogo?: ReactNode;
  links?: NavLink[];
  user?: {
    name: string;
    email?: string;
    avatar?: string;
  } | null;
  onSearch?: (query: string) => void;
  onLogout?: () => void;
  actions?: ReactNode;
  className?: string;
  showThemeToggle?: boolean;
}

export default function Navbar({
  logo,
  brandName = "",
  brandLogo,
  links = [],
  user = null,
  onSearch,
  onLogout,
  actions,
  className = "",
  showThemeToggle = true,
}: NavbarProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(search);
  };

  const logoContent = logo || (
    <div className="flex items-center gap-2 font-bold text-xl text-primary">
      {brandLogo}
      <span>{brandName}</span>
    </div>
  );

  return (
    <nav className={`border-b border-border bg-background sticky top-0 z-50 ${className}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="mr-8">
          {logoContent}
        </Link>

        {onSearch && (
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-sm relative mr-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-input bg-background focus:outline-none focus:ring-1 focus:ring-ring text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </form>
        )}

        <div className="flex items-center gap-2">
          {/* Navigation Links */}
          <div className="hidden md:flex items-center bg-secondary rounded-full p-1 mr-4 relative">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors z-10 ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-background rounded-full shadow-sm z-[-1]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {user ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1 pl-3 pr-2 rounded-full border border-border hover:bg-accent transition-colors"
              >
                <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>
              </button>

              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 bg-popover rounded-lg shadow-lg border border-border z-50 py-1 overflow-hidden">
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-medium">{user.name}</p>
                      {user.email && <p className="text-xs text-muted-foreground truncate">{user.email}</p>}
                    </div>
                    <div className="p-1">
                      <Link href="/settings" className="block px-3 py-2 text-sm text-foreground hover:bg-accent rounded-md">
                        Settings
                      </Link>
                    </div>
                    {onLogout && (
                      <div className="border-t border-border p-1">
                        <button 
                          onClick={onLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 rounded-md"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 mr-2">
              {actions}
            </div>
          )}

          <div className="flex items-center">
            {mounted && showThemeToggle && <WipeToggler />}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 md:hidden rounded-md hover:bg-accent transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-4 shadow-lg absolute w-full left-0 top-16 z-40">
          <div className="flex flex-col gap-2 text-center">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
