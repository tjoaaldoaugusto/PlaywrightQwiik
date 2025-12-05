const selector = require ('../object-repo/selector.js');

module.exports = class CartPage {
    constructor (page) {
        this.page = page;
    }

    async gotoConfirmPage() {
        await this.page.click(selector.cart.checkOutBtn);
        await this.page.waitForURL('**/checkout-step-one.html');
    } 
}   