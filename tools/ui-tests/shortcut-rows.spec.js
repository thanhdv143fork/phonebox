// The Shortcut grid's Rows option: 0 (automatic) fits every key as before; a set number of rows keeps rows × columns
// cells and shows the first keys that fit, and the layout editor locks the picker once that many keys are ticked.
const { test, expect } = require('@playwright/test');

const sc = (id) => ({ id, label: 'Key ' + id, icon: '⭐', color: '#6b7280', cmd: 'builtin:keys' });
const SHORTCUTS = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map(sc);

async function panel(page, options) {
  await page.addInitScript((config) => localStorage.setItem('pb-demo-config', config), JSON.stringify({
    night: { enabled: false }, rules: [], shortcuts: SHORTCUTS,
    pages: [{ id: 'rows-test', title: 'Keys', widgets: [{ id: 'g', type: 'shortcuts', x: 0, y: 0, w: 12, h: 4, options }] }],
  }));
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto('/panel/');
  return page.locator('[data-id="rows-test"] .deck-grid');
}

test('automatic rows fit every key', async ({ page }) => {
  const grid = await panel(page, { columns: 3 });
  await expect(grid.locator('.key')).toHaveCount(7);
  expect(await grid.evaluate((el) => el.style.gridTemplateRows)).toBe('repeat(3, 1fr)');
});

test('a set number of rows shows the first rows × columns keys in a fixed grid', async ({ page }) => {
  const grid = await panel(page, { columns: 3, rows: 2 });
  await expect(grid.locator('.key')).toHaveCount(6);
  await expect(grid.locator('.key').last()).toContainText('Key f');
  expect(await grid.evaluate((el) => [el.style.gridTemplateColumns, el.style.gridTemplateRows])).toEqual(['repeat(3, 1fr)', 'repeat(2, 1fr)']);
});

test('fewer ticked keys than cells keep the cells at their size', async ({ page }) => {
  const grid = await panel(page, { columns: 4, rows: 2, ids: ['a', 'b'] });
  await expect(grid.locator('.key')).toHaveCount(2);
  expect(await grid.evaluate((el) => [el.style.gridTemplateColumns, el.style.gridTemplateRows])).toEqual(['repeat(4, 1fr)', 'repeat(2, 1fr)']);
});

async function picker(page, options) {
  await page.goto('/settings/#pages');
  await page.waitForFunction(() => typeof cfg === 'object' && cfg && typeof optionField === 'function' && typeof widgetDef === 'function' && widgetDef('shortcuts'));
  await page.evaluate(({ shortcuts, options }) => {
    cfg.shortcuts = shortcuts;
    window.__w = { id: 'g', type: 'shortcuts', options };
    document.getElementById('probe')?.remove();
    const box = document.createElement('div');
    box.id = 'probe';
    box.append(optionField(window.__w, widgetDef('shortcuts').options.find((o) => o.key === 'ids'), () => {}));
    document.body.prepend(box);
  }, { shortcuts: SHORTCUTS, options });
  return page.locator('#probe');
}

test('the picker locks the other keys once rows × columns are ticked, and says so', async ({ page }) => {
  const probe = await picker(page, { columns: 2, rows: 1, ids: ['a'] });
  const boxes = probe.locator('input[type=checkbox]');
  await expect(probe.locator('.hint.warn')).toBeHidden();
  await boxes.nth(1).check();
  await expect(probe.locator('.hint.warn')).toHaveText('Full: 2 of 2 keys. Add rows or columns to add more.');
  await expect(boxes.nth(2)).toBeDisabled();
  await expect(boxes.nth(0)).toBeEnabled(); // a ticked key can still be unticked
  await boxes.nth(0).uncheck();
  await expect(boxes.nth(2)).toBeEnabled();
  await expect(probe.locator('.hint.warn')).toBeHidden();
  expect(await page.evaluate(() => window.__w.options.ids)).toEqual(['b']);
});

test('with no key ticked the picker says when there are more keys than fit', async ({ page }) => {
  const probe = await picker(page, { columns: 3, rows: 2, ids: [] });
  await expect(probe.locator('.hint.warn')).toHaveText('Only the first 6 of 7 keys fit. Add rows or columns to show them all.');
});

test('automatic rows never lock the picker', async ({ page }) => {
  const probe = await picker(page, { columns: 1, ids: ['a', 'b', 'c'] });
  await expect(probe.locator('input[type=checkbox]:disabled')).toHaveCount(0);
  await expect(probe.locator('.hint.warn')).toBeHidden();
});
