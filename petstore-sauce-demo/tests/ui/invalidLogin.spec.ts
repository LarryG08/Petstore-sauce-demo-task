import { test, expect } from '../../fixtures/uiFixture';

test('Invalid login should show error message', async ({ loginPage, page }) => {
  await loginPage.goto();

  await loginPage.login('invalid_user', 'wrong_password');

  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username and password do not match');
});