const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

function clothes() {
    var json = JSON.stringify({ action: "update_look", data: { "figurestring": document.getElementById("clothes").value } });
    sendMessage(json);
}

function randomClothe() {
    var json = JSON.stringify({ action: "random_clothe", data: { "enabled": document.getElementById("random_clothe").checked } });
    sendMessage(json);
}

function action() {
    var el = document.getElementById("btnAction");
    if (el.firstChild.data == "Floodar Ação") {
        el.firstChild.data = "Stop Flood";
        var json = JSON.stringify({ action: "action", data: { "enabled": true, action_id: document.getElementById("action").value } });
    }
    else {
        var json = JSON.stringify({ action: "action", data: { "enabled": false, action_id: document.getElementById("action").value } });
        el.firstChild.data = "Floodar Ação";
    }
    sendMessage(json);
}

function talk() {
    var json = JSON.stringify({ action: "talk", data: { "text": document.getElementById("talk").value, "talk_shout": document.getElementById("talk_shout").checked, "random_bubble": document.getElementById("random_bubble").checked } });
    sendMessage(json);
}

function createRoom() {
    var json = JSON.stringify({ action: "create_room", data: { "name": document.getElementById("roomName").value } });
    sendMessage(json);
}

function flood() {

    var el = document.getElementById("btnFlood");
    if (el.firstChild.data == "Flood") {
        el.firstChild.data = "Stop Flood";
        var json = JSON.stringify({ action: "flood", data: { "text": document.getElementById("flood").value, "talk_shout": true, "random_bubble": true, "enabled": true } });
    }
    else {
        var json = JSON.stringify({ action: "flood", data: { "text": document.getElementById("flood").value, "talk_shout": true, "random_bubble": true, "enabled": false } });
        el.firstChild.data = "Flood";
    }
    sendMessage(json);
}

function login() {
    const users = document.getElementById('usuarios').value.split('\n').filter(String)
    const password = document.getElementById('senha').value
    const data = users.map(username => ({ username, password }))
    var json = JSON.stringify({ action: 'login', data: { accounts: data, cms: document.getElementById('cms').value, loginUrl: document.getElementById('loginUrl').value, homeUrl: document.getElementById('homeUrl').value, clientUrl: document.getElementById('clientUrl').value, emulatorIp: document.getElementById('emulatorIp').value, emulatorPort: document.getElementById('emulatorPort').value, proxy: document.getElementById('proxy').value } })
    sendMessage(json);
}

function antiAfk() {
    var json = JSON.stringify({ action: "anti_afk", data: { "enabled": document.getElementById("antiafk").checked } });
    sendMessage(json);
}

function randomWalk() {
    var json = JSON.stringify({ action: "random_walk", data: { "enabled": document.getElementById("walkaround").checked } });
    sendMessage(json);
}

function respect() {
    var json = JSON.stringify({ action: "respect_user", data: { "user_id": document.getElementById("respect").value } });
    sendMessage(json);
}

function motto() {
    var json = JSON.stringify({ action: "change_motto", data: { "motto": document.getElementById("motto").value } });
    sendMessage(json);
}

function addfriend() {
    var json = JSON.stringify({ action: "send_friend_request", data: { "username": document.getElementById("addfriend").value } });
    sendMessage(json);
}

function joinRoom() {
    var idRoom = document.getElementById("roomid").value;
    var json = JSON.stringify({ action: "entry_room", data: { "room_id": idRoom } });
    sendMessage(json);
}

function leaveRoom() {
    var json = JSON.stringify({ action: "entry_room", data: { "room_id": 0 } });
    sendMessage(json);
}

function sign() {
    var json = JSON.stringify({ action: "sign", data: { "sign_id": document.getElementById("sign").value } });
    sendMessage(json);
}

function changeRandom() {
    if (document.getElementById("randomClothe").checked)
        document.getElementById("clothes").style.display = "none";
    else
        document.getElementById("clothes").style.display = "";
}

async function startUpdater() {

    await wait(1000)
    sendMessage(JSON.stringify({ action: "get_users_online" }))
    sendMessage(JSON.stringify({ action: "get_bot_count" }))

    while (true) {
        await wait(4500)
        sendMessage(JSON.stringify({ action: "get_users_online" }))
        sendMessage(JSON.stringify({ action: "get_bot_count" }))
    }

}

startUpdater();