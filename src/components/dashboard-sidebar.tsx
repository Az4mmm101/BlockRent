'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Building2, LayoutDashboard, Settings, Users, Wallet, Search, Home } from 'lucide-react';
import type { UserRole } from '@/lib/types';

const adminNavItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Properties', href: '/admin/properties', icon: Building2 },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

const landlordNavItems = [
  { name: 'Dashboard', href: '/landlord/dashboard', icon: LayoutDashboard },
  { name: 'My Properties', href: '/landlord/properties', icon: Building2 },
  { name: 'Payments', href: '/landlord/payments', icon: Wallet },
  { name: 'Settings', href: '/landlord/settings', icon: Settings },
];

const tenantNavItems = [
  { name: 'Dashboard', href: '/tenant/dashboard', icon: LayoutDashboard },
  { name: 'Browse Properties', href: '/tenant/browse', icon: Search },
  { name: 'My Rentals', href: '/tenant/rentals', icon: Home },
  { name: 'Payments', href: '/tenant/payments', icon: Wallet },
  { name: 'Settings', href: '/tenant/settings', icon: Settings },
];

const navItemsByRole = {
  admin: adminNavItems,
  landlord: landlordNavItems,
  tenant: tenantNavItems,
};

interface DashboardSidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  role: UserRole;
}

export function DashboardSidebar({ className, role }: DashboardSidebarProps) {
  const pathname = usePathname();
  const navItems = navItemsByRole[role];

  return (
    <div className={cn('h-full', className)}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-4 lg:px-6">
          <Logo />
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  pathname.startsWith(item.href) && 'bg-muted text-primary'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
