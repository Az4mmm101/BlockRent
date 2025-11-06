import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { adminAnalytics } from '@/lib/data';
import { Building2, Users, FileText, DollarSign } from 'lucide-react';

export function AnalyticsCards() {
  const analyticsData = [
    {
      title: 'Total Properties',
      value: adminAnalytics.totalProperties,
      icon: <Building2 className="h-4 w-4 text-muted-foreground" />,
      change: '+2.5% from last month',
    },
    {
      title: 'Total Landlords',
      value: adminAnalytics.totalLandlords,
      icon: <Users className="h-4 w-4 text-muted-foreground" />,
      change: '+5.1% from last month',
    },
    {
      title: 'Active Leases',
      value: adminAnalytics.activeLeases,
      icon: <FileText className="h-4 w-4 text-muted-foreground" />,
      change: '+10.3% from last month',
    },
    {
      title: 'Monthly Volume (USDC)',
      value: `$${adminAnalytics.monthlyVolume.toLocaleString()}`,
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      change: '+15% from last month',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {analyticsData.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
            <p className="text-xs text-muted-foreground">{item.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
