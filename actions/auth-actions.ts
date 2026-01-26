'use server';

import { Response } from '@/components/form/types';
import { cookies } from 'next/headers';

export async function signin(_state: Response, formData: FormData): Promise<Response> {
	const rawEmail = formData.get('email');
	const rawPassword = formData.get('password');

	const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';
	const password = typeof rawPassword === 'string' ? rawPassword : '';

	if (!email || !password) {
		return { ok: false, error: 'Email and password are required' };
	}

	const emailValid = /.+@.+\..+/.test(email);
	if (!emailValid) {
		return { ok: false, error: 'Invalid email address' };
	}

	const isDevMatch = process.env.DEV_EMAIL && email === process.env.DEV_EMAIL;
	const passOk = password.length >= 6;

	if (isDevMatch && passOk) {
		(await cookies()).set('session', 'dev', {
			httpOnly: true,
			secure: true,
			sameSite: 'lax',
			path: '/',
		});
		return { ok: true };
	}

	return { ok: false, error: 'Invalid credentials' };
}

export async function signout(): Promise<Response> {
	try {
		// TODO
    return { ok: true };
  } catch (e) {
    console.error('Sign out error:', e);
    return { 
			ok: false,
			// TODO Translate
			error: 'An error occurred during sign out'
		};
  }
}
