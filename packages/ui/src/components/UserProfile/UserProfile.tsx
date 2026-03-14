import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Settings, 
  LayoutDashboard, 
  CreditCard, 
  Bell, 
  LogOut, 
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
export interface UserProfileData {
  name: string;
  email?: string;
  avatar?: string;
  status?: string;
}

interface UserProfileProps {
  user: UserProfileData;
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
        className="flex items-center gap-2 p-1.5 pl-3 pr-2.5 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm hover:bg-accent/50 hover:border-primary/20 transition-all duration-300 group shadow-sm active:scale-95"
      >
        <div className="flex flex-col items-start mr-1 hidden sm:flex">
          <span className="text-xs font-bold leading-none mb-0.5">{user.name}</span>
          <span className="text-[10px] text-muted-foreground leading-none">Pro Member</span>
        </div>
        
        <div className="relative h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden border border-primary/20 group-hover:border-primary/40 transition-colors">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            <User className="w-4 h-4" />
          )}
        </div>
        
        <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isProfileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/5" 
              onClick={() => setIsProfileOpen(false)} 
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10, x: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="absolute right-0 mt-3 w-64 bg-popover/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-border z-50 overflow-hidden origin-top-right"
              style={{ boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.25)' }}
            >
              {/* Header */}
              <div className="px-5 py-4 bg-primary/5 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20 font-bold">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-full w-full object-cover rounded-xl" />
                    ) : (
                      user.name.charAt(0)
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <p className="text-sm font-heading font-bold truncate">{user.name}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2 space-y-0.5">
                <MenuAction icon={<LayoutDashboard size={14} />} label="Dashboard" onClick={() => setIsProfileOpen(false)} />
                <MenuAction icon={<User size={14} />} label="Profile Settings" onClick={() => setIsProfileOpen(false)} />
                <MenuAction icon={<CreditCard size={14} />} label="Billing & Plan" onClick={() => setIsProfileOpen(false)} />
                <MenuAction icon={<Bell size={14} />} label="Notifications" onClick={() => setIsProfileOpen(false)} badge="3" />
              </div>

              <div className="px-2 pb-2">
                <div className="h-px bg-border/50 my-2" />
                <MenuAction icon={<ShieldCheck size={14} />} label="Security" onClick={() => setIsProfileOpen(false)} />
                <MenuAction icon={<Settings size={14} />} label="Preferences" onClick={() => setIsProfileOpen(false)} />
              </div>

              {onLogout && (
                <div className="p-2 bg-secondary/50 border-t border-border/50">
                  <button 
                    onClick={() => {
                      onLogout();
                      setIsProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-xl transition-colors font-action font-medium"
                  >
                    <div className="p-1.5 rounded-lg bg-destructive/5 text-destructive">
                      <LogOut size={14} />
                    </div>
                    Logout Account
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

interface MenuActionProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  badge?: string;
}

const MenuAction: React.FC<MenuActionProps> = ({ icon, label, onClick, badge }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between px-3 py-2 text-sm text-foreground/80 hover:text-foreground hover:bg-primary/5 rounded-xl transition-all group"
  >
    <div className="flex items-center gap-3">
      <div className="p-1.5 rounded-lg bg-muted group-hover:bg-primary/10 group-hover:text-primary transition-colors">
        {icon}
      </div>
      <span className="font-action">{label}</span>
    </div>
    {badge && (
      <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-primary text-primary-foreground rounded-full">
        {badge}
      </span>
    )}
  </button>
);
