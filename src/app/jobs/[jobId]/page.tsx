import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, MapPin, Globe, Clock, DollarSign, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ApplyForm } from '@/components/apply-form';

// Mock data for a single job, to be replaced with data from Firestore
const job = {
    id: '1',
    title: 'Senior Frontend Engineer',
    companyName: 'Innovate Inc.',
    companyLogo: 'https://picsum.photos/100/100?random=1',
    location: 'New York, NY',
    remote: false,
    employmentType: 'full-time',
    salaryMin: 120000,
    salaryMax: 150000,
    currency: 'USD',
    description: `
<p>Innovate Inc. is at the forefront of digital transformation, and we're looking for a passionate Senior Frontend Engineer to join our dynamic team. You will be responsible for building the 'client-side' of our web applications. You should be able to translate our company and customer needs into functional and appealing interactive applications.</p>
<p>We expect you to be a tech-savvy professional, who is curious about new digital technologies and aspires to combine usability with visual design.</p>
<h3 class="font-bold mt-4 mb-2">Responsibilities:</h3>
<ul>
  <li>Use markup languages like HTML to create user-friendly web pages</li>
  <li>Maintain and improve website</li>
  <li>Optimize applications for maximum speed</li>
  <li>Design mobile-based features</li>
  <li>Collaborate with back-end developers and web designers to improve usability</li>
  <li>Get feedback from, and build solutions for, users and customers</li>
</ul>
`,
    requirements: [
        'Proven work experience as a Frontend Developer for 5+ years',
        'Hands-on experience with markup languages',
        'Experience with JavaScript, CSS and jQuery',
        'Familiarity with browser testing and debugging',
        'In-depth understanding of the entire web development process (design, development and deployment)',
        'An ability to perform well in a fast-paced environment',
        'BSc degree in Computer Science or relevant field',
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'JavaScript', 'CSS', 'HTML', 'Webpack'],
    postedAt: '2 days ago',
};

const formatSalary = (min?: number, max?: number, currency = 'USD') => {
    if (!min) return 'Not Disclosed';
    const minK = Math.round(min / 1000);
    if (!max) return `$${minK}k+ ${currency}`;
    const maxK = Math.round(max / 1000);
    return `$${minK}k - $${maxK}k ${currency}`;
};

export default function JobDetailPage({ params }: { params: { jobId: string } }) {
    return (
        <div className="container mx-auto py-10 px-4">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Job Content */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <div className="flex items-start gap-6">
                                <Image src={job.companyLogo} alt={`${job.companyName} logo`} width={80} height={80} className="rounded-xl border" data-ai-hint="company logo" />
                                <div>
                                    <h1 className="text-3xl font-bold font-headline">{job.title}</h1>
                                    <p className="text-lg text-muted-foreground"><Link href="/companies/1" className="hover:text-primary">{job.companyName}</Link></p>
                                    <div className="flex items-center text-sm text-muted-foreground gap-2 mt-2">
                                        <Clock className="w-4 h-4" />
                                        <span>Posted {job.postedAt}</span>
                                    </div>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: job.description }}></div>
                            
                            <h3 className="font-bold font-headline text-xl mt-8 mb-4">Requirements</h3>
                            <ul className="space-y-2">
                                {job.requirements.map((req, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="font-bold font-headline text-xl mt-8 mb-4">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-sm py-1 px-3">{skill}</Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button className="w-full bg-accent hover:bg-accent/90 text-lg py-6">Apply Now</Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[600px]">
                                    <DialogHeader>
                                        <DialogTitle className="font-headline text-2xl">Apply for {job.title}</DialogTitle>
                                    </DialogHeader>
                                    <ApplyForm jobId={job.id} />
                                </DialogContent>
                            </Dialog>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                           <h3 className="font-headline text-lg font-semibold">Job Overview</h3>
                           <div className="flex items-center gap-3">
                                <Briefcase className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold text-gray-800 capitalize">{job.employmentType.replace('-', ' ')}</p>
                                    <p className="text-muted-foreground">Employment Type</p>
                                </div>
                           </div>
                           <div className="flex items-center gap-3">
                                {job.remote ? <Globe className="w-5 h-5 text-muted-foreground" /> : <MapPin className="w-5 h-5 text-muted-foreground" />}
                                <div>
                                    <p className="font-semibold text-gray-800">{job.remote ? 'Remote' : job.location}</p>
                                    <p className="text-muted-foreground">Location</p>
                                </div>
                           </div>
                           <div className="flex items-center gap-3">
                                <DollarSign className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold text-gray-800">{formatSalary(job.salaryMin, job.salaryMax, job.currency)}</p>
                                    <p className="text-muted-foreground">Salary</p>
                                </div>
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
