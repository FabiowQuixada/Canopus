import { describe, it, expect, vi, afterEach } from 'vitest';

type CookieStoreMock = {
	set: ReturnType<typeof vi.fn>;
	get: ReturnType<typeof vi.fn>;
	delete: ReturnType<typeof vi.fn>;
};

const loadCookiesModule = async (env = 'test', storeOverrides: Partial<CookieStoreMock> = {}) => {
	vi.resetModules();
	vi.stubEnv('NODE_ENV', env);

	const store: CookieStoreMock = {
		set: vi.fn(),
		get: vi.fn(),
		delete: vi.fn(),
		...storeOverrides
	};

	vi.doMock('next/headers', () => ({
		cookies: () => Promise.resolve(store)
	}));

	const cookiesModule = await import('./cookies');

	return { store, ...cookiesModule };
};

afterEach(() => {
	vi.unstubAllEnvs();
	vi.clearAllMocks();
	vi.resetModules();
});

describe('cookies helpers', () => {
	it('sets session cookie with secure=false outside production', async () => {
		const { store, setSessionCookie } = await loadCookiesModule('test');

		await setSessionCookie('abc123');

		expect(store.set).toHaveBeenCalledWith(
			'session',
			'abc123',
			expect.objectContaining({
				httpOnly: true,
				secure: false,
				sameSite: 'lax',
				path: '/',
				maxAge: 60 * 60 * 24 * 30
			})
		);
	});

	it('sets session cookie with secure=true in production', async () => {
		const { store, setSessionCookie } = await loadCookiesModule('production');

		await setSessionCookie('secure-id');

		expect(store.set).toHaveBeenCalledWith(
			'session',
			'secure-id',
			expect.objectContaining({ secure: true })
		);
	});

	it('returns session id when present', async () => {
		const { store, getSessionCookie } = await loadCookiesModule('test', {
			get: vi.fn(() => ({ value: 'stored-id' }))
		});

		const sessionId = await getSessionCookie();

		expect(store.get).toHaveBeenCalledWith('session');
		expect(sessionId).toBe('stored-id');
	});

	it('returns undefined when session cookie is missing', async () => {
		const { store, getSessionCookie } = await loadCookiesModule('test', {
			get: vi.fn(() => undefined)
		});

		const sessionId = await getSessionCookie();

		expect(store.get).toHaveBeenCalledWith('session');
		expect(sessionId).toBeUndefined();
	});

	it('clears session cookie', async () => {
		const { store, clearSessionCookie } = await loadCookiesModule();

		await clearSessionCookie();

		expect(store.delete).toHaveBeenCalledWith('session');
	});
});
