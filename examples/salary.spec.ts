import {expect, test} from '@playwright/test';

test('updates salary', async ({page}) => {
    await test.step('Arrange', async () => {
        await page.setContent(`
            <label>Salary <input value="100000"></label>
            <button onclick="document.querySelector('[role=status]').textContent = document.querySelector('input').value">Save</button>
            <div role="status"></div>
        `);
    });

    await test.step('Act', async () => {
        await page.getByLabel('Salary').fill('150000');
        await page.getByRole('button', {name: 'Save'}).click();
    });

    await test.step('Assert', async () => {
        await expect(page.getByRole('status')).toHaveText('150000');
    });
});
