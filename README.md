# prettier-plugin-taiga-playwright

[![npm version](https://img.shields.io/npm/v/prettier-plugin-taiga-playwright.svg)](https://www.npmjs.com/package/prettier-plugin-taiga-playwright)

Separates Arrange, Act, and Assert steps with blank lines to keep Playwright tests readable and consistent.

## Usage

```sh
npm i -D prettier prettier-plugin-taiga-playwright
```

```ts
// prettier.config.ts
import type {Config} from 'prettier';

export default {
  overrides: [
    {
      files: ['**/*.spec.ts', '**/*.pw.ts'],
      options: {plugins: ['prettier-plugin-taiga-playwright']},
    },
  ],
} satisfies Config;
```
