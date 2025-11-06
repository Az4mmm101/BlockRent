import { UserNav } from '@/components/user-nav';
import { MobileSidebar } from '@/components/mobile-sidebar';

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <MobileSidebar />
      <div className="flex w-full items-center justify-end gap-4">
        {/* Potentially add a search bar here later */}
        <UserNav />
      </div>
    </header>
  );
}
