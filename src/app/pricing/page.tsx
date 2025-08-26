import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const tiers = [
  {
    name: 'Basic',
    price: '$0',
    frequency: '/month',
    description: 'For small teams getting started with hiring.',
    features: [
      '1 Active Job Post',
      'Basic Company Profile',
      'Receive Applications',
      'Standard Email Support',
    ],
    cta: 'Get Started',
    href: '/register',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$99',
    frequency: '/month',
    description: 'For growing businesses that need more power and features.',
    features: [
      '10 Active Job Posts',
      'Full Company Profile & Branding',
      'Featured Job Listings',
      'Candidate Database Access',
      'Priority Support',
    ],
    cta: 'Choose Pro',
    href: '/register',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    frequency: '',
    description: 'For large organizations with advanced hiring needs.',
    features: [
      'Unlimited Job Posts',
      'Advanced Company Branding',
      'Dedicated Account Manager',
      'API Access & Integrations',
      '24/7 Premium Support',
    ],
    cta: 'Contact Sales',
    href: '/contact',
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <div className="bg-white py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold font-headline text-gray-900 sm:text-5xl">
            Pricing Plans for Employers
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that’s right for your team and start hiring top talent today.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-y-10 lg:grid-cols-3 lg:gap-x-8">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                'flex flex-col',
                tier.featured ? 'border-2 border-primary shadow-2xl relative' : 'border-gray-200'
              )}
            >
             {tier.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="rounded-full bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold">Most Popular</div>
                </div>
              )}
              <CardHeader>
                <h3 className="text-2xl font-semibold leading-7 text-gray-900">{tier.name}</h3>
                <div className="flex items-baseline gap-x-1">
                  <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.price}</span>
                  {tier.frequency && <span className="text-sm font-semibold leading-6 text-muted-foreground">{tier.frequency}</span>}
                </div>
                <CardDescription className="!mt-2 h-12">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul role="list" className="space-y-4 text-sm leading-6 text-gray-600">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-x-3">
                      <Check className="h-6 w-5 flex-none text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className={cn('w-full', !tier.featured && 'bg-accent hover:bg-accent/90')}>
                  <Link href={tier.href}>{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
