var menuSelected;
var logs = false;
var alwaysOnTop = false;
var started = false;
const remote = require('@electron/remote');
const { ipcRenderer } = require('electron')
var loginLogCount, packetLogCount, systemLogCount, hoteisOption;

function logsSwitch() {
	if (logs) {
		document.getElementById("elipseLogs").style.left = "3px";
		logs = false;
	} else {
		document.getElementById("elipseLogs").style.left = "22px";
		logs = true;
	}
}

function switchPHeadless() {
	sendMessage(JSON.stringify({ action: "switch_p_headless", data: {} }));
}

function startButton() {
	if (!started) {
		document.getElementById("startBtn").innerHTML = "Stop";
		document.getElementById('puppeteer_headless').disabled = true;
		started = true;
		login();
	} else {
		document.getElementById("startBtn").innerHTML = "Start";
		document.getElementById('puppeteer_headless').disabled = false;
		started = false;
		var json = JSON.stringify({ action: "stop", data: {} });
		sendMessage(json);
	}
}

function closeApp() {
	return ipcRenderer.send("closeapp");
}

function minimizeApp() {
	var window = remote.getCurrentWindow();
	window.minimize();
}

function alwaysSwitch() {
	if (alwaysOnTop) {
		document.getElementById("elipseAways").style.left = "3px";
		alwaysOnTop = false;
	} else {
		document.getElementById("elipseAways").style.left = "22px";
		alwaysOnTop = true;
	}
	remote.getCurrentWindow().setAlwaysOnTop(alwaysOnTop);
}

function selectMenu(campo) {
	if (campo == menuSelected) return;
	console.log("SELECTED PAGE: " + campo);
	closeManageHabbos();
	switch (campo) {
		case "Connection_Menu":
			menuConnected(true);
			menuChatActions(false);
			menuRoomActions(false);
			menuOtherActions(false);
			menuLogs(false);
			break;

		case "Chat_Actions_Menu":
			menuConnected(false);
			menuChatActions(true);
			menuRoomActions(false);
			menuOtherActions(false);
			menuLogs(false);
			break;

		case "Room_Actions_Menu":
			menuConnected(false);
			menuChatActions(false);
			menuRoomActions(true);
			menuOtherActions(false);
			menuLogs(false);
			break;

		case "Other_Actons_Menu":
			menuConnected(false);
			menuChatActions(false);
			menuRoomActions(false);
			menuOtherActions(true);
			menuLogs(false);
			break;

		case "Logs_Menu":
			menuConnected(false);
			menuChatActions(false);
			menuRoomActions(false);
			menuOtherActions(false);
			menuLogs(true);
			break;
	}
	menuSelected = campo;
}

function menuConnected(bool) {
	if (bool) {
		document.getElementById("Aba_Connection").style.display = "";
		document.getElementById("Aba_Connection").style.zIndex = "99999";
		document.getElementById("Retngulo_3").style.width = "360px";
		document.getElementById("Retngulo_3").style.fill = "white";
		document.getElementById("Connection").style.color = "#2f2f2f";
		document.getElementById("Icon_metro-wifi-connect").style.fill = "#2f2f2f";
		document.getElementById("svgconn").style.left = "301.5px";
		document.getElementById("Repetio_de_grade_2").style.left = "180px";
	} else {
		document.getElementById("Aba_Connection").style.display = "none";
		document.getElementById("Aba_Connection").style.zIndex = "0";
		document.getElementById("Retngulo_3").style.width = "";
		document.getElementById("Retngulo_3").style.fill = "";
		document.getElementById("Connection").style.color = "";
		document.getElementById("Icon_metro-wifi-connect").style.fill = "";
		document.getElementById("svgconn").style.left = "";
		document.getElementById("Repetio_de_grade_2").style.left = "";
	}
}

function menuChatActions(bool) {
	if (bool) {
		document.getElementById("Aba_Chat_Actions").style.display = "";
		document.getElementById("Aba_Chat_Actions").style.zIndex = "99999";
		document.getElementById("Retngulo_4").style.width = "360px";
		document.getElementById("Retngulo_4").style.fill = "white";
		document.getElementById("Chat_Actions").style.color = "#2f2f2f";
		document.getElementById("Icon_open-move_br").style.fill = "#2f2f2f";
		document.getElementById("svgchat").style.left = "301.5px";
		document.getElementById("Repetio_de_grade_1").style.left = "180px";
	} else {
		document.getElementById("Aba_Chat_Actions").style.display = "none";
		document.getElementById("Aba_Chat_Actions").style.zIndex = "0";
		document.getElementById("Retngulo_4").style.width = "";
		document.getElementById("Retngulo_4").style.fill = "";
		document.getElementById("Chat_Actions").style.color = "";
		document.getElementById("Icon_open-move_br").style.fill = "";
		document.getElementById("svgchat").style.left = "";
		document.getElementById("Repetio_de_grade_1").style.left = "";
	}
}

