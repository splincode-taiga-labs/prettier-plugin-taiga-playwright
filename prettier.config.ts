import taiga from '@taiga-ui/prettier-config';

import * as playwright from './src/index.mjs';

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
