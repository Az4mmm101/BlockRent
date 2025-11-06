import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { properties } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { PlusCircle, DollarSign, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function LandlordDashboardPage() {
  const landlordProperties = properties.filter(p => p.landlord.id === '1' || p.landlord.id === '3').slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Landlord Dashboard</h1>
        <Button asChild>
          <Link href="/landlord/properties/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Property
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">2 Rented, 2 Available</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$9,300</div>
            <p className="text-xs text-muted-foreground">from 2 active leases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tenant Requests</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">2 Maintenance, 1 Inquiry</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Properties</CardTitle>
          <CardDescription>A quick look at your most recent listings.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          {landlordProperties.map((prop) => {
            const image = PlaceHolderImages.find((p) => p.id === prop.imageUrlId);
            return (
              <div key={prop.id} className="flex items-center gap-4">
                {image && (
                   <Image
                    alt={prop.title}
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={image.imageUrl}
                    width="64"
                    data-ai-hint={image.imageHint}
                  />
                )}
                <div className="grid gap-1 flex-1">
                  <p className="text-sm font-medium leading-none">{prop.title}</p>
                  <p className="text-sm text-muted-foreground">{prop.address}</p>
                </div>
                 <Button variant="outline" size="sm">Manage</Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

import { Building2 } from 'lucide-react';
