const { Given, When, Then } = require ('@cucumber/cucumber');
const  LoginPage  = require ('../../pages/login.page.js');
const  ProductPage  = require ('../../pages/product.page.js');
const { expect } = require ('@playwright/test');
const selector = require('../../object-repo/selector.js');

Given ('I am logging as user', async function() {
    console.log("DEBUG: this.page in step =", !!this.page);
    this.LoginPage = new LoginPage(this.page);
    this.ProductPage = new ProductPage(this.page);
    await this.page.goto("https://www.saucedemo.com/");
    await this.LoginPage.login("standard_user", "secret_sauce");
    await this.page.waitForSelector('.inventory_list');
    }
);

When ('I sort a product by {string}', async function(option) {
    await this.ProductPage.sortBy(option);
    await this.page.waitForTimeout(300);
    }
);

Then ('Product should be show sorted by {string}', async function(option) {
    const prices = await this.ProductPage.getProductPrices();

    let expected;
    if (option === "Price low to high") {
        expected = [...prices].sort((a, b) => a - b);
    } else if (option === "Price high to low") {
        expected = [...prices].sort((a, b) => b - a);
    } else {
        throw new Error(`Unknown sorting option: ${option}`);
    }

    expect(prices).toEqual(expected);
    }
);
