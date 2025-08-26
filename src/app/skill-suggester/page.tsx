'use client';

import { useActionState } from 'react';
import { getSkillSuggestions, type SkillSuggestionState } from '@/app/actions';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { SubmitButton } from '@/components/ui/submit-button';
import { AlertTriangle, WandSparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';

const initialState: SkillSuggestionState = {
  skills: [],
  errors: {},
  message: '',
};

export default function SkillSuggesterPage() {
  const [state, formAction] = useActionState(getSkillSuggestions, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.skills && state.skills.length > 0) {
      // The form can be reset on success if desired
      // formRef.current?.reset();
    }
  }, [state]);

  return (
    <div className="container mx-auto py-10">
        <Card className="w-full max-w-3xl mx-auto shadow-lg border-2 border-primary/10">
        <CardHeader>
            <div className="flex items-start sm:items-center gap-4 flex-col sm:flex-row">
                <div className="p-3 bg-primary/10 rounded-lg">
                    <WandSparkles className="w-8 h-8 text-primary" />
                </div>
                <div className="flex flex-col">
                    <CardTitle className="font-headline text-3xl text-primary">AI Skill Suggester</CardTitle>
                    <CardDescription className="mt-1 text-base">
                    Provide a summary of your professional experience, and our AI will suggest key skills to highlight on your profile.
                    </CardDescription>
                </div>
            </div>
        </CardHeader>
        <form action={formAction} ref={formRef}>
            <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="profileSummary" className="font-semibold text-lg">Your Profile Summary</Label>
                <Textarea
                id="profileSummary"
                name="profileSummary"
                placeholder="e.g., Senior Frontend Developer with 8+ years of experience in React, TypeScript, and building scalable, user-centric web applications for the fintech industry..."
                rows={8}
                required
                aria-describedby="summary-error"
                className="bg-white text-base"
                />
                {state.errors?.profileSummary && (
                <p id="summary-error" className="text-sm font-medium text-destructive">
                    {state.errors.profileSummary[0]}
                </p>
                )}
            </div>
            
            {state.message && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Suggestion Error</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                </Alert>
            )}

            </CardContent>
            <CardFooter className="flex flex-col items-start gap-6">
            <SubmitButton className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6 px-8">
                Suggest Skills
            </SubmitButton>

            {state.skills && state.skills.length > 0 && (
                <div className="space-y-4 w-full animate-in fade-in duration-500">
                <h3 className="text-xl font-medium font-headline">Recommended Skills:</h3>
                <div className="flex flex-wrap gap-3">
                    {state.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-md py-2 px-4 bg-primary/10 border border-primary/20 text-primary-dark font-semibold hover:bg-primary/20">
                        {skill}
                    </Badge>
                    ))}
                </div>
                </div>
            )}
            </CardFooter>
        </form>
        </Card>
    </div>
  );
}
