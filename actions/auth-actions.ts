'use server';

// TODO Translate this file

import { Response } from '@/components/form/types';
import { getModel } from '@/lib/database';
import * as bcrypt from 'bcrypt';
import { createSession, invalidateAllSessions, invalidateSession, getAuthenticatedUser } from '@/lib/session';
import { setSessionCookie, clearSessionCookie } from '@/lib/cookies';
import { redirect } from 'next/navigation';
import { isValidEmail } from '@/lib/form-utils';

export async function signin(_state: Response, formData: FormData): Promise<Response> {
	try {
		const rawEmail = formData.get('email');
		const rawPassword = formData.get('password');

		const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';
		const password = typeof rawPassword === 'string' ? rawPassword : '';

		if (!email || !password) {
			return { ok: false, error: 'Email and password are required' };
		}

		const emailValid = isValidEmail(email);
		if (!emailValid) {
			return { ok: false, error: 'Invalid email address' };
		}

		const User = await getModel('User');
		const dbUser = await User.findOne({ where: { email } });

		if (!dbUser) {
			return { ok: false, error: 'Invalid credentials' };
		}

		const dbPassword = dbUser.get('password') as string | undefined;
		if (!dbPassword) {
			return { ok: false, error: 'Invalid credentials' };
		}

		const isMatch = await bcrypt.compare(password, dbPassword);
		if (!isMatch) {
			return { ok: false, error: 'Invalid credentials' };
		}

		const userId = dbUser.get('id') as number;

		await invalidateAllSessions(userId);
		const session = await createSession(userId);
		await setSessionCookie(session.id);

		redirect('/account');
	} catch (error) {
		console.error('Sign in error:', error);
		return { ok: false, error: 'An error occurred during sign in' };
	}
}

export async function signout(): Promise<Response> {
	try {
		const auth = await getAuthenticatedUser();

		await clearSessionCookie();

		if (auth?.session?.id) {
			await invalidateSession(auth.session.id);
		} else {
			const userId = auth?.user?.get('id') as number | undefined;
			if (userId) {
				await invalidateAllSessions(userId);
			}
		}

    return { ok: true };
  } catch (e) {
    console.error('Sign out error:', e);
    return { 
			ok: false,
			error: 'An error occurred during sign out'
		};
  }
}
