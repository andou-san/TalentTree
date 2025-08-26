import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Building2, Search, UserPlus } from 'lucide-react';
import { JobCard } from '@/components/job-card';

// Mock data, to be replaced with data from Firestore
const featuredJobs = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    companyName: 'Innovate Inc.',
    companyLogo: 'https://picsum.photos/50/50?random=1',
    location: 'New York, NY',
    employmentType: 'full-time',
    salaryMin: 120000,
    salaryMax: 150000,
    postedAt: '2 days ago',
    skills: ['React', 'TypeScript', 'Next.js'],
  },
  {
    id: '2',
    title: 'Product Manager',
    companyName: 'Solutions Co.',
    companyLogo: 'https://picsum.photos/50/50?random=2',
    location: 'San Francisco, CA',
    employmentType: 'full-time',
    remote: true,
    postedAt: '5 days ago',
    skills: ['Product Strategy', 'Agile', 'Roadmap'],
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    companyName: 'Creative Designs',
    companyLogo: 'https://picsum.photos/50/50?random=3',
    location: 'Austin, TX',
    employmentType: 'contract',
    postedAt: '1 week ago',
    skills: ['Figma', 'User Research', 'Prototyping'],
  },
];


export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="text-center py-20 px-4 bg-white">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-gray-800">
          Find Your Dream Job Today
        </h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
          TalentTree connects top talent with innovative companies. Your next career move is just a search away.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
            <Link href="/jobs">
              <Search className="mr-2 h-5 w-5" />
              Search Jobs
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/register/employer">
              <Building2 className="mr-2 h-5 w-5" />
              Post a Job
            </Link>
          </Button>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-20 px-4">
        <h2 className="text-3xl font-bold font-headline text-center text-gray-800">How It Works</h2>
        <p className="text-center mt-2 text-muted-foreground mb-12">A simple process for candidates and employers.</p>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <UserPlus className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Create Account</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Sign up as a job seeker or an employer to get started.</CardDescription>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Find or Post</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Search for your perfect job or post a listing to find top talent.</CardDescription>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                <Briefcase className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline mt-4">Get Hired</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Apply for jobs and connect with employers to land your next role.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 px-4 bg-white">
        <h2 className="text-3xl font-bold font-headline text-center text-gray-800">Featured Jobs</h2>
        <p className="text-center mt-2 text-muted-foreground mb-12">Check out these recently posted opportunities.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {featuredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild className="bg-accent hover:bg-accent/90">
                <Link href="/jobs">View All Jobs</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
