const ClientPacket = require('../encoding/client_packet');
var crypto = require('crypto');

module.exports.ReleaseVersionEvent = () => {
  let packet = new ClientPacket(4000);
  packet.writeString("PRODUCTION-201611291003-338511768");
  packet.writeString("FLASH");
  packet.writeInteger(1);
  packet.writeInteger(0);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.VersionCheck = () => {
  let packet = new ClientPacket(1053);
  packet.writeInteger(401);
  packet.writeString("https://hubbiz.biz/swf/gordon/HUBBIZ/");
  packet.writeString("https://hubbiz.biz/swf/gamedata/external_variables.txt");
  packet.prepare();
  return packet.getBuffer();
}

module.exports.UniqueID = () => {
  randomHash = Math.random().toString(32).replace(/[^a-z]+/g, '').substr(0, 64);
  let packet = new ClientPacket(2490);
  packet.writeString(randomHash);
  packet.writeString(randomHash);
  packet.writeString("WIN/14,0,0,177");
  packet.prepare();
  return packet.getBuffer();
}

module.exports.SSOTicket = (sso) => {
  let packet = new ClientPacket(2419);
  packet.writeString(sso);
  packet.writeString((Math.random() * (9999 - 6000) + 9999));
  packet.prepare();
  return packet.getBuffer();
}

module.exports.RequestRoomLoadEvent = (roomId) => {
  let packet = new ClientPacket(2312);
  packet.writeInteger(roomId);
  packet.writeString("");
  packet.writeInteger(-1);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.HotelViewDataEvent = (string) => {
  let packet = new ClientPacket(2912);
  packet.writeString(string);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.SimplePacket = (header) => {
  let packet = new ClientPacket(header);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.wtfPacket = () => {
  let packet = new ClientPacket(6011);
  packet.writeInteger(0);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.UserActivityEvent = (a, b, c, d, e) => {
  let packet = new ClientPacket(357);
  packet.writeString(a);
  packet.writeString(b);
  packet.writeString(c);
  packet.writeInteger(d);
  packet.writeString(e);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.RequestUserClubEvent = (string) => {
  let packet = new ClientPacket(3166);
  packet.writeString(string);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.UsernameEvent = (string) => {
  let packet = new ClientPacket(3878);
  packet.writeString(string);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.aaaa = (aa) => {
  let packet = new ClientPacket(685);
  packet.writeInteger(aa);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Talk = (text, bubbleId) => {
  let packet = new ClientPacket(1314);
  packet.writeString(text);
  packet.writeInteger(bubbleId);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Shout = (text, bubbleId) => {
  let packet = new ClientPacket(2085);
  packet.writeString(text);
  packet.writeInteger(bubbleId);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Walk = (x, y) => {
  let packet = new ClientPacket(3320);
  packet.writeInteger(x);
  packet.writeInteger(y);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.ChangeMotto = (motto) => {
  let packet = new ClientPacket(2228);
  packet.writeString(motto);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Sign = (signId) => {
  let packet = new ClientPacket(1975);
  packet.writeInteger(signId);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.EntryRoom = (roomId) => {
  let packet = new ClientPacket(2312);
  packet.writeInteger(roomId);
  packet.writeString("");
  packet.writeInteger(-1);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.SendFriendRequest = (username) => {
  let packet = new ClientPacket(3157);
  packet.writeString(username);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.ChangeLook = (gender, look) => {
  let packet = new ClientPacket(2730);
  packet.writeString(gender);
  packet.writeString(look);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Action = (actionId) => {
  let packet = new ClientPacket(2456);
  packet.writeInteger(actionId);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.RespectUser = (userId) => {
  let packet = new ClientPacket(2694);
  packet.writeInteger(userId);
  packet.prepare();
  return packet.getBuffer();
}

module.exports.Dance = (danceId) => {
  let packet = new ClientPacket(2080);
  packet.writeInteger(danceId);
  packet.prepare();
  return packet.getBuffer();
}


module.exports.GetGuestRoom = (roomId) => {
  let packet = new ClientPacket(2230);
  packet.writeInteger(roomId);
  packet.writeInteger(0);
  packet.writeInteger(1);
  packet.prepare();
  return packet.getBuffer();
}
