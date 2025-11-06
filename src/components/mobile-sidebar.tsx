'use client'

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import type { UserRole } from "@/lib/types";

function getRoleFromPath(path: string): UserRole {
  if (path.startsWith('/admin')) return 'admin';
  if (path.startsWith('/landlord')) return 'landlord';
  return 'tenant';
}

export function MobileSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<UserRole>('tenant');

  useEffect(() => {
    setRole(getRoleFromPath(pathname));
  }, [pathname]);

  useEffect(() => {
    // Close sidebar on route change
    setOpen(false);
  }, [pathname]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-full max-w-[280px]">
        <DashboardSidebar role={role} />
      </SheetContent>
    </Sheet>
  )
}
