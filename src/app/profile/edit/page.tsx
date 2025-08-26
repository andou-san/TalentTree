
'use client';

import { useActionState, useState, useEffect, useRef } from 'react';
import { getSkillSuggestions, type SkillSuggestionState } from '@/app/actions';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { X, PlusCircle, WandSparkles, AlertTriangle, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useFormStatus } from 'react-dom';


// Mock data, to be replaced with data from Firestore for the logged-in user
const initialProfile = {
    name: "Alex Doe",
    avatarUrl: "https://picsum.photos/100/100?random=10",
    initials: "AD",
    headline: "Senior Frontend Developer at Innovate Inc.",
    location: "New York, NY",
    summary: "Passionate Frontend Developer with 8+ years of experience in creating dynamic and responsive web applications. Skilled in React, Next.js, and building beautiful user interfaces that drive business growth.",
    skills: ["React", "TypeScript", "Next.js", "JavaScript", "CSS", "Tailwind CSS", "Node.js"],
};

const skillSuggesterInitialState: SkillSuggestionState = {
  skills: [],
  errors: {},
  message: '',
};

function SkillSuggestButton({ formAction }: { formAction: (payload: FormData) => void }) {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" formAction={formAction} disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
            ) : (
                <>
                    <WandSparkles className="mr-2 h-4 w-4" />
                    Suggest Skills from Summary
                </>
            )}
        </Button>
    )
}

export default function EditProfilePage() {
    const [userProfile, setUserProfile] = useState(initialProfile);
    const [newSkill, setNewSkill] = useState("");

    // State for AI Skill Suggester
    const [suggesterState, suggesterAction] = useActionState(getSkillSuggestions, skillSuggesterInitialState);
    const summaryRef = useRef<HTMLTextAreaElement>(null);


    const handleAddSkill = (skill: string) => {
        const skillToAdd = skill.trim();
        if (skillToAdd && !userProfile.skills.includes(skillToAdd)) {
            setUserProfile(prev => ({
                ...prev,
                skills: [...prev.skills, skillToAdd]
            }));
            setNewSkill("");
        }
    };

    const handleRemoveSkill = (skillToRemove: string) => {
        setUserProfile(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };
    
    // Wrapper form action to include the summary from the main form state
    const wrappedSuggesterAction = (formData: FormData) => {
        const summary = summaryRef.current?.value;
        const newFormData = new FormData();
        if(summary) {
            newFormData.append('profileSummary', summary);
        }
        suggesterAction(newFormData);
    }


    return (
        <div className="container mx-auto py-10 px-4 max-w-4xl">
            <h1 className="text-4xl font-bold font-headline mb-8">Edit Profile</h1>
            
            <form className="space-y-8">
                {/* Basic Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Basic Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={userProfile.avatarUrl} alt={userProfile.name} />
                                <AvatarFallback className="text-3xl">{userProfile.initials}</AvatarFallback>
                            </Avatar>
                            <Button variant="outline">Change Photo</Button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" defaultValue={userProfile.name} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="headline">Headline</Label>
                                <Input id="headline" defaultValue={userProfile.headline} placeholder="e.g. Senior Frontend Developer" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" defaultValue={userProfile.location} placeholder="e.g. New York, NY" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="summary">Summary</Label>
                            <Textarea 
                                id="summary" 
                                name="profileSummary"
                                defaultValue={userProfile.summary} 
                                rows={5} 
                                placeholder="Tell us about yourself..."
                                ref={summaryRef}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Skills */}
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Skills</CardTitle>
                        <CardDescription>Add skills that are relevant to your experience. Use the AI suggester to get ideas based on your summary.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {userProfile.skills.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-base py-1 pl-3 pr-2">
                                    {skill}
                                    <button type="button" onClick={() => handleRemoveSkill(skill)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                                        <X className="h-3 w-3"/>
                                        <span className="sr-only">Remove {skill}</span>
                                    </button>
                                </Badge>
                            ))}
                        </div>
                        <div className="flex gap-2 mb-6">
                            <Input 
                                placeholder="Add a new skill manually" 
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                onKeyDown={(e) => {
                                    if(e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddSkill(newSkill);
                                    }
                                }}
                            />
                            <Button variant="outline" type="button" onClick={() => handleAddSkill(newSkill)}>Add Skill</Button>
                        </div>

                        {/* AI Skill Suggester Section */}
                        <div className="space-y-4 pt-6 border-t">
                            <SkillSuggestButton formAction={wrappedSuggesterAction} />
                             {suggesterState.errors?.profileSummary && (
                                <p className="text-sm font-medium text-destructive">
                                    {suggesterState.errors.profileSummary[0]}
                                </p>
                            )}
                            {suggesterState.message && (
                                <Alert variant="destructive">
                                    <AlertTriangle className="h-4 w-4" />
                                    <AlertTitle>Suggestion Error</AlertTitle>
                                    <AlertDescription>{suggesterState.message}</AlertDescription>
                                </Alert>
                            )}

                            {suggesterState.skills && suggesterState.skills.length > 0 && (
                                <div className="space-y-3 pt-4">
                                    <h4 className="font-semibold">AI Recommended Skills:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {suggesterState.skills.map((skill) => (
                                            <button key={skill} type="button" onClick={() => handleAddSkill(skill)} className="flex items-center">
                                                <Badge variant="outline" className="text-base py-1 pl-2 pr-3 border-dashed border-primary/80 hover:bg-primary/10 cursor-pointer">
                                                    <PlusCircle className="h-4 w-4 mr-2 text-primary" />
                                                    {skill}
                                                </Badge>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
                
                {/* Experience & Education would be complex list editing UIs, skipping for now */}

                <div className="flex justify-end gap-2">
                    <Button variant="outline" type="button">Cancel</Button>
                    <Button className="bg-accent hover:bg-accent/90">Save Changes</Button>
                </div>
            </form>
        </div>
    )
}
