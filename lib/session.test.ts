import { describe, it, expect, vi, afterEach } from 'vitest';
import { QueryTypes } from 'sequelize';

const SESSION_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 30; // 30 days

const setup = async ({
	now = new Date('2026-02-01T00:00:00Z'),
	getSessionCookieImpl,
	getModelImpl,
}: {
	now?: Date;
	getSessionCookieImpl?: ReturnType<typeof vi.fn>;
	getModelImpl?: ReturnType<typeof vi.fn>;
} = {}) => {
	vi.resetModules();
	vi.useFakeTimers();
	vi.setSystemTime(now);

	const query = vi.fn();
	const sequelize = { query };

	const getModel = getModelImpl ?? vi.fn(() => Promise.resolve({ findOne: vi.fn() }));
	vi.doMock('./database', () => ({
		getSequelize: vi.fn(() => Promise.resolve(sequelize)),
		getModel,
	}));

	const getSessionCookie = getSessionCookieImpl ?? vi.fn(() => Promise.resolve('session-id'));
	vi.doMock('./cookies', () => ({ 
    getSessionCookie,
    SESSION_COOKIE_MAX_AGE : SESSION_EXPIRES_IN_SECONDS
  }));

	const sessionModule = await import('./session');

	return { sessionModule, query, getModel, getSessionCookie, now };
};

afterEach(() => {
	vi.useRealTimers();
	vi.clearAllMocks();
	vi.resetModules();
});

describe('createSession', () => {
	it('inserts a session and returns it', async () => {
		const { sessionModule, query, now } = await setup();
		query.mockResolvedValueOnce(undefined);

		const session = await sessionModule.createSession(42);
		const expectedExpiresAt = new Date(now.getTime() + 1000 * SESSION_EXPIRES_IN_SECONDS);

		expect(session.id).toMatch(/^[0-9a-f]{40}$/);
		expect(session.userId).toBe(42);
		expect(session.expiresAt).toEqual(expectedExpiresAt);

		expect(query).toHaveBeenCalledWith(
			'INSERT INTO user_sessions (id, user_id, expires_at) VALUES (:id, :userId, :expiresAt)',
			{
				replacements: {
					id: session.id,
					userId: 42,
					expiresAt: Math.floor(expectedExpiresAt.getTime() / 1000),
				},
				type: QueryTypes.INSERT,
			}
		);
	});
});

describe('validateSession', () => {
	it('returns null when session is missing', async () => {
		const { sessionModule, query } = await setup();
		query.mockResolvedValueOnce([]);

		const result = await sessionModule.validateSession('missing-id');

		expect(result).toBeNull();
		expect(query).toHaveBeenCalledTimes(1);
		expect(query).toHaveBeenCalledWith(
			'SELECT id, user_id, expires_at FROM user_sessions WHERE id = :id LIMIT 1',
			{ replacements: { id: 'missing-id' }, type: QueryTypes.SELECT }
		);
	});

	it('deletes and returns null for expired sessions', async () => {
		const now = new Date('2026-02-01T00:00:00Z');
		const { sessionModule, query } = await setup({ now });

		query
			.mockResolvedValueOnce([
				{ id: 'expired-id', user_id: 7, expires_at: Math.floor((now.getTime() - 1000) / 1000) },
			])
			.mockResolvedValueOnce(undefined);

		const result = await sessionModule.validateSession('expired-id');

		expect(result).toBeNull();
		expect(query).toHaveBeenNthCalledWith(
			1,
			'SELECT id, user_id, expires_at FROM user_sessions WHERE id = :id LIMIT 1',
			{ replacements: { id: 'expired-id' }, type: QueryTypes.SELECT }
		);
		expect(query).toHaveBeenNthCalledWith(
			2,
			'DELETE FROM user_sessions WHERE id = :id',
			{ replacements: { id: 'expired-id' }, type: QueryTypes.DELETE }
		);
	});

	it('extends session when past half-life', async () => {
		const now = new Date('2026-02-01T00:00:00Z');
		const { sessionModule, query } = await setup({ now });

		const expiresAtMs = now.getTime() + (SESSION_EXPIRES_IN_SECONDS / 2 - 10) * 1000;
		query
			.mockResolvedValueOnce([
				{ id: 'renew-id', user_id: 3, expires_at: Math.floor(expiresAtMs / 1000) },
			])
			.mockResolvedValueOnce(undefined);

		const result = await sessionModule.validateSession('renew-id');

		const expectedExpiresAt = new Date(now.getTime() + SESSION_EXPIRES_IN_SECONDS * 1000);
		expect(result).toEqual({
			id: 'renew-id',
			userId: 3,
			expiresAt: expectedExpiresAt,
		});
		expect(query).toHaveBeenNthCalledWith(
			2,
			'UPDATE user_sessions SET expires_at = :expiresAt WHERE id = :id',
			{
				replacements: {
					expiresAt: Math.floor(expectedExpiresAt.getTime() / 1000),
					id: 'renew-id',
				},
				type: QueryTypes.UPDATE,
			}
		);
	});

	it('returns session without extending when still fresh', async () => {
		const now = new Date('2026-02-01T00:00:00Z');
		const { sessionModule, query } = await setup({ now });

		const expiresAtMs = now.getTime() + SESSION_EXPIRES_IN_SECONDS * 1000;
		query.mockResolvedValueOnce([
			{ id: 'fresh-id', user_id: 9, expires_at: Math.floor(expiresAtMs / 1000) },
		]);

		const result = await sessionModule.validateSession('fresh-id');

		expect(result).toEqual({
			id: 'fresh-id',
			userId: 9,
			expiresAt: new Date(expiresAtMs),
		});
		expect(query).toHaveBeenCalledTimes(1);
	});
});

