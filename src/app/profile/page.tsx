import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Building, Calendar, DollarSign, Edit, GraduationCap, MapPin } from "lucide-react";
import Link from "next/link";

// Mock data, to be replaced with data from Firestore for the logged-in user
const userProfile = {
    name: "Alex Doe",
    avatarUrl: "https://picsum.photos/100/100?random=10",
    initials: "AD",
    headline: "Senior Frontend Developer at Innovate Inc.",
    location: "New York, NY",
    summary: "Passionate Frontend Developer with 8+ years of experience in creating dynamic and responsive web applications. Skilled in React, Next.js, and building beautiful user interfaces that drive business growth.",
    skills: ["React", "TypeScript", "Next.js", "JavaScript", "CSS", "Tailwind CSS", "Node.js"],
    experience: [
        {
            title: "Senior Frontend Developer",
            company: "Innovate Inc.",
            duration: "Jan 2022 - Present",
            description: "Leading the development of the main customer-facing dashboard using Next.js and TypeScript, improving performance by 30%."
        },
        {
            title: "Frontend Developer",
            company: "Solutions Co.",
            duration: "Jun 2019 - Dec 2021",
            description: "Developed and maintained components for a large-scale e-commerce platform using React and Redux."
        }
    ],
    education: [
        {
            school: "State University",
            degree: "Bachelor of Science in Computer Science",
            duration: "2015 - 2019"
        }
    ],
    salaryExpectation: {
        min: 130000,
        max: 160000,
        currency: "USD"
    }
}

export default function ProfilePage() {
    return (
        <div className="container mx-auto py-10 px-4">
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Main Profile Info */}
                <div className="lg:col-span-2 space-y-8">
                    {/* User Info Card */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div className="flex items-start gap-6">
                                <Avatar className="h-24 w-24 border-4 border-primary">
                                    <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} />
                                    <AvatarFallback className="text-3xl">{userProfile.initials}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h1 className="text-3xl font-bold font-headline">{userProfile.name}</h1>
                                    <p className="text-lg text-muted-foreground">{userProfile.headline}</p>
                                    <div className="flex items-center text-sm text-muted-foreground gap-2 mt-2">
                                        <MapPin className="w-4 h-4" />
                                        <span>{userProfile.location}</span>
                                    </div>
                                </div>
                            </div>
                            <Button variant="outline" size="icon" asChild>
                                <Link href="/profile/edit">
                                    <Edit className="w-4 h-4" />
                                    <span className="sr-only">Edit Profile</span>
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-base">{userProfile.summary}</p>
                        </CardContent>
                    </Card>

                    {/* Experience Card */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl flex items-center gap-2">
                                <Briefcase className="w-6 h-6 text-primary" />
                                Experience
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {userProfile.experience.map((exp, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center bg-muted rounded-lg">
                                        <Building className="w-6 h-6 text-muted-foreground"/>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{exp.title}</h3>
                                        <p className="text-muted-foreground">{exp.company}</p>
                                        <p className="text-sm text-muted-foreground">{exp.duration}</p>
                                        <p className="mt-2">{exp.description}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                     {/* Education Card */}
                     <Card>
                        <CardHeader>
                             <CardTitle className="font-headline text-2xl flex items-center gap-2">
                                <GraduationCap className="w-6 h-6 text-primary" />
                                Education
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {userProfile.education.map((edu, index) => (
                               <div key={index} className="flex gap-4">
                                    <div className="w-12 h-12 flex items-center justify-center bg-muted rounded-lg">
                                        <GraduationCap className="w-6 h-6 text-muted-foreground"/>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{edu.school}</h3>
                                        <p className="text-muted-foreground">{edu.degree}</p>
                                        <p className="text-sm text-muted-foreground">{edu.duration}</p>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Skills & Details */}
                <aside className="lg:col-span-1 space-y-8">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <div className="flex flex-wrap gap-2">
                                {userProfile.skills.map((skill) => (
                                <div key={skill} className="bg-primary/10 text-primary font-semibold rounded-full px-3 py-1 text-sm">
                                    {skill}
                                </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <DollarSign className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold text-gray-800">
                                        ${userProfile.salaryExpectation.min / 1000}k - ${userProfile.salaryExpectation.max / 1000}k
                                    </p>
                                    <p className="text-muted-foreground text-sm">Salary Expectation</p>
                                </div>
                           </div>
                           <Button className="w-full">Download Resume</Button>
                        </CardContent>
                    </Card>
                </aside>
            </div>
        </div>
    );
}
