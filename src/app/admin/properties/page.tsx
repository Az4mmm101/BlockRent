import { PropertiesTable } from '@/components/dashboard/properties-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPropertiesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Properties</CardTitle>
        <CardDescription>
          Review, approve, or reject property listings submitted by landlords.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <PropertiesTable />
      </CardContent>
    </Card>
  );
}
