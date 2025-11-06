import { PropertyCard } from '@/components/dashboard/property-card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { properties } from '@/lib/data';

export default function BrowsePropertiesPage() {
  const availableProperties = properties.filter(p => p.status === 'Available');

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Browse Properties</h1>
        <p className="text-muted-foreground">Find your next home on the blockchain.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <Input placeholder="Search by location..." className="flex-1" />
        <div className="flex gap-4">
           <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Beds" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Bed</SelectItem>
                <SelectItem value="2">2 Beds</SelectItem>
                <SelectItem value="3">3+ Beds</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rent-asc">Rent: Low to High</SelectItem>
                <SelectItem value="rent-desc">Rent: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {availableProperties.map(prop => (
          <PropertyCard key={prop.id} property={prop} />
        ))}
      </div>
    </div>
  );
}
