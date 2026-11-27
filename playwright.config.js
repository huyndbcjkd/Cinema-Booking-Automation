require('dotenv').config();
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    testDir: './tests',

    timeout: 30000,

    expect: {
        timeout: 5000
    },

    workers: 1,

    retries: 0,

    reporter: 'html',

    use: {

        baseURL: process.env.CINEMA_BASE_URL,

        browserName: 'chromium',

        headless: false,

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'retain-on-failure'

    }

});