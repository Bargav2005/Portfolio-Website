import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

const PALETTE = {
  bordeaux: "#53161D",
  burgundy: "#4A0B12",
  burgundyDark: "#2E0509",
  burgundyLight: "#651620",
  ivory: "#FFFBF0",
  cream: "#F8F1E7",
  limestone: "#ECE2D2",
  walnut: "#2A150E",
  black: "#0B0B0B"
};

// ---------- CUSPED MUGHAL ARCH 2D GEOMETRY HELPERS (+Y UP) ----------
function sampleCuspedArchPoints(cx, bottomY, halfW, height, segs = 10) {
  const springY = bottomY + height * 0.55;
  const apexY = bottomY + height;
  const pts = [];

  const addQuad = (x0, y0, cx1, cy1, x1, y1) => {
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const u = 1 - t;
      pts.push(new THREE.Vector2(
        u * u * x0 + 2 * u * t * cx1 + t * t * x1,
        u * u * y0 + 2 * u * t * cy1 + t * t * y1
      ));
    }
  };

  // Clockwise: bottom-left -> spring -> 6 cusped lobes -> apex -> spring -> bottom-right
  pts.push(new THREE.Vector2(cx - halfW, bottomY));
  pts.push(new THREE.Vector2(cx - halfW, springY));

  const x1 = cx - halfW * 0.72;
  const y1 = springY + height * 0.145;
  const x2 = cx - halfW * 0.37;
  const y2 = springY + height * 0.275;
  addQuad(cx - halfW, springY, cx - halfW * 0.94, springY + height * 0.11, x1, y1);
  addQuad(x1, y1, cx - halfW * 0.60, springY + height * 0.245, x2, y2);
  addQuad(x2, y2, cx - halfW * 0.21, apexY - height * 0.085, cx, apexY);

  const rx2 = cx + halfW * 0.37;
  const rx1 = cx + halfW * 0.72;
  addQuad(cx, apexY, cx + halfW * 0.21, apexY - height * 0.085, rx2, y2);
  addQuad(rx2, y2, cx + halfW * 0.60, springY + height * 0.245, rx1, y1);
  addQuad(rx1, y1, cx + halfW * 0.94, springY + height * 0.11, cx + halfW, springY);

  pts.push(new THREE.Vector2(cx + halfW, bottomY));
  return pts;
}

function createPiercedArchWallGeometry(w, bottomY, topY, arches, depth, bevel = 0.012) {
  const hw = w / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, bottomY);
  shape.lineTo(hw, bottomY);
  shape.lineTo(hw, topY);
  shape.lineTo(-hw, topY);
  shape.closePath();

  for (const a of arches) {
    const holePts = sampleCuspedArchPoints(a.cx || 0, a.bottomY, a.halfW, a.height, 12);
    const hole = new THREE.Path();
    hole.moveTo(holePts[0].x, holePts[0].y);
    for (let i = 1; i < holePts.length; i++) hole.lineTo(holePts[i].x, holePts[i].y);
    hole.closePath();
    shape.holes.push(hole);
  }

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 16
  });
}

function createArchBandGeometry(cx, bottomY, innerHalfW, innerH, bandW, depth, bevel = 0.01) {
  const outerPts = sampleCuspedArchPoints(cx, bottomY, innerHalfW + bandW, innerH + bandW * 1.15, 12);
  const innerPts = sampleCuspedArchPoints(cx, bottomY, innerHalfW, innerH, 12);

  // Outer trace CCW (reversed), then inner trace CW
  const shape = new THREE.Shape();
  const rev = [...outerPts].reverse();
  shape.moveTo(rev[0].x, rev[0].y);
  for (let i = 1; i < rev.length; i++) shape.lineTo(rev[i].x, rev[i].y);
  for (let i = 0; i < innerPts.length; i++) shape.lineTo(innerPts[i].x, innerPts[i].y);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2
  });
}

function createRectFrameGeometry(outerW, outerH, borderW, depth, bevel = 0.01, insetCenter = false) {
  const hw = outerW / 2;
  const hh = outerH / 2;
  const iw = Math.max(0.02, hw - borderW);
  const ih = Math.max(0.02, hh - borderW);

  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih);
  hole.lineTo(-iw, ih);
  hole.lineTo(iw, ih);
  hole.lineTo(iw, -ih);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2
  });
  if (insetCenter) geo.translate(0, 0, -depth / 2);
  return geo;
}

function createBeveledPanelGeometry(w, h, depth, bevel = 0.012) {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2
  });
}

function createOctagonStudGeometry(radius, depth, bevel = 0.003) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1
  });
}

function createRosette3DGroup(radius, depth, petalMat, centerMat) {
  const group = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const pShape = new THREE.Shape();
    pShape.moveTo(0, radius * 0.14);
    pShape.quadraticCurveTo(radius * 0.24, radius * 0.55, 0, radius);
    pShape.quadraticCurveTo(-radius * 0.24, radius * 0.55, 0, radius * 0.14);
    const pGeo = new THREE.ExtrudeGeometry(pShape, {
      depth,
      bevelEnabled: true,
      bevelThickness: depth * 0.25,
      bevelSize: radius * 0.05,
      bevelSegments: 1
    });
    const petal = new THREE.Mesh(pGeo, petalMat);
    petal.rotation.z = (i * Math.PI) / 4;
    petal.castShadow = true;
    petal.receiveShadow = true;
    group.add(petal);
  }
  const boss = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.24, 16, 12), centerMat);
  boss.scale.z = 0.55;
  boss.position.z = depth * 0.85;
  boss.castShadow = true;
  group.add(boss);
  return group;
}

function createKolam3DGroup(size, mat) {
  const g = new THREE.Group();
  const r = size * 0.34;
  // Two orthogonal torus loops + diamond frame + raised dots
  for (const rotZ of [0, Math.PI / 4]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, size * 0.032, 8, 28), mat);
    ring.rotation.z = rotZ;
    ring.scale.x = rotZ === 0 ? 1.28 : 0.72;
    ring.castShadow = true;
    ring.receiveShadow = true;
    g.add(ring);
  }
  const outer = new THREE.Mesh(new THREE.TorusGeometry(size * 0.44, size * 0.025, 8, 32), mat);
  outer.castShadow = true;
  g.add(outer);

  const step = size * 0.22;
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(size * 0.036, 10, 8), mat);
      dot.position.set(gx * step, gy * step, size * 0.02);
      dot.scale.z = 0.6;
      dot.castShadow = true;
      g.add(dot);
    }
  }
  return g;
}

