module.exports = {

    login: {
        username: '#user-name',
        password: '#password',
        loginBtn: '#login-button'
    },

    product: {
        cart: '.shopping_cart_link',
        sorting: '[data-test="product-sort-container"]',
        sortOptions: {
            'Price low to high': 'lohi',
            'Price high to low': 'hilo',
            'Name A to Z': 'az',
            'Name Z to A': 'za'
        },
        productPrices: '.inventory_item_price',
        productAdd1: '(//button[contains(text(), "Add to cart")])[1]',
        productAdd2: '(//button[contains(text(), "Add to cart")])[3]'
    },

    cart: {
        checkOutBtn: '[data-test="checkout"]',
    },

    checkOutInfo: {
        firstName: '[data-test="firstName"]',
        lastName: '[data-test="lastName"]',
        postalCode: '[data-test="postalCode"]',
        continueBtn: '[data-test="continue"]',
    },

    reviewOrder: {
        finishBtn: '[data-test="finish"]',
    },
   
    confirmOrder: {
        confirmMsg: '.complete-header'
    }
}