const axios = require('axios')
const Connection = require('./connection')

module.exports = class Login {
    constructor(username, password) {
        this.username = username;
        this.password = password;
        this.login_url = "";
        this.client_url = "";
        this.StartLogin();
    }

    async StartLogin() {

        console.log("Logging as "+this.username + ":" + this.password);

        const webservice = axios.create({
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        })

        const formData = {
            username: this.username, 
            password: this.password, 
            csrftoken: "", 
            remember_me: "false"
          };

        const login = await webservice.post('https://pt.hubbiz.biz/home/login/request', formData);
        const cookie = login.headers["set-cookie"][0]; 
        const { data: dom } = await webservice.get('https://pt.hubbiz.biz/client', {headers:{cookie}})
    
        let sso = new RegExp("\"sso.ticket\": \"(.+)\"").exec(dom)[1];

        if(sso == null){
            console.log("Erro ao obter sso");
            return;
        }

        new Connection(sso);

    }
}