// ---------- PROCEDURAL PBR SURFACE MAPS (SUBTLE REALISTIC GRAIN) ----------
function makeLimestoneTextures() {
  const color = document.createElement("canvas");
  color.width = 512;
  color.height = 512;
  const ctx = color.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 512;
  bump.height = 512;
  const bCtx = bump.getContext("2d");

  const rough = document.createElement("canvas");
  rough.width = 512;
  rough.height = 512;
  const rCtx = rough.getContext("2d");

  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, 512, 512);
  rCtx.fillStyle = "#d8d8d8";
  rCtx.fillRect(0, 0, 512, 512);

  // Subtle limestone trowel & fossiliferous mineral variation
  for (let i = 0; i < 320; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 10 + Math.random() * 34;
    const g = ctx.createRadialGradient(x, y, 1, x, y, rad);
    const warm = Math.random() > 0.5 ? "165,146,120" : "255,251,240";
    g.addColorStop(0, `rgba(${warm},0.032)`);
    g.addColorStop(1, `rgba(${warm},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);

    const bTone = Math.random() > 0.5 ? 134 : 122;
    bCtx.fillStyle = `rgba(${bTone},${bTone},${bTone},0.09)`;
    bCtx.beginPath();
    bCtx.arc(x, y, rad * 0.45, 0, Math.PI * 2);
    bCtx.fill();
  }
  for (let i = 0; i < 1100; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(110,92,72,0.035)" : "rgba(255,251,240,0.045)";
    ctx.fillRect(x, y, 1.4, 1.4);
    rCtx.fillStyle = Math.random() > 0.5 ? "rgba(240,240,240,0.08)" : "rgba(180,180,180,0.08)";
    rCtx.fillRect(x, y, 2, 2);
  }
  return { color, bump, rough };
}

function makeBurgundyDamaskTextures() {
  const color = document.createElement("canvas");
  color.width = 512;
  color.height = 512;
  const ctx = color.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 512;
  bump.height = 512;
  const bCtx = bump.getContext("2d");

  ctx.fillStyle = PALETTE.burgundy;
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#6e6e6e";
  bCtx.fillRect(0, 0, 512, 512);

  // Fine plaster variation
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(125,36,48,0.04)" : "rgba(20,3,6,0.05)";
    ctx.beginPath();
    ctx.arc(x, y, 6 + Math.random() * 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tone-on-tone paisley-boteh damask relief matching PDF motif
  const drawBoteh = (target, bx, by, sc, flip, strokeC, fillC) => {
    target.save();
    target.translate(bx, by);
    target.scale(flip * sc, sc);
    target.beginPath();
    target.moveTo(0, 18);
    target.bezierCurveTo(16, 18, 20, -2, 8, -14);
    target.bezierCurveTo(1, -22, -4, -27, -10, -24);
    target.bezierCurveTo(-15, -21, -7, -13, -11, -7);
    target.bezierCurveTo(-19, 4, -14, 18, 0, 18);
    target.closePath();
    target.fillStyle = fillC;
    target.fill();
    target.strokeStyle = strokeC;
    target.lineWidth = 1.4;
    target.stroke();
    target.beginPath();
    target.arc(-1, 3, 2.2, 0, Math.PI * 2);
    target.fillStyle = strokeC;
    target.fill();
    target.restore();
  };

  let row = 0;
  for (let py = 32; py < 512; py += 64) {
    const off = (row % 2) * 32;
    for (let px = -16 + off; px < 530; px += 64) {
      drawBoteh(ctx, px, py, 0.95, row % 2 === 0 ? 1 : -1, PALETTE.burgundyLight, PALETTE.burgundyDark);
      drawBoteh(bCtx, px, py, 0.95, row % 2 === 0 ? 1 : -1, "#b4b4b4", "#929292");
    }
    row++;
  }

  // Deep recessed edge ambient occlusion vignette around niche perimeter
  const topAo = ctx.createLinearGradient(0, 0, 0, 120);
  topAo.addColorStop(0, "rgba(11,11,11,0.55)");
  topAo.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = topAo;
  ctx.fillRect(0, 0, 512, 120);

  for (const [x0, x1] of [[0, 68], [512, 444]]) {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0, "rgba(11,11,11,0.48)");
    g.addColorStop(1, "rgba(11,11,11,0)");
    ctx.fillStyle = g;
    ctx.fillRect(Math.min(x0, x1), 0, 68, 512);
  }
  return { color, bump };
}

function makeWalnutTextures() {
  const color = document.createElement("canvas");
  color.width = 256;
  color.height = 256;
  const ctx = color.getContext("2d");
  ctx.fillStyle = "#2A150E";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const alpha = 0.04 + Math.random() * 0.06;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(18,7,4,${alpha})` : `rgba(74,38,24,${alpha})`;
    ctx.fillRect(0, y, 256, 1 + Math.random() * 2);
  }
  return color;
}

function makeStoneFloorTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#DDD0BE";
  ctx.fillRect(0, 0, 512, 512);

  const n = 4;
  const s = 512 / n;
  for (let r = 0; r < n; r++) {
    for (let col = 0; col < n; col++) {
      const d = (Math.random() - 0.5) * 10;
      ctx.fillStyle = `rgb(${216 + d},${200 + d},${178 + d})`;
      ctx.fillRect(col * s + 2, r * s + 2, s - 4, s - 4);
      ctx.strokeStyle = "rgba(83,22,29,0.22)";
      ctx.lineWidth = 2;
      ctx.strokeRect(col * s, r * s, s, s);
    }
  }
  // Subtle Bordeaux inlaid floor border stripe near front edge
  ctx.fillStyle = PALETTE.bordeaux;
  ctx.fillRect(0, 128, 512, 16);
  ctx.fillStyle = PALETTE.ivory;
  ctx.fillRect(0, 132, 512, 8);
  return c;
}

function makeGlassGlareTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 256, 220);
  g.addColorStop(0, "rgba(255,251,240,0.22)");
  g.addColorStop(0.24, "rgba(255,251,240,0.06)");
  g.addColorStop(0.45, "rgba(255,251,240,0)");
  g.addColorStop(0.82, "rgba(255,251,240,0.04)");
  g.addColorStop(1, "rgba(255,251,240,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(255,251,240,0.24)";
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 252, 252);
  return c;
}

function makePlaqueCanvas() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = PALETTE.ivory;
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = PALETTE.bordeaux;
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, 250, 122);
  ctx.fillStyle = PALETTE.black;
  ctx.font = "700 21px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Silent Ridge", 20, 46);
  ctx.fillStyle = PALETTE.bordeaux;
  ctx.font = "500 15px 'JetBrains Mono', monospace";
  ctx.fillText("EV-01 / OPEN AIR", 20, 78);
  ctx.fillText("Dolomites · 2026", 20, 104);
  return c;
}

// ---------- REUSABLE 3D ARCHITECTURAL MODULE BUILDER ----------
export function createHeritageArchModule(photoSrc = "../images/hero-landscape.jpg") {
  const root = new THREE.Group();
  root.name = "HeritageArchBayModule";

  const bayW = 5.6;
  const bayH = 5.35;
  const dadoH = 1.32;
  const archHalfW = 1.24;
  const archH = 2.96;

  // Material library (calibrated PBR)
  const limeMaps = makeLimestoneTextures();
  const limeColor = new THREE.CanvasTexture(limeMaps.color);
  limeColor.colorSpace = THREE.SRGBColorSpace;
  limeColor.wrapS = limeColor.wrapT = THREE.RepeatWrapping;
  limeColor.repeat.set(0.36, 0.36);

  const limeBump = new THREE.CanvasTexture(limeMaps.bump);
  limeBump.wrapS = limeBump.wrapT = THREE.RepeatWrapping;
  limeBump.repeat.set(0.36, 0.36);

  const limeRough = new THREE.CanvasTexture(limeMaps.rough);
  limeRough.wrapS = limeRough.wrapT = THREE.RepeatWrapping;
  limeRough.repeat.set(0.36, 0.36);

  const limestoneMat = new THREE.MeshStandardMaterial({
    map: limeColor,
    bumpMap: limeBump,
    bumpScale: 0.015,
    roughnessMap: limeRough,
    roughness: 0.84,
    metalness: 0.02
  });

  const trimStoneMat = new THREE.MeshStandardMaterial({
    map: limeColor,
    bumpMap: limeBump,
    bumpScale: 0.008,
    color: 0xfffbf0,
    roughness: 0.68,
    metalness: 0.04
  });

  const plasterRecessMat = new THREE.MeshStandardMaterial({
    map: limeColor,
    bumpMap: limeBump,
    bumpScale: 0.012,
    color: 0xe4d7c4,
    roughness: 0.9,
    metalness: 0.01
  });

  const bordeauxMat = new THREE.MeshStandardMaterial({
    color: 0x53161d,
    roughness: 0.56,
    metalness: 0.08
  });

  const damaskMaps = makeBurgundyDamaskTextures();
  const damaskColor = new THREE.CanvasTexture(damaskMaps.color);
  damaskColor.colorSpace = THREE.SRGBColorSpace;
  damaskColor.wrapS = damaskColor.wrapT = THREE.RepeatWrapping;
  damaskColor.repeat.set(3, 3);
  const damaskBump = new THREE.CanvasTexture(damaskMaps.bump);
  damaskBump.wrapS = damaskBump.wrapT = THREE.RepeatWrapping;
  damaskBump.repeat.set(3, 3);

  const burgundyNicheMat = new THREE.MeshStandardMaterial({
    map: damaskColor,
    bumpMap: damaskBump,
    bumpScale: 0.022,
    roughness: 0.88,
    metalness: 0.03
  });

  const walnutTex = new THREE.CanvasTexture(makeWalnutTextures());
  walnutTex.colorSpace = THREE.SRGBColorSpace;
  const darkWoodMat = new THREE.MeshStandardMaterial({
    map: walnutTex,
    color: 0x2c150e,
    roughness: 0.34,
    metalness: 0.12
  });

  const brassFilletMat = new THREE.MeshStandardMaterial({
    color: 0xd3bfa1,
    roughness: 0.34,
    metalness: 0.45
  });

  // 1. OUTER PIERCED LIMESTONE WALL (Z = -0.18 .. 0.00) WITH THREE REAL CUT-OUT ARCH APERTURES
  const outerWallMesh = new THREE.Mesh(
    createPiercedArchWallGeometry(
      bayW,
      dadoH,
      bayH,
      [
        { cx: 0, bottomY: dadoH, halfW: archHalfW, height: archH },
        { cx: -2.08, bottomY: 3.28, halfW: 0.36, height: 1.38 },
        { cx: 2.08, bottomY: 3.28, halfW: 0.36, height: 1.38 }
      ],
      0.18,
      0.014
    ),
    limestoneMat
  );
  outerWallMesh.position.z = -0.18;
  outerWallMesh.castShadow = true;
  outerWallMesh.receiveShadow = true;
  outerWallMesh.name = "OuterPiercedLimestoneWall";
  root.add(outerWallMesh);

  // 2. MIDDLE STEPPED MASONRY ARCH REVEAL (Z = -0.34 .. -0.16, +16cm stepped reveal)
  const midRevealMesh = new THREE.Mesh(
    createPiercedArchWallGeometry(
      bayW,
      dadoH,
      bayH,
      [{ cx: 0, bottomY: dadoH, halfW: archHalfW - 0.10, height: archH - 0.09 }],
      0.18,
      0.013
    ),
    plasterRecessMat
  );
  midRevealMesh.position.z = -0.34;
  midRevealMesh.castShadow = true;
  midRevealMesh.receiveShadow = true;
  midRevealMesh.name = "MiddleSteppedArchReveal";
  root.add(midRevealMesh);

  // 3. DEEP STEPPED MASONRY ARCH REVEAL (Z = -0.50 .. -0.32, balanced 50cm recess visible from side views)
  const deepRevealMesh = new THREE.Mesh(
    createPiercedArchWallGeometry(
      bayW,
      dadoH,
      bayH,
      [{ cx: 0, bottomY: dadoH, halfW: archHalfW - 0.19, height: archH - 0.18 }],
      0.18,
      0.013
    ),
    limestoneMat
  );
  deepRevealMesh.position.z = -0.50;
  deepRevealMesh.castShadow = true;
  deepRevealMesh.receiveShadow = true;
  deepRevealMesh.name = "DeepSteppedArchReveal";
  root.add(deepRevealMesh);

  // Deep inner burgundy cusped arch fillet ring inside the masonry throat (Z = -0.36 .. -0.305)
  const archDeepRing = new THREE.Mesh(
    createArchBandGeometry(0, dadoH, archHalfW - 0.195, archH - 0.18, 0.04, 0.055, 0.01),
    bordeauxMat
  );
  archDeepRing.position.z = -0.36;
  archDeepRing.castShadow = true;
  archDeepRing.receiveShadow = true;
  root.add(archDeepRing);

  // 4. RECESSED DARK MAROON INNER ARCH BACK WALL (Z = -0.56 .. -0.50)
  const maroonBackMesh = new THREE.Mesh(
    new THREE.BoxGeometry(bayW, bayH, 0.06),
    burgundyNicheMat
  );
  maroonBackMesh.position.set(0, bayH / 2, -0.53);
  maroonBackMesh.receiveShadow = true;
  maroonBackMesh.name = "RecessedBurgundyArchBackWall";
  root.add(maroonBackMesh);

  // Carved stone arch sill extending the full 56cm into the arch cavity at dado height
  const sillDepth = 0.58;
  const sillCap = new THREE.Mesh(
    createBeveledPanelGeometry(archHalfW * 2 + 0.34, 0.095, sillDepth, 0.014),
    trimStoneMat
  );
  sillCap.rotation.x = Math.PI / 2;
  sillCap.position.set(0, dadoH + 0.048, -0.51);
  sillCap.castShadow = true;
  sillCap.receiveShadow = true;
  root.add(sillCap);

  // 5. MULTI-LAYER STEPPED CARVED STONE BORDERS AROUND THE ARCH (PROTRUDING TO +0.175m!)
  // Step 1: Outer proud rectangular surround enclosing the arch zone (Z = 0.00 .. +0.105)
  const outerBorderMesh = new THREE.Mesh(
    createRectFrameGeometry(3.04, 3.44, 0.135, 0.088, 0.016, false),
    trimStoneMat
  );
  outerBorderMesh.position.set(0, dadoH + 1.72, 0.0);
  outerBorderMesh.castShadow = true;
  outerBorderMesh.receiveShadow = true;
  outerBorderMesh.name = "ArchOuterStoneBorder";
  root.add(outerBorderMesh);

  // Step 2: Stepped dark burgundy inlay border rising further forward (Z = 0.00 .. +0.128)
  const innerBordeauxFrame = new THREE.Mesh(
    createRectFrameGeometry(2.77, 3.17, 0.052, 0.114, 0.012, false),
    bordeauxMat
  );
  innerBordeauxFrame.position.set(0, dadoH + 1.72 - 0.085, 0.0);
  innerBordeauxFrame.castShadow = true;
  innerBordeauxFrame.receiveShadow = true;
  innerBordeauxFrame.name = "ArchBurgundyInlayBorder";
  root.add(innerBordeauxFrame);

  // Step 3: Sculpted Mughal multi-lobed outer cusped architrave hood (Z = 0.00 .. +0.146)
  const archHoodMesh = new THREE.Mesh(
    createArchBandGeometry(0, dadoH, archHalfW - 0.005, archH, 0.125, 0.13, 0.016),
    trimStoneMat
  );
  archHoodMesh.position.z = 0.0;
  archHoodMesh.castShadow = true;
  archHoodMesh.receiveShadow = true;
  archHoodMesh.name = "ArchCuspedMouldingHood";
  root.add(archHoodMesh);

  // Step 4: Carved dark burgundy mid-step torus/bead hugging the arch rim (Z = 0.00 .. +0.168)
  const archFilletMesh = new THREE.Mesh(
    createArchBandGeometry(0, dadoH, archHalfW - 0.015, archH - 0.01, 0.044, 0.155, 0.012),
    bordeauxMat
  );
  archFilletMesh.position.z = 0.0;
  archFilletMesh.castShadow = true;
  archFilletMesh.receiveShadow = true;
  root.add(archFilletMesh);

  // Step 5: Inner cream stone cusped lip stepping back inside the opening (Z = -0.05 .. +0.095)
  const archInnerSoffitLip = new THREE.Mesh(
    createArchBandGeometry(0, dadoH, archHalfW - 0.055, archH - 0.045, 0.042, 0.135, 0.012),
    trimStoneMat
  );
  archInnerSoffitLip.position.z = -0.045;
  archInnerSoffitLip.castShadow = true;
  archInnerSoffitLip.receiveShadow = true;
  root.add(archInnerSoffitLip);

  // Stepped two-tier pier bases on left & right of the arch opening
  for (const sx of [-1, 1]) {
    const pierOuter = new THREE.Mesh(
      createBeveledPanelGeometry(0.26, 0.28, 0.18, 0.014),
      bordeauxMat
    );
    pierOuter.position.set(sx * (archHalfW + 0.05), dadoH + 0.14, -0.01);
    pierOuter.castShadow = true;
    pierOuter.receiveShadow = true;
    root.add(pierOuter);

    const pierInner = new THREE.Mesh(
      createBeveledPanelGeometry(0.18, 0.19, 0.21, 0.012),
      trimStoneMat
    );
    pierInner.position.set(sx * (archHalfW + 0.05), dadoH + 0.095, 0.0);
    pierInner.castShadow = true;
    pierInner.receiveShadow = true;
    root.add(pierInner);
  }

  // Sculpted 3D Floral Rosettes & Apex Lotus Finial in Arch Spandrels
  for (const sx of [-1, 1]) {
    const spandrelRose = createRosette3DGroup(0.145, 0.042, bordeauxMat, trimStoneMat);
    spandrelRose.position.set(sx * 1.12, 4.18, 0.014);
    root.add(spandrelRose);

    const miniRose = createRosette3DGroup(0.085, 0.032, bordeauxMat, trimStoneMat);
    miniRose.position.set(sx * 0.88, 4.35, 0.014);
    root.add(miniRose);
  }
  const apexFinial = createRosette3DGroup(0.115, 0.048, trimStoneMat, bordeauxMat);
  apexFinial.position.set(0, dadoH + archH + 0.16, 0.085);
  root.add(apexFinial);

  // 6. RAISED & RECESSED DECORATIVE WALL PANELS ON BOTH SIDES (LEFT & RIGHT FLANKING WINGS)
  for (const sx of [-1, 1]) {
    const px = sx * 2.08;

    // 6a. True 14cm Deep Recessed Upper Blind Cusped Niche (Z = -0.14 backing behind cut-out opening)
    const blindBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 1.56, 0.04),
      plasterRecessMat
    );
    blindBack.position.set(px, 4.03, -0.16);
    blindBack.receiveShadow = true;
    root.add(blindBack);

    const blindOuterFrame = new THREE.Mesh(
      createRectFrameGeometry(1.08, 1.70, 0.072, 0.075, 0.014, false),
      trimStoneMat
    );
    blindOuterFrame.position.set(px, 4.03, 0.0);
    blindOuterFrame.castShadow = true;
    blindOuterFrame.receiveShadow = true;
    root.add(blindOuterFrame);

    const blindArchBand = new THREE.Mesh(
      createArchBandGeometry(px, 3.28, 0.35, 1.38, 0.075, 0.095, 0.014),
      trimStoneMat
    );
    blindArchBand.position.z = 0.0;
    blindArchBand.castShadow = true;
    blindArchBand.receiveShadow = true;
    root.add(blindArchBand);

    // 3D Kolam Geometric Ornament projecting proudly inside the 14cm recessed blind niche
    const kolam3D = createKolam3DGroup(0.42, bordeauxMat);
    kolam3D.position.set(px, 3.92, -0.115);
    root.add(kolam3D);

    // 6b. Middle Raised Multi-Tiered Decorative Wall Panel (protruding to +0.105m with shadow trough)
    const midOuterFrame = new THREE.Mesh(
      createRectFrameGeometry(1.08, 1.46, 0.082, 0.078, 0.014, false),
      trimStoneMat
    );
    midOuterFrame.position.set(px, 2.25, 0.0);
    midOuterFrame.castShadow = true;
    midOuterFrame.receiveShadow = true;
    root.add(midOuterFrame);

    const midShadowTrough = new THREE.Mesh(
      createRectFrameGeometry(0.92, 1.30, 0.048, 0.024, 0.006, false),
      bordeauxMat
    );
    midShadowTrough.position.set(px, 2.25, 0.0);
    midShadowTrough.castShadow = true;
    midShadowTrough.receiveShadow = true;
    root.add(midShadowTrough);

    const midRaisedTablet = new THREE.Mesh(
      createBeveledPanelGeometry(0.76, 1.14, 0.086, 0.016),
      trimStoneMat
    );
    midRaisedTablet.position.set(px, 2.25, 0.0);
    midRaisedTablet.castShadow = true;
    midRaisedTablet.receiveShadow = true;
    root.add(midRaisedTablet);

    // Center raised rosette stud inside mid panel
    const centerStud = createRosette3DGroup(0.088, 0.032, bordeauxMat, trimStoneMat);
    centerStud.position.set(px, 2.25, 0.095);
    root.add(centerStud);

    // Deep protruding horizontal dividing rail on flanking bays (Z = 0 .. +0.115m)
    const sideRail = new THREE.Mesh(
      createBeveledPanelGeometry(1.22, 0.085, 0.105, 0.014),
      trimStoneMat
    );
    sideRail.position.set(px, 3.10, 0.0);
    sideRail.castShadow = true;
    sideRail.receiveShadow = true;
    root.add(sideRail);
  }

  // 5c. Left & Right Fluted Bay Pilasters + Stepped Crown Cornice
  for (const sx of [-1, 1]) {
    const pilX = sx * (bayW / 2 - 0.11);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.22, bayH - 0.25, 0.11), trimStoneMat);
    shaft.position.set(pilX, bayH / 2 - 0.04, 0.045);
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    root.add(shaft);

    for (const fluteOff of [-0.055, 0, 0.055]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.024, bayH - 0.72, 0.026), plasterRecessMat);
      rib.position.set(pilX + fluteOff, bayH / 2, 0.102);
      rib.castShadow = true;
      root.add(rib);
    }

    const cap = new THREE.Mesh(createBeveledPanelGeometry(0.30, 0.20, 0.16, 0.012), bordeauxMat);
    cap.position.set(pilX, bayH - 0.28, -0.01);
    cap.castShadow = true;
    root.add(cap);

    const base = new THREE.Mesh(createBeveledPanelGeometry(0.28, 0.26, 0.15, 0.012), bordeauxMat);
    base.position.set(pilX, 0.13, -0.01);
    base.castShadow = true;
    root.add(base);
  }

  // Stepped Crown Cornice Entablature across top (y = 5.02..5.40)
  const corniceSteps = [
    { y: bayH - 0.26, h: 0.11, d: 0.11, mat: trimStoneMat },
    { y: bayH - 0.13, h: 0.09, d: 0.15, mat: bordeauxMat },
    { y: bayH + 0.01, h: 0.14, d: 0.21, mat: trimStoneMat }
  ];
  for (const cs of corniceSteps) {
    const m = new THREE.Mesh(createBeveledPanelGeometry(bayW + 0.16, cs.h, cs.d, 0.012), cs.mat);
    m.position.set(0, cs.y, -0.02);
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
  }

  // 7. LOWER DECORATIVE WALL PANELLING (WAINSCOT DADO: y = 0..1.32)
  const dadoCore = new THREE.Mesh(new THREE.BoxGeometry(bayW, dadoH, 0.54), limestoneMat);
  dadoCore.position.set(0, dadoH / 2, -0.27);
  dadoCore.castShadow = true;
  dadoCore.receiveShadow = true;
  root.add(dadoCore);

  // Baseboard stone plinth (y = 0..0.18, proud +0.12m)
  const baseboard = new THREE.Mesh(createBeveledPanelGeometry(bayW + 0.06, 0.18, 0.12, 0.012), bordeauxMat);
  baseboard.position.set(0, 0.09, 0.0);
  baseboard.castShadow = true;
  baseboard.receiveShadow = true;
  root.add(baseboard);

  // Continuous deep protruding dado chair-rail cornice (y = 1.22..1.35, proud +0.165m!)
  const dadoUnderTrim = new THREE.Mesh(createBeveledPanelGeometry(bayW + 0.08, 0.055, 0.115, 0.01), bordeauxMat);
  dadoUnderTrim.position.set(0, dadoH - 0.06, 0.0);
  dadoUnderTrim.castShadow = true;
  dadoUnderTrim.receiveShadow = true;
  root.add(dadoUnderTrim);

  const dadoCapShelf = new THREE.Mesh(createBeveledPanelGeometry(bayW + 0.14, 0.072, 0.165, 0.015), trimStoneMat);
  dadoCapShelf.position.set(0, dadoH - 0.002, 0.0);
  dadoCapShelf.castShadow = true;
  dadoCapShelf.receiveShadow = true;
  root.add(dadoCapShelf);

  // Three carved dado bays with pronounced raised tablets & deep inlay troughs
  const dadoConfigs = [
    { x: -2.08, w: 1.08, studsX: 6 },
    { x: 0.0, w: 2.66, studsX: 15 },
    { x: 2.08, w: 1.08, studsX: 6 }
  ];
  const dadoHPanel = 0.84;
  const dadoMidY = 0.70;
  const studGeo = createOctagonStudGeometry(0.03, 0.02, 0.004);

  for (const dc of dadoConfigs) {
    const outer = new THREE.Mesh(createRectFrameGeometry(dc.w, dadoHPanel, 0.085, 0.065, 0.012, false), trimStoneMat);
    outer.position.set(dc.x, dadoMidY, 0.0);
    outer.castShadow = true;
    outer.receiveShadow = true;
    root.add(outer);

    const inlayTrack = new THREE.Mesh(createRectFrameGeometry(dc.w - 0.05, dadoHPanel - 0.05, 0.055, 0.026, 0.006, false), bordeauxMat);
    inlayTrack.position.set(dc.x, dadoMidY, 0.0);
    inlayTrack.receiveShadow = true;
    root.add(inlayTrack);

    const tablet = new THREE.Mesh(createBeveledPanelGeometry(dc.w - 0.22, dadoHPanel - 0.22, 0.074, 0.015), trimStoneMat);
    tablet.position.set(dc.x, dadoMidY, 0.0);
    tablet.castShadow = true;
    tablet.receiveShadow = true;
    root.add(tablet);

    const spanW = dc.w - 0.14;
    for (let i = 0; i < dc.studsX; i++) {
      const sx = dc.x - spanW / 2 + (i / (dc.studsX - 1)) * spanW;
      for (const sy of [dadoMidY + dadoHPanel / 2 - 0.055, dadoMidY - dadoHPanel / 2 + 0.055]) {
        const stud = new THREE.Mesh(studGeo, i % 2 === 0 ? bordeauxMat : trimStoneMat);
        stud.position.set(sx, sy, 0.034);
        stud.castShadow = true;
        root.add(stud);
      }
    }
  }

  // 8. PHYSICALLY MOUNTED FRAMED PHOTOGRAPH INSIDE THE 50CM RECESSED MAROON ARCH (Z = -0.50)
  const frameGroup = new THREE.Group();
  frameGroup.name = "MountedPhotographAssembly";
  const artW = 1.32;
  const artH = 0.74; // Natural 16:9 ratio tailored inside the 0.50m deep inner arch
  const matPad = 0.125;
  const matW = artW + matPad * 2;
  const matH = artH + matPad * 2;
  const woodW = 0.072;
  const frameMountY = 2.46;
  // Inner maroon wall back face sits at Z = -0.50
  frameGroup.position.set(0, frameMountY, -0.50);

  // French-cleat wall standoff spacer (creates crisp 4.8cm physical shadow reveal behind frame)
  const cleat = new THREE.Mesh(
    new THREE.BoxGeometry(matW - 0.10, matH - 0.10, 0.048),
    new THREE.MeshStandardMaterial({ color: 0x160708, roughness: 0.85 })
  );
  cleat.position.z = 0.024;
  cleat.castShadow = true;
  frameGroup.add(cleat);

  // Beveled dark wood outer museum frame (rabbet extends to Z = +0.129 from back wall)
  const woodFrame = new THREE.Mesh(
    createRectFrameGeometry(matW + woodW * 2, matH + woodW * 2, woodW + 0.008, 0.072, 0.016, false),
    darkWoodMat
  );
  woodFrame.position.z = 0.041;
  woodFrame.castShadow = true;
  woodFrame.receiveShadow = true;
  frameGroup.add(woodFrame);

  // Inner chamfered brass-stone fillet liner
  const brassFillet = new THREE.Mesh(
    createRectFrameGeometry(matW + 0.004, matH + 0.004, 0.015, 0.028, 0.005, false),
    brassFilletMat
  );
  brassFillet.position.z = 0.071;
  brassFillet.castShadow = true;
  frameGroup.add(brassFillet);

  // Deeply recessed Ivory Whisper museum matte receiving shadow from frame rabbet
  const matteMesh = new THREE.Mesh(
    new THREE.BoxGeometry(matW, matH, 0.016),
    new THREE.MeshStandardMaterial({ color: 0xfffbf0, roughness: 0.9, metalness: 0.01 })
  );
  matteMesh.position.z = 0.058;
  matteMesh.receiveShadow = true;
  frameGroup.add(matteMesh);

  // Beveled dark mat-cut core edge around photo opening
  const matCoreMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(artW + 0.018, artH + 0.018),
    new THREE.MeshBasicMaterial({ color: 0x2a0f12 })
  );
  matCoreMesh.position.z = 0.067;
  frameGroup.add(matCoreMesh);

  // Sharp, undistorted photograph
  const texLoader = new THREE.TextureLoader();
  const photoTex = texLoader.load(photoSrc);
  photoTex.colorSpace = THREE.SRGBColorSpace;
  photoTex.anisotropy = 8;
  const photoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(artW, artH),
    new THREE.MeshStandardMaterial({
      map: photoTex,
      roughness: 0.42,
      metalness: 0.02,
      emissive: 0xffffff,
      emissiveMap: photoTex,
      emissiveIntensity: 0.08
    })
  );
  photoMesh.position.z = 0.069;
  photoMesh.receiveShadow = true;
  frameGroup.add(photoMesh);

  // Physical museum glazing glass pane recessed behind front wood lip
  const glareTex = new THREE.CanvasTexture(makeGlassGlareTexture());
  glareTex.colorSpace = THREE.SRGBColorSpace;
  const glassMat = new THREE.MeshPhysicalMaterial({
    map: glareTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0.24,
    roughness: 0.05,
    metalness: 0.1,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    depthWrite: false
  });
  const glassMesh = new THREE.Mesh(new THREE.PlaneGeometry(matW - 0.01, matH - 0.01), glassMat);
  glassMesh.position.z = 0.098;
  frameGroup.add(glassMesh);

  // Physical 3D wall caption plaque beneath mounted photograph
  const plaqueTex = new THREE.CanvasTexture(makePlaqueCanvas());
  plaqueTex.colorSpace = THREE.SRGBColorSpace;
  const plaqueMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.18, 0.014),
    [
      bordeauxMat, bordeauxMat, bordeauxMat, bordeauxMat,
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.72 }),
      bordeauxMat
    ]
  );
  plaqueMesh.position.set(0, -(matH / 2 + woodW + 0.16), 0.009);
  plaqueMesh.castShadow = true;
  frameGroup.add(plaqueMesh);

  root.add(frameGroup);

  // 8. POLISHED STONE FLOOR APRON (PLANAR REFLECTOR MOUNTED IN VIEWER SCENE SO MODULE EXPORTS CLEANLY TO GLB)
  const floorTex = new THREE.CanvasTexture(makeStoneFloorTexture());
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(3, 2);

  const floorW = 6.8;
  const floorD = 4.6;
  const stoneFloorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(floorW, floorD),
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.2,
      metalness: 0.08,
      transparent: true,
      opacity: 0.78
    })
  );
  stoneFloorMesh.rotation.x = -Math.PI / 2;
  stoneFloorMesh.position.set(0, 0.002, 1.55);
  stoneFloorMesh.receiveShadow = true;
  root.add(stoneFloorMesh);

  return { root, floorW, floorD };
}

