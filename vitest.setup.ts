import '@testing-library/jest-dom';
import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// Mock next-intl
vi.mock('next-intl', () => ({
	useTranslations: () => (key: string) => key,
}));

vi.mock('next-intl/server', () => ({
	getMessages: vi.fn(() => Promise.resolve({})),
	getRequestConfig: vi.fn(),
}));

afterEach(() => {
	cleanup();
});
