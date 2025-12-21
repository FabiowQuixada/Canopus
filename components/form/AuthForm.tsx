'use client';

import EmailField from './fields/EmailField';
import PasswordField from './fields/PasswordField';
import SubmitButton from './buttons/SubmitButton';
import { useActionState } from 'react';
import { signin } from '@/actions/auth-actions';
import ErrorMessage from './alerts/ErrorMessage';

export default function AuthForm() {
  const [state, formAction] = useActionState(signin, { ok: true });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-white">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-200/60 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Use your email and password to continue.</p>
        </div>

        <form className="mt-6 space-y-4" action={formAction}>
          <EmailField />
          <PasswordField required={true} />

          <ErrorMessage {...state} />
          <SubmitButton
            label='Sign in'
            loadingLabel='Signing in…' />
        </form>
      </div>
    </div>
  );
}