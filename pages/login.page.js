const selector = require ('../object-repo/selector.js');

module.exports = class LoginPage{
    constructor(page){
        this.page = page;
    }

    async login(username, password) {
        await this.page.fill(selector.login.username, username);
        await this.page.fill(selector.login.password, password);
        await this.page.click(selector.login.loginBtn);
        await this.page.waitForSelector('.inventory_list', { timeout: 10000 });
    }
}