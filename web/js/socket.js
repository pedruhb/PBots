var wsUri = "ws://localhost:8080/";

var botcount = 0;
var taconectadoporra = 0;
var systemLogCount = 0;
var packetLogCount = 0;

function init() {
    connectWebSocket();
}

function connectWebSocket() {
    websocket = new WebSocket(wsUri);
    websocket.onopen = function (evt) { onOpen(evt) };
    websocket.onclose = function (evt) { onClose(evt) };
    websocket.onmessage = function (evt) { onMessage(evt) };
}

function onOpen() {
    
    console.log("[LBots] WebSocket Server Connected.");

    taconectadoporra = 1;

    var container = document.getElementById('systemLog');
    if (container != null)
        container.value = "";

    var container = document.getElementById('packetLog');
    if (container != null)
        container.value = "";
}

function onClose() {
    if (botcount < 0) {
        document.getElementById('userBotsConnected').innerText = 0;
    }
    //error("The server is down.")
    taconectadoporra = 0;
    init();
}

function onMessage(msg) {

    const response = JSON.parse(msg.data);

    switch (response.tipo) {

        case "bot_count":
            document.getElementById('userBotsConnected').innerText = response.connected;
            document.getElementById('userBotsAccounts').innerText = response.accounts;
            break;

        case "users_online":
            document.getElementById('userGlobalConnected').innerText = response.amount;
            break;

        case "set_usuarios":
            if (response.data.length < 1) return;
            for (var i = 0; i < response.data.length; i++) {
                document.getElementById('usuarios').value += response.data[i].username + "\n";
                document.getElementById('senha').value += response.data[i].password + "\n";
            }
            break;

        case "system_log":
            var container = document.getElementById('systemLog');
            if (container != null){
                container.value += response.log + "\n";
                container.scrollTop = container.scrollHeight
                systemLogCount++;
                if(systemLogCount == 1000) container.value = response.log;
            }
            break;

        case "packet_log":
            var container = document.getElementById('packetLog');
            if (container != null){
                container.value += response.log + "\n";
                container.scrollTop = container.scrollHeight
                packetLogCount++;
                if(packetLogCount == 1000) container.value = response.log;
            }
            break;

        default:
            console.log("??? " + response.tipo);
            break;

    }

}

function sendMessage(message) {
    if (taconectadoporra == 0) return;
    websocket.send(message);
}

window.addEventListener("load", init, false);