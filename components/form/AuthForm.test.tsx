import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AuthForm from './AuthForm';

describe('AuthForm Component', () => {
	it('renders email and password fields', () => {
		render(<AuthForm />);
		expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
	});
});
