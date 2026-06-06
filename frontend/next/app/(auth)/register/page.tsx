'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { AuthHeader } from '@/components/auth/auth-header';
import { FormError } from '@/components/error/form-error';
import { LoadingButton } from '@/components/loading/loading-button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { registerStep1Schema } from '@/lib/auth-schemas';
import { detectOtpChannel, detectOtpType, saveRegisterDraft } from '@/lib/auth-flow';
import { trpc } from '@/trpc/client';

type RegisterValues = z.infer<typeof registerStep1Schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const requestOtp = trpc.auth.requestOtp.useMutation();
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerStep1Schema),
    defaultValues: { name: '', email: '', phone: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setFormError(undefined);
    const target = values.email;
    try {
      await requestOtp.mutateAsync({ target, type: detectOtpChannel(target) });
      saveRegisterDraft({
        ...values,
        target,
        otpType: detectOtpType(target),
      });
      router.push('/register/verify');
    } catch {
      setFormError('Could not send OTP. Please try again.');
    }
  });

  return (
    <div>
      <AuthHeader title="Create account" description="Step 1 of 3 — enter your details" />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" placeholder="john@company.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone number</FormLabel>
                <FormControl>
                  <Input type="tel" autoComplete="tel" placeholder="+1234567890" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <LoadingButton type="submit" className="w-full" loading={form.formState.isSubmitting || requestOtp.isLoading}>
            Continue
          </LoadingButton>
        </form>
      </Form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
