import { LandingHeader } from '@/components/landing-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Zap, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Transparent & Secure',
    description: 'All agreements and transactions are recorded on the blockchain, ensuring tamper-proof records and trust between parties.',
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Automated Payments',
    description: 'Smart contracts handle rent collection, security deposits, and late fees automatically, reducing administrative overhead.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Verified Listings',
    description: 'Properties are verified by admins, and ownership is recorded on-chain, preventing fraud and ensuring authenticity.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="container grid lg:grid-cols-2 gap-12 items-center py-12 md:py-24 lg:py-32">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-balance">
              The Future of Renting, Secured by the Blockchain
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              BlockRent leverages smart contracts to automate lease agreements and payments, bringing unparalleled transparency and efficiency to the rental market.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/dashboard">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={800}
                className="rounded-xl shadow-2xl"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
        </section>

        <section id="features" className="bg-card py-12 md:py-24 lg:py-32">
          <div className="container">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Why Choose BlockRent?</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
                Experience a rental process that is fair, transparent, and automated for everyone involved.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center p-6">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex items-center justify-between h-16">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} BlockRent. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
