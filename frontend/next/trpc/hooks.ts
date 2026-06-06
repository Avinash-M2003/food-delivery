import { trpc } from './client';

export const useRequestOtp = () => trpc.auth.requestOtp.useMutation();
export const useVerifyOtp = () => trpc.auth.verifyOtp.useMutation();