function menuRoomActions(bool) {
	if (bool) {
		document.getElementById("Aba_Room_Actions").style.display = "";
		document.getElementById("Aba_Room_Actions").style.zIndex = "99999";
		document.getElementById("Retngulo_5").style.width = "360px";
		document.getElementById("Retngulo_5").style.fill = "white";
		document.getElementById("Room_Actions").style.color = "#2f2f2f";
		document.getElementById("Icon_open-move").style.fill = "#2f2f2f";
		document.getElementById("svgroom").style.left = "301.5px";
		document.getElementById("Room_Actions").style.left = "165px";
	} else {
		document.getElementById("Aba_Room_Actions").style.display = "none";
		document.getElementById("Aba_Room_Actions").style.zIndex = "0";
		document.getElementById("Retngulo_5").style.width = "";
		document.getElementById("Retngulo_5").style.fill = "";
		document.getElementById("Room_Actions").style.color = "";
		document.getElementById("Icon_open-move").style.fill = "";
		document.getElementById("svgroom").style.left = "";
		document.getElementById("Room_Actions").style.left = "";
	}
}

function menuOtherActions(bool) {
	if (bool) {
		document.getElementById("Aba_Other_Actions").style.display = "";
		document.getElementById("Aba_Other_Actions").style.zIndex = "99999";
		document.getElementById("Retngulo_6").style.width = "360px";
		document.getElementById("Retngulo_6").style.fill = "white";
		document.getElementById("Other_Actions").style.color = "#2f2f2f";
		document.getElementById("Icon_ionic-ios-settings").style.fill = "#2f2f2f";
		document.getElementById("svgothera").style.left = "301.5px";
		document.getElementById("Other_Actions").style.left = "165px";
	} else {
		document.getElementById("Aba_Other_Actions").style.display = "none";
		document.getElementById("Aba_Other_Actions").style.zIndex = "0";
		document.getElementById("Retngulo_6").style.width = "";
		document.getElementById("Retngulo_6").style.fill = "";
		document.getElementById("Other_Actions").style.color = "";
		document.getElementById("Icon_ionic-ios-settings").style.fill = "";
		document.getElementById("svgothera").style.left = "";
		document.getElementById("Other_Actions").style.left = "";
	}
}

function menuLogs(bool) {
	if (bool) {
		document.getElementById("Aba_Logs").style.display = "";
		document.getElementById("Aba_Logs").style.zIndex = "99999";
		document.getElementById("Retngulo_7").style.width = "360px";
		document.getElementById("Retngulo_7").style.fill = "white";
		document.getElementById("Logs_").style.color = "#2f2f2f";
		document.getElementById("Caminho_1").style.fill = "#2f2f2f";
		document.getElementById("Caminho_2").style.fill = "#2f2f2f";
		document.getElementById("Caminho_3").style.fill = "#2f2f2f";
		document.getElementById("Icon_ionic-ios-calendar").style.left = "301.5px";
		document.getElementById("Logs_").style.left = "224px";
	} else {
		document.getElementById("Aba_Logs").style.display = "none";
		document.getElementById("Aba_Logs").style.zIndex = "0";
		document.getElementById("Retngulo_7").style.width = "";
		document.getElementById("Retngulo_7").style.fill = "";
		document.getElementById("Logs_").style.color = "";
		document.getElementById("Caminho_1").style.fill = "";
		document.getElementById("Caminho_2").style.fill = "";
		document.getElementById("Caminho_3").style.fill = "";
		document.getElementById("Icon_ionic-ios-calendar").style.left = "";
		document.getElementById("Logs_").style.left = "";
	}
}

window.onload = function () {
	menuConnected(true);
};

function manageHabbos() {
	document.getElementById("Aba_ManageHabbos").style.display = "";
	document.getElementById("Aba_ManageHabbos").style.zIndex = "9999999";
	menuConnected(false);
	menuChatActions(false);
	menuRoomActions(false);
	menuOtherActions(false);
	menuLogs(false);
}

function closeManageHabbos() {
	document.getElementById("Aba_ManageHabbos").style.display = "none";
	document.getElementById("Aba_ManageHabbos").style.zIndex = "0";
	menuConnected(true);
	menuChatActions(false);
	menuRoomActions(false);
	menuOtherActions(false);
	menuLogs(false);
}

