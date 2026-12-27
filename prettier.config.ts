import taiga from '@taiga-ui/prettier-config';

import * as playwright from './dist/index.js';

export default {
    ...taiga,
    overrides: [
        ...(taiga.overrides ?? []),
        {
            files: ['**/*.spec.ts', '**/*.pw.ts'],
            options: {plugins: [...(taiga.plugins ?? []), playwright]},
        },
    ],
};
