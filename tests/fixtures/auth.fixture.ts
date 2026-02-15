import { test as base, expect, Page } from '@playwright/test';

type Fixtures = {
	loggedInPage: Page;
};

function getRequiredEnv(name: 'E2E_USER' | 'E2E_PASS'): string {
	const value = process.env[name];
	if (!value) {
		throw new Error(`${name} is not set`);
	}
	return value;
}

async function logUserIn(page: Page, email?: string, password?: string) {
  await page.goto('/');
  await page.getByLabel('E-mail').fill(email ?? getRequiredEnv('E2E_USER'));
  await page.getByLabel('Senha').fill(password ?? getRequiredEnv('E2E_PASS'));
  await page.getByRole('button', { name: 'Entrar' }).click();
}

export const test = base.extend<Fixtures>({
  loggedInPage: async ({ page }, use) => {
    await logUserIn(page);
    await expect(page.getByRole('heading', { name: 'Bem-vindo ao seu painel!' })).toBeVisible();

    await use(page);

    await page.context().clearCookies();
  }
});

export { expect } from '@playwright/test';
