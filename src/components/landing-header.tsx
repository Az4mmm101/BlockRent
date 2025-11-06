import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Wallet } from 'lucide-react';

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button asChild>
            <Link href="/dashboard">
              <Wallet className="mr-2 h-4 w-4" /> Connect Wallet
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