//// Conexões
ipcRenderer.on('pbots', (e, message) => {

	if (message.length < 5) return;

	const response = JSON.parse(message);

	switch (response.tipo) {

		case "bot_count":
			document.getElementById('accountsConnected').innerText = "Connected: " + response.connected;
			document.getElementById('accountsLogged').innerText = "Accounts: " + response.accounts;
			break;

		case "set_configuration":
			if (response.data.length < 1) return;
			console.log(response.data);
			for (var i = 0; i < response.data.accounts.length; i++) {
				document.getElementById('usuariostextarea').value += response.data.accounts[i].username + "\n";
			}
			document.getElementById('senha').value = response.data.password;
			document.getElementById('hotel').value = response.data.hotel;
			break;

		case "system_log":
			if (!logs) return;
			container = document.getElementById('systemLog');
			container.value += response.log + "\n";
			container.scrollTop = container.scrollHeight
			systemLogCount++;
			if (systemLogCount == 200) container.value = response.log;
			break;

		case "packet_log":
			if (!logs) return;
			container = document.getElementById('packetLog');
			container.value += response.log + "\n";
			container.scrollTop = container.scrollHeight
			packetLogCount++;
			if (packetLogCount == 200) container.value = response.log;
			break;

		case "login_log":
			if (!logs) return;
			container = document.getElementById('loginLog');
			container.value += response.log + "\n";
			container.scrollTop = container.scrollHeight
			loginLogCount++;
			if (loginLogCount == 200) container.value = response.log;
			break;

		case "set_hoteis":
			document.getElementById('hotel').length = 0;
			document.getElementById('hotelSelecionar').length = 0;
			for (var i in response.data) {
				if (response.data[i] == null) continue;
				console.log("ADDED: " + response.data[i].name + " as " + i);
				document.getElementById('hotel').add(new Option(response.data[i].name, i));
				document.getElementById('hotelSelecionar').add(new Option(response.data[i].name, i));
			}
			break;

		default:
			console.log("??? " + response.tipo);
			break;

	}

})

function sendMessage(json) {
	return ipcRenderer.send("pbots", json);
}

function deleteSelected() {
	var json = JSON.stringify({ action: 'delete_habbo', data: { index: document.getElementById('hotelSelecionar').value } })
	sendMessage(json);
}

function addHabbo() {
	var json = JSON.stringify({ action: 'add_habbo', data: { name: document.getElementById('habboName').value, emulatorIp: document.getElementById('emulatorIp').value, emulatorPort: document.getElementById('emulatorPort').value, cms: document.getElementById('habboCms').value, emulator: document.getElementById('habboEmulator').value, loginUrl: document.getElementById('cmsLoginUrl').value, clientUrl: document.getElementById('cmsClientUrl').value } })
	sendMessage(json);
}

function login() {
	const users = document.getElementById('usuariostextarea').value.split('\n').filter(String);
	const data = users.map(username => ({ username }))
	var json = JSON.stringify({ action: 'login', data: { accounts: data, password: document.getElementById('senha').value, hotel: document.getElementById('hotel').value } })
	sendMessage(json);
}

function talk() {
	var json = JSON.stringify({ action: "talk", data: { "text": document.getElementById("talk_message").value, "type": document.getElementById("talk_type").value, "bubble": document.getElementById("talk_bubble").value, "random_bubble": document.getElementById("talk_randomBubble").checked } });
	sendMessage(json);
}

function startFlood() {
	var json = JSON.stringify({ action: "flood", data: { "text": document.getElementById("flood_message").value, "type": document.getElementById("flood_type").value, "bubble": document.getElementById("flood_bubble").value, "random_bubble": document.getElementById("flood_randomBubble").checked } });
	sendMessage(json);
}

function entryRoom() {
	var json = JSON.stringify({ action: "entry_room", data: { "room_id": document.getElementById("roomId").value } });
	sendMessage(json);
}

function respectUser() {
	var json = JSON.stringify({ action: "respect_user", data: { "user_id": document.getElementById("userRespectId").value } });
	sendMessage(json);
}

function friendRequest() {
	var json = JSON.stringify({ action: "send_friend_request", data: { "username": document.getElementById("addFriendUsername").value } });
	sendMessage(json);
}

function sendAction() {
	var json = JSON.stringify({ action: "action", data: { action_id: document.getElementById("action_id").value } });
	sendMessage(json);
}

function dance() {
	var json = JSON.stringify({ action: "dance", data: { dance_id: document.getElementById("dance_id").value } });
	sendMessage(json);
}

function sign() {
	var json = JSON.stringify({ action: "sign", data: { "sign_id": document.getElementById("sign_id").value } });
	sendMessage(json);
}

function startWalk() {
	var el = document.getElementById("startWalk");
	if (el.firstChild.data == "Start Walk") {
		el.firstChild.data = "Stop Walk";
		var json = JSON.stringify({ action: "random_walk", data: { "enabled": true } });
	}
	else {
		var json = JSON.stringify({ action: "random_walk", data: { "enabled": false } });
		el.firstChild.data = "Start Walk";
	}
	sendMessage(json);
}

function randomLook() {
	var json = JSON.stringify({ action: "random_clothe", data: {} });
	sendMessage(json);
}

function changeMotto() {
	var json = JSON.stringify({ action: "change_motto", data: { "motto": document.getElementById("newMotto").value } });
	sendMessage(json);
}