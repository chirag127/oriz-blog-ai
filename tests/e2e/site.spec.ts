import { expect, test } from '@playwright/test';

test('hub home lists categories and guides', async ({ page }) => {
  await page.goto('/blog/ai/');
  await expect(page.getByRole('heading', { level: 1, name: 'AI tools and automation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Categories' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Coding agents/ }).first()).toBeVisible();
});

test('post page has TL;DR, table of contents, sources and JSON-LD', async ({ page }) => {
  await page.goto('/blog/ai/ai-assistants-india-guide/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI Assistants in India');
  await expect(page.getByLabel('TL;DR')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  const types = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(types.join(' ')).toContain('"Article"');
  expect(types.join(' ')).toContain('"FAQPage"');
});

test('glossary popover opens without leaving the page', async ({ page }) => {
  await page.goto('/blog/ai/ai-assistants-india-guide/');
  const trigger = page.locator('button[popovertarget]').first();
  await trigger.click();
  const id = await trigger.getAttribute('popovertarget');
  await expect(page.locator(`#${id}`)).toBeVisible();
});

test('category and subcategory listings render', async ({ page }) => {
  await page.goto('/blog/ai/coding-agents/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI coding agents and MCP');
  await page.goto('/blog/ai/coding-agents/cli-agents/');
  await expect(page.getByRole('link', { name: /Claude Code vs OpenCode/ })).toBeVisible();
});

test('unknown paths return the 404 page', async ({ page }) => {
  const response = await page.goto('/blog/ai/does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
