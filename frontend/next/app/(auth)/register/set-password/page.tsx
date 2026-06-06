'use client';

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
import { setPasswordSchema } from '@/lib/auth-schemas';
import { clearRegisterDraft, getRegisterDraft } from '@/lib/auth-flow';

type PasswordValues = z.infer<typeof setPasswordSchema>;

export default function RegisterSetPasswordPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const [draft, setDraft] = useState<ReturnType<typeof getRegisterDraft>>(null);

  const form = useForm<PasswordValues>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  const password = form.watch('password');

  useEffect(() => {
    const stored = getRegisterDraft();
    if (!stored) {
      router.replace('/register');
      return;
    }
    setDraft(stored);
  }, [router]);

  if (!draft) return null;

  const onSubmit = form.handleSubmit(async (values) => {
    setFormError(undefined);
    const result = await authClient.signUp.email({
      email: draft.email,
      password: values.password,
      name: draft.name,
    });

    if (result.error) {
      setFormError(result.error.message ?? 'Registration failed');
      return;
    }

    clearRegisterDraft();
    router.push('/user');
  });

  return (
    <div>
      <AuthHeader title="Set password" description="Step 3 of 3 — secure your account" />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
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
            Create account
          </LoadingButton>
        </form>
      </Form>
    </div>
  );
}
