import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SignoutButton from './SignoutButton';

// Mock next/navigation router
const push = vi.fn();
const refresh = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, refresh }),
}));

// Mock signout action
const signoutMock = vi.fn();
vi.mock('@/actions/auth-actions', () => ({
  signout: () => signoutMock(),
}));

// next-intl is mocked in vitest.setup to echo keys

describe('SignoutButton Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders translated label', () => {
    render(<SignoutButton />);

    expect(screen.getByText('Header.Menu.signout')).toBeInTheDocument();
  });

  it('signs out and navigates to home on success', async () => {
    signoutMock.mockResolvedValueOnce({ ok: true });

    render(<SignoutButton />);
    fireEvent.click(screen.getByText('Header.Menu.signout'));

    await waitFor(() => {
      expect(signoutMock).toHaveBeenCalledTimes(1);
      expect(push).toHaveBeenCalledWith('/');
      expect(refresh).toHaveBeenCalledTimes(1);
    });
  });

  it('does not navigate when signout fails', async () => {
    signoutMock.mockResolvedValueOnce({ ok: false });

    render(<SignoutButton />);
    fireEvent.click(screen.getByText('Header.Menu.signout'));

    await waitFor(() => {
      expect(signoutMock).toHaveBeenCalledTimes(1);
      expect(push).not.toHaveBeenCalled();
      expect(refresh).not.toHaveBeenCalled();
    });
  });
});
