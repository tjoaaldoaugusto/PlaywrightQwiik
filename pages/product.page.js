const selector = require ('../object-repo/selector.js');
const sortOptions = selector.product.sortOptions;

module.exports = class ProductPage {
    constructor (page) {
        this.page = page;
    }

    async sortBy(option) {
        await this.page.waitForSelector(selector.product.sorting, { state: 'visible', timeout: 5000 });
        const value = selector.product.sortOptions[option];
        if (!value) throw new Error(`Invalid sorting option: ${option}`);
        await this.page.selectOption(selector.product.sorting, value);
    }

    async getProductPrices() {
        return await this.page.$$eval(selector.product.productPrices, prices => prices.map (p => parseFloat(p.textContent.replace('$', ''))));
    }

    async addFirstProducttoCart() {
        await this.page.click(selector.product.productAdd1);
        await this.page.click(selector.product.productAdd2);
    }

    async goToCart() {
        console.log('DEBUG: cart selector =', selector.product.cart);
        await this.page.click(selector.product.cart);
    }
}