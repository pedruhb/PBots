const axios = require('axios')
const Connection = require('../connection/arcturus/connection')
const App = require('../../index')
module.exports = class Login {

    constructor(username, password, options, browser) {
        this.username = username;
        this.password = password;
        this.loginUrl = options.loginUrl;
        this.clientUrl = options.clientUrl;
        this.emulatorIp = options.emulatorIp;
        this.emulatorPort = options.emulatorPort;
        this.browser = browser;
        this.StartLogin();
    }

    async StartLogin() {

        App.loginLog("Logging as " + this.username + ":" + this.password + " in Brain CMS");

        const page = await this.browser.newPage();
        await page.goto(this.loginUrl);
        await page.waitForSelector("input[name='username']");
        await page.type("input[name='username']", this.username);
        await page.type("input[name='password']", this.password);
        await page.click("*[type='submit']");
        await page.goto(this.clientUrl);

        const sso = await page.evaluate(() => {
            var regex = new RegExp("\"sso.ticket\", \"(.+)\"").exec(document.documentElement.innerHTML)[1]
            document.cookie.split(";").forEach(function (c) { document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); });
            return regex;
        })

        await page.close();

        if (sso == null || sso == "") {
            App.loginLog("Error getting SSO Ticket");
            return;
        }

        new Connection(sso, this.username, this.emulatorIp, this.emulatorPort);

    }
}

