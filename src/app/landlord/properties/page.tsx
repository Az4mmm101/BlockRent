import { PropertiesTable } from '@/components/dashboard/properties-table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function LandlordPropertiesPage() {
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Properties</h1>
        <Button asChild>
          <Link href="/landlord/properties/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Property
          </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Your Listings</CardTitle>
          <CardDescription>
            Manage your property listings and view their status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PropertiesTable />
        </CardContent>
      </Card>
    </div>
  );
}
