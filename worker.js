var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/worker.js
import { DurableObject } from "cloudflare:workers";

// src/nodes.js
var NODES = { "mine": [[-1.992, 0.234, -2.57], [29.948, 1.212, 6.076], [24.011, 1.401, -9.971], [16.658, 1.6, 2.6], [14.741, 1.377, 2.073], [-7.483, 0.38, 13.003], [15, 1.6, -7.554], [3.789, 0.645, -1.983], [32.176, 0.807, -6.996], [-3.925, 0.257, 10.518], [10.011, 1.043, 7.893], [-2.987, 1.594, -3.149], [18.024, 1.234, 3.76], [-5.8, 0.4, 16.984], [29.6, 0.538, -4.8], [24.629, 1.713, -5.491], [11.614, 0.53, -7.241], [12.208, 0.246, 9.406], [18.564, 0.814, -2.56], [9.211, 1.253, -6.373], [8.437, 0.233, -3.802], [20.399, 0.602, 11.18], [17.802, 0.249, 10.404], [-3, 0.2, 16.94], [-6.201, 0.602, 10.82], [0.8, 0.446, 12.407], [26.614, 0.621, -11.607], [3.636, 0.8, 11.215], [-0.286, 1.399, 5.002], [3.143, 0.211, 2.797], [6.203, 0.226, -2.546], [23.2, 0.634, 2], [18.273, 0.8, 6.2], [-2.588, 0.239, 5.412], [-1.219, 0.612, 8.593], [27.954, 1.397, -3.201], [17.792, 0.13, -0.605], [29.951, 1.001, 8], [28.777, 1.411, 10.583], [27.2, 0.295, 2.4], [-0.207, 0.237, 3.582], [0.8, 0.604, 14.2], [-0.815, 0.6, 16], [28.8, 0.4, -11.872], [4.187, 0.801, 1.589], [21.798, 0.4, -4.812], [15.201, 0.203, 8.466], [25.413, 0.433, -3.806], [10.787, 1.008, 15.759], [31.146, 0.8, -10.598], [25.6, 1.06, 12.583], [9.535, 1.693, 0.27], [1.429, 0.225, 4.188], [5.114, 0.6, 5.8], [12.8, 1.4, -8.124], [-4.001, 1.441, 17.76], [24.997, 0.45, 0.404], [7.787, 0.869, 7.27], [-4.173, 1.01, -1.791], [21.426, 1.593, 1.634], [21.958, 1.006, -7.276], [17, 1.2, 7.839], [7.833, 1.601, -5.176], [15.557, 0.798, 10.976]], "deep": [[2.602, 0.644, 10.401], [27.821, 0.994, 20.358], [9.446, 1.014, 15.423], [3.608, 0.632, -0.99], [28.946, 0.2, 0], [8.586, 0.209, 10.114], [4.98, 0.601, 12.4], [-3.586, 1.205, -0.873], [-0.8, 1, -3.518], [25.492, 0.595, 8.027], [12.226, 0.996, 13.381], [-2.192, 0.232, 2.585], [29.18, 1.202, 9.045], [5.811, 0.64, 4.823], [5.171, 0.421, 1.811], [32.765, 1.61, 9.621], [20.735, 1.606, 20.602], [22.619, 0.244, 18.175], [36, 0.688, 13.8], [-0.393, 0.454, 15.599], [27.087, 0.162, 5.242], [9.2, 1.225, 1.229], [17.631, 1.216, 14.684], [26.257, 1.028, 9.991], [16.348, 0.612, 6.207], [13.261, 0.411, 14.615], [17.402, 1.246, 23.132], [8.807, 0.602, 17.361], [1.757, 1, 5.608], [19.725, 1.201, 22.003], [15.904, 1.614, 8.813], [27.4, 0.275, 7.6], [24.627, 1, 12.2], [35.364, 0.988, 18.165], [11.64, 1.398, 11.793], [14.402, 1.631, 2.084], [4.001, 0.211, 16.199], [32.403, 0.413, 20.358], [0.203, 0.804, 10.836], [19.219, 0.588, 0.578], [18.992, 0.827, 15.631], [8, 0.269, 2.2], [18.799, 1.296, 4.564], [25.861, 0.4, 19], [22.617, 1.373, 15.529], [-2.586, 1.437, -2.793], [11.802, 0.601, 1.004], [20.795, 0.267, 19.011], [1.606, 0.584, 3.131], [1.098, 0.715, 17.361], [12.6, 1.406, 16.047], [-3.778, 0.806, 1.599], [-0.404, 0.611, 5.4], [14.723, 0.811, 23.54], [36.553, 1.603, 15.599], [28.091, 0.6, 3.8], [6.199, 0.585, 16.298], [11.433, 0.808, 20.569], [-1.169, 1.392, 13.628], [0.614, 0.261, 8.006], [35.67, 1.727, 12.457], [-0.581, 0.994, 3.547], [17.787, 0.248, 2.418], [25.01, 1.061, 6.216]] };

