import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { User, Shield, Building } from 'lucide-react'
import Link from 'next/link'

export default function DashboardRedirectPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Select Your Role</CardTitle>
          <CardDescription>Choose your dashboard to continue to BlockRent.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 p-6">
          <Button asChild size="lg" className="w-full justify-start text-base py-6">
            <Link href="/admin/dashboard">
              <Shield className="mr-4 h-5 w-5" />
              Admin
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full justify-start text-base py-6">
            <Link href="/landlord/dashboard">
              <Building className="mr-4 h-5 w-5" />
              Landlord
            </Link>
          </Button>
          <Button asChild size="lg" className="w-full justify-start text-base py-6">
            <Link href="/tenant/dashboard">
              <User className="mr-4 h-5 w-5" />
              Tenant
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
