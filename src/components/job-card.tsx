import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, MapPin, Globe, Clock } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  companyName: string;
  companyLogo: string;
  location: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship';
  salaryMin?: number;
  salaryMax?: number;
  remote?: boolean;
  postedAt: string;
  skills?: string[];
}

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const formatSalary = (min?: number, max?: number) => {
    if (!min) return 'Not Disclosed';
    const minK = Math.round(min / 1000);
    if (!max) return `$${minK}k+`;
    const maxK = Math.round(max / 1000);
    return `$${minK}k - $${maxK}k`;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Image src={job.companyLogo} alt={`${job.companyName} logo`} width={50} height={50} className="rounded-lg" data-ai-hint="company logo" />
          <div>
            <CardTitle className="text-xl font-headline hover:text-primary">
              <Link href={`/jobs/${job.id}`}>{job.title}</Link>
            </CardTitle>
            <CardDescription className="font-medium">{job.companyName}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center text-sm text-muted-foreground gap-2">
            <Briefcase className="w-4 h-4" /> 
            <span className="capitalize">{job.employmentType.replace('-', ' ')}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground gap-2">
          {job.remote ? <Globe className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
          <span>{job.remote ? 'Remote' : job.location}</span>
        </div>
        <div className="font-semibold text-primary">
          {formatSalary(job.salaryMin, job.salaryMax)}
        </div>
        
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4">
        {job.skills && job.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {job.skills.slice(0, 3).map(skill => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        )}
         <div className="flex items-center text-xs text-muted-foreground gap-1 pt-2">
            <Clock className="w-3 h-3" />
            <span>Posted {job.postedAt}</span>
        </div>
      </CardFooter>
    </Card>
  )
}
