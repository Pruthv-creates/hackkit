import React from 'react';
import Link from 'next/link';
import { User, LogOut } from 'lucide-react';
import { NavbarUser } from '../hooks/useNavbar';

interface UserProfileProps {
  user: NavbarUser;
  isProfileOpen: boolean;
  setIsProfileOpen: (value: boolean) => void;
  onLogout?: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  user,
  isProfileOpen,
  setIsProfileOpen,
  onLogout
}) => {
  return (
    <div className="relative hidden md:block">
      <button
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        className="flex items-center gap-2 p-1 pl-3 pr-2 rounded-full border border-border hover:bg-accent transition-colors"
      >
        <span className="text-sm font-action hidden sm:block">{user.name}</span>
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
              <p className="text-sm font-action">{user.name}</p>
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
  );
};
