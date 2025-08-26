'use client';

import { useEffect, useRef, useActionState } from 'react';
import { applyForJob, type ApplyState } from '@/app/actions';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/ui/submit-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { DialogClose } from './ui/dialog';

const initialState: ApplyState = {
  success: false,
  errors: {},
  message: '',
};

interface ApplyFormProps {
  jobId: string;
}

export function ApplyForm({ jobId }: ApplyFormProps) {
  const [state, formAction] = useActionState(applyForJob, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Application Sent!',
        description: state.message,
      });
      formRef.current?.reset();
      // We might want to close the dialog here, which requires more state management
      // For now, we'll just show a success message inside the form.
    }
  }, [state, toast]);

  if (state.success) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold font-headline">Application Submitted!</h3>
        <p className="text-muted-foreground mt-2">The employer will get back to you soon.</p>
        <DialogClose asChild>
          <SubmitButton className="mt-6">Close</SubmitButton>
        </DialogClose>
      </div>
    );
  }

  return (
    <form action={formAction} ref={formRef} className="grid gap-6 py-4">
      <input type="hidden" name="jobId" value={jobId} />
      
      <div className="space-y-2">
        <Label htmlFor="coverLetter" className="font-semibold">Cover Letter</Label>
        <Textarea
          id="coverLetter"
          name="coverLetter"
          placeholder="Briefly explain why you're a good fit for this role..."
          rows={6}
          required
          aria-describedby="cover-letter-error"
        />
        {state.errors?.coverLetter && (
          <p id="cover-letter-error" className="text-sm font-medium text-destructive">
            {state.errors.coverLetter[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="resume" className="font-semibold">Resume (PDF)</Label>
        <Input 
            id="resume" 
            name="resume" 
            type="file" 
            accept=".pdf"
            aria-describedby="resume-error"
            className="file:text-primary file:font-semibold"
        />
         {state.errors?.resume && (
          <p id="resume-error" className="text-sm font-medium text-destructive">
            {state.errors.resume[0]}
          </p>
        )}
      </div>

       {state.message && !state.success && (
        <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Submission Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      <SubmitButton className="w-full bg-accent hover:bg-accent/90">
        Submit Application
      </SubmitButton>
    </form>
  );
}
