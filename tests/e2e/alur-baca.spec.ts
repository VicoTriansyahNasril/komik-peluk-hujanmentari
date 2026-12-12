import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('layar pembuka muncul sekali, bisa dilewati, lalu beranda tampil', async ({ page }) => {
  await page.goto('/');
  const pembuka = page.getByRole('dialog', { name: 'Pembuka' });
  await expect(pembuka).toBeVisible();
  await page.getByRole('button', { name: 'Lewati' }).click();
  await expect(pembuka).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Peluk Hujan, Peluk Mentari');
  await page.reload();
  await expect(page.getByRole('dialog', { name: 'Pembuka' })).toBeHidden();
});

test('tombol tema mengubah data-theme dan tersimpan setelah reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Lewati' }).click();
  await page.getByRole('button', { name: 'Mode gelap (hujan)' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Mode terang (mentari)' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('pembaca chapter 1: kartu suara, navigasi, menu chapter', async ({ page }) => {
  await page.goto('/baca/1');
  await expect(page.getByText('Dengar hujannya juga?')).toBeVisible();
  await page.getByRole('button', { name: 'Tanpa suara' }).click();
  await expect(page.getByText('Dengar hujannya juga?')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Chapter sebelumnya' })).toBeDisabled();
  await page.getByRole('button', { name: /buka daftar chapter/ }).click();
  await expect(page.locator('#menu-chapter a[aria-current="page"]')).toHaveAttribute(
    'href',
    '/baca/1',
  );
  await page.getByRole('link', { name: 'Chapter berikutnya: Chapter 2' }).click();
  await expect(page).toHaveURL(/\/baca\/2$/);
  // Pilihan suara diingat: kartu tidak muncul lagi.
  await expect(page.getByText('Dengar hujannya juga?')).toBeHidden();
});

test('chapter yang tidak ada → 404', async ({ page }) => {
  const res = await page.goto('/baca/6');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'Chapter ini tidak ditemukan' })).toBeVisible();
});

test('animasi hujan chapter 4 diputar saat panel 2 terlihat dan berhenti saat lewat', async ({
  page,
}) => {
  await page.goto('/baca/4');
  const video = page.locator('video[data-animasi]');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
  await page.locator('#panel-8').scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test.describe('gerak dikurangi', () => {
  test.use({ reducedMotion: 'reduce' });
  test('animasi hujan tidak diputar', async ({ page }) => {
    await page.goto('/baca/4');
    const video = page.locator('video[data-animasi]');
    await video.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
});

for (const rute of ['/', '/baca/1', '/baca/4', '/baca/5', '/baca/6']) {
  test(`aksesibilitas ${rute}`, async ({ page }) => {
    await page.goto(rute);
    await page.waitForTimeout(3200); // tunggu layar pembuka selesai
    const hasil = await new AxeBuilder({ page }).analyze();
    expect(hasil.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}
