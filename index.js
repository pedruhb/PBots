const http = require('http');
const fs = require('fs')
const WebSocket = require('ws');
const Handler = require('./handler');
const port = process.env.PORT || 8080;
const Out = require('./system/packet/out');
const Login = require("./login");
const Functions = require("./system/functions");
const { app, BrowserWindow } = require('electron')
const path = require('path')

var isRandomLook, isRandomWalk, isFlooding, isAction;

const server = http.createServer();
const wss = new WebSocket.Server({ clientTracking: false, noServer: true });

server.on('upgrade', function (request, socket, head) {
    wss.handleUpgrade(request, socket, head, function (ws) {
        wss.emit('connection', ws, request);
    });
});

wss.on('connection', function (ws, request) {

    ws.on('message', function (message) {
        const response = JSON.parse(message);
        switch (response.action) {

            case "get_bot_count":  /// fazer
                ws.send(JSON.stringify({ tipo: "bot_count", connected: 0, accounts: 0 }));
                break;

            case "get_users_online":  /// fazer
                ws.send(JSON.stringify({ tipo: "users_online", amount: 0 }));
                break;

            case "login":
                for (var i in response.data.accounts) { new Login(response.data.accounts[i].username, response.data.accounts[i].password) }
                break;

            case "get_usuarios": /// fazer
                ws.send(JSON.stringify({ tipo: "set_usuarios", data: "" }));
                break;

            case "talk":
                if (response.data.random_bubble == true) bubble = Functions.getRandomInt(1, 11); else bubble = 1;
                if (response.data.talk_shout == true)
                    Handler.sendToBots(Out.Shout(response.data.text, bubble));
                else
                    Handler.sendToBots(Out.Talk(response.data.text, bubble));
                break;

            case "change_motto":
                Handler.sendToBots(Out.ChangeMotto(response.data.motto));
                break;

            case "sign":
                Handler.sendToBots(Out.Sign(response.data.sign_id));
                break;

            case "entry_room":
                Handler.sendToBots(Out.EntryRoom(response.data.room_id));
                break;

            case "send_friend_request":
                Handler.sendToBots(Out.SendFriendRequest(response.data.username));
                break;

            case "random_clothe":
                if (response.data.enabled == true)
                    randomLook();
                else
                    clearInterval(isRandomLook);
                break;

            case "random_walk":
                if (response.data.enabled == true)
                    randomWalk();
                else
                    clearInterval(isRandomWalk);
                break;

            case "flood":
                if (response.data.enabled == true)
                    flood(response.data.text, 10);
                else
                    clearInterval(isFlooding);
                break;

            case "action":
                if (response.data.enabled == true)
                    action(response.data.action_id);
                else
                    clearInterval(isAction);
                break;

            case "respect_user":
                Handler.sendToBots(Out.RespectUser(response.data.user_id));
                break;

        }

    });
    ws.on('close', function () {
    });

});

function randomLook() {
    isRandomLook = setInterval(() => {
        Handler.sendToBots(Out.ChangeLook("M", Functions.getRandomLook()));
    }, 2500);
}

function flood(text, bubble) {
    isFlooding = setInterval(() => {
        Handler.sendToBots(Out.Talk(text, bubble));
    }, 3000);
}

function action(id) {
    isAction = setInterval(() => {
        Handler.sendToBots(Out.Action(id));
    }, 3000);
}

function randomWalk() {
    isRandomWalk = setInterval(() => {
        Handler.sendToBots(Out.Walk(Functions.getRandomInt(1, 66), Functions.getRandomInt(1, 66)));
    }, 500);
}

server.listen(port, () => {
    console.log(`WebSocket server running in ws://localhost:${port}/`);
});

/// Electron
app.on('ready', () => {
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 650,
        titleBarStyle: 'hiddenInset',
        backgroundColor: "#111",
        autoHideMenuBar: true,
        show: false,
    })
    mainWindow.loadFile(path.join(__dirname, '/web/index.html'))
    mainWindow.webContents.openDevTools()
    mainWindow.once('ready-to-show', () => {
        mainWindow.setTitle("PBots 1.0");
        mainWindow.show()
    })
});
    //