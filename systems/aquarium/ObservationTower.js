// ARERPS Observation Tower interior: elevator ride to a round glass observation level with touch kiosks, coin binoculars,
// polished concrete floor, curved rails, recessed lights and a central core. Matches the sunset tower render.
// PLATFORM: iOS (Safari/PWA), web app, website. NOT for Roblox Studio, PC or Xbox engines.
import * as THREE from "three";

export const TOWER = { x: 70, z: -26, floor: 94.55, up: false, rIn: 5.6, rOut: 8.7 };
export const towerGround = (x, z) => (TOWER.up && Math.hypot(x - TOWER.x, z - TOWER.z) < 9.4 ? TOWER.floor : -99);

const tex = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export function buildTowerInterior(tw, W, { glassMat, steel }) {
  const M = (o) => new THREE.MeshStandardMaterial(o), add = (o) => { tw.add(o); return o; };
  const Y = TOWER.floor, dark = M({ color: 0x14181d, metalness: .6, roughness: .4 }), cream = M({ color: 0xe6dccb, roughness: .8 });
  const floorTex = tex(256, 256, (g, w, h) => { g.fillStyle = "#8a8174"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},0,${Math.random() * .04})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * .7); gr.addColorStop(0, "rgba(255,200,140,.25)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 9.4, .1, 48), M({ map: floorTex, roughness: .28, metalness: .25 })); floor.position.y = Y - .05; floor.receiveShadow = true; add(floor);

  // curtain wall: glass + 36 dark mullions + transom rings
  const cw = new THREE.Mesh(new THREE.CylinderGeometry(9.3, 9.3, 6.2, 48, 1, true), glassMat); cw.position.y = Y + 3.1; add(cw);
  for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283, m = new THREE.Mesh(new THREE.BoxGeometry(.18, 6.2, .22), dark); m.position.set(Math.cos(a) * 9.3, Y + 3.1, Math.sin(a) * 9.3); m.rotation.y = -a; add(m); }
  [Y + .1, Y + 2.2, Y + 6.2].forEach((y) => { const r = new THREE.Mesh(new THREE.TorusGeometry(9.3, .1, 6, 64), dark); r.rotation.x = Math.PI / 2; r.position.y = y; add(r); });

  // roof overhang with cream ceiling, central core
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, .5, 48), [steel, M({ color: 0x8a8f94, roughness: .9 }), cream]); roof.position.y = Y + 6.45; roof.castShadow = true; add(roof);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 6.2, 32), dark); core.position.y = Y + 3.1; add(core);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(4.4, .1, 6, 64), steel); ring.rotation.x = Math.PI / 2; ring.position.y = Y + 1.1; add(ring);
  // elevator door on the core (south side)
  const ed = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, .15), M({ color: 0xb9c0c7, metalness: .9, roughness: .25 })); ed.position.set(0, Y + 1.7, 2.82); add(ed);

  // handrails: outer (by the glass) and inner (around core) with glass balustrade
  const rail = (r, y, m) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, .05, 8, 72), m); t.rotation.x = Math.PI / 2; t.position.y = y; add(t); };
  rail(8.7, Y + 1.05, M({ color: 0xc9a46a, metalness: .85, roughness: .3 })); rail(5.2, Y + 1.05, M({ color: 0xc9a46a, metalness: .85, roughness: .3 }));
  const bal = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 1, 48, 1, true), glassMat); bal.position.y = Y + .55; add(bal);
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283, p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.05, 6), steel); p.position.set(Math.cos(a) * 8.7, Y + .53, Math.sin(a) * 8.7); add(p); }

  // touch kiosks (angled stand + glowing river map), coin binoculars
  const map = tex(256, 160, (g, w, h) => { g.fillStyle = "#1c5a3a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3aa8e8"; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 120); g.bezierCurveTo(80, 30, 150, 150, w, 40); g.stroke(); g.fillStyle = "#e8f6ff"; g.font = "bold 16px system-ui"; g.fillText("TENNESSEE RIVER GORGE", 10, 20); g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(150, 80, 6, 0, 6.3); g.fill(); });
  const scr = M({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: .8 }), body = M({ color: 0x23282f, metalness: .6, roughness: .35 }), trim = M({ color: 0xb9c0c7, metalness: .9, roughness: .3 });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283 + .35, k = new THREE.Group(); k.position.set(Math.cos(a) * 7, Y, Math.sin(a) * 7); k.rotation.y = -a + Math.PI / 2;
    const st = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.05, .55), body); st.position.y = .52; st.castShadow = true; k.add(st);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(1.0, .1, .75), trim); hd.position.set(0, 1.1, 0); hd.rotation.x = -.5; k.add(hd);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(.88, .6), scr); sc.rotation.x = -(Math.PI - 1.07); sc.position.set(0, 1.14, -.04); k.add(sc);
    add(k);
  }
  for (let i = 0; i < 3; i++) {
    const a = i * 2.1 + .9, b = new THREE.Group(); b.position.set(Math.cos(a) * 8.1, Y, Math.sin(a) * 8.1); b.rotation.y = -a + Math.PI / 2;
    const po = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 1.4, 10), dark); po.position.y = .7; b.add(po);
    const bi = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, .8, 12).rotateX(Math.PI / 2), trim); bi.position.set(0, 1.5, -.1); b.add(bi); add(b);
  }
  // recessed downlights + one warm light
  const dl = M({ color: 0xfff1cf, emissive: 0xffe2b0, emissiveIntensity: 2 });
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, r = i % 2 ? 6.6 : 8.2, d = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .04, 12), dl); d.position.set(Math.cos(a) * r, Y + 6.17, Math.sin(a) * r); add(d); }
  const pl = new THREE.PointLight(0xffd9a0, 140, 26, 1.6); pl.position.set(0, Y + 5, 0); add(pl);

  // ground-level elevator door + sign on the tower base (south side)
  const sign = tex(256, 96, (g, w, h) => { g.fillStyle = "#0f2740"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "bold 26px system-ui"; g.fillText("OBSERVATION TOWER", 14, 40); g.fillStyle = "#8fd0ee"; g.font = "20px system-ui"; g.fillText("Press E for elevator", 14, 72); });
  const dr = new THREE.Mesh(new THREE.BoxGeometry(3, 4.4, .3), M({ color: 0xb9c0c7, metalness: .9, roughness: .25 })); dr.position.set(0, 2.4, 8.7); add(dr);
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.28), M({ map: sign, emissiveMap: sign, emissive: 0xffffff, emissiveIntensity: .3 })); sp.position.set(0, 5.4, 8.85); add(sp);
}

export class TowerRide {
  constructor(controls, toast) { this.c = controls; this.toast = toast; }
  near() { return TOWER.up || Math.hypot(this.c.pos.x - TOWER.x, this.c.pos.z - TOWER.z) < 16; }
  use() {
    const c = this.c;
    if (!TOWER.up) { TOWER.up = true; c.pos.set(TOWER.x, TOWER.floor, TOWER.z - 6); c.yaw = 0; c.avatar.visible = true; this.toast("🛗 Elevator to the Observation Level (400-stud view). Press E to ride down."); }
    else { TOWER.up = false; c.pos.set(TOWER.x, 0, TOWER.z + 14); this.toast("🛗 Back on the ground."); }
  }
  update() { // keep the player between the core and the glass while on the deck
    if (!TOWER.up) return; const c = this.c, dx = c.pos.x - TOWER.x, dz = c.pos.z - TOWER.z, r = Math.hypot(dx, dz) || 1, k = Math.min(TOWER.rOut, Math.max(TOWER.rIn, r)) / r;
    c.pos.x = TOWER.x + dx * k; c.pos.z = TOWER.z + dz * k;
  }
}
