import '@testing-library/jest-dom';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

vi.mock('next-intl', () => {
	const React = require('react');
	return {
		useTranslations: () => (key: string) => key,
		IntlProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
	};
});

vi.mock('next-intl/server', () => ({
	getMessages: vi.fn(() => Promise.resolve({})),
	getRequestConfig: vi.fn(),
}));

vi.mock('next/link', () => ({
	default: ({ children, href, ...props }: { children: React.ReactNode; href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
		<a href={href} {...props}>
			{children}
		</a>
	,
}));

vi.mock('next/navigation', () => ({
	useRouter: () => ({
		push: vi.fn(),
		replace: vi.fn(),
		refresh: vi.fn(),
		prefetch: vi.fn(),
		back: vi.fn(),
		forward: vi.fn(),
	}),
	redirect: vi.fn(),
}));

afterEach(() => {
	cleanup();
});
