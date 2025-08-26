import { CompanyCard } from '@/components/company-card';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

// Mock data, to be replaced with data from Firestore
const companies = [
  { id: '1', name: 'Innovate Inc.', logo: 'https://picsum.photos/50/50?random=1', industry: 'Technology', location: 'New York, NY', jobCount: 5 },
  { id: '2', name: 'Solutions Co.', logo: 'https://picsum.photos/50/50?random=2', industry: 'Business', location: 'San Francisco, CA', jobCount: 3 },
  { id: '3', name: 'Creative Designs', logo: 'https://picsum.photos/50/50?random=3', industry: 'Design', location: 'Austin, TX', jobCount: 2 },
  { id: '4', name: 'Data Corp', logo: 'https://picsum.photos/50/50?random=4', industry: 'Data Science', location: 'Chicago, IL', jobCount: 8 },
  { id: '5', name: 'Cloud Solutions', logo: 'https://picsum.photos/50/50?random=5', industry: 'Cloud Services', location: 'Remote', jobCount: 12 },
  { id: '6', name: 'Growth Hub', logo: 'https://picsum.photos/50/50?random=6', industry: 'Marketing', location: 'Boston, MA', jobCount: 4 },
  { id: '7', name: 'HealthFirst', logo: 'https://picsum.photos/50/50?random=7', industry: 'Healthcare', location: 'Miami, FL', jobCount: 6 },
  { id: '8', name: 'Eco Power', logo: 'https://picsum.photos/50/50?random=8', industry: 'Energy', location: 'Denver, CO', jobCount: 3 },
];

export default function CompaniesPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="grid md:grid-cols-4 gap-8">
        {/* Filters Column */}
        <aside className="md:col-span-1">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold font-headline mb-4">Filter Companies</h3>
              <form className="space-y-6">
                <div>
                  <label htmlFor="search" className="sr-only">Company Name</label>
                  <div className="relative mt-1">
                    <Input id="search" placeholder="Company Name" />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </div>

                <div>
                   <label htmlFor="location" className="sr-only">Location</label>
                  <Input id="location" placeholder="City or State" className="mt-1"/>
                </div>

                <div>
                  <label htmlFor="industry" className="sr-only">Industry</label>
                  <Select>
                    <SelectTrigger id="industry" className="mt-1">
                      <SelectValue placeholder="All Industries" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="data-science">Data Science</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button className="w-full bg-accent hover:bg-accent/90">Apply Filters</Button>
              </form>
            </CardContent>
          </Card>
        </aside>

        {/* Companies List Column */}
        <main className="md:col-span-3">
          <h1 className="text-3xl font-bold font-headline mb-6">Discover {companies.length} Companies</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {companies.map(company => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
          {/* Pagination would go here */}
        </main>
      </div>
    </div>
  );
}