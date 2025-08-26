import Link from 'next/link';
import { Briefcase, Users, FileText, Rss } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-white border-t">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-headline font-semibold text-gray-900">TalentTree</h3>
                        <p className="mt-2 text-sm text-muted-foreground">Connecting talent with opportunity.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Job Seekers</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/jobs" className="text-muted-foreground hover:text-primary">Browse Jobs</Link></li>
                            <li><Link href="/profile" className="text-muted-foreground hover:text-primary">Your Profile</Link></li>
                            <li><Link href="/applications" className="text-muted-foreground hover:text-primary">Applications</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Employers</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/register/employer" className="text-muted-foreground hover:text-primary">Post a Job</Link></li>
                            <li><Link href="/dashboard" className="text-muted-foreground hover:text-primary">Dashboard</Link></li>
                            <li><Link href="/pricing" className="text-muted-foreground hover:text-primary">Pricing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Company</h4>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li><Link href="/about" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                            <li><Link href="/blog" className="text-muted-foreground hover:text-primary">Blog</Link></li>
                            <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} TalentTree. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">Terms</Link>
                        <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary">Privacy</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
