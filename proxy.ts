import createMiddleware from 'next-intl/middleware';
import { routing } from './routing';

export default createMiddleware(routing);

export const config = {
	// Match everything except Next.js internals and static files
	matcher: ['/((?!_next|api|.*\\..*).*)']
};
