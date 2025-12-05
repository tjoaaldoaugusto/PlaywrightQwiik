const { Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
setDefaultTimeout(60000);

Before(async function () {
  await this.launchBrowser();
  console.log("DEBUG: this.page =", !!this.page);
});

After(async function () {
  await this.closeBrowser();
});