import { z } from 'zod';

const email = z.string().trim().min(1, 'Email is required').email('Enter a valid email address');

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z
  .object({
    companyName: z.string().trim().min(2, 'Company name must be at least 2 characters').max(80, 'Company name is too long'),
    name: z.string().trim().min(2, 'Your name must be at least 2 characters').max(80, 'Name is too long'),
    email,
    password: z.string().min(8, 'Password must be at least 8 characters').max(72, 'Password is too long'),
    confirmPassword: z.string().min(1, 'Please repeat your password'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });
  export const createTicketSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(150, 'Title is too long'),
  description: z.string().trim().min(1, 'Description is required').max(5000, 'Description is too long'),
  priority: z.enum(['low', 'medium', 'high'], { message: 'Choose a priority' }),
});
export const commentSchema = z.object({
  body: z.string().trim().min(1, 'Write a comment first').max(2000, 'Comment is too long (2000 characters maximum)'),
});