describe('invalidateSession', () => {
	it('deletes the session by id', async () => {
		const { sessionModule, query } = await setup();
		query.mockResolvedValueOnce(undefined);

		await sessionModule.invalidateSession('session-to-delete');

		expect(query).toHaveBeenCalledWith(
			'DELETE FROM user_sessions WHERE id = :id',
			{ replacements: { id: 'session-to-delete' }, type: QueryTypes.DELETE }
		);
	});
});

describe('invalidateAllSessions', () => {
	it('deletes all sessions for a user', async () => {
		const { sessionModule, query } = await setup();
		query.mockResolvedValueOnce(undefined);

		await sessionModule.invalidateAllSessions(22);

		expect(query).toHaveBeenCalledWith(
			'DELETE FROM user_sessions WHERE user_id = :userId',
			{ replacements: { userId: 22 }, type: QueryTypes.DELETE }
		);
	});
});

describe('getAuthenticatedUser', () => {
	it('returns null when no session cookie is present', async () => {
		const getSessionCookie = vi.fn(() => Promise.resolve(undefined));
		const { sessionModule, getModel } = await setup({ getSessionCookieImpl: getSessionCookie });
		const validateSpy = vi.spyOn(sessionModule, 'validateSession');

		const result = await sessionModule.getAuthenticatedUser();

		expect(result).toBeNull();
		expect(validateSpy).not.toHaveBeenCalled();
		expect(getModel).not.toHaveBeenCalled();
	});

	it('returns null when session is invalid', async () => {
		const { sessionModule, getModel } = await setup({
			getSessionCookieImpl: vi.fn(() => Promise.resolve('bad-session')),
		});
		vi.spyOn(sessionModule, 'validateSession').mockResolvedValue(null);

		const result = await sessionModule.getAuthenticatedUser();

		expect(result).toBeNull();
		expect(getModel).not.toHaveBeenCalled();
	});

	it('returns session and user when valid', async () => {
		const now = new Date('2026-02-01T00:00:00Z');
		const userId = 5;
		const sessionId = 'good-session';
		const user = { id: userId, name: 'Ada' };
		const model = { findOne: vi.fn(() => Promise.resolve(user)) };
		const getModel = vi.fn(() => Promise.resolve(model));
		const { sessionModule, query } = await setup({
			now,
			getSessionCookieImpl: vi.fn(() => Promise.resolve(sessionId)),
			getModelImpl: getModel,
		});
		const expiresAt = new Date(now.getTime() + SESSION_EXPIRES_IN_SECONDS * 1000);
		query.mockResolvedValueOnce([
			{ id: sessionId, user_id: userId, expires_at: Math.floor(expiresAt.getTime() / 1000) },
		]);

		const result = await sessionModule.getAuthenticatedUser();

		expect(getModel).toHaveBeenCalledWith('User');
		expect(model.findOne).toHaveBeenCalledWith({ where: { id: userId } });
		expect(result).toEqual({ session: { id: sessionId, userId, expiresAt }, user });
	});
});
