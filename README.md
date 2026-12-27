# prettier-plugin-taiga-playwright

Starter conventions for readable Playwright tests using **Arrange / Act / Assert**.

> This repository is a formatting-conventions starter, not a published Prettier language plugin. Prettier formats TypeScript; ESLint should enforce structural AAA requirements.

## Example

```ts
test('updates salary', async ({ salaryPage }) => {
  await test.step('Arrange', async () => {
    await salaryPage.open();
  });

  await test.step('Act', async () => {
    await salaryPage.salary.fill('150000');
    await salaryPage.save();
  });

  await test.step('Assert', async () => {
    await expect(salaryPage.notification).toBeVisible();
  });
});
```

These `test.step()` labels are visible in Playwright reports and traces.

## Formatting

```bash
npm install
npm run format:check
```

## Next steps

- Implement an AST-based ESLint `require-aaa` rule in a dedicated ESLint package rather than introducing semantic enforcement inside Prettier.
- Support both comment and `test.step()` modes; enforce order and detect duplicates with parser-aware tests.
- Consider a separate Prettier plugin only for formatting behavior that Prettier itself does not support, with idempotence tests and no semantic rewriting.
