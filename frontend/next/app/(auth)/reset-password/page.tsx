'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { AuthHeader } from '@/components/auth/auth-header';
import { PasswordField } from '@/components/auth/password-field';
import { PasswordStrength } from '@/components/auth/password-strength';
import { FormError } from '@/components/error/form-error';
import { LoadingButton } from '@/components/loading/loading-button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { authClient } from '@/lib/auth-client';
import { resetPasswordSchema } from '@/lib/auth-schemas';
import { clearRecoverDraft, getRecoverDraft } from '@/lib/auth-flow';

type PasswordValues = z.infer<typeof resetPasswordSchema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [success, setSuccess] = useState(false);
  const [draft, setDraft] = useState<ReturnType<typeof getRecoverDraft>>(null);

  const form = useForm<PasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const password = form.watch('password');

  useEffect(() => {
    const stored = getRecoverDraft();
    if (!stored) {
      router.replace('/forgot-password');
      return;
    }
    setDraft(stored);
  }, [router]);

  if (!draft) return null;

  const onSubmit = form.handleSubmit(async (values) => {
    setFormError(undefined);
    const result = await authClient.resetPassword({
      newPassword: values.password,
    });

    if (result.error) {
      setFormError(result.error.message ?? 'Could not reset password');
      return;
    }

    clearRecoverDraft();
    setSuccess(true);
    setTimeout(() => router.push('/login'), 2000);
  });

  if (success) {
    return (
      <div className="text-center">
        <AuthHeader title="Password updated" description="Password updated successfully. Redirecting to sign in..." />
      </div>
    );
  }

  return (
    <div>
      <AuthHeader title="Reset password" description="Choose a new password for your account" />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
                <FormControl>
                  <PasswordField autoComplete="new-password" {...field} />
                </FormControl>
                <PasswordStrength password={password} />
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm password</FormLabel>
                <FormControl>
                  <PasswordField autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <LoadingButton type="submit" className="w-full" loading={form.formState.isSubmitting}>
            Reset Password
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
