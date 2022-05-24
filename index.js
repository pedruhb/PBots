const Handler = require('./system/handler');
const Out = require('./system/connection/arcturus/packets');
const CosmicLogin = require("./system/login/cosmic");
const CrazzYLogin = require("./system/login/crazzy");
const BrainLogin = require("./system/login/brain");
const HionixLogin = require("./system/login/hionix");
const Functions = require("./system/functions");
const { app, BrowserWindow, ipcMain, Notification, dialog } = require('electron')
const path = require('path')
const { readFileSync, writeFile, existsSync, mkdirSync } = require('fs');
require('@electron/remote/main').initialize()
const axios = require('axios')
const dataPath = app.getPath('userData');
var pJson = require('./package.json');
const open = require('open');
const { Puppeteer } = require('puppeteer');
const discordrp = require('discord-rich-presence')('871927121411440700');
var puppeteer = require('puppeteer');
var browser;

// Create json folders
if (!existsSync(path.join(dataPath, '/system/'))) mkdirSync(path.join(dataPath, '/system/'));
if (!existsSync(path.join(dataPath, '/system/json/'))) mkdirSync(path.join(dataPath, '/system/json/'));

// Create habbos.json for saving the habbos
if (!existsSync(path.join(dataPath, '/system/json/habbos.json'))) {
    writeFile(path.join(dataPath, '/system/json/habbos.json'), JSON.stringify({ data: [] }), function (erro) { });
}

var puppeteerHeadless = true;
async function startBrowser() {
    browser = await puppeteer.launch({ headless: puppeteerHeadless, executablePath: puppeteer.executablePath().replace('app.asar', 'app.asar.unpacked') });
}
startBrowser();

/// declare vars
var isRandomWalk, isFlooding, Accounts = 0, Connections = 0, mainWindow, roomId;
var enabled = true;

/// rich presence
function setPresence() {
    discordrp.updatePresence({
        state: `${Handler.botCount()} bots connected`,
        details: `Using PBots v${pJson.version}`,
        largeImageKey: 'grande',
        instance: true,
    });
}
setPresence()

/// run the electron
app.on('ready', () => {
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 543,
        icon: path.join(__dirname, '/icon.png'),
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
    //mainWindow.webContents.openDevTools()

    mainWindow.once('ready-to-show', () => {
        mainWindow.setTitle("PBots 1.0");
        mainWindow.show();
        /// load json files
        try {

            if (existsSync(path.join(dataPath, '/system/json/habbos.json'))) {
                var json2 = JSON.parse(readFileSync(path.join(dataPath, '/system/json/habbos.json'), 'utf8'));
                mainWindow.send("pbots", JSON.stringify({ tipo: "set_hoteis", data: json2.data }));
            }
            if (existsSync(path.join(dataPath, '/system/json/configuration_cache.json'))) {
                var json = JSON.parse(readFileSync(path.join(dataPath, '/system/json/configuration_cache.json'), 'utf8'));
                json.tipo = "set_configuration";
                mainWindow.send("pbots", JSON.stringify(json));
            }
        } catch (eee) { console.log(eee) }

    })

});

console.log(path.join(dataPath, '/system/json/habbos.json'));
console.log(path.join(dataPath, '/system/json/configuration_cache.json'));

/// check updates
app.on("ready", () => {
    checkUpdates();
});

/// handle ipc messages
ipcMain.on('pbots', function (event, arg) {
    HandleMessage(arg);
});

/// close app alert
ipcMain.on('closeapp', function () {
    const options = {
        type: 'question',
        buttons: ['Yes', 'No'],
        defaultId: 1,
        title: 'Heads up!',
        message: 'Do you want to close PBots?',
        detail: 'All bots will be disconnected!'
    };
    dialog.showMessageBox(null, options).then(result => {
        if (result.response === 0) {
            try {
                mainWindow.close();
            } catch (e) { console.log(e) }
        }
    });
});

