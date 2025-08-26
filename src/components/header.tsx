import Link from 'next/link';
import { Button } from './ui/button';
import { WandSparkles } from 'lucide-react';
import Image from 'next/image';


export function Header() {
    return (
        <header className="bg-white border-b sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 text-accent">
                            <span className="text-2xl font-bold font-headline text-gray-800">
                                TalentTree
                            </span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/jobs" className="font-medium text-gray-600 hover:text-primary">Find Jobs</Link>
                        <Link href="/companies" className="font-medium text-gray-600 hover:text-primary">Companies</Link>
                        <Link href="/skill-suggester" className="font-medium text-gray-600 hover:text-primary flex items-center gap-1">
                            <WandSparkles className="h-4 w-4" />
                            Skill Suggester
                        </Link>
                        <Link href="/pricing" className="font-medium text-gray-600 hover:text-primary">Pricing</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                         <Button variant="ghost" asChild>
                           <Link href="/login">Log In</Link>
                         </Button>
                         <Button asChild className="bg-accent hover:bg-accent/90">
                           <Link href="/register">Sign Up</Link>
                         </Button>
                    </div>
                </div>
            </div>
        </header>
    )
}
