module.exports = {
  default: {
    require: [
      "/Users/aldoaugusto/AutomationProject/Playwright-Qwiik/tests/steps/**/*.js",
      "/Users/aldoaugusto/AutomationProject/Playwright-Qwiik/support/*.js"
    ],
    publishQuiet: true,
    format: [
      "progress",
      "json:reports/report.json"
    ],
    paths: [
      "/Users/aldoaugusto/AutomationProject/Playwright-Qwiik/tests/features/*.feature"
    ]
  }
};