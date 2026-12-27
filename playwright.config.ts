import {defineConfig} from '@playwright/test';

export default defineConfig({
    testDir: './examples',
    use: {
        baseURL: 'http://localhost:4200',
        browserName: 'chromium',
    },
    webServer: {
        command: 'npm start',
        url: 'http://localhost:4200',
        reuseExistingServer: false,
    },
});
