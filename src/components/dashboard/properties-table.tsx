'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { properties } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function PropertiesTable() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  const getStatusBadge = (status: 'Available' | 'Rented' | 'Pending Approval') => {
    switch (status) {
      case 'Available':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Available</Badge>;
      case 'Rented':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Rented</Badge>;
      case 'Pending Approval':
        return <Badge variant="destructive" className="bg-yellow-100 text-yellow-800">Pending</Badge>;
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
          <TableHead>Property</TableHead>
          <TableHead>Landlord</TableHead>
          <TableHead className="hidden md:table-cell">Rent</TableHead>
          <TableHead>Status</TableHead>
          {isAdmin && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {properties.map((prop) => {
          const image = PlaceHolderImages.find((p) => p.id === prop.imageUrlId);
          return (
            <TableRow key={prop.id}>
              <TableCell className="hidden sm:table-cell">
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
              </TableCell>
              <TableCell className="font-medium">{prop.title}</TableCell>
              <TableCell>{prop.landlord.name}</TableCell>
              <TableCell className="hidden md:table-cell">${prop.rent.toLocaleString()}/month</TableCell>
              <TableCell>{getStatusBadge(prop.status)}</TableCell>
              {isAdmin && (
                <TableCell>
                  {prop.status === 'Pending Approval' ? (
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" className="h-8 w-8 text-green-600 hover:text-green-600">
                        <Check className="h-4 w-4" />
                        <span className="sr-only">Approve</span>
                      </Button>
                      <Button variant="outline" size="icon" className="h-8 w-8 text-red-600 hover:text-red-600">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Reject</span>
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">No action needed</span>
                  )}
                </TableCell>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
