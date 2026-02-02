import { cookies } from 'next/headers';

export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days;

const SESSION_COOKIE_NAME = 'session';
const SESSION_COOKIE_OPTIONS = {
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'lax' as const,
	path: '/',
	maxAge: SESSION_COOKIE_MAX_AGE,
};

export async function setSessionCookie(sessionId: string): Promise<void> {
	const cookieStore = await cookies();
	cookieStore.set(SESSION_COOKIE_NAME, sessionId, SESSION_COOKIE_OPTIONS);
}

export async function getSessionCookie(): Promise<string | undefined> {
	const cookieStore = await cookies();
	return cookieStore.get(SESSION_COOKIE_NAME)?.value;
}

export async function clearSessionCookie(): Promise<void> {
	const cookieStore = await cookies();
	cookieStore.delete(SESSION_COOKIE_NAME);
}
