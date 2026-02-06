import { describe, it, expect, vi, afterEach } from 'vitest';
import { redirect } from 'next/navigation';

const loadAuthActions = async () => {
	vi.resetModules();

	const translations: Record<string, string> = {
		'Messages.invalidCredentials': 'Invalid credentials',
		'Messages.invalidEmail': 'Invalid email address',
		'Messages.unknownError': 'An error occurred during sign out',
	};

	const getTranslations = vi.fn(async () => (key: string) => translations[key] ?? key);
	vi.doMock('next-intl/server', () => ({ getTranslations }));

	const findOne = vi.fn();
	const getModel = vi.fn(() => Promise.resolve({ findOne }));
	vi.doMock('@/lib/database', () => ({ getModel }));

	const compare = vi.fn();
	vi.doMock('bcrypt', () => ({ compare }));

	const createSession = vi.fn();
	const invalidateAllSessions = vi.fn();
	const invalidateSession = vi.fn();
	const getAuthenticatedUser = vi.fn();
	vi.doMock('@/lib/session', () => ({
		createSession,
		invalidateAllSessions,
		invalidateSession,
		getAuthenticatedUser,
	}));

	const setSessionCookie = vi.fn();
	const clearSessionCookie = vi.fn();
	vi.doMock('@/lib/cookies', () => ({ setSessionCookie, clearSessionCookie }));

	const authActions = await import('./auth-actions');

	return {
		authActions,
		findOne,
		getModel,
		compare,
		createSession,
		invalidateAllSessions,
		invalidateSession,
		getAuthenticatedUser,
		setSessionCookie,
		clearSessionCookie,
		redirectMock: vi.mocked(redirect),
	};
};

afterEach(() => {
	vi.clearAllMocks();
});

describe('signin', () => {
	it('returns error when email or password is missing', async () => {
		const { authActions } = await loadAuthActions();

		const formData = new FormData();
		formData.set('email', 'user@example.com');

		const result = await authActions.signin({ ok: true }, formData);

		expect(result).toEqual({ ok: false, error: 'Invalid credentials' });
	});

	it('returns error when email is invalid', async () => {
		const { authActions } = await loadAuthActions();

		const formData = new FormData();
		formData.set('email', 'invalid-email');
		formData.set('password', 'password');

		const result = await authActions.signin({ ok: true }, formData);

		expect(result).toEqual({ ok: false, error: 'Invalid email address' });
	});

	it('returns error when user is not found', async () => {
		const { authActions, findOne } = await loadAuthActions();
		findOne.mockResolvedValueOnce(null);

		const formData = new FormData();
		formData.set('email', 'user@example.com');
		formData.set('password', 'password');

		const result = await authActions.signin({ ok: true }, formData);

		expect(result).toEqual({ ok: false, error: 'Invalid credentials' });
	});

	it('returns error when user password is missing', async () => {
		const { authActions, findOne } = await loadAuthActions();
		findOne.mockResolvedValueOnce({ get: (key: string) => (key === 'password' ? undefined : 1) });

		const formData = new FormData();
		formData.set('email', 'user@example.com');
		formData.set('password', 'password');

		const result = await authActions.signin({ ok: true }, formData);

		expect(result).toEqual({ ok: false, error: 'Invalid credentials' });
	});

	it('returns error when password is invalid', async () => {
		const { authActions, findOne, compare } = await loadAuthActions();
		findOne.mockResolvedValueOnce({ get: (key: string) => (key === 'password' ? 'hash' : 1) });
		compare.mockResolvedValueOnce(false);

		const formData = new FormData();
		formData.set('email', 'user@example.com');
		formData.set('password', 'password');

		const result = await authActions.signin({ ok: true }, formData);

		expect(result).toEqual({ ok: false, error: 'Invalid credentials' });
	});

	it('creates session and redirects on success', async () => {
		const {
			authActions,
			findOne,
			compare,
			createSession,
			invalidateAllSessions,
			setSessionCookie,
			redirectMock,
		} = await loadAuthActions();

		findOne.mockResolvedValueOnce({
			get: (key: string) => {
				if (key === 'password') return 'hash';
				if (key === 'id') return 7;
				return undefined;
			},
		});
		compare.mockResolvedValueOnce(true);
		createSession.mockResolvedValueOnce({ id: 'session-1', userId: 7, expiresAt: new Date() });

		const formData = new FormData();
		formData.set('email', 'user@example.com');
		formData.set('password', 'password');

		const result = await authActions.signin({ ok: true }, formData);

		expect(invalidateAllSessions).toHaveBeenCalledWith(7);
		expect(createSession).toHaveBeenCalledWith(7);
		expect(setSessionCookie).toHaveBeenCalledWith('session-1');
		expect(redirectMock).toHaveBeenCalledWith('/account');
		expect(result).toBeUndefined();
	});
});

describe('signout', () => {
	it('clears session cookie and returns ok', async () => {
		const { 
			authActions,
			clearSessionCookie,
			getAuthenticatedUser,
			invalidateSession
		} = await loadAuthActions();

		getAuthenticatedUser.mockResolvedValueOnce({ session: { id: 'session-1' } });

		const result = await authActions.signout();

		expect(clearSessionCookie).toHaveBeenCalled();
		expect(invalidateSession).toHaveBeenCalledWith('session-1');
		expect(result).toEqual({ ok: true });
	});

	it('returns error when clearSessionCookie fails', async () => {
		const { authActions, clearSessionCookie } = await loadAuthActions();
		clearSessionCookie.mockRejectedValueOnce(new Error('fail'));

		const result = await authActions.signout();

		expect(result).toEqual({ ok: false, error: 'An error occurred during sign out' });
	});
});
