import { AuthRepository } from './repository.js';
import { AppError } from '@repo/utils';
import { type z } from 'zod';
import { type verifyOtpSchema } from './schema.js';

export class AuthService {
  private repo = new AuthRepository();

  async requestOtp(target: string, type: 'EMAIL' | 'SMS'): Promise<string> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes validity

    await this.repo.createOtp({
      id: `otp_${Math.random().toString(36).substring(2, 11)}`,
      type,
      target,
      code,
      expiresAt,
      verified: false,
    });

    return code;
  }

  async verifyOtp(input: z.infer<typeof verifyOtpSchema>): Promise<boolean> {
    const otp = await this.repo.findOtp(input.target, input.code);
    if (!otp) {
      throw AppError.validation('Invalid OTP code.');
    }
    if (otp.expiresAt < new Date()) {
      throw AppError.validation('OTP code has expired.');
    }
    if (otp.verified) {
      throw AppError.validation('OTP code has already been verified.');
    }

    await this.repo.markOtpVerified(otp.id);
    return true;
  }
}
