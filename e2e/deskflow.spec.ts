import { test, expect, type Page } from '@playwright/test';

async function login(page: Page, email: string, password: string) {
  // networkidle: wait until React has hydrated, otherwise typing can be lost
  await page.goto('/login', { waitUntil: 'networkidle' });
  await page.getByLabel('Email', { exact: true }).fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
}

test('journey: log in, create a ticket and see it in the list', async ({ page }) => {
  const title = `E2E ticket ${Date.now()}`;

  await login(page, 'cust1@acme.com', 'Password123');
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();

  await page.getByRole('link', { name: 'Tickets', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'My tickets' })).toBeVisible();

  await page.getByRole('button', { name: 'New ticket' }).click();
  await page.getByLabel('Title', { exact: true }).fill(title);
  await page.getByLabel('Description', { exact: true }).fill('Created by the Playwright journey');
  await page.locator('#priority').selectOption('high');
  await page.getByRole('button', { name: 'Create ticket' }).click();

  await expect(page.getByText(/Ticket #\d+ created/)).toBeVisible();
  await expect(page.getByRole('link', { name: title })).toBeVisible();
});

test('a wrong password shows an inline error and does not sign in', async ({ page }) => {
  await login(page, 'cust2@acme.com', 'WrongPassword1');

  await expect(page.getByText('Invalid email or password')).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);

  const cookies = await page.context().cookies();
  expect(cookies.find((c) => c.name === 'df_access')).toBeUndefined();
});

test('a customer opening /admin/users gets the 403 page', async ({ page }) => {
  await login(page, 'cust1@acme.com', 'Password123');
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.goto('/admin/users');
  await expect(page.getByRole('heading', { name: 'Access denied' })).toBeVisible();
  await expect(page.getByText('403', { exact: true })).toBeVisible();
});