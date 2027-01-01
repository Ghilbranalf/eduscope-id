const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('TC-01 Dashboard berhasil dibuka', async ({ page }) => {
  await expect(page).toHaveTitle(/EduScope ID/i);
});

test('TC-02 Bar Chart terlihat', async ({ page }) => {
  await expect(page.locator('#chart1')).toBeVisible();
});

test('TC-03 Doughnut Chart terlihat', async ({ page }) => {
  await expect(page.locator('#chart2')).toBeVisible();
});

test('TC-04 Scatter Plot terlihat', async ({ page }) => {
  await expect(page.locator('#chart3')).toBeVisible();
});

test('TC-05 Filter wilayah tersedia', async ({ page }) => {
  await expect(page.locator('#filterPulau')).toBeVisible();
});

test('TC-06 Filter jenjang tersedia', async ({ page }) => {
  await expect(page.locator('#filterJenjang')).toBeVisible();
});

test('TC-07 Pencarian Jawa Barat', async ({ page }) => {
  await page.locator('#cariProvinsi').fill('Jawa Barat');

  await expect(page.locator('#dataProvinsi tr')).toHaveCount(1);
  await expect(page.locator('#dataProvinsi')).toContainText(/Jawa Barat/i);
});

test('TC-08 Menampilkan 38 provinsi', async ({ page }) => {
  await expect(page.locator('#dataProvinsi tr')).toHaveCount(38);
});

test('TC-09 Mengubah mode grafik batang', async ({ page }) => {
  await page.locator('#modeBar').selectOption('status');
  await expect(page.locator('#modeBar')).toHaveValue('status');
});

test('TC-10 Mengubah Top 10 menjadi semua provinsi', async ({ page }) => {
  await page.locator('#batasBar').selectOption('semua');
  await expect(page.locator('#batasBar')).toHaveValue('semua');
});