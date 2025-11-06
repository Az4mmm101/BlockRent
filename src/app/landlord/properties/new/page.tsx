'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Upload } from 'lucide-react';

export default function NewPropertyPage() {
  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>List a New Property</CardTitle>
        <CardDescription>
          Fill out the details below to put your property up for rent on BlockRent.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Property Title</Label>
            <Input id="title" placeholder="e.g., Cozy 2-Bedroom Apartment" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" placeholder="123 Main Street, Anytown, USA" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="rent">Monthly Rent (USDC)</Label>
              <Input id="rent" type="number" placeholder="2000" />
            </div>
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="bedrooms">Bedrooms</Label>
                <Input id="bedrooms" type="number" placeholder="2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bathrooms">Bathrooms</Label>
                <Input id="bathrooms" type="number" placeholder="1.5" step="0.5" />
              </div>
             </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe your property, its features, and nearby amenities." />
          </div>
           <div className="space-y-2">
            <Label>Property Images</Label>
            <div className="border-2 border-dashed border-muted rounded-lg p-10 flex flex-col items-center justify-center text-center">
                <Upload className="h-8 w-8 text-muted-foreground mb-2"/>
                <p className="text-sm text-muted-foreground">Drag & drop files here, or click to select files</p>
                <Input id="picture" type="file" className="sr-only" />
            </div>
           </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" type="reset">Cancel</Button>
            <Button type="submit">Submit for Approval</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
