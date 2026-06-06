import { Suspense } from 'react';
import { PageLoader } from '@/components/loading/page-loader';
import { LoginForm } from './login-form';

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoader label="Loading sign in..." />}>
      <LoginForm />
    </Suspense>
  );
}
