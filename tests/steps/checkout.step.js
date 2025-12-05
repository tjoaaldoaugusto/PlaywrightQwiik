const { Given, When, Then } = require ('@cucumber/cucumber');
const  LoginPage  = require ('../../pages/login.page.js');
const  ProductPage  = require ('../../pages/product.page.js');
const  CheckOutPage  = require ('../../pages/checkout.page.js');
const  CartPage = require('../../pages/cart.page');
const { expect } = require ('@playwright/test');
const { selector } = require ('../../object-repo/selector.js');

When ('I add the products to the cart', async function() {
    this.LoginPage = new LoginPage(this.page);
    this.ProductPage = new ProductPage(this.page);
    this.CartPage = new CartPage(this.page);
    this.CheckOutPage = new CheckOutPage(this.page);
    await this.page.goto("https://www.saucedemo.com/");
    await this.LoginPage.login("standard_user", "secret_sauce");
    await this.page.waitForSelector('.inventory_list');
    await this.ProductPage.addFirstProducttoCart();
    await this.ProductPage.goToCart();
    await this.CartPage.gotoConfirmPage();  
});

When ('I provide the shipping information', async function (dataTable) {
    const [row] = dataTable.rows();
    const [firstName, lastName, postalCode] = row;
    this.CheckOutPage = new CheckOutPage(this.page);
    await this.CheckOutPage.fillInfo(firstName, lastName, postalCode);
});

When ('I review the order', async function(){
    await this.CheckOutPage.reviewOrder();
});

Then ('I able too see successfull order', async function() {
    await this.CheckOutPage.finishOrder();
});