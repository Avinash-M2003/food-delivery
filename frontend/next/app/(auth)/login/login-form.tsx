'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AuthHeader } from '@/components/auth/auth-header';
import { PasswordField } from '@/components/auth/password-field';
import { FormError } from '@/components/error/form-error';
import { LoadingButton } from '@/components/loading/loading-button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { authClient } from '@/lib/auth-client';
import { emailLoginSchema, otpLoginSchema, phoneLoginSchema } from '@/lib/auth-schemas';
import { detectOtpChannel, detectOtpType } from '@/lib/auth-flow';
import { trpc } from '@/trpc/client';
import type { z } from 'zod';

type EmailValues = z.infer<typeof emailLoginSchema>;
type PhoneValues = z.infer<typeof phoneLoginSchema>;
type OtpValues = z.infer<typeof otpLoginSchema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') ?? '/user';
  const [formError, setFormError] = useState<string>();
  const requestOtp = trpc.auth.requestOtp.useMutation();
  const verifyOtp = trpc.auth.verifyOtp.useMutation();

  const emailForm = useForm<EmailValues>({ resolver: zodResolver(emailLoginSchema), defaultValues: { email: '', password: '' } });
  const phoneForm = useForm<PhoneValues>({ resolver: zodResolver(phoneLoginSchema), defaultValues: { phone: '', password: '' } });
  const otpForm = useForm<OtpValues>({ resolver: zodResolver(otpLoginSchema), defaultValues: { target: '', otp: '' } });

  const onEmailLogin = emailForm.handleSubmit(async (values) => {
    setFormError(undefined);
    const result = await authClient.signIn.email({ email: values.email, password: values.password });
    if (result.error) {
      setFormError(result.error.message ?? 'Login failed');
      return;
    }
    router.push(redirect);
  });

  const onPhoneLogin = phoneForm.handleSubmit(async () => {
    setFormError('Phone password login requires a registered phone account. Use email or OTP for now.');
  });

  const onOtpLogin = otpForm.handleSubmit(async (values) => {
    setFormError(undefined);
    try {
      await verifyOtp.mutateAsync({
        target: values.target,
        code: values.otp,
        type: detectOtpType(values.target),
      });
      router.push(redirect);
    } catch {
      setFormError('Invalid or expired OTP');
    }
  });

  const sendOtp = async () => {
    const target = otpForm.getValues('target');
    if (!target) {
      otpForm.setError('target', { message: 'Enter email or phone first' });
      return;
    }
    setFormError(undefined);
    try {
      await requestOtp.mutateAsync({ target, type: detectOtpChannel(target) });
    } catch {
      setFormError('Could not send OTP');
    }
  };

  return (
    <div>
      <AuthHeader title="Sign in" description="Access your food delivery workspace" />
      <Tabs defaultValue="email" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="email">Email Login</TabsTrigger>
          <TabsTrigger value="phone">Phone Login</TabsTrigger>
          <TabsTrigger value="otp">OTP Login</TabsTrigger>
        </TabsList>

        <FormError message={formError} />

        <TabsContent value="email">
          <Form {...emailForm}>
            <form onSubmit={onEmailLogin} className="space-y-4">
              <FormField
                control={emailForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" autoComplete="email" placeholder="you@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordField autoComplete="current-password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Link href="/forgot-password" className="text-sm text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <LoadingButton type="submit" className="w-full" loading={emailForm.formState.isSubmitting}>
                Log In
              </LoadingButton>
            </form>
          </Form>
        </TabsContent>

        <TabsContent value="phone">
          <Form {...phoneForm}>
            <form onSubmit={onPhoneLogin} className="space-y-4">
              <FormField
                control={phoneForm.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input type="tel" autoComplete="tel" placeholder="+1234567890" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={phoneForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordField autoComplete="current-password" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <LoadingButton type="submit" className="w-full" loading={phoneForm.formState.isSubmitting}>
                Log In
              </LoadingButton>
            </form>
          </Form>
        </TabsContent>

        <TabsContent value="otp">
          <Form {...otpForm}>
            <form onSubmit={onOtpLogin} className="space-y-4">
              <FormField
                control={otpForm.control}
                name="target"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email or phone</FormLabel>
                    <FormControl>
                      <Input placeholder="you@company.com or +1234567890" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={otpForm.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>OTP</FormLabel>
                    <FormControl>
                      <Input inputMode="numeric" maxLength={6} placeholder="123456" className="tracking-widest" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-2">
                <LoadingButton type="button" variant="outline" className="flex-1" loading={requestOtp.isLoading} onClick={sendOtp}>
                  Send OTP
                </LoadingButton>
                <LoadingButton type="submit" className="flex-1" loading={otpForm.formState.isSubmitting || verifyOtp.isLoading}>
                  Verify & Log In
                </LoadingButton>
              </div>
            </form>
          </Form>
        </TabsContent>
      </Tabs>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        No account?{' '}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Create account
        </Link>
      </p>
    </div>
  );
}
