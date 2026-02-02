import { randomBytes } from 'crypto';
import { QueryTypes, Sequelize } from 'sequelize';
import { getSequelize } from './database';
import { getSessionCookie, SESSION_COOKIE_MAX_AGE } from './cookies';

// TODO improve queries using sequelize methods instead of raw SQL;

function generateSessionId(): string {
	return randomBytes(20).toString('hex');
}

export interface Session {
	id: string;
	userId: number;
	expiresAt: Date;
}

export async function createSession(userId: number): Promise<Session> {
	const sequelize = (await getSequelize()) as unknown as Sequelize;
	const now = new Date();
	const sessionId = generateSessionId();
	const session: Session = {
		id: sessionId,
		userId,
		expiresAt: new Date(now.getTime() + 1000 * SESSION_COOKIE_MAX_AGE)
	};

	await sequelize.query(
		'INSERT INTO user_sessions (id, user_id, expires_at) VALUES (:id, :userId, :expiresAt)',
		{
			replacements: {
				id: session.id,
				userId: session.userId,
				expiresAt: Math.floor(session.expiresAt.getTime() / 1000)
			},
			type: QueryTypes.INSERT
		}
	);

	return session;
}

export async function validateSession(sessionId: string): Promise<Session | null> {
	const sequelize = (await getSequelize()) as unknown as Sequelize;
	const now = Date.now();

	const rows = await sequelize.query(
		'SELECT id, user_id, expires_at FROM user_sessions WHERE id = :id LIMIT 1',
		{ replacements: { id: sessionId }, type: QueryTypes.SELECT }
	);

	if (!rows || rows.length < 1) {
		return null;
	}

	const row = rows[0] as { id: string; user_id: number; expires_at: number };
	const session: Session = {
		id: row.id,
		userId: row.user_id,
		expiresAt: new Date(row.expires_at * 1000)
	};

	if (now >= session.expiresAt.getTime()) {
		await invalidateSession(sessionId);
		return null;
	}

	if (now >= session.expiresAt.getTime() - (1000 * SESSION_COOKIE_MAX_AGE) / 2) {
		session.expiresAt = new Date(Date.now() + 1000 * SESSION_COOKIE_MAX_AGE);
		await sequelize.query('UPDATE user_sessions SET expires_at = :expiresAt WHERE id = :id', {
			replacements: {
				expiresAt: Math.floor(session.expiresAt.getTime() / 1000),
				id: session.id
			},
			type: QueryTypes.UPDATE
		});
	}

	return session;
}

export async function invalidateSession(sessionId: string): Promise<void> {
	const sequelize = (await getSequelize()) as unknown as Sequelize;
	await sequelize.query('DELETE FROM user_sessions WHERE id = :id', {
		replacements: { id: sessionId },
		type: QueryTypes.DELETE
	});
}

export async function invalidateAllSessions(userId: number): Promise<void> {
	const sequelize = (await getSequelize()) as unknown as Sequelize;
	await sequelize.query('DELETE FROM user_sessions WHERE user_id = :userId', {
		replacements: { userId },
		type: QueryTypes.DELETE
	});
}

export async function getAuthenticatedUser() {
    const sessionId = await getSessionCookie();
    if (!sessionId) return null;

    const session = await validateSession(sessionId);
    if (!session) return null;

    const { getModel } = await import('./database');
    const User = await getModel('User');
    const user = await User.findOne({ where: { id: session.userId } });

    return { session, user };
}