// src/core.js
var VERSION = 3;
var ROOM_SIZE = 10;
var MAPS = ["backrooms", "halls", "warehouse"];
var MODES = ["hunt", "hunt2", "tag", "hangout"];
var RANK = { "": 0, mod: 1, coowner: 2, owner: 3 };
var TAGS = { mod: "MODERATOR", coowner: "CO-OWNER", owner: "OWNER" };
var PICKS = [50, 400, 1500, 5e3];
var BAGS = [50, 400, 1500, 5e3];
var ROOM_IN_BAG = [0, 10, 20, 35, 55];
var POWER = [0, 1, 1.7, 2.6, 4.2];
var ORE = { c: { v: [5, 12, 25], hard: 1 }, i: { v: [12, 28, 60], hard: 1.6 }, g: { v: [30, 70, 150], hard: 2.3 } };
var MIX = { mine: [["c", 60], ["i", 30], ["g", 10]], deep: [["c", 20], ["i", 42], ["g", 38]] };
var SIZE_HP = [3, 6, 11];
var XP_COST = 2;
var xpFor = /* @__PURE__ */ __name((level) => 50 + 10 * level, "xpFor");
var DAY = 864e5;
var BAD = /N[I1]GG|F[A4]GG?[O0]T|KKK|H[I1]TLER|NAZI|RAP[E3]|P[E3]D[O0]|C[UV]NT|FUCK|SH[I1]T|B[I1]TCH|WH[O0]RE|SLUT|P[O0]RN|D[I1]CK|C[O0]CK|PUSSY|TRANNY|RETARD|^(OWNER|ADMIN|MOD|MODERATOR|COOWNER|SYSTEM|SERVER)$/;
var pick = /* @__PURE__ */ __name((list) => list[Math.floor(Math.random() * list.length)], "pick");
var num = /* @__PURE__ */ __name((x) => typeof x === "number" && Number.isFinite(x), "num");
var Game = class {
  static {
    __name(this, "Game");
  }
  constructor(store, ownerCode) {
    this.store = store;
    this.ownerCode = ownerCode || "";
    this.rooms = /* @__PURE__ */ new Map();
    this.online = /* @__PURE__ */ new Map();
    this.nextId = 1;
  }
  open(send, close, now = Date.now()) {
    const p = { sock: { send, close: /* @__PURE__ */ __name(() => setTimeout(close, 400), "close") }, acc: null, room: null, map: "lobby", queue: Promise.resolve(), budget: 60, stamp: now, tries: 0 };
    return {
      player: p,
      message: /* @__PURE__ */ __name((text) => p.queue = p.queue.then(() => this.receive(p, text)).catch((e) => console.log("error", e && e.stack)), "message"),
      close: /* @__PURE__ */ __name(() => p.queue = p.queue.then(() => this.leave(p, true)).catch(() => {
      }), "close")
    };
  }
  tell(p, msg) {
    if (p.sock) try {
      p.sock.send(JSON.stringify(msg));
    } catch {
    }
  }
  room(p, msg, except) {
    if (p.room) this.all(p.room, msg, except);
  }
  all(room, msg, except) {
    const text = JSON.stringify(msg);
    for (const q of room.players.values()) if (q !== except && q.sock) try {
      q.sock.send(text);
    } catch {
    }
  }
  err(p, text) {
    this.tell(p, { t: "say", text });
  }
  // ------------------------------------------------------------ messages
  async receive(p, text) {
    const now = Date.now();
    p.budget = Math.min(80, p.budget + (now - p.stamp) * 0.04);
    p.stamp = now;
    if (--p.budget < 0 || typeof text !== "string" || text.length > 1500) return;
    let m;
    try {
      m = JSON.parse(text);
    } catch {
      return;
    }
    if (!m || typeof m.t !== "string") return;
    if (m.t === "hello") return this.hello(p, m);
    if (!p.acc || p.gone) return;
    if (m.t === "name") return this.rename(p, m.name);
    if (m.t === "owner") return this.claim(p, m.code);
    if (!p.acc.name) return;
    if (m.t === "join") return this.join(p, m.code);
    if (!p.room) return;
    const f = this["on_" + m.t];
    if (f) return f.call(this, p, m, now);
  }
  async hello(p, m) {
    if (p.acc) return;
    if (m.v !== VERSION) {
      this.tell(p, { t: "old" });
      return p.sock.close();
    }
    if (typeof m.dev !== "string" || !/^[0-9a-f]{64}$/.test(m.dev)) return p.sock.close();
    p.dev = m.dev;
    const ban = await this.store.get("ban:" + m.dev);
    if (ban) {
      if (!ban.until || ban.until > Date.now()) {
        this.tell(p, { t: "banned", until: ban.until, by: ban.by });
        return p.sock.close();
      }
      await this.store.del("ban:" + m.dev);
    }
    let acc = await this.store.get("acc:" + m.dev);
    if (!acc) {
      acc = { dev: m.dev, name: "", role: "", vip: false, tag: "role", volts: 100, pick: 0, bag: 0, ore: {}, level: 1, xp: 0, made: Date.now() };
      await this.save(acc);
    }
    const old = this.online.get(m.dev);
    if (old) {
      this.tell(old, { t: "say", text: "signed in somewhere else" });
      await this.leave(old, true);
      old.sock.close();
    }
    p.acc = acc;
    p.id = this.nextId++;
    this.online.set(m.dev, p);
    this.me(p);
  }
  save(acc) {
    return this.store.put("acc:" + acc.dev, acc);
  }
  me(p) {
    const a = p.acc;
    this.tell(p, {
      t: "me",
      id: p.id,
      name: a.name,
      role: a.role,
      rank: RANK[a.role],
      vip: a.vip,
      tag: a.tag,
      volts: a.volts,
      pick: a.pick,
      bag: a.bag,
      ore: a.ore,
      level: a.level,
      xp: a.xp,
      need: xpFor(a.level),
      hold: ROOM_IN_BAG[a.bag]
    });
  }
  async rename(p, raw) {
    const name = String(raw || "").toUpperCase().trim();
    if (!/^[A-Z0-9_]{3,12}$/.test(name)) return this.tell(p, { t: "noname", text: "3 to 12 letters or numbers" });
    if (BAD.test(name.replace(/_/g, ""))) return this.tell(p, { t: "noname", text: "that name is not allowed" });
    const taken = await this.store.get("name:" + name);
    if (taken && taken !== p.acc.dev) return this.tell(p, { t: "noname", text: "that name is taken" });
    if (p.acc.name) await this.store.del("name:" + p.acc.name);
    p.acc.name = name;
    await this.store.put("name:" + name, p.acc.dev);
    await this.save(p.acc);
    this.me(p);
    this.share(p);
  }
  async claim(p, code) {
    const fails = await this.store.get("fail:" + p.dev) || 0;
    if (!this.ownerCode || this.ownerCode.length < 8 || fails >= 8) return this.err(p, "that did not work");
    if (String(code || "").toUpperCase() !== this.ownerCode.toUpperCase()) {
      await this.store.put("fail:" + p.dev, fails + 1);
      return this.err(p, "wrong code");
    }
    const old = await this.store.get("owner");
    if (old && old !== p.dev) {
      const o = this.online.get(old);
      const acc = o ? o.acc : await this.store.get("acc:" + old);
      if (acc) {
        acc.role = "";
        await this.save(acc);
      }
      if (o) {
        this.me(o);
        this.share(o);
      }
    }
    await this.store.put("owner", p.dev);
    p.acc.role = "owner";
    await this.save(p.acc);
    this.me(p);
    this.share(p);
    this.err(p, "you are the OWNER");
  }
  // ------------------------------------------------------------ rooms
  view(p) {
    const a = p.acc;
    let tag = "";
    if (a.tag === "role" && a.role) tag = TAGS[a.role];
    else if (a.tag !== "none" && a.vip) tag = "VIP";
    return { id: p.id, name: a.name, tag, rank: RANK[a.role], vip: a.vip, look: p.look || {}, map: p.map, pick: a.pick, bag: a.bag, level: a.level, dummy: !!p.dummy, ...this.body(p) };
  }
  body(p) {
    return { alive: p.alive !== false, monster: p.monster || 0, infected: !!p.infected, arms: p.arms || [0, 0], held: p.held || null, ko: p.ko > Date.now() };
  }
  share(p) {
    this.room(p, { t: "pl", p: this.view(p) });
  }
  async join(p, raw) {
    const code = String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
    let room;
    if (code) {
      room = this.rooms.get(code);
      if (room && room.players.size >= ROOM_SIZE) return this.err(p, "that room is full");
      if (!room) room = this.create(code, false);
    } else {
      room = [...this.rooms.values()].filter((r) => r.open && r.players.size < ROOM_SIZE).sort((a, b) => b.players.size - a.players.size)[0];
      if (!room) {
        let c;
        do
          c = Array.from({ length: 4 }, () => pick([..."ABCDEFGHJKLMNPQRSTUVWXYZ23456789"])).join("");
        while (this.rooms.has(c));
        room = this.create(c, true);
      }
    }
    if (p.room === room) return;
    await this.leave(p, false);
    Object.assign(p, { room, map: "lobby", vote: {}, luck: p.luck || 1, alive: true, monster: 0, infected: false, arms: [0, 0], held: null, ko: 0, at: null });
    room.players.set(p.id, p);
    this.tell(p, { t: "room", code: room.code, open: room.open, players: [...room.players.values()].map((q) => this.view(q)), drops: room.drops, ...this.state(room) });
    this.room(p, { t: "pl", p: this.view(p), join: 1 }, p);
    this.votes(room);
  }
  create(code, open) {
    const room = { code, open, players: /* @__PURE__ */ new Map(), phase: "lobby", ends: 0, map: "", mode: "", nodes: {}, drops: [], nextDrop: 1 };
    for (const cave in NODES) room.nodes[cave] = NODES[cave].map(() => this.ore(cave));
    this.rooms.set(code, room);
    return room;
  }
  async leave(p, offline) {
    const room = p.room;
    if (room) {
      room.players.delete(p.id);
      p.room = null;
      for (const q of room.players.values()) if (q.held && q.held.by === p.id) this.release(room, q);
      this.all(room, { t: "bye", id: p.id });
      if (![...room.players.values()].some((q) => q.sock)) this.rooms.delete(room.code);
      else {
        this.votes(room);
        this.check(room);
      }
    }
    if (offline && p.acc && this.online.get(p.dev) === p) {
      this.online.delete(p.dev);
      p.gone = true;
      await this.save(p.acc);
    }
  }
  on_look(p, m) {
    const l = m.look || {};
    const out = {};
    for (const k of ["body", "face", "chest", "arms", "eyes", "hat"]) if (typeof l[k] === "string") out[k] = l[k].slice(0, 12);
    p.look = out;
    if (num(m.monster)) p.pref = Math.max(0, Math.min(5, Math.floor(m.monster)));
    this.share(p);
  }
  on_p(p, m) {
    if (!Array.isArray(m.p) || m.p.length !== 22 || !m.p.every(num)) return;
    p.at = [m.p[0] / 1e3, m.p[1] / 1e3, m.p[2] / 1e3];
    const text = JSON.stringify({ t: "p", i: p.id, p: m.p });
    for (const q of p.room.players.values()) if (q !== p && q.sock && q.map === p.map) try {
      q.sock.send(text);
    } catch {
    }
  }
  on_map(p, m) {
    if (this.playing(p)) return m.m === "lobby" ? this.quit(p) : void 0;
    if (!["lobby", "mine", "deep"].includes(m.m)) return;
    if (m.m === "deep" && p.acc.level < 20 && !RANK[p.acc.role]) return this.err(p, "THE DEEP opens at level 20\nyou are level " + p.acc.level);
    this.go(p, m.m);
  }
  go(p, map) {
    p.map = map;
    p.at = null;
    Object.assign(p, { alive: true, monster: 0, infected: false, arms: [0, 0], held: null, ko: 0, part: false });
    this.share(p);
    this.tell(p, { t: "go", map, mode: "", nodes: p.room.nodes[map] ? p.room.nodes[map].map((n) => [n.o, n.s, n.hp > 0 ? 1 : 0]) : void 0 });
    this.votes(p.room);
  }
  // ------------------------------------------------------------ voting and rounds
  playing(p) {
    return p.part && p.room.phase === "round";
  }
  quit(p) {
    const room = p.room;
    p.part = false;
    for (const q of room.players.values()) if (q.held && q.held.by === p.id) this.release(room, q);
    this.go(p, "lobby");
    this.check(room);
  }
  state(room) {
    return { phase: room.phase, left: Math.max(0, Math.ceil((room.ends - Date.now()) / 1e3)), rmap: room.map, rmode: room.mode };
  }
  votes(room) {
    const maps = {}, modes = {};
    const here = [...room.players.values()].filter((q) => q.sock && q.map === "lobby");
    for (const q of here) {
      if (q.vote.map) maps[q.vote.map] = (maps[q.vote.map] || 0) + 1;
      if (q.vote.mode) modes[q.vote.mode] = (modes[q.vote.mode] || 0) + 1;
    }
    if (room.phase === "vote" && !Object.keys(maps).length) {
      room.phase = "lobby";
      room.ends = 0;
    }
    const luck = here.reduce((s, q) => s + q.luck, 0) || 1;
    for (const q of room.players.values()) this.tell(q, { t: "votes", maps, modes, here: here.length, chance: here.includes(q) ? Math.round(100 * q.luck / luck) : 0, ...this.state(room) });
  }
  on_vote(p, m) {
    const room = p.room;
    if (p.map !== "lobby" || room.phase === "round" || room.phase === "over") return;
    if (MAPS.includes(m.map)) p.vote.map = m.map;
    if (MODES.includes(m.mode)) p.vote.mode = m.mode;
    if (p.vote.map && room.phase === "lobby") {
      room.phase = "vote";
      room.ends = Date.now() + 15e3;
    }
    const here = [...room.players.values()].filter((q) => q.sock && q.map === "lobby");
    if (m.again && here.every((q) => q.vote.map)) room.ends = Math.min(room.ends, Date.now() + 1500);
    this.votes(room);
  }
  start(room) {
    const here = [...room.players.values()].filter((q) => q.sock && q.map === "lobby");
    if (!here.length) {
      room.phase = "lobby";
      return;
    }
    const top = /* @__PURE__ */ __name((key, dflt) => {
      const c = {};
      for (const q of here) if (q.vote[key]) c[q.vote[key]] = (c[q.vote[key]] || 0) + 1;
      const best = Math.max(0, ...Object.values(c));
      return best ? pick(Object.keys(c).filter((k) => c[k] === best)) : dflt;
    }, "top");
    room.map = top("map", pick(MAPS));
    room.mode = top("mode", "hunt");
    room.phase = "round";
    const now = Date.now();
    room.ends = now + (room.mode === "tag" ? 18e4 : 24e4) + 6e3;
    room.live = now + 6e3;
    room.solo = here.length === 1 && room.mode !== "hangout";
    let hunters = room.mode === "hangout" ? 0 : room.mode === "hunt2" && here.length > 2 ? 2 : 1;
    const pool = [...here];
    const chosen = /* @__PURE__ */ new Set();
    while (hunters-- > 0) {
      let r = Math.random() * pool.reduce((s, q) => s + q.luck, 0);
      let k = 0;
      while (k < pool.length - 1 && (r -= pool[k].luck) > 0) k++;
      chosen.add(pool[k]);
      pool.splice(k, 1);
    }
    here.forEach((q, i) => {
      const hunter = chosen.has(q);
      q.luck = hunter ? 1 : q.luck + 1;
      Object.assign(q, {
        map: room.map,
        vote: {},
        part: true,
        alive: true,
        arms: [0, 0],
        held: null,
        ko: 0,
        kills: 0,
        at: null,
        monster: hunter && room.mode !== "tag" ? q.pref || 1 + Math.floor(Math.random() * 5) : 0,
        infected: hunter && room.mode === "tag"
      });
      this.tell(q, { t: "go", map: room.map, mode: room.mode, spot: i, monster: q.monster, infected: q.infected, solo: room.solo });
    });
    for (const q of here) this.share(q);
    this.votes(room);
  }
  // alone in a room: lifeless practice gorillas so you can still try a monster out
  on_dummies(p, m) {
    if (!p.room.solo || !this.playing(p) || !Array.isArray(m.at) || p.room.dummies) return;
    p.room.dummies = true;
    m.at.slice(0, 5).forEach((a, i) => {
      if (!Array.isArray(a) || !a.every(num)) return;
      const d = {
        sock: null,
        dummy: true,
        id: this.nextId++,
        room: p.room,
        map: p.room.map,
        home: a.slice(0, 3),
        at: a.slice(0, 3),
        alive: true,
        arms: [0, 0],
        part: true,
        vote: {},
        luck: 0,
        look: { body: ["yellow", "blue", "red", "white", "orange"][i] },
        acc: { name: "DUMMY" + (i + 1), role: "", vip: false, tag: "none", pick: 0, bag: 0, level: 1 }
      };
      p.room.players.set(d.id, d);
      this.all(p.room, { t: "pl", p: this.view(d), at: d.at });
    });
  }
  release(room, v) {
    v.held = null;
    this.all(room, { t: "ev", e: "drop", v: v.id, b: this.body(v) });
  }
  on_act(p, m) {
    const room = p.room, now = Date.now();
    if (!this.playing(p) || !p.alive || now < room.live || !(p.monster || p.infected)) return;
    const v = room.players.get(m.v);
    if (!v || v === p || v.map !== p.map || !v.part || !v.alive || v.monster || v.infected) return;
    if (p.at && v.at && Math.hypot(p.at[0] - v.at[0], p.at[1] - v.at[1], p.at[2] - v.at[2]) > 4.5) return;
    const mine = v.held && v.held.by === p.id;
    const ev = { t: "ev", e: m.e, v: v.id, by: p.id };
    if (Array.isArray(m.d) && m.d.length === 3 && m.d.every(num)) ev.d = m.d.map((x) => Math.max(-8, Math.min(8, x)));
    const arm = m.arm === 1 ? 1 : 0;
    if (p.infected) {
      if (m.e !== "infect") return;
      v.infected = true;
      p.kills++;
    } else if (m.e === "punch") {
      if (v.held || v.ko > now) return;
      v.ko = now + 4e3;
    } else if (m.e === "grab") {
      if (v.held || !["body", "arm0", "arm1", "head"].includes(m.part)) return;
      v.held = { by: p.id, hand: m.hand === 1 ? 1 : 0, part: m.part };
    } else if (m.e === "drop") {
      if (!mine) return;
      v.held = null;
    } else if (m.e === "break") {
      if (!mine || v.arms[arm]) return;
      v.arms[arm] = 1;
      ev.arm = arm;
    } else if (m.e === "rip") {
      if (!mine || v.arms[arm] === 2) return;
      v.arms[arm] = 2;
      ev.arm = arm;
      if (v.held.part === "arm" + arm) v.held = null;
      if (v.arms[1 - arm] === 2) this.dead(p, v);
    } else if (m.e === "kill") {
      const ok = { split: mine, head: mine, saw: p.monster === 2, smash: p.monster === 4 && mine, spike: p.monster === 5 }[m.how];
      if (!ok) return;
      ev.how = m.how;
      this.dead(p, v);
    } else return;
    ev.b = this.body(v);
    this.all(room, ev);
    this.check(room);
  }
  dead(p, v) {
    v.alive = false;
    v.held = null;
    v.died = Date.now();
    if (!v.dummy) p.kills++;
  }
  check(room) {
    if (room.phase !== "round") return;
    const parts = [...room.players.values()].filter((q) => q.part);
    const real = parts.filter((q) => q.sock);
    if (!real.length) return this.finish(room, "");
    if (room.mode === "hangout" || room.solo) return;
    const hunters = real.filter((q) => q.monster || q.infected);
    const prey = real.filter((q) => !q.monster && !q.infected && q.alive);
    if (!hunters.length) this.finish(room, "THE MONSTER LEFT\ngorillas win", true);
    else if (!prey.length) this.finish(room, room.mode === "tag" ? "EVERYONE IS INFECTED" : "NOBODY SURVIVED\nthe monster wins");
  }
  finish(room, text, survived) {
    room.phase = "over";
    room.ends = Date.now() + 6e3;
    room.dummies = false;
    for (const q of [...room.players.values()]) {
      if (q.dummy) {
        room.players.delete(q.id);
        this.all(room, { t: "bye", id: q.id });
        continue;
      }
      if (!q.part) continue;
      let won = 0;
      if (!room.solo && room.mode !== "hangout") won = q.monster || q.infected ? q.kills * 25 : q.alive && survived ? 75 : 10;
      if (won) {
        q.acc.volts += won;
        this.save(q.acc);
        this.me(q);
      }
      this.tell(q, { t: "over", text: text || "TIME IS UP", volts: won });
    }
    this.votes(room);
  }
  async tick() {
    const now = Date.now();
    for (const room of [...this.rooms.values()]) {
      if (room.phase === "vote" && now >= room.ends) this.start(room);
      else if (room.phase === "round" && now >= room.ends) this.finish(room, "THE GORILLAS SURVIVED", true);
      else if (room.phase === "over" && now >= room.ends) {
        room.phase = "lobby";
        room.map = room.mode = "";
        for (const q of room.players.values()) if (q.part) {
          q.vote = {};
          this.go(q, "lobby");
        }
        this.votes(room);
      }
      if (room.solo && room.phase === "round") {
        for (const d of room.players.values()) if (d.dummy && !d.alive && now - d.died > 6e3) {
          Object.assign(d, { alive: true, arms: [0, 0], held: null, ko: 0, at: d.home });
          this.all(room, { t: "pl", p: this.view(d), at: d.home, fresh: 1 });
        }
      }
      for (const cave in room.nodes) room.nodes[cave].forEach((n, i) => {
        if (n.hp <= 0 && now > n.back) {
          room.nodes[cave][i] = this.ore(cave);
          this.cave(room, cave, { t: "node", n: i, o: room.nodes[cave][i].o, s: room.nodes[cave][i].s, on: 1 });
        }
      });
      const old = room.drops.length;
      room.drops = room.drops.filter((d) => now < d.end);
      if (old !== room.drops.length) this.all(room, { t: "drops", drops: room.drops });
    }
  }
  // ------------------------------------------------------------ mining and volts
  ore(cave) {
    let r = Math.random() * 100, o = "c";
    for (const [k, w] of MIX[cave]) {
      if (r < w) {
        o = k;
        break;
      }
      r -= w;
    }
    r = Math.random();
    const s = r < 0.55 ? 0 : r < 0.86 ? 1 : 2;
    return { o, s, hp: SIZE_HP[s] * ORE[o].hard, back: 0 };
  }
  cave(room, cave, msg) {
    for (const q of room.players.values()) if (q.map === cave) this.tell(q, msg);
  }
  count(a) {
    return Object.values(a.ore).reduce((s, n) => s + n, 0);
  }
  on_mine(p, m, now) {
    const list = p.room.nodes[p.map], a = p.acc;
    const n = list && list[m.n];
    if (!n || n.hp <= 0 || !a.pick || now - (p.swing || 0) < 260) return;
    const at = NODES[p.map][m.n];
    if (!p.at || Math.hypot(p.at[0] - at[0], p.at[1] - at[1], p.at[2] - at[2]) > 3.2) return;
    p.swing = now;
    if (!a.bag) return this.err(p, "buy a backpack first");
    if (this.count(a) >= ROOM_IN_BAG[a.bag]) return this.err(p, "backpack full!\nsell at THE GRINDER");
    n.hp -= POWER[a.pick];
    this.cave(p.room, p.map, { t: "node", n: m.n, hit: 1, on: n.hp > 0 ? 1 : 0, o: n.o, s: n.s });
    if (n.hp <= 0) {
      n.back = now + 45e3 + Math.random() * 45e3;
      a.ore[n.o + n.s] = (a.ore[n.o + n.s] || 0) + 1;
      this.tell(p, { t: "got", o: n.o, s: n.s });
      this.me(p);
      return this.save(a);
    }
  }
  on_take(p, m) {
    const room = p.room, d = room.drops.find((x) => x.id === m.id && x.map === p.map);
    if (!d || !p.at || Math.hypot(p.at[0] - d.at[0], p.at[2] - d.at[2]) > 2.5) return;
    if (!p.acc.bag) return this.err(p, "buy a backpack first");
    if (this.count(p.acc) >= ROOM_IN_BAG[p.acc.bag]) return this.err(p, "backpack full!\nsell at THE GRINDER");
    room.drops = room.drops.filter((x) => x !== d);
    p.acc.ore[d.o + d.s] = (p.acc.ore[d.o + d.s] || 0) + 1;
    this.all(room, { t: "drops", drops: room.drops });
    this.tell(p, { t: "got", o: d.o, s: d.s });
    this.me(p);
    return this.save(p.acc);
  }
  on_sell(p) {
    const a = p.acc;
    let sum = 0;
    for (const k in a.ore) if (ORE[k[0]]) sum += ORE[k[0]].v[+k[1]] * a.ore[k];
    if (!sum) return this.err(p, "no ore to grind");
    a.ore = {};
    a.volts += sum;
    this.tell(p, { t: "sold", volts: sum });
    this.me(p);
    return this.save(a);
  }
  on_buy(p, m) {
    const a = p.acc, list = { pick: PICKS, bag: BAGS }[m.k];
    if (!list || a[m.k] >= 4) return;
    const cost = list[a[m.k]];
    if (a.volts < cost) return this.err(p, "you need " + cost + " volts");
    a.volts -= cost;
    a[m.k]++;
    this.tell(p, { t: "bought", k: m.k });
    this.me(p);
    this.share(p);
    return this.save(a);
  }
  on_xp(p, m) {
    const a = p.acc;
    const n = m.n === "level" ? xpFor(a.level) - a.xp : m.n === 10 ? 10 : 1;
    if (a.volts < n * XP_COST) return this.err(p, "you need " + n * XP_COST + " volts");
    a.volts -= n * XP_COST;
    a.xp += n;
    let up = false;
    while (a.xp >= xpFor(a.level)) {
      a.xp -= xpFor(a.level);
      a.level++;
      up = true;
    }
    this.me(p);
    if (up) {
      this.tell(p, { t: "level", level: a.level });
      this.share(p);
    }
    return this.save(a);
  }
  on_tag(p, m) {
    if (!["role", "vip", "none"].includes(m.tag)) return;
    p.acc.tag = m.tag;
    this.me(p);
    this.share(p);
    return this.save(p.acc);
  }
  // ------------------------------------------------------------ staff
  async find(m) {
    let dev = null;
    if (num(m.id)) {
      for (const q of this.online.values()) if (q.id === m.id) dev = q.dev;
    }
    if (!dev && typeof m.name === "string") dev = await this.store.get("name:" + m.name.toUpperCase());
    if (!dev) return null;
    const on = this.online.get(dev);
    return { dev, on, acc: on ? on.acc : await this.store.get("acc:" + dev) };
  }
  async on_adm(p, m) {
    const rank = RANK[p.acc.role];
    if (!rank) return;
    if (m.a === "volts") {
      if (!num(m.n)) return;
      p.acc.volts = Math.min(1e9, p.acc.volts + Math.max(0, Math.min(1e5, Math.floor(m.n))));
      this.me(p);
      return this.save(p.acc);
    }
    if (m.a === "ore") {
      if (!ORE[m.o] || ![0, 1, 2].includes(m.s) || !Array.isArray(m.at) || m.at.length !== 3 || !m.at.every(num)) return;
      const room = p.room;
      if (room.drops.length >= 60) room.drops.shift();
      room.drops.push({ id: room.nextDrop++, o: m.o, s: m.s, at: m.at, map: p.map, end: Date.now() + 3e5 });
      return this.all(room, { t: "drops", drops: room.drops });
    }
    if (m.a === "bans") {
      const list = [...(await this.store.list("ban:")).values()].filter((b) => !b.until || b.until > Date.now()).sort((a, b) => b.at - a.at);
      return this.tell(p, { t: "bans", list: list.slice(0, 40).map((b) => ({ name: b.name, by: b.by, until: b.until })) });
    }
    if (m.a === "unban") {
      if (rank < 2) return this.err(p, "only the owners can unban");
      for (const [k, b] of await this.store.list("ban:")) if (b.name === String(m.name).toUpperCase()) {
        await this.store.del(k);
        this.err(p, b.name + " is unbanned");
      }
      return this.on_adm(p, { a: "bans" });
    }
    const who = await this.find(m);
    if (!who || !who.acc) return this.err(p, "no player with that name");
    const target = RANK[who.acc.role];
    if (who.dev === p.dev) return this.err(p, "that is you");
    if (target === 3 || rank === 1 && target >= 1) return this.err(p, "you can not do that to " + who.acc.name);
    if (m.a === "kick" || m.a === "ban") {
      if (m.a === "ban") {
        if (![0, 1, 2, 7].includes(m.days)) return;
        await this.store.put("ban:" + who.dev, { name: who.acc.name, by: p.acc.name, at: Date.now(), until: m.days ? Date.now() + m.days * DAY : 0 });
      }
      if (who.on) {
        this.tell(who.on, m.a === "ban" ? { t: "banned", until: m.days ? Date.now() + m.days * DAY : 0, by: p.acc.name } : { t: "kicked" });
        const sock = who.on.sock;
        await this.leave(who.on, true);
        sock.close();
      }
      return this.err(p, who.acc.name + (m.a === "ban" ? m.days ? " banned for " + m.days + " day" + (m.days > 1 ? "s" : "") : " banned forever" : " kicked"));
    }
    if (rank < 2) return this.err(p, "only the owners can do that");
    if (m.a === "role") {
      if (!["", "mod", "coowner"].includes(m.role)) return;
      who.acc.role = m.role;
    } else if (m.a === "vip") who.acc.vip = !!m.on;
    else return;
    await this.save(who.acc);
    if (who.on) {
      this.me(who.on);
      this.share(who.on);
      this.err(who.on, "you are now " + (m.a === "vip" ? m.on ? "VIP" : "not VIP" : TAGS[m.role] || "a player"));
    }
    this.err(p, who.acc.name + ": " + (m.a === "vip" ? m.on ? "VIP" : "VIP removed" : TAGS[m.role] || "no role"));
  }
};

