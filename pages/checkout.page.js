const selector = require ('../object-repo/selector.js');

module.exports = class CheckOutPage {
    constructor (page) {
        this.page = page;
    }

    async fillInfo(firstName, lastName, postalCode) {
        //await this.page.click(selectors.cart); // go to cart
        //await this.page.click(selectors.checkoutBtn); // go to checkout
        //await this.page.waitForURL('**/checkout-step-one.html', { timeout: 15000 });    
        await this.page.waitForSelector(selector.checkOutInfo.firstName, { state: 'visible', timeout: 10000 });
        await this.page.fill(selector.checkOutInfo.firstName, firstName);
        await this.page.fill(selector.checkOutInfo.lastName, lastName);
        await this.page.fill(selector.checkOutInfo.postalCode, postalCode); 
        await this.page.click(selector.checkOutInfo.continueBtn);
        await this.page.waitForSelector(selector.reviewOrder.finishBtn, { state: 'visible', timeout: 10000 });
    }

    async reviewOrder() {
        await this.page.click(selector.reviewOrder.finishBtn);
    }

    async finishOrder() {
        await this.page.waitForSelector(selector.confirmOrder.confirmMsg);
    }
}