// Storm Dogfight — PeerJS signaling bridge.
// Loaded in <head> (after peerjs.min.js) via the Web export preset's
// head_include. GDScript drives it through JavaScriptBridge.eval; every
// event is queued in `inbox` and drained by poll() — the game never blocks
// waiting for the network.
//   createPeer(id)    — open a PeerJS peer with this id ("storm-dogfight-room"
//                       for the host, "storm-xxxxxx" for a client).
//   connectToRoom()   — open a reliable DataConnection to the room id.
//   send(peerjsId, obj) — send a JSON object to one connection.
//   broadcast(obj)    — send to all open connections.
//   poll()            — drain the event inbox as a JSON string.
//   close()           — close everything.
// Events: {type:"open",peerjs_id} {type:"taken",peerjs_id}
//         {type:"conn",peerjs_id} {type:"msg",from,data}
//         {type:"closed",peerjs_id} {type:"error",message}
// ICE servers (v1.0.3): Google STUN + the free Open Relay TURN server
// (openrelay.metered.ca, public demo credentials). The PeerJS
// DataConnection is itself a WebRTC connection, so it needs TURN too —
// phones behind carrier NAT often cannot connect directly, and a dead
// TURN entry is harmless (ICE falls back to STUN / direct).
window.stormNet = (function () {
  var ROOM_ID = "storm-dogfight-room";
  var ICE_SERVERS = [
    { urls: ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"] },
    { urls: ["turn:openrelay.metered.ca:80", "turn:openrelay.metered.ca:443", "turns:openrelay.metered.ca:443"], username: "openrelayproject", credential: "openrelayproject" }
  ];
  var peer = null;
  var conns = {};   // peerjsId -> DataConnection
  var inbox = [];
  var status = "idle";   // idle | host | client | error
  var myId = "";

  function push(ev) { inbox.push(ev); }

  function wireConn(conn) {
    conns[conn.peer] = conn;
    conn.on("open", function () { push({ type: "conn", peerjs_id: conn.peer }); });
    conn.on("data", function (data) { push({ type: "msg", from: conn.peer, data: data }); });
    conn.on("close", function () { delete conns[conn.peer]; push({ type: "closed", peerjs_id: conn.peer }); });
    conn.on("error", function (err) { push({ type: "error", message: String(err && err.message || err) }); });
  }

  return {
    get status() { return status; },
    createPeer: function (id) {
      try {
        if (peer) { try { peer.destroy(); } catch (e) {} peer = null; }
        conns = {};
        myId = id;
        peer = new Peer(id, { debug: 0, config: { iceServers: ICE_SERVERS } });
        peer.on("open", function (pid) {
          myId = pid;
          status = (pid === ROOM_ID) ? "host" : "client";
          push({ type: "open", peerjs_id: pid });
        });
        peer.on("connection", function (conn) { wireConn(conn); });
        peer.on("error", function (err) {
          if (err && err.type === "unavailable-id") {
            status = "taken";
            push({ type: "taken", peerjs_id: id });
          } else {
            status = "error";
            push({ type: "error", message: String(err && err.message || err) });
          }
        });
        peer.on("disconnected", function () { push({ type: "error", message: "PeerJS disconnected from cloud" }); });
        return true;
      } catch (e) { push({ type: "error", message: String(e) }); return false; }
    },
    connectToRoom: function () {
      try {
        if (!peer) return false;
        var conn = peer.connect(ROOM_ID, { reliable: true });
        wireConn(conn);
        return true;
      } catch (e) { push({ type: "error", message: String(e) }); return false; }
    },
    send: function (peerjsId, obj) {
      var c = conns[peerjsId];
      if (c && c.open) { c.send(obj); return true; }
      return false;
    },
    broadcast: function (obj) {
      var n = 0;
      for (var k in conns) { if (conns[k].open) { conns[k].send(obj); n++; } }
      return n;
    },
    poll: function () { var out = inbox; inbox = []; return JSON.stringify(out); },
    close: function () {
      try { for (var k in conns) { try { conns[k].close(); } catch (e) {} } } catch (e) {}
      conns = {};
      if (peer) { try { peer.destroy(); } catch (e) {} peer = null; }
      status = "idle";
    }
  };
})();
