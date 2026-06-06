import { z } from 'zod';

export const RoleEnum = z.enum(['ORG_ADMIN', 'BRANCH_ADMIN', 'USER', 'VENDOR', 'DELIVERY_PARTNER']);

export const loginSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().min(10).optional(),
  password: z.string().min(6).optional(),
  otp: z.string().length(6).optional(),
}).refine((data) => data.email || data.phone, {
  message: "Either email or phone must be provided",
  path: ["email", "phone"]
});

export const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
});

export const verifyOtpSchema = z.object({
  target: z.string(),
  code: z.string().length(6),
  type: z.enum(['email', 'sms'])
});

export const resetPasswordSchema = z.object({
  token: z.string(),
  newPassword: z.string().min(6)
});

export const forgotPasswordSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().min(10).optional(),
}).refine((data) => data.email || data.phone, {
  message: 'Either email or phone must be provided',
});

export const setPasswordSchema = z
  .object({
    password: z.string().min(8),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword'],
  });
