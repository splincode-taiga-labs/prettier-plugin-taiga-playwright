import assert from 'node:assert/strict';
import {test} from 'node:test';
import {format} from 'prettier';

import * as plugin from '../dist/index.js';

const options = {parser: 'typescript', plugins: [plugin]};
const input = [
    "test('salary', async () => {",
    "  await test.step('Arrange', async () => {});",
    "  await test.step('Act', async () => {});",
    "  await test.step('Assert', async () => {});",
    '});',
].join('\n');

test('separates AAA steps and is idempotent', async () => {
    const result = await format(input, options);

    assert.match(result, /\n\n\s*await test\.step\(["']Act/);
    assert.match(result, /\n\n\s*await test\.step\(["']Assert/);
    assert.equal(await format(result, options), result);
});

test('does not change unrelated TypeScript formatting', async () => {
    const source = 'const value = 42;';

    assert.equal(
        await format(source, options),
        await format(source, {parser: 'typescript'}),
    );
});
