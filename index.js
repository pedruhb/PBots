const Handler = require('./system/handler');
const Out = require('./system/packet/out');
const CosmicLogin = require("./system/login/cosmic");
const Functions = require("./system/functions");
const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const { readFileSync, writeFile } = require('fs');
require('@electron/remote/main').initialize()

var isRandomWalk, isFlooding, Accounts = 0, Connections = 0, mainWindow, roomId;
var enabled = true;

app.on('ready', () => {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 543,
        titleBarStyle: 'hiddenInset',
        autoHideMenuBar: true,
        show: false,
        frame: false,
        transparent: true,
        resizable: false,
        titleBarOverlay: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            enableRemoteModule: true
        }
    })
    mainWindow.loadFile(path.join(__dirname, '/system/gui/PBots.html'))
    // mainWindow.webContents.openDevTools()

    mainWindow.once('ready-to-show', () => {
        mainWindow.setTitle("PBots 1.0");
        mainWindow.show();

        try {
            var json = JSON.parse(readFileSync(path.join(__dirname, '/system/configuration_cache.json'), 'utf8'));
            json.tipo = "set_configuration";
            mainWindow.send("pbots", JSON.stringify(json));
        } catch (eee) { console.log(eee) }

    })

});

ipcMain.on('pbots', function (event, arg) {
    HandleMessage(arg);
});

async function HandleMessage(message) {
    const response = JSON.parse(message);
    switch (response.action) {

        case "get_bot_count":
            mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
            break;

        case "get_users_online":
            mainWindow.send("pbots", JSON.stringify({ tipo: "users_online", amount: Connections }));
            break;

        case "login":
            enabled = true;
            Accounts = 0;
            writeFile(path.join(__dirname, '/system/configuration_cache.json'), `${message}`, function (erro) { });
            for (var i in response.data.accounts) {
                if (enabled == false) return;
                if (response.data.cms == "cosmic") {
                    new CosmicLogin(response.data.accounts[i].username, response.data.password, response.data.loginUrl, response.data.clientUrl, response.data.emulatorIp, response.data.emulatorPort); Accounts++;
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
            }
            break;

        case "talk":
            if (response.data.random_bubble == true) bubble = Functions.getRandomInt(1, 11); else bubble = response.data.bubble;
            if (response.data.type == "talk") {
                Handler.sendToBots(Out.Talk(response.data.text, bubble));
            } else {
                Handler.sendToBots(Out.Shout(response.data.text, bubble));
            }
            break;

        case "change_motto":
            Handler.sendToBots(Out.ChangeMotto(response.data.motto));
            break;

        case "sign":
            Handler.sendToBots(Out.Sign(response.data.sign_id));
            break;

        case "entry_room":
            roomId = response.data.room_id;

            // Handler.sendToBots(Out.GetGuestRoom(roomId));
            // Handler.sendToBots(Out.SimplePacket(1752));
            //Handler.sendToBots(Out.RequestRoomLoadEvent(roomId));
            //Handler.sendToBots(Out.SimplePacket(2519));

            //Handler.sendToBots(Out.aaaa(roomId));
            Handler.sendToBots(Out.EntryRoom(roomId));
            setInterval(() => {
                Handler.sendToBots(Out.aaaa(roomId));
                Handler.sendToBots(Out.SimplePacket(21));
                Handler.sendToBots(Out.SimplePacket(2300));
            }, 200);
            break;

        case "send_friend_request":
            Handler.sendToBots(Out.SendFriendRequest(response.data.username));
            break;

        case "random_clothe":
            Handler.randomLook();
            break;

        case "random_walk":
            if (response.data.enabled == true)
                randomWalk();
            else
                clearInterval(isRandomWalk);
            break;

        case "flood":
            if (response.data.enabled == true) {
                if (response.data.random_bubble == true) bubble = Functions.getRandomInt(1, 11); else bubble = response.data.bubble;
                flood(response.data.text, response.data.type, bubble);
            } else
                clearInterval(isFlooding);
            break;

        case "action":
            Handler.sendToBots(Out.Action(response.data.action_id));
            break;

        case "respect_user":
            Handler.sendToBots(Out.RespectUser(response.data.user_id));
            break;

        case "dance":
            Handler.sendToBots(Out.Dance(response.data.dance_id));
            break;

        case "stop":
            enabled = false;
            Handler.disconnectBots();
            break;

    }
}

function flood(text, type, bubble) {
    isFlooding = setInterval(() => {
        if (type == "talk")
            Handler.sendToBots(Out.Talk(text, bubble));
        else
            Handler.sendToBots(Out.Shout(text, bubble));
    }, 3000);
}

function randomWalk() {
    isRandomWalk = setInterval(() => {
        Handler.randomWalk();
    }, 500);
}

module.exports.loginLog = (message) => {
    //console.log(message);
    mainWindow.send("pbots", JSON.stringify({ tipo: "login_log", log: message }));
}

module.exports.systemLog = (message) => {
    //console.log(message);
    mainWindow.send("pbots", JSON.stringify({ tipo: "system_log", log: message }));
}

module.exports.packetLog = (message) => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "packet_log", log: message }));
}

module.exports.updateCounter = () => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
}
setInterval(() => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
}, 3000);

module.exports.getRoomId = () => {
    return roomId;
}
