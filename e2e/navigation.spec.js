import { expect, test } from '@playwright/test';

test('a visitor goes through every page', async ({ page }) => {
  const missing = [];
  page.on('response', (response) => {
    if (response.status() >= 400) {
      missing.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('یک کامیت چطور به دست کاربر می‌رسد؟');
  await page.getByLabel('رمز یا توکنی در کد نیست').check();
  await expect(page.getByRole('status')).toHaveText('۱ از ۳ انجام شد');

  await page.getByRole('link', { name: 'دیدن مراحل' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('مراحل پایپ‌لاین');
  await expect(page.getByRole('article')).toHaveCount(6);

  await page.getByRole('navigation').getByRole('link', { name: 'استقرار و بازگشت' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('استقرار و بازگشت');
  await expect(page.getByRole('listitem')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'چرا کامیت، نه latest؟' })).toBeVisible();

  // With a wrong base path the page's script, style or font would be a 404.
  expect(missing).toEqual([]);
});

test('a page opens from its own address, and survives a reload', async ({ page }) => {
  await page.goto('./#/pipeline');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('مراحل پایپ‌لاین');
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('مراحل پایپ‌لاین');
});

test('an unknown address shows the not-found page', async ({ page }) => {
  await page.goto('./#/nowhere');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('این صفحه وجود ندارد');
});
