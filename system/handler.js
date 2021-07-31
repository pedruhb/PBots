const Functions = require("./functions");
const Out = require('./connection/arcturus/packets');

var bots = [];

function addBot(a) {
    bots.push(a);
}

function botCount() {
   return bots.length;
}

function removeBot(a) {
    bots = bots.filter(function (item) {
        return item !== a
    })
}

function sendToBots(packet) {
    var items = Object.keys(bots);
    items.forEach(function (item) {
        if (bots[item])
            bots[item].write(packet);
    });
}

function randomLook() {
    var items = Object.keys(bots);
    items.forEach(function (item) {
        if (bots[item])
            bots[item].write(Out.ChangeLook("M", Functions.getRandomLook()));
    });
}

function randomWalk() {
    var items = Object.keys(bots);
    items.forEach(function (item) {
        if (bots[item])
            bots[item].write(Out.Walk(Functions.getRandomInt(1, 66), Functions.getRandomInt(1, 66)));
    });
}

function disconnectBots() {
    var items = Object.keys(bots);
    items.forEach(function (item) {
        if (bots[item])
            bots[item].end();
    });
}

module.exports = {
    addBot: addBot,
    removeBot: removeBot,
    sendToBots: sendToBots,
    disconnectBots: disconnectBots,
    botCount: botCount,
    randomLook: randomLook,
    randomWalk: randomWalk
};