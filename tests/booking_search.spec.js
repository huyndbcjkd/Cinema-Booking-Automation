const { test, expect } = require('../fixtures/cinemaFixtures');
const { loadTestData } = require('../utils/loadTestData');
const searchdata = loadTestData('search-data.json');
test.describe('Booking management - seach', () => {

    test.beforeEach(async ({ page, LoginPage, BookingPage }) => {

        await page.goto('home');

        await LoginPage.login.click();

        await LoginPage.filllogin(
            process.env.CINEMA_MANAGER_EMAIL,
            process.env.CINEMA_MANAGER_PASSWORD
        );

        await page.goto('admin/home');

        await BookingPage.clickbookingmanager.click();

        await expect(page).toHaveURL(/\/admin\/bookings/);

    });


    for (const data of searchdata) {
        test(`DDT - ${data.id} - ${data.name}`, async ({ page, BookingPage }) => {

            let beforeIds;

            if (data.type === 'empty') {

                await expect(BookingPage.bookingRows.first()).toBeVisible();

                beforeIds = await BookingPage.getAllBookingIds()
                    .allTextContents();
            }

            await BookingPage.searchclickbutton(data.search);

            await expect(page).toHaveURL(/\/admin\/searchBookings/);
            if (data.type === 'customer' || data.type === 'movie') {

                const columnIndex = data.type === 'customer' ? 2 : 1;

                const label = data.type === 'customer' ? 'CustomerName:' : 'Movie:';

                await expect(BookingPage.bookingRows.first()).toBeVisible();

                const count = await BookingPage.bookingRows.count();

                for (let i = 0; i < count; i++) {

                    const result = BookingPage.searchlocator(
                        i, columnIndex, label
                    );

                    await expect(result).toContainText(data.expected);

                    console.log(await result.innerText());
                }
            }

            else if (data.type === 'noData') {
                await expect(BookingPage.nodata).toBeVisible()
                await expect(BookingPage.nodata).toHaveText(data.expected)
                await expect(BookingPage.bookingRows).toHaveCount(0);

                console.log(await BookingPage.nodata.innerText());

            }
            else if (data.type === 'bookingid') {
                await expect(BookingPage.bookingRows).toHaveCount(1);
                const Booking = BookingPage.getBookingId(0);
                await expect(Booking).toHaveText(data.expected);
                console.log(await Booking.innerText());
            }
            else if (data.type === 'bookingDate' || data.type === 'showDate') {

                await expect(BookingPage.bookingRows.first()).toBeVisible();

                const count = await BookingPage.bookingRows.count();

                for (let i = 0; i < count; i++) {

                    const result = data.type === 'bookingDate'
                        ? BookingPage.getBookingDate(i)
                        : BookingPage.getShowDate(i);

                    console.log('Expected:', data.expected);
                    console.log('Actual:', await result.innerText());

                    await expect(result).toHaveText(data.expected);
                }
            }
            else if (data.type === 'empty') {

                await expect(BookingPage.bookingRows.first()).toBeVisible();

                await expect(BookingPage.getAllBookingIds())
                    .toHaveText(beforeIds);

                console.log('Before:', beforeIds);

                console.log('After:', await BookingPage.getAllBookingIds()
                    .allTextContents());
            }
            else {

                throw new Error('Unknown test type: ' + data.type);

            }
        }
        )
    }
})