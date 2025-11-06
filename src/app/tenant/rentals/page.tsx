import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const rentalHistory = [
    {
        id: '1',
        property: 'Cozy Suburban Home',
        leasePeriod: 'Mar 2023 - Feb 2024',
        rent: 1800,
        status: 'Completed'
    },
    {
        id: '2',
        property: 'Modern Downtown Loft',
        leasePeriod: 'Mar 2024 - Present',
        rent: 2500,
        status: 'Active'
    }
];

export default function MyRentalsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Rentals</CardTitle>
                <CardDescription>A history of your current and past lease agreements.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Property</TableHead>
                            <TableHead>Lease Period</TableHead>
                            <TableHead>Monthly Rent</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rentalHistory.map(rental => (
                            <TableRow key={rental.id}>
                                <TableCell className="font-medium">{rental.property}</TableCell>
                                <TableCell>{rental.leasePeriod}</TableCell>
                                <TableCell>${rental.rent.toLocaleString()}</TableCell>
                                <TableCell>
                                    <Badge variant={rental.status === 'Active' ? 'default' : 'outline'}>{rental.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
