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
import { recoverIdentitySchema } from '@/lib/auth-schemas';
import { detectOtpChannel, detectOtpType, saveRecoverDraft } from '@/lib/auth-flow';
import { trpc } from '@/trpc/client';

type RecoverValues = z.infer<typeof recoverIdentitySchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const requestOtp = trpc.auth.requestOtp.useMutation();
  const form = useForm<RecoverValues>({
    resolver: zodResolver(recoverIdentitySchema),
    defaultValues: { email: '', phone: '' },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setFormError(undefined);
    const target = (values.email?.trim() || values.phone?.trim()) as string;
    try {
      await requestOtp.mutateAsync({ target, type: detectOtpChannel(target) });
      saveRecoverDraft({ target, otpType: detectOtpType(target) });
      router.push('/forgot-password/verify');
    } catch {
      setFormError('Could not send OTP. Please try again.');
    }
  });

  return (
    <div>
      <AuthHeader title="Recover password" description="Enter your email or phone to receive an OTP" />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@company.com" {...field} />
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
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="+1234567890" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <LoadingButton type="submit" className="w-full" loading={form.formState.isSubmitting || requestOtp.isLoading}>
            Send OTP
          </LoadingButton>
        </form>
      </Form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
