import taiga from '@taiga-ui/prettier-config';

import * as playwright from './src/index.ts';

export default {
    ...taiga,
    overrides: [
        ...(taiga.overrides ?? []),
        {
            files: ['**/*.spec.ts', '**/*.pw.ts'],
            options: {
                plugins: [
                    ...(taiga.plugins ?? []),
                    ...(taiga.overrides ?? []).flatMap(
                        ({options}) => options.plugins ?? [],
                    ),
                    playwright,
                ],
            },
        },
    ],
};
