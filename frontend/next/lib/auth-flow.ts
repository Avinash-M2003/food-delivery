const REGISTER_KEY = 'auth:register';
const RECOVER_KEY = 'auth:recover';

export type RegisterDraft = {
  name: string;
  email: string;
  phone: string;
  target: string;
  otpType: 'email' | 'sms';
};

export type RecoverDraft = {
  target: string;
  otpType: 'email' | 'sms';
};

function getSessionStorage() {
  if (typeof window === 'undefined') return null;
  return window.sessionStorage;
}

export function saveRegisterDraft(draft: RegisterDraft) {
  getSessionStorage()?.setItem(REGISTER_KEY, JSON.stringify(draft));
}

export function getRegisterDraft(): RegisterDraft | null {
  const raw = getSessionStorage()?.getItem(REGISTER_KEY);
  return raw ? (JSON.parse(raw) as RegisterDraft) : null;
}

export function clearRegisterDraft() {
  getSessionStorage()?.removeItem(REGISTER_KEY);
}

export function saveRecoverDraft(draft: RecoverDraft) {
  getSessionStorage()?.setItem(RECOVER_KEY, JSON.stringify(draft));
}

export function getRecoverDraft(): RecoverDraft | null {
  const raw = getSessionStorage()?.getItem(RECOVER_KEY);
  return raw ? (JSON.parse(raw) as RecoverDraft) : null;
}

export function clearRecoverDraft() {
  getSessionStorage()?.removeItem(RECOVER_KEY);
}

export function detectOtpType(value: string): 'email' | 'sms' {
  return value.includes('@') ? 'email' : 'sms';
}

export function detectOtpChannel(value: string): 'EMAIL' | 'SMS' {
  return value.includes('@') ? 'EMAIL' : 'SMS';
}
