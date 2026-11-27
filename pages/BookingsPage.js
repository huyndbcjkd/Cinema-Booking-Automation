
class BookingsPage {
    constructor(page) {
        this.page = page;
        this.clickbookingmanager = page.locator('a[href="/DoubleTCinema/admin/bookings"]');
        this.search = page.locator('#searchValue');
        this.buttonsearch = page.locator('button.btn.btn-sm.btn-primary.form-control.my-2')
        this.rows = page.locator('table.table-bordered tbody tr');
        this.nodata = page.locator('h5').filter({ hasText: 'No data displayed ! Please check again !' });
        this.bookingRows = this.rows.filter({
            has: page.locator('a[href*="/admin/viewBookingDetail/"]')
        });
    }
    searchlocator(rowIndex, columnIndex, label) {
        return this.bookingRows
            .nth(rowIndex)
            .locator('td')
            .nth(columnIndex)
            .locator('p')
            .filter({ hasText: label })
            .locator('span');
    }
    async searchclickbutton(search) {
        await this.search.fill(search);
        await this.buttonsearch.click();

    }
    getBookingId(rowIndex) {
        return this.bookingRows
            .nth(rowIndex)
            .locator('td')
            .nth(0);
    }

    getBookingDate(rowIndex) {
        return this.bookingRows
            .nth(rowIndex)
            .locator('td')
            .nth(4);
    }

    getShowDate(rowIndex) {
        return this.searchlocator(rowIndex, 2, 'ShowTime:');
    }

    getAllBookingIds() {
        return this.bookingRows
            .locator('td:first-child');
    }
}

module.exports = { BookingsPage };