const { test: base, expect } = require('@playwright/test');

const { CinemaLoginPage } = require('../pages/CinemeLogintest');
const { BookingsPage } = require('../pages/BookingsPage');

const test = base.extend({

    LoginPage: async ({ page }, use) => {

        const loginPage = new CinemaLoginPage(page);

        await use(loginPage);
    },

    BookingPage: async ({ page }, use) => {

        const bookingPage = new BookingsPage(page);
        // bookingPage là use
        await use(bookingPage);
    }

});

module.exports = { test, expect };