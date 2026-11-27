
class CinemaLoginPage {
    constructor(page) {
        this.page = page;

        this.login = page.getByRole('link', { name: 'Đăng nhập' });
        this.mail = page.locator('#email');
        this.password = page.locator('#password');
        this.dangnhap = page.getByRole('button', { name: 'Đăng nhập' })

    }
    async filllogin(mail, password) {
        await this.mail.fill(mail);
        await this.password.fill(password);
        await this.dangnhap.click();

    }
}

module.exports = { CinemaLoginPage };