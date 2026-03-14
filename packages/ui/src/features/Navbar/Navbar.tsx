'use client';

import React from 'react';
import { Menu, X } from 'lucide-react';
import { useNavbar, NavLink, NavbarUser } from './hooks/useNavbar';
import { NavLogo } from './components/NavLogo';
import { NavSearch } from './components/NavSearch';
import { NavLinks } from './components/NavLinks';
import { UserProfile } from './components/UserProfile';
import { MobileMenu } from './components/MobileMenu';

interface NavbarProps {
  logo?: React.ReactNode;
  brandName?: string | React.ReactNode;
  brandLogo?: React.ReactNode;
  links?: NavLink[];
  user?: NavbarUser | null;
  onSearch?: (query: string) => void;
  onLogout?: () => void;
  actions?: React.ReactNode;
  className?: string;
  showThemeToggle?: boolean;
  pathname?: string;
  logoHref?: string;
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
  pathname: customPathname,
  logoHref = "/",
}: NavbarProps) {
  const {
    pathname,
    search,
    setSearch,
    isProfileOpen,
    setIsProfileOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    handleSearch,
    closeMobileMenu
  } = useNavbar(onSearch, customPathname);

  return (
    <nav className={`border-b border-border bg-background sticky top-0 z-50 ${className}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLogo logo={logo} brandLogo={brandLogo} brandName={brandName} href={logoHref} />

        {onSearch && (
          <NavSearch query={search} setQuery={setSearch} onSubmit={handleSearch} />
        )}

        <div className="flex items-center gap-2">
          <NavLinks links={links} pathname={pathname} />

          {user ? (
            <UserProfile 
              user={user} 
              isProfileOpen={isProfileOpen} 
              setIsProfileOpen={setIsProfileOpen} 
              onLogout={onLogout} 
            />
          ) : (
            <div className="flex items-center gap-2 mr-2">
              {actions}
            </div>
          )}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 md:hidden rounded-md hover:bg-accent transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <MobileMenu links={links} pathname={pathname} onClose={closeMobileMenu} />
      )}
    </nav>
  );
}
