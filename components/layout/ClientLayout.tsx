'use client';

import { Navbar, Footer, ThemeCustomizer } from "@/ui";
import { ThemeManager } from "@/components/providers/ThemeManager";
import { AuthProvider, useAuth } from "@/lib/hooks/useAuth";
import { Toaster } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/ui";

function NavbarWrapper() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  
  const navbarUser = user ? {
    name: user.user_metadata?.full_name || user.email?.split('@')[0] || "User",
    email: user.email,
    avatar: user.user_metadata?.avatar_url
  } : null;

  return (
    <Navbar 
      links={[
        { label: 'Showcase', href: '/' },
        { label: 'Documentation', href: '/docs' },
      ]}
      onSearch={(query: string) => console.log('Searching for:', query)}
      user={navbarUser}
      onLogout={signOut}
      onSwitchAccount={async () => {
        await signOut();
        router.push("/auth");
      }}
      actions={
        !user && (
          <Link href="/auth">
            <Button variant="outline" size="sm" className="font-bold uppercase tracking-wider">
              Login
            </Button>
          </Link>
        )
      }
    />
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeManager>
        <NavbarWrapper />
        {children}
        <Footer 
          brandDescription="The premium starter kit for elite hackathon projects."
          sections={[
            {
              title: "Product",
              links: [
                { label: "Features", href: "#" },
                { label: "Components", href: "#" },
                { label: "Templates", href: "#" }
              ]
            },
            {
              title: "Company",
              links: [
                { label: "About", href: "#" },
                { label: "Privacy", href: "#" },
                { label: "Terms", href: "#" }
              ]
            }
          ]}
        />
        <Toaster position="top-right" richColors />
        <ThemeCustomizer />
      </ThemeManager>
    </AuthProvider>
  );
}
