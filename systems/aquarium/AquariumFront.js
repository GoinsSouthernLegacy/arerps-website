// ARERPS Aquarium Front: stone-clad entrance with lit sign, raked glass lobby wing, stone piers, motto block, roof plant.
// Matches the "Appalachian Aquatic Discovery Center" renders. Faces +z (the river/plaza side).
// PLATFORM: iOS (Safari/PWA), web app, website. NOT for Roblox Studio, PC or Xbox engines.
import * as THREE from "three";

const tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); return t; };

export function buildAquariumFront(scene, W, { stoneTex, glassMat, steel }) {
  const add = (o) => { scene.add(o); return o; };
  const M = (o) => new THREE.MeshStandardMaterial(o);
  const stone = (rx, ry) => { const t = stoneTex.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return M({ map: t, color: 0xd9d2c4, roughness: .9 }); };
  const bronze = M({ color: 0x4a3f38, metalness: .5, roughness: .45 }), dark = M({ color: 0x14181d, metalness: .6, roughness: .4 });
  const box = (w, h, d, m, x, y, z, shadow = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = shadow; return add(o); };

  // --- stone entrance block with bronze cap ---
  box(30, 14, 12, stone(6, 3), 19, 7, 26);
  box(30.6, 1.1, 12.6, bronze, 19, 14.2, 26);
  box(6, 11, 8, stone(2, 3), 0, 5.5, 24);                       // stone pier between lobby wing and entrance
  W.colliders.push({ minX: 4, maxX: 34, minZ: 20, maxZ: 32, maxY: 14 }, { minX: -3, maxX: 3, minZ: 20, maxZ: 28, maxY: 11 });

  // glass doors / storefront with mullions and warm interior glow
  const door = tex(512, 160, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5b8fb0"); gr.addColorStop(1, "#1d3447"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,214,150,.55)"; g.fillRect(0, h * .55, w, h * .45);
    g.fillStyle = "#14181d"; for (let x = 0; x <= w; x += 64) g.fillRect(x - 3, 0, 6, h); g.fillRect(0, h * .3 - 3, w, 6); g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
    g.fillStyle = "#cfd8e0"; for (const x of [192, 256, 320]) g.fillRect(x - 3, h * .32, 6, h * .68);
  });
  const dm = new THREE.MeshStandardMaterial({ map: door, emissiveMap: door, emissive: 0xffffff, emissiveIntensity: 0, metalness: .3, roughness: .2 }); W.nightMats.push({ m: dm, k: .9 });
  const dp = new THREE.Mesh(new THREE.PlaneGeometry(24, 7.5), dm); dp.position.set(19, 3.75, 32.06); add(dp);
  box(26, .5, 4, dark, 19, 8.1, 33.8);                                  // entrance canopy
  box(.3, 8, .3, dark, 7, 4, 35.6); box(.3, 8, .3, dark, 31, 4, 35.6);

  // lit sign on the stone face
  const sg = tex(1024, 256, (g, w, h) => {
    g.fillStyle = "#0f2740"; g.fillRect(0, 0, w, h); g.fillStyle = "#8fd0ee"; g.beginPath(); g.moveTo(34, 205); g.lineTo(105, 62); g.lineTo(145, 122); g.lineTo(185, 82); g.lineTo(256, 205); g.closePath(); g.fill();
    g.fillStyle = "#2e9bff"; g.beginPath(); g.ellipse(146, 192, 104, 26, 0, 0, 6.3); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 8; g.beginPath(); g.arc(150, 198, 42, 3.4, 5.6); g.stroke();
    g.fillStyle = "#fff"; g.font = "bold 90px system-ui"; g.fillText("APPALACHIAN", 300, 125); g.fillStyle = "#8fd0ee"; g.font = "44px system-ui"; g.fillText("AQUATIC DISCOVERY CENTER", 304, 190);
  });
  const sm = new THREE.MeshStandardMaterial({ map: sg, emissiveMap: sg, emissive: 0xffffff, emissiveIntensity: .12 }); W.nightMats.push({ m: sm, k: 1.3, base: .12 });
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(22, 5.5), sm); sp.position.set(19, 11, 32.08); add(sp);

  // --- raked glass lobby wing (left): sloped curtain wall with mullions + triangular side glass ---
  const xa = -48, xb = -6, zf = 38, zb = 20, hh = 15;
  const quad = new THREE.BufferGeometry(); quad.setAttribute("position", new THREE.Float32BufferAttribute([xa, 0, zf, xb, 0, zf, xb, hh, zb, xa, hh, zb], 3)); quad.setIndex([0, 1, 2, 0, 2, 3]); quad.computeVertexNormals();
  add(new THREE.Mesh(quad, glassMat));
  const lines = []; const P = (u, v) => [xa + (xb - xa) * u, hh * v, zf + (zb - zf) * v];
  for (let i = 0; i <= 14; i++) lines.push(...P(i / 14, 0), ...P(i / 14, 1));
  for (let j = 0; j <= 5; j++) lines.push(...P(0, j / 5), ...P(1, j / 5));
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3)); add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x2a323a })));
  for (const x of [xa, xb]) {
    const tri = new THREE.BufferGeometry(); tri.setAttribute("position", new THREE.Float32BufferAttribute([x, 0, zf, x, 0, zb, x, hh, zb], 3)); tri.setIndex([0, 1, 2]); tri.computeVertexNormals(); add(new THREE.Mesh(tri, glassMat));
    const e = new THREE.BufferGeometry(); e.setAttribute("position", new THREE.Float32BufferAttribute([x, 0, zf, x, hh, zb, x, 0, zb, x, hh, zb, x, 0, zf, x, 0, zb], 3)); add(new THREE.LineSegments(e, new THREE.LineBasicMaterial({ color: 0x2a323a })));
  }
  box(42, .5, .5, steel, (xa + xb) / 2, .25, zf); box(42, .6, .6, steel, (xa + xb) / 2, hh, zb);
  const lobby = M({ color: 0xffd9a0, emissive: 0xffc27a, emissiveIntensity: 0 }); W.nightMats.push({ m: lobby, k: .7 });
  box(40, 1, 14, lobby, (xa + xb) / 2, 7, 27, false);                   // warm lobby light behind the glass

  // --- motto block (stone, projecting) ---
  box(16, 12, 6, stone(3, 2.5), 44, 6, 23); box(16.4, .9, 6.4, bronze, 44, 12.2, 23);
  const mt = tex(256, 360, (g, w, h) => { g.fillStyle = "#1c3a5a"; g.fillRect(0, 0, w, h); g.fillStyle = "#cfe6f5"; g.font = "bold 36px system-ui"; ["EXPLORE", "EDUCATE", "CONSERVE", "TOGETHER"].forEach((t, i) => g.fillText(t, 22, 100 + i * 62)); g.fillStyle = "#2e9bff"; g.fillRect(22, 40, 60, 6); });
  const mp = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 9.5), new THREE.MeshStandardMaterial({ map: mt, emissiveMap: mt, emissive: 0xffffff, emissiveIntensity: .05 })); mp.position.set(44, 6.3, 26.05); add(mp); W.nightMats.push({ m: mp.material, k: .8, base: .05 });
  W.colliders.push({ minX: 36, maxX: 52, minZ: 20, maxZ: 26, maxY: 12 });

  // --- roof plant & parapet on the main hall ---
  const roof = M({ color: 0x9aa0a6, roughness: .8 });
  [[-40, -40, 8, 3, 6], [-18, -36, 6, 2.5, 5], [22, -38, 10, 3, 6], [44, -30, 7, 2.5, 5], [-58, -12, 5, 2, 5]].forEach(([x, z, w, h, d]) => box(w, h, d, roof, x, 15 + h / 2, z));
}
