const axios = require('axios')
const Connection = require('../connection/comet/connection')
const App = require('../../index')

module.exports = class Login {

    constructor(username, password, options) {
        this.username = username;
        this.password = password;
        this.loginUrl = options.loginUrl;
        this.clientUrl = options.clientUrl;
        this.emulatorIp = options.emulatorIp;
        this.emulatorPort = options.emulatorPort;
        this.StartLogin();
    }

    async StartLogin() {

        App.loginLog("Logging as " + this.username + ":" + this.password + " in CrazzY CMS");

        const webservice = axios.create({
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.164 Safari/537.36 OPR/77.0.4054.275' }
        })

        const formData = {
            username: this.username,
            password: this.password
        };

        const { data: loginOutput } = await webservice.post(this.loginUrl, formData);
        var json = JSON.parse(JSON.stringify(loginOutput));

        if (!(json.user.username.toUpperCase() == this.username.toUpperCase())) {
            console.log("Erro ao realizar login!");
            return;
        }

        const { data: dom } = await webservice.get(`${this.clientUrl}?token=${json.token}`);
        //console.log(dom);
        let sso = new RegExp("\"sso.ticket\":\"(.+)\"").exec(dom)[1];
        sso = sso.split("\"")[0];
        if (sso == null || sso == "") {
            App.loginLog("Error getting SSO Ticket");
            return;
        }
        console.log(`${this.clientUrl}?token=${json.token}`);
        App.loginLog(`Login success! -> ${this.username} -> ${sso}`);
        new Connection(sso, this.username, this.emulatorIp, this.emulatorPort);


    }
}