// ---------- STANDALONE SCENE & INSPECTION RIG ----------
function initPrototypeViewer() {
  const canvas = document.getElementById("proto-canvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0B0B0B");
  scene.fog = new THREE.FogExp2("#0B0B0B", 0.032);

  // Subtle museum interior environment reflections (for glass, brass fillet & beveled wood)
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.28;

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.08, 60);
  camera.position.set(0.15, 2.68, 6.85);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 1.1;
  controls.maxDistance = 10.5;
  controls.maxPolarAngle = Math.PI * 0.51;
  controls.target.set(0, 2.68, -0.12);
  controls.update();

  // Warm museum lighting rig calibrated for crisp contact shadows, specular bevels & deep recess contrast
  scene.add(new THREE.AmbientLight(0xfff4e2, 0.14));
  const hemi = new THREE.HemisphereLight(0xfffbf0, 0x360a0f, 0.30);
  scene.add(hemi);

  // Primary ceiling gallery SpotLight (steep angle + tight normalBias for razor-crisp contact shadows)
  const trackSpot = new THREE.SpotLight(0xffe7c2, 92, 18, Math.PI / 5.0, 0.52, 1.35);
  trackSpot.position.set(1.65, 5.25, 3.05);
  trackSpot.target.position.set(0, 2.48, -0.38);
  trackSpot.castShadow = true;
  trackSpot.shadow.mapSize.set(2048, 2048);
  trackSpot.shadow.bias = -0.00018;
  trackSpot.shadow.normalBias = 0.0035;
  trackSpot.shadow.camera.near = 1.0;
  trackSpot.shadow.camera.far = 12;
  scene.add(trackSpot);
  scene.add(trackSpot.target);

  // Oblique architectural key DirectionalLight casting tight shadows & bright bevel rim highlights across wall relief
  const archKeyDir = new THREE.DirectionalLight(0xfff4e0, 1.15);
  archKeyDir.position.set(-3.6, 4.6, 2.6);
  archKeyDir.castShadow = true;
  archKeyDir.shadow.mapSize.set(2048, 2048);
  archKeyDir.shadow.camera.left = -4.2;
  archKeyDir.shadow.camera.right = 4.2;
  archKeyDir.shadow.camera.top = 6.0;
  archKeyDir.shadow.camera.bottom = -0.5;
  archKeyDir.shadow.camera.near = 0.5;
  archKeyDir.shadow.camera.far = 12;
  archKeyDir.shadow.bias = -0.00018;
  archKeyDir.shadow.normalBias = 0.0035;
  scene.add(archKeyDir);

  // Recessed niche soffit downlight tucked inside the top of the 50cm arch cavity to illuminate the mounted artwork
  const nicheSpot = new THREE.SpotLight(0xffebd0, 18, 6, Math.PI / 3.4, 0.72, 1.4);
  nicheSpot.position.set(0, 4.02, -0.28);
  nicheSpot.target.position.set(0, 2.42, -0.48);
  scene.add(nicheSpot);
  scene.add(nicheSpot.target);

  // Subtle physical ceiling track fixture so the directional beam origin is anchored
  const trackCan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 0.24, 14),
    new THREE.MeshStandardMaterial({ color: 0xf8f1e7, roughness: 0.3, metalness: 0.4 })
  );
  trackCan.position.copy(trackSpot.position);
  trackCan.lookAt(trackSpot.target.position);
  trackCan.rotateX(Math.PI / 2);
  scene.add(trackCan);

  // Very gentle soft fill + toggleable strong raking side graze for inspecting moulding side profiles
  const fillDir = new THREE.DirectionalLight(0xfff2dc, 0.18);
  fillDir.position.set(2.2, 3.2, 4.8);
  scene.add(fillDir);

  const rakingLight = new THREE.DirectionalLight(0xffdfb4, 0.32);
  rakingLight.position.set(4.8, 3.0, 0.75);
  rakingLight.castShadow = false;
  scene.add(rakingLight);

  // Build reusable heritage arch bay module + planar floor reflector
  const { root: archModule, floorW, floorD } = createHeritageArchModule("../images/hero-landscape.jpg");
  scene.add(archModule);

  const floorReflector = new Reflector(new THREE.PlaneGeometry(floorW, floorD), {
    clipBias: 0.003,
    textureWidth: 1024,
    textureHeight: 1024,
    color: 0xc2b29d
  });
  floorReflector.rotation.x = -Math.PI / 2;
  floorReflector.position.set(0, -0.003, 1.55);
  scene.add(floorReflector);

  // Camera inspection presets aligned to 50cm painting arch recess & stepped mouldings
  const PRESETS = {
    front: {
      pos: new THREE.Vector3(0.15, 2.68, 6.85),
      target: new THREE.Vector3(0, 2.68, -0.18),
      title: "Front Arch Elevation",
      desc: "Gallery corridor perspective showing the pierced cusped arch, 50cm burgundy damask recess, flanking Kolam panels, and mounted print."
    },
    recess: {
      pos: new THREE.Vector3(-2.55, 2.55, 2.45),
      target: new THREE.Vector3(0.12, 2.52, -0.32),
      title: "Recessed Opening Depth",
      desc: "Oblique inspection showing the three-step 50cm limestone masonry jamb reveal and recessed dark maroon wall."
    },
    mouldings: {
      pos: new THREE.Vector3(3.15, 2.75, 1.45),
      target: new THREE.Vector3(0.0, 2.72, -0.12),
      title: "Side Moulding & Bevel Thickness",
      desc: "Side profile highlighting 17cm multi-stepped arch mouldings, fluted pilasters, chamfered stone returns, and clearly visible framed print."
    },
    panels: {
      pos: new THREE.Vector3(-1.35, 2.25, 4.15),
      target: new THREE.Vector3(-1.95, 2.45, 0.0),
      title: "Wall Panel & Dado Relief",
      desc: "Flanking 14cm recessed blind cusped arch with 3D Kolam medallion, proud raised side tablet, and carved octagonal dado inlays."
    },
    frame: {
      pos: new THREE.Vector3(-0.88, 2.38, 0.85),
      target: new THREE.Vector3(-0.08, 2.44, -0.44),
      title: "Frame Mounting & Glass",
      desc: "Close inspection of the 4.8cm French-cleat wall standoff gap, beveled walnut frame, brass fillet, recessed matte shadow, and glass glaze."
    }
  };

  let glide = null;
  let needsRender = 12;
  THREE.DefaultLoadingManager.onLoad = () => { needsRender = 6; };

  function activatePreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    glide = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: p.pos.clone(),
      endTarget: p.target.clone(),
      progress: 0
    };
    document.getElementById("cam-note-title").textContent = p.title;
    document.getElementById("cam-note-desc").textContent = p.desc;

    document.querySelectorAll(".cam-preset").forEach((btn) => {
      const active = btn.dataset.preset === key;
      btn.classList.toggle("bg-[#53161D]", active);
      btn.classList.toggle("text-[#FFFBF0]", active);
      btn.classList.toggle("text-[#F8F1E7]/75", !active);
    });
    needsRender = 4;
  }

  document.querySelectorAll(".cam-preset").forEach((btn) => {
    btn.addEventListener("click", () => activatePreset(btn.dataset.preset));
  });

  // Toggle oblique raking light
  let rakingHigh = false;
  const rakingBtn = document.getElementById("toggle-raking-btn");
  rakingBtn?.addEventListener("click", () => {
    rakingHigh = !rakingHigh;
    rakingLight.intensity = rakingHigh ? 1.45 : 0.35;
    fillDir.intensity = rakingHigh ? 0.25 : 0.52;
    rakingBtn.classList.toggle("bg-[#53161D]", rakingHigh);
    rakingBtn.classList.toggle("text-[#FFFBF0]", rakingHigh);
    needsRender = 4;
  });

  // Export reusable architectural module as GLB
  const exportBtn = document.getElementById("export-glb-btn");
  exportBtn?.addEventListener("click", () => {
    const exporter = new GLTFExporter();
    exportBtn.textContent = "Exporting...";
    exporter.parse(
      archModule,
      (result) => {
        const blob = new Blob([result], { type: "model/gltf-binary" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "heritage-arch-bay.glb";
        a.click();
        URL.revokeObjectURL(url);
        exportBtn.textContent = "Export .GLB";
      },
      (err) => {
        console.error("GLB export failed:", err);
        exportBtn.textContent = "Export Failed";
        setTimeout(() => { exportBtn.textContent = "Export .GLB"; }, 2000);
      },
      { binary: true }
    );
  });

  controls.addEventListener("change", () => { needsRender = Math.max(needsRender, 2); });
  controls.addEventListener("start", () => { glide = null; });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (floorReflector?.getRenderTarget) {
      floorReflector.getRenderTarget().setSize(1024, 1024);
    }
    needsRender = 4;
  });

  let last = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;

    if (glide) {
      glide.progress = Math.min(1, glide.progress + dt * 1.9);
      const ease = 1 - Math.pow(1 - glide.progress, 3);
      camera.position.lerpVectors(glide.startPos, glide.endPos, ease);
      controls.target.lerpVectors(glide.startTarget, glide.endTarget, ease);
      if (glide.progress >= 1) glide = null;
      needsRender = 2;
    }

    const updated = controls.update();
    if (!updated && needsRender <= 0) return;
    if (needsRender > 0) needsRender--;

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}

document.addEventListener("DOMContentLoaded", initPrototypeViewer);
