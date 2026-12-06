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