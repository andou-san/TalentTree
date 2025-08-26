import { JobCard } from '@/components/job-card';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Search } from 'lucide-react';

// Mock data, to be replaced with data from Firestore
const jobs = [
  { id: '1', title: 'Senior Frontend Engineer', companyName: 'Innovate Inc.', companyLogo: 'https://picsum.photos/50/50?random=1', location: 'New York, NY', employmentType: 'full-time', salaryMin: 120000, salaryMax: 150000, postedAt: '2 days ago', skills: ['React', 'TypeScript', 'Next.js'] },
  { id: '2', title: 'Product Manager', companyName: 'Solutions Co.', companyLogo: 'https://picsum.photos/50/50?random=2', location: 'San Francisco, CA', employmentType: 'full-time', remote: true, postedAt: '5 days ago', skills: ['Product Strategy', 'Agile', 'Roadmap'] },
  { id: '3', title: 'UX/UI Designer', companyName: 'Creative Designs', companyLogo: 'https://picsum.photos/50/50?random=3', location: 'Austin, TX', employmentType: 'contract', postedAt: '1 week ago', skills: ['Figma', 'User Research', 'Prototyping'] },
  { id: '4', title: 'Backend Developer (Python)', companyName: 'Data Corp', companyLogo: 'https://picsum.photos/50/50?random=4', location: 'Chicago, IL', employmentType: 'full-time', postedAt: '3 days ago', skills: ['Python', 'Django', 'PostgreSQL'] },
  { id: '5', title: 'DevOps Engineer', companyName: 'Cloud Solutions', companyLogo: 'https://picsum.photos/50/50?random=5', location: 'Remote', employmentType: 'full-time', remote: true, salaryMin: 110000, salaryMax: 140000, postedAt: '10 days ago', skills: ['AWS', 'Kubernetes', 'Terraform'] },
  { id: '6', title: 'Marketing Intern', companyName: 'Growth Hub', companyLogo: 'https://picsum.photos/50/50?random=6', location: 'Boston, MA', employmentType: 'internship', postedAt: '4 days ago', skills: ['Social Media', 'SEO', 'Content Creation'] },
];

export default function JobsPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="grid md:grid-cols-4 gap-8">
        {/* Filters Column */}
        <aside className="md:col-span-1">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold font-headline mb-4">Filter Jobs</h3>
              <form className="space-y-6">
                <div>
                  <Label htmlFor="search">Keyword Search</Label>
                  <div className="relative mt-1">
                    <Input id="search" placeholder="Job title or skill" />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="City, state, or zip" className="mt-1"/>
                </div>

                <div>
                  <Label htmlFor="employmentType">Employment Type</Label>
                  <Select>
                    <SelectTrigger id="employmentType" className="mt-1">
                      <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center space-x-2 pt-2">
                  <Checkbox id="remote" />
                  <Label htmlFor="remote">Remote Only</Label>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90">Apply Filters</Button>
              </form>
            </CardContent>
          </Card>
        </aside>

        {/* Jobs List Column */}
        <main className="md:col-span-3">
          <h1 className="text-3xl font-bold font-headline mb-6">Showing {jobs.length} Jobs</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          {/* Pagination would go here */}
        </main>
      </div>
    </div>
  );
}
