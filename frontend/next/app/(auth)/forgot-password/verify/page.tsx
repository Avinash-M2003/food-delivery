'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { AuthHeader } from '@/components/auth/auth-header';
import { FormError } from '@/components/error/form-error';
import { LoadingButton } from '@/components/loading/loading-button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { otpVerifySchema } from '@/lib/auth-schemas';
import { getRecoverDraft } from '@/lib/auth-flow';
import { trpc } from '@/trpc/client';

type OtpValues = z.infer<typeof otpVerifySchema>;

export default function ForgotPasswordVerifyPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const verifyOtp = trpc.auth.verifyOtp.useMutation();
  const [draft, setDraft] = useState<ReturnType<typeof getRecoverDraft>>(null);

  const form = useForm<OtpValues>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: { otp: '' },
  });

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
    try {
      await verifyOtp.mutateAsync({
        target: draft.target,
        code: values.otp,
        type: draft.otpType,
      });
      router.push('/reset-password');
    } catch {
      setFormError('Invalid or expired OTP');
    }
  });

  return (
    <div>
      <AuthHeader title="Verify OTP" description={`Enter the code sent to ${draft.target}`} />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>OTP</FormLabel>
                <FormControl>
                  <Input inputMode="numeric" maxLength={6} placeholder="123456" className="text-center tracking-widest" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <LoadingButton type="submit" className="w-full" loading={form.formState.isSubmitting || verifyOtp.isLoading}>
            Continue
          </LoadingButton>
        </form>
      </Form>
    </div>
  );
}
