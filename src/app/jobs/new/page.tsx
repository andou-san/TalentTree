
'use client';

import { useActionState, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X } from 'lucide-react';
import Link from 'next/link';
import { createJob, type CreateJobState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { SubmitButton } from '@/components/ui/submit-button';

const initialState: CreateJobState = {
  success: false,
  errors: {},
  message: '',
};

export default function NewJobPage() {
    const [skills, setSkills] = useState<string[]>(['React', 'TypeScript']);
    const [newSkill, setNewSkill] = useState('');

    const [requirements, setRequirements] = useState<string[]>(['5+ years of experience in frontend development.']);
    const [newRequirement, setNewRequirement] = useState('');

    const router = useRouter();
    const { toast } = useToast();
    const [state, formAction] = useActionState(createJob, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.success) {
            toast({
                title: 'Success!',
                description: state.message,
            });
            router.push('/');
        } else if (state.message) {
             toast({
                title: 'Error',
                description: state.message,
                variant: 'destructive'
            });
        }
    }, [state, router, toast]);

    const handleAddSkill = () => {
        const skillToAdd = newSkill.trim();
        if (skillToAdd && !skills.includes(skillToAdd)) {
            setSkills(prev => [...prev, skillToAdd]);
            setNewSkill("");
        }
    };

    const handleRemoveSkill = (skillToRemove: string) => {
        setSkills(prev => prev.filter(skill => skill !== skillToRemove));
    };

    const handleAddRequirement = () => {
        const reqToAdd = newRequirement.trim();
        if (reqToAdd) {
            setRequirements(prev => [...prev, reqToAdd]);
            setNewRequirement("");
        }
    };

    const handleRemoveRequirement = (reqToRemove: string) => {
        setRequirements(prev => prev.filter(req => req !== reqToRemove));
    };


    return (
        <div className="container mx-auto py-10 px-4 max-w-4xl">
            <h1 className="text-4xl font-bold font-headline mb-2">Post a New Job</h1>
            <p className="text-muted-foreground mb-8">Fill out the details below to publish a new job listing on TalentTree.</p>
            
            <form action={formAction} ref={formRef} className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Core Job Details</CardTitle>
                        <CardDescription>Start with the essential information about the role.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="job-title">Job Title</Label>
                            <Input id="job-title" name="job-title" placeholder="e.g. Senior Frontend Engineer" />
                             {state.errors?.jobTitle && (
                                <p className="text-sm font-medium text-destructive">
                                    {state.errors.jobTitle[0]}
                                </p>
                            )}
                        </div>
                        
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="employment-type">Employment Type</Label>
                                <Select name="employment-type">
                                    <SelectTrigger id="employment-type">
                                    <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                    <SelectItem value="full-time">Full-time</SelectItem>
                                    <SelectItem value="part-time">Part-time</SelectItem>
                                    <SelectItem value="contract">Contract</SelectItem>
                                    <SelectItem value="internship">Internship</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">Location</Label>
                                <Input id="location" name="location" placeholder="e.g. New York, NY or Remote" />
                            </div>
                        </div>

                         <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="salary-min">Minimum Salary (USD)</Label>
                                <Input id="salary-min" name="salary-min" type="number" placeholder="e.g. 120000" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="salary-max">Maximum Salary (USD)</Label>
                                <Input id="salary-max" name="salary-max" type="number" placeholder="e.g. 150000" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Job Description</CardTitle>
                         <CardDescription>Provide a detailed description of the role, responsibilities, and benefits.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Textarea id="description" name="description" rows={10} placeholder="Describe the position..."/>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Skills & Requirements</CardTitle>
                        <CardDescription>List the skills and qualifications required for this job.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <Label>Skills</Label>
                            <input type="hidden" name="skills" value={skills.join(',')} />
                            <div className="flex flex-wrap gap-2 mt-2">
                                {skills.map((skill) => (
                                    <Badge key={skill} variant="secondary" className="text-base py-1 pl-3 pr-2">
                                        {skill}
                                        <button type="button" onClick={() => handleRemoveSkill(skill)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                                            <X className="h-3 w-3"/>
                                            <span className="sr-only">Remove {skill}</span>
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                            <div className="flex gap-2 mt-4">
                                <Input 
                                    placeholder="Add a required skill" 
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                                />
                                <Button variant="outline" type="button" onClick={handleAddSkill}>Add Skill</Button>
                            </div>
                        </div>

                        <div className="border-t pt-6">
                            <Label>Requirements</Label>
                             <input type="hidden" name="requirements" value={requirements.join('|')} />
                             <div className="space-y-2 mt-2">
                                {requirements.map((req, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <p className="flex-grow p-2 bg-muted rounded-md text-sm">{req}</p>
                                        <Button variant="ghost" size="icon" type="button" onClick={() => handleRemoveRequirement(req)}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex gap-2 mt-4">
                                <Textarea 
                                    placeholder="Add a new requirement" 
                                    value={newRequirement}
                                    onChange={(e) => setNewRequirement(e.target.value)}
                                    rows={2}
                                />
                                <Button variant="outline" type="button" onClick={handleAddRequirement}>Add</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" type="button" asChild>
                        <Link href="/">Cancel</Link>
                    </Button>
                    <SubmitButton className="bg-accent hover:bg-accent/90">Preview & Post Job</SubmitButton>
                </div>
            </form>
        </div>
    );
}