// src/worker.js
var GorrilaServer = class extends DurableObject {
  static {
    __name(this, "GorrilaServer");
  }
  constructor(ctx, env) {
    super(ctx, env);
    const s = ctx.storage;
    this.game = new Game({ get: /* @__PURE__ */ __name((k) => s.get(k), "get"), put: /* @__PURE__ */ __name((k, v) => s.put(k, v), "put"), del: /* @__PURE__ */ __name((k) => s.delete(k), "del"), list: /* @__PURE__ */ __name((prefix) => s.list({ prefix }), "list") }, env.OWNER_CODE);
    this.live = 0;
  }
  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const c = this.game.open((t) => server.send(t), () => {
      try {
        server.close(1e3, "bye");
      } catch {
      }
    });
    if (this.live++ === 0) this.timer = setInterval(() => this.game.tick(), 500);
    let done = false;
    const end = /* @__PURE__ */ __name(() => {
      if (done) return;
      done = true;
      c.close();
      if (--this.live === 0) clearInterval(this.timer);
    }, "end");
    server.addEventListener("message", (e) => c.message(e.data));
    server.addEventListener("close", end);
    server.addEventListener("error", end);
    return new Response(null, { status: 101, webSocket: client });
  }
};
var worker_default = {
  fetch(request, env) {
    if (request.headers.get("Upgrade") !== "websocket") return new Response("Gorrila Gore server is running.");
    return env.GAME.get(env.GAME.idFromName("main")).fetch(request);
  }
};
export {
  GorrilaServer,
  worker_default as default
};
