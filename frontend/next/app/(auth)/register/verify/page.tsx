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
import { getRegisterDraft } from '@/lib/auth-flow';
import { trpc } from '@/trpc/client';

type OtpValues = z.infer<typeof otpVerifySchema>;

export default function RegisterVerifyPage() {
  const router = useRouter();
  const [formError, setFormError] = useState<string>();
  const verifyOtp = trpc.auth.verifyOtp.useMutation();
  const requestOtp = trpc.auth.requestOtp.useMutation();
  const [draft, setDraft] = useState<ReturnType<typeof getRegisterDraft>>(null);

  const form = useForm<OtpValues>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: { otp: '' },
  });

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
    try {
      await verifyOtp.mutateAsync({
        target: draft.target,
        code: values.otp,
        type: draft.otpType,
      });
      router.push('/register/set-password');
    } catch {
      setFormError('Invalid or expired OTP');
    }
  });

  const resend = async () => {
    setFormError(undefined);
    try {
      await requestOtp.mutateAsync({
        target: draft.target,
        type: draft.otpType === 'email' ? 'EMAIL' : 'SMS',
      });
    } catch {
      setFormError('Could not resend OTP');
    }
  };

  return (
    <div>
      <AuthHeader title="Verify OTP" description={`Code sent to ${draft.target}`} />
      <Form {...form}>
        <form onSubmit={onSubmit} className="space-y-4">
          <FormError message={formError} />
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>One-time password</FormLabel>
                <FormControl>
                  <Input inputMode="numeric" maxLength={6} placeholder="123456" className="text-center tracking-widest" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <LoadingButton type="submit" className="w-full" loading={form.formState.isSubmitting || verifyOtp.isLoading}>
            Verify
          </LoadingButton>
          <LoadingButton type="button" variant="outline" className="w-full" loading={requestOtp.isLoading} onClick={resend}>
            Resend OTP
          </LoadingButton>
        </form>
      </Form>
    </div>
  );
}
