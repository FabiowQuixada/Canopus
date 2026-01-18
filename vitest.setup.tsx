import '@testing-library/jest-dom';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

vi.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key,
}));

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

afterEach(() => {
	cleanup();
});
