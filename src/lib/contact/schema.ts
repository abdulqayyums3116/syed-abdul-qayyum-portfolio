import { z } from 'zod';

/** Shared by the server action. Limits match the database CHECK constraints in supabase/migrations. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(100, 'Keep your name under 100 characters.'),
  email: z.string().trim().email('Enter a valid email address.').max(254, 'That email address is too long.'),
  subject: z.string().trim().min(3, 'Add a short subject.').max(150, 'Keep the subject under 150 characters.'),
  message: z.string().trim().min(10, 'Write a little more about what you need.').max(5000, 'Keep the message under 5,000 characters.'),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export type ContactState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string; fieldErrors?: Partial<Record<ContactField, string>>; values?: Partial<ContactInput> };
