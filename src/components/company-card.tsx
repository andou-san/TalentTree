import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, MapPin, Briefcase } from 'lucide-react';

interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  jobCount: number;
}

interface CompanyCardProps {
  company: Company;
}

export function CompanyCard({ company }: CompanyCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Image src={company.logo} alt={`${company.name} logo`} width={50} height={50} className="rounded-lg border" data-ai-hint="company logo" />
          <div>
            <CardTitle className="text-xl font-headline hover:text-primary">
              <Link href={`/companies/${company.id}`}>{company.name}</Link>
            </CardTitle>
            <CardDescription className="font-medium">{company.industry}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center text-sm text-muted-foreground gap-2">
            <MapPin className="w-4 h-4" /> 
            <span>{company.location}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/jobs?company=${company.id}`} className="flex items-center text-sm text-primary font-semibold hover:underline">
           <Briefcase className="w-4 h-4 mr-2" />
           {company.jobCount} Open Position{company.jobCount !== 1 && 's'}
        </Link>
      </CardFooter>
    </Card>
  )
}