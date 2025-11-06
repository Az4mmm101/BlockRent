import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Property } from '@/lib/types';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { BedDouble, Bath, Square } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === property.imageUrlId);

  return (
    <Card className="overflow-hidden flex flex-col">
      <CardHeader className="p-0 relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={property.title}
            width={800}
            height={600}
            className="aspect-video object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
        <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
          ${property.rent.toLocaleString()}/month
        </Badge>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <CardTitle className="text-lg mb-1">{property.title}</CardTitle>
        <CardDescription>{property.address}</CardDescription>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3 pt-3 border-t">
            <div className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> <span>{property.bedrooms}</span></div>
            <div className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> <span>{property.bathrooms}</span></div>
            <div className="flex items-center gap-1.5"><Square className="h-4 w-4" /> <span>{property.area} sqft</span></div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">View Details</Button>
      </CardFooter>
    </Card>
  );
}
