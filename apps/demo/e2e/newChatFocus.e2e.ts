// A visitor starting over with the keyboard keeps focus inside the chat.

import { expect, test } from '@playwright/test';

for (const module of ['inline', 'popup', 'panel', 'page']) {
  test(`${module}: New chat returns focus to the question`, async ({ page }) => {
    await page.goto(`/?module=${module}`);
    if (module !== 'inline') {
      await page.locator(module === 'popup' ? '.aic-fab' : '.aic-launcher').click();
    }
    const field = page.getByRole('textbox', { name: 'Ask a question' });
    await field.fill('A calm book');
    await field.press('Enter');
    const reset = page.getByRole('button', { name: 'New chat' });
    await reset.focus();
    await reset.press('Enter');
    await expect(field).toBeFocused();
    await expect(page.locator('.aic-question')).toHaveCount(0);
  });
}
