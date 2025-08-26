'use server';

import { z } from 'zod';
import { suggestSkills } from '@/ai/flows/suggest-skills';
import { redirect } from 'next/navigation';

const profileSchema = z.object({
  profileSummary: z
    .string({
      required_error: 'Profile summary is required.',
    })
    .min(50, { message: 'Profile summary must be at least 50 characters long.' })
    .max(2000, { message: 'Profile summary must be at most 2000 characters long.' }),
});

export interface SkillSuggestionState {
  skills?: string[];
  errors?: {
    profileSummary?: string[];
  };
  message?: string;
}

export async function getSkillSuggestions(
  prevState: SkillSuggestionState,
  formData: FormData
): Promise<SkillSuggestionState> {
  const validatedFields = profileSchema.safeParse({
    profileSummary: formData.get('profileSummary'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }
  
  try {
    const result = await suggestSkills({ profileSummary: validatedFields.data.profileSummary });
    if (!result || !result.suggestedSkills || result.suggestedSkills.length === 0) {
        return { message: "Our AI couldn't suggest any skills based on your summary. Please try rephrasing or adding more details." }
    }
    return { skills: result.suggestedSkills };
  } catch (error) {
    console.error('Error suggesting skills:', error);
    return { message: 'An unexpected error occurred on our end. Please try again later.' };
  }
}

// --- Apply for Job Action ---

const applySchema = z.object({
  coverLetter: z.string().min(10, { message: 'Cover letter must be at least 10 characters.' }),
  resume: z.any().optional(), // In a real app, you'd have more robust file validation
  jobId: z.string(),
});

export interface ApplyState {
  success?: boolean;
  errors?: {
    coverLetter?: string[];
    resume?: string[];
  };
  message?: string;
}

export async function applyForJob(
  prevState: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  // TODO: Check for authenticated user

  const validatedFields = applySchema.safeParse({
    coverLetter: formData.get('coverLetter'),
    resume: formData.get('resume'),
    jobId: formData.get('jobId'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }

  // In a real app, you would:
  // 1. Upload the resume to Firebase Storage.
  // 2. Create a new document in the 'applications' collection in Firestore.
  // 3. The document would include the storage URL, cover letter, user ID, job ID, etc.
  // 4. Handle potential errors during the process.

  console.log('Application submitted for job:', validatedFields.data.jobId);
  console.log('Cover Letter:', validatedFields.data.coverLetter);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  return { success: true, message: "Your application was submitted successfully!" };
}

// --- Create Job Action ---
const jobSchema = z.object({
    jobTitle: z.string().min(3, { message: "Job title must be at least 3 characters." }),
    // Add other fields from your form here
});

export interface CreateJobState {
  success?: boolean;
  errors?: {
    jobTitle?: string[];
    // Add other fields
  };
  message?: string;
}


export async function createJob(
    prevState: CreateJobState,
    formData: FormData
): Promise<CreateJobState> {
    const validatedFields = jobSchema.safeParse({
        jobTitle: formData.get('job-title'),
        // get other fields
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Validation failed. Please check your input.',
        };
    }
    
    // Here you would typically save to your database (e.g., Firestore)
    // For now, we'll just log it and simulate a success
    console.log("New Job to be created:", validatedFields.data);

    // Simulate DB operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, message: 'Job has been posted successfully!' };
}
