let net = require('net');
const Out = require('./system/packet/out');
const Handler = require('./handler');
const App = require('./index');

module.exports = class Connection {

	constructor(sso, username, emulatorIp, emulatorPort) {
		this.client = new net.Socket();
		this.emulatorIp = emulatorIp;
		this.emulatorPort = emulatorPort;
		this.username = username;
		this.sso = sso;
		this.ConnectBot();
		Handler.addBot(this.client);
		this.roomcount = 0;
	}

	async ConnectBot() {

		App.loginLog(`Connecting as ${this.username} in ${this.emulatorIp}:${this.emulatorPort}`);

		this.client.connect(this.emulatorPort, this.emulatorIp, () => {
			this.client.write(Out.ReleaseVersionEvent());
			this.client.write(Out.VersionCheck());
			this.client.write(Out.UniqueID());
			this.client.write(Out.SSOTicket(this.sso));
		});

		this.client.on('data', (data) => {
			console.log("PP");
				var packetHeader = data.readInt16BE(4);
				console.log(packetHeader);
				if (packetHeader == 1840) console.log("CU");

				switch (packetHeader) {
					case 3928:
						this.client.write(Out.SimplePacket(2596));
						break;
					case 1992:
						this.client.write(Out.RequestRoomLoadEvent(App.getRoomId()));
						break;
					case 1745:
						this.client.write(Out.wtfPacket())
						break;
					case 2725:
						this.client.write(Out.UsernameEvent(this.username));
						break;
					case 2501:
						App.loginLog(`Conectado -> ${this.username}`);
						App.updateCounter();
						break;
					case 1840:
						console.log("recebeu 1840");
						this.client.write(Out.aaaa(App.getRoomId()));
						this.client.write(Out.SimplePacket(21));
						this.client.write(Out.SimplePacket(2300));
						break;
					case 1640:
						//this.client.write(Out.GetGuestRoom(App.getRoomId()));
						break;

					case 2376:
						this.client.write(Out.SimplePacket(796));
						break;

					case 3878:
						this.client.write(Out.GetGuestRoom(App.getRoomId()));
						break;

					case 687:
						this.client.write(Out.RequestRoomLoadEvent(App.getRoomId()));
						this.client.write(Out.SimplePacket(2519));
						break;

					case 2491:
						this.client.write(Out.HotelViewDataEvent("2015-08-18 13:00,gamesmaker;2015-08-19 13:00"));
						this.client.write(Out.SimplePacket(1827));
						this.client.write(Out.HotelViewDataEvent(""));
						this.client.write(Out.HotelViewDataEvent("2016-09-05 00:00,new_ltd"));
						this.client.write(Out.HotelViewDataEvent("2016-06-04 15:00,concurrentUsersCompetition"));
						this.client.write(Out.wtfPacket());
						this.client.write(Out.SimplePacket(3027));
						this.client.write(Out.SimplePacket(1782));
						this.client.write(Out.SimplePacket(357));
						this.client.write(Out.UserActivityEvent("Login", "socket", "client.auth_ok", 0, ""));
						this.client.write(Out.SimplePacket(741));
						this.client.write(Out.SimplePacket(2399));
						this.client.write(Out.SimplePacket(1523));
						this.client.write(Out.SimplePacket(2781));
						this.client.write(Out.SimplePacket(2110));
						this.client.write(Out.SimplePacket(273));
						this.client.write(Out.RequestUserClubEvent("habbo_club"));
						this.client.write(Out.SimplePacket(1371));
						this.client.write(Out.SimplePacket(2388));
						this.client.write(Out.SimplePacket(2908));
						this.client.write(Out.SimplePacket(2487));
						this.client.write(Out.SimplePacket(2388));
						this.client.write(Out.SimplePacket(2388));
						this.client.write(Out.SimplePacket(2388));
						this.client.write(Out.SimplePacket(2388));
						break;
				}
				App.packetLog(`${this.username} -> Packet Received -> ${packetHeader}`);
		});
		this.client.on('close', (e) => {
			Handler.removeBot(this.client);
			App.loginLog(`Connection Closed -> ${this.username}`);
			App.updateCounter();
		});
		this.client.on('error', (e) => {
			Handler.removeBot(this.client);
			App.loginLog(`Connection Error -> ${this.username} -> ${e}`);
			App.updateCounter();
		});
	}

}