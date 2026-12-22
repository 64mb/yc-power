import {test, expect} from '@playwright/test';

for (const native of [false, true]) {
  test(`wheel scrolls ${native ? 'default sidebar' : 'all clouds'} with percentage list height`, async ({page}) => {
    await page.goto('/tests/fixtures/native-tree.html?scenario=virtual');
    await page.addStyleTag({content: `
      .console-dashboard-layout__aside { height: auto; max-height: 100vh; align-self: flex-start; }
      .cloud-tree-list-container { display: block; height: 100vh; }
      .cloud-tree-list { height: calc(100% - 48px); }
    `});
    await expect(page.locator('.ycp-all-row')).toContainText('30');
    await (native ? page.getByRole('button', {name: 'Default sidebar'}) : page.locator('.ycp-all-row')).click();
    const list = page.locator('.cloud-tree-list');
    await expect.poll(() => list.evaluate(node => node.scrollTop)).toBe(0);
    await list.hover();
    await page.mouse.wheel(0, 400);
    await expect.poll(() => list.evaluate(node => node.scrollTop)).toBeGreaterThan(0);
  });
}
