import { transactions } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>An overview of the latest on-chain activities.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between">
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">{tx.type}</p>
              <p className="text-sm text-muted-foreground truncate max-w-[150px]">{tx.propertyTitle}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-sm">+${tx.amount.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">{tx.date}</p>
            </div>
          </div>
        ))}
        <Button asChild variant="outline" className="w-full mt-4">
          <Link href="#">
            View All Transactions <ArrowUpRight className="h-4 w-4 ml-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
