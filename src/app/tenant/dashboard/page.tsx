import { PropertyCard } from '@/components/dashboard/property-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { properties } from '@/lib/data';
import { Calendar, Wallet, Search } from 'lucide-react';
import Link from 'next/link';

export default function TenantDashboardPage() {
  const currentRental = properties.find(p => p.status === 'Rented');
  const recommendedProperties = properties.filter(p => p.status === 'Available').slice(0, 2);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Tenant Dashboard</h1>
      {currentRental ? (
        <Card className="bg-primary/10 border-primary">
          <CardHeader>
            <CardTitle>Your Current Rental: {currentRental.title}</CardTitle>
            <CardDescription>{currentRental.address}</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Next Payment Due</p>
                <p className="font-semibold">October 1, 2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Wallet className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Rent Amount</p>
                <p className="font-semibold">${currentRental.rent.toLocaleString()} USDC</p>
              </div>
            </div>
            <div className="flex items-center justify-start md:justify-end gap-2">
                <Button>Pay Rent</Button>
                <Button variant="outline">Submit Request</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="text-center p-8 border-dashed">
            <h3 className="text-xl font-semibold mb-2">You don't have any active rentals.</h3>
            <p className="text-muted-foreground mb-4">Start by browsing available properties to find your next home.</p>
            <Button asChild>
                <Link href="/tenant/browse"><Search className="mr-2 h-4 w-4"/>Browse Properties</Link>
            </Button>
        </Card>
      )}

      <div>
        <h2 className="text-2xl font-bold mb-4">Recommended For You</h2>
        <div className="grid md:grid-cols-2 gap-6">
            {recommendedProperties.map(prop => (
                <PropertyCard key={prop.id} property={prop} />
            ))}
        </div>
      </div>
    </div>
  );
}
