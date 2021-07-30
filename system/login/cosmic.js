const axios = require('axios')
const Connection = require('../connection')
const App = require('../../index')

module.exports = class Login {

    constructor(username, password, loginUrl, clientUrl, emulatorIp, emulatorPort) {
        this.username = username;
        this.password = password;
        this.loginUrl = loginUrl;
        this.clientUrl = clientUrl;
        this.emulatorIp = emulatorIp;
        this.emulatorPort = emulatorPort;
        this.login_url = "";
        this.client_url = "";
        this.StartLogin();
    }

    async StartLogin() {

        App.loginLog("Logging as " + this.username + ":" + this.password + " in Cosmic CMS");

        const webservice = axios.create({
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.164 Safari/537.36 OPR/77.0.4054.275' }
        })

        const formData = {
            username: this.username,
            password: this.password,
            csrftoken: "",
            remember_me: "false"
        };

        const login = await webservice.post(this.loginUrl, formData);
        const cookie = login.headers["set-cookie"][0];


        if (login.status != 200 && login.status != 201) {
            App.loginLog(`Erro HTTP ${login.status} ao realizar login.`);
            return;
        } else {

            const { data: dom } = await webservice.get(this.clientUrl, { headers: { cookie } })
            let sso = new RegExp("\"sso.ticket\": \"(.+)\"").exec(dom)[1];
            if (sso == null || sso == "") {
                App.loginLog("Error getting SSO Ticket");
                return;
            }

            //App.loginLog(`Login success! -> ${this.username} -> ${sso}`);
            new Connection(sso, this.username, this.emulatorIp, this.emulatorPort);
        }

    }
}

