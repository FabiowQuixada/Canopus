import { test, expect } from '@/tests/fixtures/auth.fixture';

test('user logs out', async ({ loggedInPage }) => {
  await expect(loggedInPage.getByTestId('user-menu-button')).toBeVisible();
  await loggedInPage.getByTestId('user-menu-button').click();
  await loggedInPage.getByRole('button', { name: 'Sair' }).click();
  
  await expect(loggedInPage.getByRole('button', { name: 'Entrar' })).toBeVisible();
  
  await loggedInPage.goto('/account');
  await expect(loggedInPage.getByRole('button', { name: 'Entrar' })).toBeVisible();
});
