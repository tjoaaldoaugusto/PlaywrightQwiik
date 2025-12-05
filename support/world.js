const { setWorldConstructor } = require('@cucumber/cucumber');
const { setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

class CustomWorld {

  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
  } 

  async launchBrowser() {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    console.log("DEBUG: this.page created", !!this.page);
  }

  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
    }    
  }
}

setWorldConstructor(CustomWorld);
setDefaultTimeout(60 * 1000);