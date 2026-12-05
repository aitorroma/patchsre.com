import { defineConfig } from '@playwright/test';

const port = process.env.PLAYWRIGHT_PORT ?? '4387';
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
 testDir:'./tests',
 use:{baseURL,headless:true},
 webServer:{command:`astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,url:baseURL,reuseExistingServer:false},
 reporter:'list',
});