async function HandleMessage(message) {
    try {
        const response = JSON.parse(message);
        switch (response.action) {

            case "switch_p_headless":
                await SwitchPuppeteerHeadless();
                break;

            case "add_habbo":
                if (response.data.habboName == "") return;
                var object = JSON.parse(readFileSync(path.join(dataPath, '/system/json/habbos.json'), 'utf8'));
                object.data.push(response.data);
                writeFile(path.join(dataPath, '/system/json/habbos.json'), JSON.stringify(object), function (erro) { });
                mainWindow.send("pbots", JSON.stringify({ tipo: "set_hoteis", data: object.data }));
                break;

            case "delete_habbo":
                var json2 = JSON.parse(readFileSync(path.join(dataPath, '/system/json/habbos.json'), 'utf8'));
                json2.data[response.data.index] = null;
                json2 = JSON.parse(JSON.stringify(json2));
                writeFile(path.join(dataPath, '/system/json/habbos.json'), JSON.stringify(json2), function (erro) { });
                mainWindow.send("pbots", JSON.stringify({ tipo: "set_hoteis", data: json2.data }));
                break;

            case "get_bot_count":
                mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
                break;

            case "get_users_online":
                mainWindow.send("pbots", JSON.stringify({ tipo: "users_online", amount: Connections }));
                break;

            case "login":
                enabled = true;
                Accounts = 0;
                writeFile(path.join(dataPath, '/system/json/configuration_cache.json'), `${message}`, function (erro) { });
                for (var i in response.data.accounts) {
                    if (enabled == false) return;
                    var jsonHoteis = JSON.parse(readFileSync(path.join(dataPath, '/system/json/habbos.json'), 'utf8')).data;
                    if (jsonHoteis[response.data.hotel].cms == "cosmic") {
                        new CosmicLogin(response.data.accounts[i].username, response.data.password, jsonHoteis[response.data.hotel], browser); Accounts++;
                    } else if (jsonHoteis[response.data.hotel].cms == "crazzy") {
                        new CrazzYLogin(response.data.accounts[i].username, response.data.password, jsonHoteis[response.data.hotel], browser); Accounts++;
                    } else if (jsonHoteis[response.data.hotel].cms == "brain") {
                        new BrainLogin(response.data.accounts[i].username, response.data.password, jsonHoteis[response.data.hotel], browser); Accounts++;
                    } else if (jsonHoteis[response.data.hotel].cms == "hionix") {
                        new HionixLogin(response.data.accounts[i].username, response.data.password, jsonHoteis[response.data.hotel], browser); Accounts++;
                    }
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
                break;

            case "talk":
                if (response.data.random_bubble == true) bubble = Functions.getRandomInt(1, 11); else bubble = response.data.bubble;
                if (response.data.type == "talk")
                    Handler.sendToBots(Out.Talk(response.data.text, bubble));
                else
                    Handler.sendToBots(Out.Shout(response.data.text, bubble));
                break;

            case "change_motto":
                Handler.sendToBots(Out.ChangeMotto(response.data.motto));
                break;

            case "sign":
                Handler.sendToBots(Out.Sign(response.data.sign_id));
                break;

            case "entry_room":
                roomId = response.data.room_id;
                Handler.sendToBots(Out.RequestRoomLoadEvent(roomId));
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
    } catch { }
}

function flood(text, type, bubble) {
    isFlooding = setInterval(() => {
        if (type == "talk")
            Handler.sendToBots(Out.Talk(text, bubble));
        else
            Handler.sendToBots(Out.Shout(text, bubble));
    }, 3000);
}

/// other functions
function randomWalk() {
    isRandomWalk = setInterval(() => {
        Handler.randomWalk();
    }, 500);
}

async function SwitchPuppeteerHeadless() {
    puppeteerHeadless = !puppeteerHeadless;
    if (browser)
        await browser.close();
    browser = await puppeteer.launch({ headless: puppeteerHeadless, executablePath: puppeteer.executablePath().replace('app.asar', 'app.asar.unpacked') });
}

async function checkUpdates() {
    const { data: dom } = await axios.get("https://raw.githubusercontent.com/pedruhb/pedruhb/main/versions/pbots");
    if (pJson.version != dom.replace(/(\r\n|\n|\r)/gm, "")) {
        const { data: link } = await axios.get("https://raw.githubusercontent.com/pedruhb/pedruhb/main/versions/pbots.update");
        notification = new Notification({ title: 'New update available!', body: 'Click here to update your app.' })
        notification.show()
        notification.on('click', async () => {
            try {
                console.log(link);
                open(`${link}`.replace(/(\r\n|\n|\r)/gm, ""));
            } catch (e) { console.log(e) }
        })
        setTimeout(() => {
            const options = {
                type: 'question',
                buttons: ['Yes, please', 'No, thanks'],
                defaultId: 2,
                title: 'New update available!',
                message: 'New update available!',
                detail: 'Do you want to check out the new update?'
            };
            dialog.showMessageBox(null, options).then(result => {
                if (result.response === 0) {
                    try {
                        open(`${link}`.replace(/(\r\n|\n|\r)/gm, ""));
                    } catch (e) { console.log(e) }
                }
            });
        }, 1000);
    }
}

module.exports.loginLog = (message) => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "login_log", log: message }));
}

module.exports.systemLog = (message) => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "system_log", log: message }));
}

module.exports.packetLog = (message) => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "packet_log", log: message }));
}

module.exports.updateCounter = () => {
    mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
}

setInterval(() => {
    setPresence();
    mainWindow.send("pbots", JSON.stringify({ tipo: "bot_count", connected: Handler.botCount(), accounts: Accounts }));
}, 3000);

module.exports.getRoomId = () => {
    return roomId;
}

module.exports.browser = browser;