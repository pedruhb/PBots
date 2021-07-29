let net = require('net');
const Out = require('./system/packet/out');
const Handler = require('./handler');

var EmulatorIP = "66.70.255.228";
var EmulatorPort = 3000;

module.exports = class Connection {

	constructor(sso) {
		this.client = new net.Socket();
		this.ConnectBot(sso);
		Handler.addBot(this.client);
	}

	ConnectBot(sso) {
		var roomId = 0;
		this.client.connect(EmulatorPort, EmulatorIP, () => {
			this.client.write(Out.ReleaseVersionEvent());
			this.client.write(Out.VersionCheck());
			this.client.write(Out.UniqueID());
			this.client.write(Out.SSOTicket(sso));
		});

		this.client.on('data', (data) => {
			var packetHeader = data.readInt16BE(4);
			if (packetHeader != null && packetHeader > 0)
				switch (data.readInt16BE(4)) {
					case 3928:
						this.client.write(Out.SimplePacket(2596));
						break;
					case 1992:
						this.client.write(Out.RequestRoomLoadEvent());
						break;
					case 1745:
						this.client.write(Out.wtfPacket())
						break;
					case 2725:
						this.client.write(Out.UsernameEvent(""));
						break;
					case 2501:
						console.log("CONNECTED");
						break;
					case 1284:
						console.log(data.toString);
						roomId = 0;
						break;
					case 1840:
						this.client.write(Out.aaaa(roomId));
						this.client.write(Out.SimplePacket(21));
						this.client.write(Out.SimplePacket(3898));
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
		});
		this.client.on('close', () => {
			Handler.removeBot(this.client);
		});
		this.client.on('error', () => {
			Handler.removeBot(this.client);
		});
	}

}