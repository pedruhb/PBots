var bots = [];

function addBot(a) {
    bots.push(a);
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
    disconnectBots, disconnectBots
};