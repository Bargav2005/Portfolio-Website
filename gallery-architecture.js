// Reusable 3D Indian Heritage Gallery Architecture Component Library (Three.js ES Module)
// Exposes: GalleryWall, RecessedArch, ArchMoulding, DecorativeWallPanel,
// OrnamentalDetail, InstancedOrnamentBatch, GalleryPhotoFrame, LowerWallPanel,
// createSharedPBRMaterialSet, createBayGeometryPack

export const HERITAGE_PALETTE = {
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

// ---------- LOW-LEVEL 2D PROFILE & EXTRUSION HELPERS ----------
export function sampleCuspedArchPoints(THREE, cx, bottomY, halfW, height, segs = 9) {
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

export function createPiercedArchWallGeometry(THREE, w, bottomY, topY, arches, depth, bevel = 0.012) {
  const hw = w / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, bottomY);
  shape.lineTo(hw, bottomY);
  shape.lineTo(hw, topY);
  shape.lineTo(-hw, topY);
  shape.closePath();

  for (const a of arches) {
    const holePts = sampleCuspedArchPoints(THREE, a.cx || 0, a.bottomY, a.halfW, a.height, 9);
    const hole = new THREE.Path();
    hole.moveTo(holePts[0].x, holePts[0].y);
    for (let i = 1; i < holePts.length; i++) hole.lineTo(holePts[i].x, holePts[i].y);
    hole.closePath();
    shape.holes.push(hole);
  }

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: bevel > 0 ? 2 : 1,
    curveSegments: 12
  });
}

export function createArchBandGeometry(THREE, cx, bottomY, innerHalfW, innerH, bandW, depth, bevel = 0.01) {
  const outerPts = sampleCuspedArchPoints(THREE, cx, bottomY, innerHalfW + bandW, innerH + bandW * 1.15, 9);
  const innerPts = sampleCuspedArchPoints(THREE, cx, bottomY, innerHalfW, innerH, 9);

  const shape = new THREE.Shape();
  const rev = [...outerPts].reverse();
  shape.moveTo(rev[0].x, rev[0].y);
  for (let i = 1; i < rev.length; i++) shape.lineTo(rev[i].x, rev[i].y);
  for (let i = 0; i < innerPts.length; i++) shape.lineTo(innerPts[i].x, innerPts[i].y);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: bevel > 0 ? 2 : 1
  });
}

export function createRectFrameGeometry(THREE, outerW, outerH, borderW, depth, bevel = 0.01) {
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

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: bevel > 0 ? 2 : 1
  });
}

export function createBeveledPanelGeometry(THREE, w, h, depth, bevel = 0.012) {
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
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: bevel > 0 ? 2 : 1
  });
}

export function createOctagonStudGeometry(THREE, radius = 0.028, depth = 0.018, bevel = 0.004) {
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

function createPetalGeometry(THREE, radius = 1, depth = 0.25) {
  const pShape = new THREE.Shape();
  pShape.moveTo(0, radius * 0.14);
  pShape.quadraticCurveTo(radius * 0.24, radius * 0.55, 0, radius);
  pShape.quadraticCurveTo(-radius * 0.24, radius * 0.55, 0, radius * 0.14);
  return new THREE.ExtrudeGeometry(pShape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.22,
    bevelSize: radius * 0.05,
    bevelSegments: 1
  });
}

function applyTransform(obj, { position, rotation } = {}) {
  if (position) obj.position.set(position[0] ?? position.x ?? 0, position[1] ?? position.y ?? 0, position[2] ?? position.z ?? 0);
  if (rotation) obj.rotation.set(rotation[0] ?? rotation.x ?? 0, rotation[1] ?? rotation.y ?? 0, rotation[2] ?? rotation.z ?? 0);
  return obj;
}

// ---------- PROCEDURAL PBR SURFACE MAPS & MATERIALS ----------
function makeLimestoneMaps() {
  const color = document.createElement("canvas");
  color.width = 512;
  color.height = 512;
  const ctx = color.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 512;
  bump.height = 512;
  const bCtx = bump.getContext("2d");

  ctx.fillStyle = HERITAGE_PALETTE.cream;
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 280; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rad = 10 + Math.random() * 32;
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
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(110,92,72,0.032)" : "rgba(255,251,240,0.042)";
    ctx.fillRect(x, y, 1.4, 1.4);
  }
  return { color, bump };
}

function makeDamaskMaps() {
  const color = document.createElement("canvas");
  color.width = 512;
  color.height = 512;
  const ctx = color.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 512;
  bump.height = 512;
  const bCtx = bump.getContext("2d");

  ctx.fillStyle = HERITAGE_PALETTE.burgundy;
  ctx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#6e6e6e";
  bCtx.fillRect(0, 0, 512, 512);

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
      drawBoteh(ctx, px, py, 0.95, row % 2 === 0 ? 1 : -1, HERITAGE_PALETTE.burgundyLight, HERITAGE_PALETTE.burgundyDark);
      drawBoteh(bCtx, px, py, 0.95, row % 2 === 0 ? 1 : -1, "#b4b4b4", "#929292");
    }
    row++;
  }
  return { color, bump };
}

function makeWalnutCanvas() {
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

function makeGlassGlareCanvas() {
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

export function createSharedPBRMaterialSet(THREE) {
  const limeMaps = makeLimestoneMaps();
  const limeColor = new THREE.CanvasTexture(limeMaps.color);
  limeColor.colorSpace = THREE.SRGBColorSpace;
  limeColor.wrapS = limeColor.wrapT = THREE.RepeatWrapping;
  limeColor.repeat.set(0.36, 0.36);

  const limeBump = new THREE.CanvasTexture(limeMaps.bump);
  limeBump.wrapS = limeBump.wrapT = THREE.RepeatWrapping;
  limeBump.repeat.set(0.36, 0.36);

  const damaskMaps = makeDamaskMaps();
  const damaskColor = new THREE.CanvasTexture(damaskMaps.color);
  damaskColor.colorSpace = THREE.SRGBColorSpace;
  damaskColor.wrapS = damaskColor.wrapT = THREE.RepeatWrapping;
  damaskColor.repeat.set(3, 3);

  const damaskBump = new THREE.CanvasTexture(damaskMaps.bump);
  damaskBump.wrapS = damaskBump.wrapT = THREE.RepeatWrapping;
  damaskBump.repeat.set(3, 3);

  const walnutTex = new THREE.CanvasTexture(makeWalnutCanvas());
  walnutTex.colorSpace = THREE.SRGBColorSpace;

  const glareTex = new THREE.CanvasTexture(makeGlassGlareCanvas());
  glareTex.colorSpace = THREE.SRGBColorSpace;

  return {
    limestoneMat: new THREE.MeshStandardMaterial({
      map: limeColor,
      bumpMap: limeBump,
      bumpScale: 0.015,
      roughness: 0.84,
      metalness: 0.02
    }),
    trimStoneMat: new THREE.MeshStandardMaterial({
      map: limeColor,
      bumpMap: limeBump,
      bumpScale: 0.008,
      color: 0xfffbf0,
      roughness: 0.68,
      metalness: 0.04
    }),
    plasterRecessMat: new THREE.MeshStandardMaterial({
      map: limeColor,
      bumpMap: limeBump,
      bumpScale: 0.012,
      color: 0xe4d7c4,
      roughness: 0.9,
      metalness: 0.01
    }),
    bordeauxMat: new THREE.MeshStandardMaterial({
      color: 0x53161d,
      roughness: 0.56,
      metalness: 0.08
    }),
    burgundyNicheMat: new THREE.MeshStandardMaterial({
      map: damaskColor,
      bumpMap: damaskBump,
      bumpScale: 0.022,
      roughness: 0.88,
      metalness: 0.03
    }),
    darkWoodMat: new THREE.MeshStandardMaterial({
      map: walnutTex,
      color: 0x2c150e,
      roughness: 0.34,
      metalness: 0.12
    }),
    brassFilletMat: new THREE.MeshStandardMaterial({
      color: 0xd3bfa1,
      roughness: 0.34,
      metalness: 0.45
    }),
    matteMat: new THREE.MeshStandardMaterial({
      color: 0xfffbf0,
      roughness: 0.9,
      metalness: 0.01,
      emissive: 0x241712,
      emissiveIntensity: 0.12
    }),
    glassMat: new THREE.MeshPhysicalMaterial({
      map: glareTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false
    })
  };
}

// ---------- SHARED PER-BAY GEOMETRY CACHE (FOR HIGH-FPS CORRIDOR REUSE) ----------
export function createBayGeometryPack(THREE, cfg) {
  const {
    bayWidth = 5.6,
    bayHeight = 5.35,
    dadoHeight = 1.32,
    archHalfW = 1.24,
    archH = 2.96,
    recessDepth = 0.50,
    blindX = 2.08,
    blindHalfW = 0.36,
    blindH = 1.38,
    blindBottomY = 3.28,
    wingW = 1.08,
    wingH = 1.46,
    dadoCenterW = 2.66,
    dadoSideW = 1.08,
    dadoPanelH = 0.84
  } = cfg;

  const t1 = Math.max(0.10, recessDepth * 0.36);
  const t2 = Math.max(0.10, (recessDepth - t1) * 0.52);
  const t3 = Math.max(0.10, recessDepth - t1 - t2);

  const outerArches = [{ cx: 0, bottomY: dadoHeight, halfW: archHalfW, height: archH }];
  if (blindHalfW > 0.1) {
    outerArches.push(
      { cx: -blindX, bottomY: blindBottomY, halfW: blindHalfW, height: blindH },
      { cx: blindX, bottomY: blindBottomY, halfW: blindHalfW, height: blindH }
    );
  }

  return {
    cfg: { ...cfg, t1, t2, t3 },
    wallOuter: createPiercedArchWallGeometry(THREE, bayWidth, dadoHeight, bayHeight, outerArches, t1, 0.014),
    recessMid: createPiercedArchWallGeometry(THREE, bayWidth, dadoHeight, bayHeight, [{ cx: 0, bottomY: dadoHeight, halfW: archHalfW - 0.10, height: archH - 0.09 }], t2 + 0.02, 0.013),
    recessDeep: createPiercedArchWallGeometry(THREE, bayWidth, dadoHeight, bayHeight, [{ cx: 0, bottomY: dadoHeight, halfW: archHalfW - 0.19, height: archH - 0.18 }], t3 + 0.02, 0.013),
    archDeepRing: createArchBandGeometry(THREE, 0, dadoHeight, archHalfW - 0.195, archH - 0.18, 0.04, 0.055, 0.01),
    maroonBack: new THREE.BoxGeometry(bayWidth, bayHeight, 0.06),
    sillCap: createBeveledPanelGeometry(THREE, archHalfW * 2 + 0.34, 0.095, recessDepth + 0.08, 0.014),
    outerBorder: createRectFrameGeometry(THREE, archHalfW * 2 + 0.56, archH + 0.48, 0.13, 0.088, 0.016),
    innerBorder: createRectFrameGeometry(THREE, archHalfW * 2 + 0.29, archH + 0.21, 0.05, 0.114, 0.012),
    archHood: createArchBandGeometry(THREE, 0, dadoHeight, archHalfW - 0.005, archH, 0.125, 0.13, 0.016),
    archFillet: createArchBandGeometry(THREE, 0, dadoHeight, archHalfW - 0.015, archH - 0.01, 0.044, 0.155, 0.012),
    archSoffitLip: createArchBandGeometry(THREE, 0, dadoHeight, archHalfW - 0.055, archH - 0.045, 0.042, 0.135, 0.012),
    pierOuter: createBeveledPanelGeometry(THREE, 0.24, 0.28, 0.18, 0.014),
    pierInner: createBeveledPanelGeometry(THREE, 0.17, 0.19, 0.21, 0.012),
    blindBack: new THREE.BoxGeometry(wingW - 0.08, blindH + 0.18, 0.04),
    blindOuterFrame: createRectFrameGeometry(THREE, wingW, blindH + 0.32, 0.068, 0.075, 0.014),
    blindArchBand: createArchBandGeometry(THREE, 0, 0, blindHalfW - 0.01, blindH, 0.072, 0.095, 0.014),
    midOuterFrame: createRectFrameGeometry(THREE, wingW, wingH, 0.075, 0.078, 0.014),
    midShadowTrough: createRectFrameGeometry(THREE, Math.max(0.18, wingW - 0.16), wingH - 0.16, 0.044, 0.024, 0.006),
    midTablet: createBeveledPanelGeometry(THREE, Math.max(0.12, wingW - 0.30), wingH - 0.32, 0.086, 0.016),
    sideRail: createBeveledPanelGeometry(THREE, wingW + 0.12, 0.085, 0.105, 0.014),
    dadoCore: new THREE.BoxGeometry(bayWidth, dadoHeight, recessDepth + 0.04),
    baseboard: createBeveledPanelGeometry(THREE, bayWidth + 0.06, 0.18, 0.12, 0.012),
    dadoUnderTrim: createBeveledPanelGeometry(THREE, bayWidth + 0.08, 0.055, 0.115, 0.01),
    dadoCapShelf: createBeveledPanelGeometry(THREE, bayWidth + 0.14, 0.072, 0.165, 0.015),
    dadoCenterOuter: createRectFrameGeometry(THREE, dadoCenterW, dadoPanelH, 0.085, 0.065, 0.012),
    dadoCenterTrough: createRectFrameGeometry(THREE, dadoCenterW - 0.14, dadoPanelH - 0.14, 0.060, 0.026, 0.006),
    dadoCenterTablet: createBeveledPanelGeometry(THREE, dadoCenterW - 0.26, dadoPanelH - 0.26, 0.074, 0.015),
    dadoSideOuter: dadoSideW > 0.25 ? createRectFrameGeometry(THREE, dadoSideW, dadoPanelH, 0.075, 0.065, 0.012) : null,
    dadoSideTrough: dadoSideW > 0.25 ? createRectFrameGeometry(THREE, dadoSideW - 0.14, dadoPanelH - 0.14, 0.060, 0.026, 0.006) : null,
    dadoSideTablet: dadoSideW > 0.25 ? createBeveledPanelGeometry(THREE, Math.max(0.12, dadoSideW - 0.26), dadoPanelH - 0.26, 0.074, 0.015) : null,
    corniceLower: createBeveledPanelGeometry(THREE, bayWidth + 0.14, 0.11, 0.11, 0.012),
    corniceMid: createBeveledPanelGeometry(THREE, bayWidth + 0.14, 0.09, 0.15, 0.012),
    corniceTop: createBeveledPanelGeometry(THREE, bayWidth + 0.16, 0.14, 0.21, 0.012)
  };
}

// ---------- INSTANCED ORNAMENT BATCHER (FOR HIGH PERFORMANCE ACROSS REPEATED BAYS) ----------
export class InstancedOrnamentBatch {
  constructor(THREE) {
    this.THREE = THREE;
    this.studAccent = [];
    this.studStone = [];
    this.petalAccent = [];
    this.petalStone = [];
    this.bossAccent = [];
    this.bossStone = [];
    this.kolamLoop = [];
    this.kolamDot = [];
    this._dummy = new THREE.Object3D();
  }

  addRosette(localMatrix, radius, depth, accentRole = true) {
    const THREE = this.THREE;
    const petalArr = accentRole ? this.petalAccent : this.petalStone;
    const bossArr = accentRole ? this.bossStone : this.bossAccent;

    for (let i = 0; i < 8; i++) {
      this._dummy.position.set(0, 0, 0);
      this._dummy.rotation.set(0, 0, (i * Math.PI) / 4);
      this._dummy.scale.set(radius, radius, depth);
      this._dummy.updateMatrix();
      petalArr.push(new THREE.Matrix4().multiplyMatrices(localMatrix, this._dummy.matrix));
    }
    this._dummy.position.set(0, 0, depth * 0.82);
    this._dummy.rotation.set(0, 0, 0);
    this._dummy.scale.set(radius * 0.24, radius * 0.24, radius * 0.14);
    this._dummy.updateMatrix();
    bossArr.push(new THREE.Matrix4().multiplyMatrices(localMatrix, this._dummy.matrix));
  }

  addKolam(localMatrix, size) {
    const THREE = this.THREE;
    for (const [rotZ, sx, sy] of [[0, 1.28, 1], [Math.PI / 2, 1.28, 1], [Math.PI / 4, 1.22, 1.22]]) {
      this._dummy.position.set(0, 0, 0);
      this._dummy.rotation.set(0, 0, rotZ);
      this._dummy.scale.set(size * 0.34 * sx, size * 0.34 * sy, size * 0.34);
      this._dummy.updateMatrix();
      this.kolamLoop.push(new THREE.Matrix4().multiplyMatrices(localMatrix, this._dummy.matrix));
    }
    const step = size * 0.21;
    for (let gx = -1; gx <= 1; gx++) {
      for (let gy = -1; gy <= 1; gy++) {
        this._dummy.position.set(gx * step, gy * step, size * 0.015);
        this._dummy.rotation.set(0, 0, 0);
        this._dummy.scale.set(size * 0.036, size * 0.036, size * 0.022);
        this._dummy.updateMatrix();
        this.kolamDot.push(new THREE.Matrix4().multiplyMatrices(localMatrix, this._dummy.matrix));
      }
    }
  }

  addOctagonStud(localMatrix, isAccent = true) {
    (isAccent ? this.studAccent : this.studStone).push(localMatrix.clone());
  }

  buildGroup(mats) {
    const THREE = this.THREE;
    const g = new THREE.Group();
    g.name = "InstancedArchitecturalOrnaments";

    const addInst = (matrices, geo, mat, cast = false) => {
      if (!matrices.length) return;
      const im = new THREE.InstancedMesh(geo, mat, matrices.length);
      matrices.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = cast;
      im.receiveShadow = true;
      g.add(im);
    };

    const studGeo = createOctagonStudGeometry(THREE, 0.028, 0.018, 0.004);
    const petalGeo = createPetalGeometry(THREE, 1.0, 1.0);
    const bossGeo = new THREE.SphereGeometry(1, 10, 8);
    const torusGeo = new THREE.TorusGeometry(1, 0.095, 7, 22);

    addInst(this.studAccent, studGeo, mats.bordeauxMat, false);
    addInst(this.studStone, studGeo, mats.trimStoneMat, false);
    addInst(this.petalAccent, petalGeo, mats.bordeauxMat, true);
    addInst(this.petalStone, petalGeo, mats.trimStoneMat, true);
    addInst(this.bossAccent, bossGeo, mats.bordeauxMat, false);
    addInst(this.bossStone, bossGeo, mats.trimStoneMat, false);
    addInst(this.kolamLoop, torusGeo, mats.bordeauxMat, true);
    addInst(this.kolamDot, bossGeo, mats.bordeauxMat, false);

    return g;
  }
}

// ---------- COMPONENT 1: GalleryWall ----------
export class GalleryWall extends Object {
  static create(THREE, opts = {}) {
    const {
      width = 5.6,
      height = 5.35,
      dadoHeight = 1.32,
      depth = 0.18,
      arches = [{ cx: 0, bottomY: 1.32, halfW: 1.24, height: 2.96 }],
      material,
      geometry = null,
      castShadow = true,
      receiveShadow = true,
      position,
      rotation
    } = opts;

    const geo = geometry || createPiercedArchWallGeometry(THREE, width, dadoHeight, height, arches, depth, 0.014);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.z = -depth;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = receiveShadow;
    mesh.name = "GalleryWall";

    const group = new THREE.Group();
    group.name = "GalleryWallContainer";
    group.add(mesh);
    return applyTransform(group, { position, rotation });
  }
}


// ---------- COMPONENT 2: RecessedArch ----------
export class RecessedArch {
  static create(THREE, opts = {}) {
    const {
      width = 5.6,
      height = 5.35,
      dadoHeight = 1.32,
      halfWidth = 1.24,
      archHeight = 2.96,
      depth = 0.50,
      midMaterial,
      deepMaterial,
      backMaterial,
      ringMaterial,
      sillMaterial,
      geos = null,
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = "RecessedArch";

    const t1 = Math.max(0.10, depth * 0.36);
    const t2 = Math.max(0.10, (depth - t1) * 0.52);
    const t3 = Math.max(0.10, depth - t1 - t2);

    const midMesh = new THREE.Mesh(
      geos?.recessMid || createPiercedArchWallGeometry(THREE, width, dadoHeight, height, [{ cx: 0, bottomY: dadoHeight, halfW: halfWidth - 0.10, height: archHeight - 0.09 }], t2 + 0.02, 0.013),
      midMaterial
    );
    midMesh.position.z = -(t1 + t2);
    midMesh.castShadow = true;
    midMesh.receiveShadow = true;
    group.add(midMesh);

    const deepMesh = new THREE.Mesh(
      geos?.recessDeep || createPiercedArchWallGeometry(THREE, width, dadoHeight, height, [{ cx: 0, bottomY: dadoHeight, halfW: halfWidth - 0.19, height: archHeight - 0.18 }], t3 + 0.02, 0.013),
      deepMaterial
    );
    deepMesh.position.z = -depth;
    deepMesh.castShadow = true;
    deepMesh.receiveShadow = true;
    group.add(deepMesh);

    if (ringMaterial) {
      const ring = new THREE.Mesh(
        geos?.archDeepRing || createArchBandGeometry(THREE, 0, dadoHeight, halfWidth - 0.195, archHeight - 0.18, 0.04, 0.055, 0.01),
        ringMaterial
      );
      ring.position.z = -(t1 + t2 + 0.02);
      ring.castShadow = true;
      ring.receiveShadow = true;
      group.add(ring);
    }

    const backWall = new THREE.Mesh(
      geos?.maroonBack || new THREE.BoxGeometry(width, height, 0.06),
      backMaterial
    );
    backWall.position.set(0, height / 2, -(depth + 0.03));
    backWall.receiveShadow = true;
    group.add(backWall);

    if (sillMaterial) {
      const sill = new THREE.Mesh(
        geos?.sillCap || createBeveledPanelGeometry(THREE, halfWidth * 2 + 0.34, 0.095, depth + 0.08, 0.014),
        sillMaterial
      );
      sill.rotation.x = Math.PI / 2;
      sill.position.set(0, dadoHeight + 0.048, -(depth + 0.01));
      sill.castShadow = true;
      sill.receiveShadow = true;
      group.add(sill);
    }

    return applyTransform(group, { position, rotation });
  }
}


// ---------- COMPONENT 3: ArchMoulding ----------
export class ArchMoulding {
  static create(THREE, opts = {}) {
    const {
      dadoHeight = 1.32,
      halfWidth = 1.24,
      archHeight = 2.96,
      depthScale = 1.0,
      stoneMaterial,
      accentMaterial,
      geos = null,
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = "ArchMoulding";

    const outerBorder = new THREE.Mesh(
      geos?.outerBorder || createRectFrameGeometry(THREE, halfWidth * 2 + 0.56, archHeight + 0.48, 0.13, 0.088 * depthScale, 0.016),
      stoneMaterial
    );
    outerBorder.position.set(0, dadoHeight + (archHeight + 0.48) / 2, 0);
    outerBorder.castShadow = true;
    outerBorder.receiveShadow = true;
    group.add(outerBorder);

    const innerBorder = new THREE.Mesh(
      geos?.innerBorder || createRectFrameGeometry(THREE, halfWidth * 2 + 0.29, archHeight + 0.21, 0.05, 0.114 * depthScale, 0.012),
      accentMaterial
    );
    innerBorder.position.set(0, dadoHeight + (archHeight + 0.48) / 2 - 0.085, 0);
    innerBorder.castShadow = true;
    innerBorder.receiveShadow = true;
    group.add(innerBorder);

    const hood = new THREE.Mesh(
      geos?.archHood || createArchBandGeometry(THREE, 0, dadoHeight, halfWidth - 0.005, archHeight, 0.125, 0.13 * depthScale, 0.016),
      stoneMaterial
    );
    hood.castShadow = true;
    hood.receiveShadow = true;
    group.add(hood);

    const fillet = new THREE.Mesh(
      geos?.archFillet || createArchBandGeometry(THREE, 0, dadoHeight, halfWidth - 0.015, archHeight - 0.01, 0.044, 0.155 * depthScale, 0.012),
      accentMaterial
    );
    fillet.castShadow = true;
    fillet.receiveShadow = true;
    group.add(fillet);

    const soffitLip = new THREE.Mesh(
      geos?.archSoffitLip || createArchBandGeometry(THREE, 0, dadoHeight, halfWidth - 0.055, archHeight - 0.045, 0.042, 0.135 * depthScale, 0.012),
      stoneMaterial
    );
    soffitLip.position.z = -0.045;
    soffitLip.castShadow = true;
    soffitLip.receiveShadow = true;
    group.add(soffitLip);

    for (const sx of [-1, 1]) {
      const pierOuter = new THREE.Mesh(
        geos?.pierOuter || createBeveledPanelGeometry(THREE, 0.24, 0.28, 0.18 * depthScale, 0.014),
        accentMaterial
      );
      pierOuter.position.set(sx * (halfWidth + 0.05), dadoHeight + 0.14, -0.01);
      pierOuter.castShadow = true;
      pierOuter.receiveShadow = true;
      group.add(pierOuter);

      const pierInner = new THREE.Mesh(
        geos?.pierInner || createBeveledPanelGeometry(THREE, 0.17, 0.19, 0.21 * depthScale, 0.012),
        stoneMaterial
      );
      pierInner.position.set(sx * (halfWidth + 0.05), dadoHeight + 0.095, 0.0);
      pierInner.castShadow = true;
      pierInner.receiveShadow = true;
      group.add(pierInner);
    }

    return applyTransform(group, { position, rotation });
  }
}


// ---------- COMPONENT 4: DecorativeWallPanel ----------
export class DecorativeWallPanel {
  static create(THREE, opts = {}) {
    const {
      variant = "raised-tablet",
      width = 1.08,
      height = 1.46,
      depth = 0.086,
      archHalfW = 0.35,
      archH = 1.38,
      stoneMaterial,
      accentMaterial,
      recessMaterial,
      geos = null,
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = `DecorativeWallPanel_${variant}`;

    if (variant === "blind-arch") {
      const back = new THREE.Mesh(
        geos?.blindBack || new THREE.BoxGeometry(Math.max(0.2, width - 0.08), archH + 0.18, 0.04),
        recessMaterial
      );
      back.position.set(0, archH / 2 + 0.05, -0.16);
      back.receiveShadow = true;
      group.add(back);

      const outer = new THREE.Mesh(
        geos?.blindOuterFrame || createRectFrameGeometry(THREE, width, archH + 0.32, 0.068, 0.075, 0.014),
        stoneMaterial
      );
      outer.position.set(0, archH / 2 + 0.06, 0);
      outer.castShadow = true;
      outer.receiveShadow = true;
      group.add(outer);

      const band = new THREE.Mesh(
        geos?.blindArchBand || createArchBandGeometry(THREE, 0, 0, archHalfW - 0.01, archH, 0.072, 0.095, 0.014),
        stoneMaterial
      );
      band.castShadow = true;
      band.receiveShadow = true;
      group.add(band);
    } else {
      const outer = new THREE.Mesh(
        geos?.midOuterFrame || createRectFrameGeometry(THREE, width, height, 0.075, 0.078, 0.014),
        stoneMaterial
      );
      outer.castShadow = true;
      outer.receiveShadow = true;
      group.add(outer);

      const trough = new THREE.Mesh(
        geos?.midShadowTrough || createRectFrameGeometry(THREE, Math.max(0.18, width - 0.16), height - 0.16, 0.044, 0.024, 0.006),
        accentMaterial
      );
      trough.castShadow = true;
      trough.receiveShadow = true;
      group.add(trough);

      const tablet = new THREE.Mesh(
        geos?.midTablet || createBeveledPanelGeometry(THREE, Math.max(0.12, width - 0.30), height - 0.32, depth, 0.016),
        stoneMaterial
      );
      tablet.castShadow = true;
      tablet.receiveShadow = true;
      group.add(tablet);
    }

    return applyTransform(group, { position, rotation });
  }
}


// ---------- COMPONENT 5: OrnamentalDetail ----------
export class OrnamentalDetail {
  static create(THREE, opts = {}) {
    const {
      variant = "rosette",
      size = 0.14,
      depth = 0.032,
      material,
      accentMaterial,
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = `OrnamentalDetail_${variant}`;

    if (variant === "octagon-stud") {
      const mesh = new THREE.Mesh(createOctagonStudGeometry(THREE, size, depth, 0.003), material);
      mesh.castShadow = true;
      group.add(mesh);
    } else if (variant === "kolam") {
      const torusGeo = new THREE.TorusGeometry(size * 0.34, size * 0.032, 7, 22);
      for (const rotZ of [0, Math.PI / 2, Math.PI / 4]) {
        const ring = new THREE.Mesh(torusGeo, material);
        ring.rotation.z = rotZ;
        if (rotZ !== Math.PI / 4) ring.scale.x = 1.28;
        else ring.scale.set(1.22, 1.22, 1);
        ring.castShadow = true;
        group.add(ring);
      }
      const step = size * 0.21;
      const dotGeo = new THREE.SphereGeometry(size * 0.036, 8, 6);
      for (let gx = -1; gx <= 1; gx++) {
        for (let gy = -1; gy <= 1; gy++) {
          const dot = new THREE.Mesh(dotGeo, material);
          dot.position.set(gx * step, gy * step, size * 0.015);
          dot.scale.z = 0.6;
          group.add(dot);
        }
      }
    } else {
      const pGeo = createPetalGeometry(THREE, size, depth);
      for (let i = 0; i < 8; i++) {
        const petal = new THREE.Mesh(pGeo, material);
        petal.rotation.z = (i * Math.PI) / 4;
        petal.castShadow = true;
        petal.receiveShadow = true;
        group.add(petal);
      }
      const boss = new THREE.Mesh(new THREE.SphereGeometry(size * 0.24, 12, 10), accentMaterial || material);
      boss.scale.z = 0.55;
      boss.position.z = depth * 0.85;
      group.add(boss);
    }

    return applyTransform(group, { position, rotation });
  }
}


// ---------- COMPONENT 6: GalleryPhotoFrame ----------
export class GalleryPhotoFrame {
  static create(THREE, opts = {}) {
    const {
      width = 1.32,
      height = 0.74,
      depth = 0.072,
      matPad = 0.125,
      woodWidth = 0.072,
      cleatGap = 0.048,
      photoTexture,
      frameMaterial,
      filletMaterial,
      matteMaterial,
      glassMaterial,
      captionTexture = null,
      plaqueEdgeMaterial = null,
      userData = {},
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = "GalleryPhotoFrame";

    const matW = width + matPad * 2;
    const matH = height + matPad * 2;

    // 1. Standoff French cleat spacer (creates real physical shadow gap from wall)
    const cleat = new THREE.Mesh(
      new THREE.BoxGeometry(matW - 0.10, matH - 0.10, cleatGap),
      new THREE.MeshStandardMaterial({ color: 0x160708, roughness: 0.85 })
    );
    cleat.position.z = cleatGap / 2;
    cleat.castShadow = true;
    group.add(cleat);

    // 2. Beveled dark hardwood outer frame
    const woodFrame = new THREE.Mesh(
      createRectFrameGeometry(THREE, matW + woodWidth * 2, matH + woodWidth * 2, woodWidth + 0.008, depth, 0.015),
      frameMaterial
    );
    woodFrame.position.z = cleatGap - 0.007;
    woodFrame.castShadow = true;
    woodFrame.receiveShadow = true;
    group.add(woodFrame);

    // 3. Inner brass/stone fillet liner
    const fillet = new THREE.Mesh(
      createRectFrameGeometry(THREE, matW + 0.004, matH + 0.004, 0.014, 0.026, 0.005),
      filletMaterial
    );
    fillet.position.z = cleatGap + 0.023;
    fillet.castShadow = true;
    group.add(fillet);

    // 4. Deeply recessed Ivory Whisper matte
    const matte = new THREE.Mesh(
      new THREE.BoxGeometry(matW, matH, 0.016),
      matteMaterial
    );
    matte.position.z = cleatGap + 0.010;
    matte.receiveShadow = true;
    group.add(matte);

    // 5. Crisp beveled mat-cut core edge around aperture
    const matCore = new THREE.Mesh(
      new THREE.PlaneGeometry(width + 0.018, height + 0.018),
      new THREE.MeshBasicMaterial({ color: 0x2a0f12 })
    );
    matCore.position.z = cleatGap + 0.019;
    group.add(matCore);

    // 6. Sharp undistorted photographic pigment print
    const artMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshStandardMaterial({
        map: photoTexture,
        roughness: 0.42,
        metalness: 0.02,
        emissive: 0xffffff,
        emissiveMap: photoTexture,
        emissiveIntensity: 0.14
      })
    );
    artMesh.position.z = cleatGap + 0.021;
    artMesh.receiveShadow = true;
    artMesh.userData = { ...userData };
    group.add(artMesh);

    // 7. Museum anti-reflective glass glazing pane recessed inside frame lip
    const glassMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(matW - 0.01, matH - 0.01),
      glassMaterial
    );
    glassMesh.position.z = cleatGap + 0.050;
    group.add(glassMesh);

    // 8. Optional 3D museum caption card beneath frame
    let captionMesh = null;
    if (captionTexture) {
      const edgeM = plaqueEdgeMaterial || frameMaterial;
      captionMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.19, 0.012),
        [edgeM, edgeM, edgeM, edgeM, new THREE.MeshStandardMaterial({ map: captionTexture, roughness: 0.72 }), edgeM]
      );
      captionMesh.position.set(0, -(matH / 2 + woodWidth + 0.15), 0.008);
      captionMesh.castShadow = true;
      group.add(captionMesh);
    }

    applyTransform(group, { position, rotation });
    return { group, artMesh, matte, outerW: matW + woodWidth * 2, outerH: matH + woodWidth * 2 };
  }
}

// ---------- COMPONENT 7: LowerWallPanel ----------
export class LowerWallPanel {
  static create(THREE, opts = {}) {
    const {
      width = 5.6,
      height = 1.32,
      depth = 0.54,
      dadoPanelH = 0.84,
      centerW = 2.66,
      sideW = 1.08,
      sideX = 2.08,
      stoneMaterial,
      accentMaterial,
      wallMaterial,
      geos = null,
      studCallback = null,
      position,
      rotation
    } = opts;

    const group = new THREE.Group();
    group.name = "LowerWallPanel";

    const core = new THREE.Mesh(
      geos?.dadoCore || new THREE.BoxGeometry(width, height, depth),
      wallMaterial || stoneMaterial
    );
    core.position.set(0, height / 2, -depth / 2);
    core.castShadow = true;
    core.receiveShadow = true;
    group.add(core);

    const baseboard = new THREE.Mesh(
      geos?.baseboard || createBeveledPanelGeometry(THREE, width + 0.06, 0.18, 0.12, 0.012),
      accentMaterial
    );
    baseboard.position.set(0, 0.09, 0);
    baseboard.castShadow = true;
    baseboard.receiveShadow = true;
    group.add(baseboard);

    const underTrim = new THREE.Mesh(
      geos?.dadoUnderTrim || createBeveledPanelGeometry(THREE, width + 0.08, 0.055, 0.115, 0.01),
      accentMaterial
    );
    underTrim.position.set(0, height - 0.06, 0);
    underTrim.castShadow = true;
    group.add(underTrim);

    const capShelf = new THREE.Mesh(
      geos?.dadoCapShelf || createBeveledPanelGeometry(THREE, width + 0.14, 0.072, 0.165, 0.015),
      stoneMaterial
    );
    capShelf.position.set(0, height - 0.002, 0);
    capShelf.castShadow = true;
    capShelf.receiveShadow = true;
    group.add(capShelf);

    const dadoMidY = 0.70;
    const panels = [{ x: 0, w: centerW, studsX: 13, outerG: geos?.dadoCenterOuter, troughG: geos?.dadoCenterTrough, tabG: geos?.dadoCenterTablet }];
    if (sideW > 0.25) {
      panels.push(
        { x: -sideX, w: sideW, studsX: 5, outerG: geos?.dadoSideOuter, troughG: geos?.dadoSideTrough, tabG: geos?.dadoSideTablet },
        { x: sideX, w: sideW, studsX: 5, outerG: geos?.dadoSideOuter, troughG: geos?.dadoSideTrough, tabG: geos?.dadoSideTablet }
      );
    }

    for (const p of panels) {
      const outer = new THREE.Mesh(p.outerG || createRectFrameGeometry(THREE, p.w, dadoPanelH, 0.075, 0.065, 0.012), stoneMaterial);
      outer.position.set(p.x, dadoMidY, 0);
      outer.castShadow = true;
      outer.receiveShadow = true;
      group.add(outer);

      const trough = new THREE.Mesh(p.troughG || createRectFrameGeometry(THREE, p.w - 0.14, dadoPanelH - 0.14, 0.060, 0.026, 0.006), accentMaterial);
      trough.position.set(p.x, dadoMidY, 0);
      trough.receiveShadow = true;
      group.add(trough);

      const tablet = new THREE.Mesh(p.tabG || createBeveledPanelGeometry(THREE, Math.max(0.12, p.w - 0.26), dadoPanelH - 0.26, 0.074, 0.015), stoneMaterial);
      tablet.position.set(p.x, dadoMidY, 0);
      tablet.castShadow = true;
      tablet.receiveShadow = true;
      group.add(tablet);

      if (studCallback && p.studsX > 1) {
        const spanW = p.w - 0.20;
        for (let i = 0; i < p.studsX; i++) {
          const sx = p.x - spanW / 2 + (i / (p.studsX - 1)) * spanW;
          for (const sy of [dadoMidY + dadoPanelH / 2 - 0.098, dadoMidY - dadoPanelH / 2 + 0.098]) {
            studCallback(sx, sy, 0.036, i % 2 === 0);
          }
        }
      }
    }

    return applyTransform(group, { position, rotation });
  }
}

// ============================================================================
// HERITAGE PALACE 3D CEILING SYSTEM (Curved Vaults, Coffers, Cornices & Reliefs)
// ============================================================================

function makeCeilingStoneMaps() {
  const size = 512;
  const color = document.createElement("canvas");
  color.width = size;
  color.height = size;
  const ctx = color.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = size;
  bump.height = size;
  const bCtx = bump.getContext("2d");

  ctx.fillStyle = "#F6EFE4";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Subtle organic travertine / honed ivory plaster clouding (no busy motifs)
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rad = 14 + Math.random() * 44;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rad);
    const warm = Math.random() > 0.45 ? "214,200,180" : "255,252,244";
    g.addColorStop(0, `rgba(${warm},0.028)`);
    g.addColorStop(1, `rgba(${warm},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);

    const bTone = Math.random() > 0.5 ? 132 : 124;
    bCtx.fillStyle = `rgba(${bTone},${bTone},${bTone},0.065)`;
    bCtx.beginPath();
    bCtx.arc(x, y, rad * 0.42, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Fine mineral tooth
  for (let i = 0; i < 750; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(130,114,94,0.026)" : "rgba(255,252,246,0.036)";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  return { color, bump };
}

function makeCofferRecessMap() {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#FBF6EC";
  ctx.fillRect(0, 0, size, size);

  // Subtle baked edge ambient occlusion inside recessed panel well
  for (const [x0, y0, x1, y1] of [
    [0, 0, 56, 0],
    [size, 0, size - 56, 0],
    [0, 0, 0, 56],
    [0, size, 0, size - 56]
  ]) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, "rgba(74, 58, 44, 0.22)");
    g.addColorStop(0.45, "rgba(110, 92, 74, 0.08)");
    g.addColorStop(1, "rgba(110, 92, 74, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Delicate whisper-subtle recessed inner border line preserving ~70% clean field
  ctx.strokeStyle = "rgba(168, 148, 124, 0.22)";
  ctx.lineWidth = 2;
  ctx.strokeRect(34, 34, size - 68, size - 68);
  return c;
}

export function createCeilingMaterialSet(THREE, sharedWallMats = null) {
  const stoneMaps = makeCeilingStoneMaps();
  const plasterColor = new THREE.CanvasTexture(stoneMaps.color);
  plasterColor.colorSpace = THREE.SRGBColorSpace;
  plasterColor.wrapS = plasterColor.wrapT = THREE.RepeatWrapping;
  plasterColor.repeat.set(2.2, 2.2);

  const plasterBump = new THREE.CanvasTexture(stoneMaps.bump);
  plasterBump.wrapS = plasterBump.wrapT = THREE.RepeatWrapping;
  plasterBump.repeat.set(2.2, 2.2);

  const cofferMap = new THREE.CanvasTexture(makeCofferRecessMap());
  cofferMap.colorSpace = THREE.SRGBColorSpace;

  return {
    plasterMat: new THREE.MeshStandardMaterial({
      map: plasterColor,
      bumpMap: plasterBump,
      bumpScale: 0.008,
      color: 0xf7f1e6,
      roughness: 0.89,
      metalness: 0.01,
      emissive: 0x261d14,
      emissiveIntensity: 0.065,
      vertexColors: true
    }),
    cofferFieldMat: new THREE.MeshStandardMaterial({
      map: cofferMap,
      bumpMap: plasterBump,
      bumpScale: 0.005,
      color: 0xfdf8ee,
      roughness: 0.91,
      metalness: 0.01,
      emissive: 0x241c14,
      emissiveIntensity: 0.07,
      vertexColors: true
    }),
    mouldingStoneMat: new THREE.MeshStandardMaterial({
      map: plasterColor,
      bumpMap: plasterBump,
      bumpScale: 0.007,
      color: 0xf1e7d7,
      roughness: 0.78,
      metalness: 0.02,
      emissive: 0x2a2016,
      emissiveIntensity: 0.09,
      vertexColors: true
    }),
    dentilStoneMat: new THREE.MeshStandardMaterial({
      color: 0xf6ede0,
      roughness: 0.70,
      metalness: 0.02,
      emissive: 0xeadcc8,
      emissiveIntensity: 0.22
    }),
    carvedReliefMat: new THREE.MeshStandardMaterial({
      map: plasterColor,
      bumpMap: plasterBump,
      bumpScale: 0.006,
      color: 0xeee3d2,
      roughness: 0.75,
      metalness: 0.02,
      emissive: 0x281f16,
      emissiveIntensity: 0.09
    }),
    shadowGrooveMat: new THREE.MeshStandardMaterial({
      color: 0xc2b29c,
      roughness: 0.94,
      metalness: 0.01,
      vertexColors: true
    }),
    coveAccentMat: sharedWallMats?.bordeauxMat || new THREE.MeshStandardMaterial({
      color: 0x5c1a22,
      roughness: 0.62,
      metalness: 0.05
    }),
    coveGlowMat: new THREE.MeshStandardMaterial({
      color: 0xfff3dc,
      emissive: 0xffd7a1,
      emissiveIntensity: 0.78,
      roughness: 0.95,
      metalness: 0.0
    }),
    concealedBezelMat: new THREE.MeshStandardMaterial({
      color: 0x3b2a22,
      roughness: 0.52,
      metalness: 0.25
    })
  };
}

// Sweeps a faceted architectural profile [{ r, y, ao }] along a circular arc [thetaStart, thetaEnd].
// Duplicates endpoints of each facet so cornices keep crisp bevel/shadow crease normals.
export function createCurvedProfileSweepGeometry(THREE, segments, thetaStart, thetaEnd, arcSegs = 80, uvRepeat = 1) {
  const pos = [];
  const col = [];
  const uv = [];
  const idx = [];
  let vertBase = 0;

  for (const seg of segments) {
    const r0 = seg.r0;
    const y0 = seg.y0;
    const ao0 = seg.ao0 ?? 1.0;
    const r1 = seg.r1;
    const y1 = seg.y1;
    const ao1 = seg.ao1 ?? 1.0;

    for (let i = 0; i <= arcSegs; i++) {
      const t = i / arcSegs;
      const th = thetaStart + t * (thetaEnd - thetaStart);
      const s = Math.sin(th);
      const c = Math.cos(th);
      const u = t * uvRepeat;

      pos.push(s * r0, y0, c * r0);
      col.push(ao0, ao0 * 0.99, ao0 * 0.975);
      uv.push(u, 0);

      pos.push(s * r1, y1, c * r1);
      col.push(ao1, ao1 * 0.99, ao1 * 0.975);
      uv.push(u, 1);
    }

    for (let i = 0; i < arcSegs; i++) {
      const a = vertBase + i * 2;
      const b = a + 2;
      const c0 = a + 1;
      const d = a + 3;
      idx.push(a, b, c0, b, d, c0);
    }
    vertBase += (arcSegs + 1) * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Builds a curved quad-strip surface in polar gallery space with baked vertex AO.
export function createCurvedGridGeometry(THREE, uSteps, vSteps, evalPoint, flipWinding = false) {
  const pos = [];
  const col = [];
  const uv = [];
  const idx = [];
  const stride = vSteps + 1;

  for (let iu = 0; iu <= uSteps; iu++) {
    const fu = iu / uSteps;
    for (let iv = 0; iv <= vSteps; iv++) {
      const fv = iv / vSteps;
      const pt = evalPoint(fu, fv);
      const s = Math.sin(pt.theta);
      const c = Math.cos(pt.theta);
      pos.push(s * pt.r, pt.y, c * pt.r);
      const ao = pt.ao ?? 1.0;
      const warm = pt.warm ?? 1.0;
      col.push(ao * warm, ao * (0.985 + (warm - 1) * 0.6), ao * (0.965 + (warm - 1) * 0.25));
      uv.push(pt.u ?? fu, pt.v ?? fv);
    }
  }

  for (let iu = 0; iu < uSteps; iu++) {
    for (let iv = 0; iv < vSteps; iv++) {
      const a = iu * stride + iv;
      const b = (iu + 1) * stride + iv;
      const c0 = iu * stride + (iv + 1);
      const d = (iu + 1) * stride + (iv + 1);
      if (flipWinding) {
        idx.push(a, c0, b, b, c0, d);
      } else {
        idx.push(a, b, c0, b, d, c0);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ---------- CEILING COMPONENT 1: HeritageCeilingCornice ----------
export class HeritageCeilingCornice {
  static create(THREE, opts = {}) {
    const {
      centerR = 27.0,
      halfSpan = 4.6,
      wallH = 5.4,
      coveTopY = 6.50,
      vaultEdgeY = 6.62,
      thetaMin = -0.95,
      thetaMax = 0.98,
      arcSegs = 96,
      materials
    } = opts;

    const group = new THREE.Group();
    group.name = "HeritageCeilingCornice";

    const innerWallR = centerR - halfSpan + 0.02;
    const outerWallR = centerR + halfSpan - 0.06;
    const innerCoveBaseR = centerR - 4.18;
    const outerCoveBaseR = centerR + 4.18;
    const innerCoveTopR = centerR - 3.06;
    const outerCoveTopR = centerR + 3.06;
    const innerVaultEdgeR = centerR - 2.72;
    const outerVaultEdgeR = centerR + 2.72;

    // 1. Lower stepped perimeter cornice & projecting indirect-cove lip (seated cleanly atop cTop across straight wall chords)
    const lowerStoneSegs = [
      // Inner cornice fascia & cyma steps
      { r0: innerWallR - 0.28, y0: wallH + 0.07, ao0: 0.93, r1: innerWallR + 0.20, y1: wallH + 0.11, ao1: 0.97 },
      { r0: innerWallR + 0.20, y0: wallH + 0.11, ao0: 0.97, r1: innerWallR + 0.28, y1: wallH + 0.16, ao1: 0.99 },
      { r0: innerWallR + 0.28, y0: wallH + 0.16, ao0: 0.99, r1: innerCoveBaseR + 0.04, y1: wallH + 0.24, ao1: 1.0 },
      { r0: innerCoveBaseR + 0.04, y0: wallH + 0.24, ao0: 1.0, r1: innerCoveBaseR + 0.04, y1: wallH + 0.34, ao1: 0.98 },
      { r0: innerCoveBaseR + 0.04, y0: wallH + 0.34, ao0: 0.98, r1: innerCoveBaseR - 0.11, y1: wallH + 0.30, ao1: 0.96 },

      // Outer cornice fascia & cyma steps (mirrored trace continuing inward -> outward)
      { r0: outerCoveBaseR + 0.11, y0: wallH + 0.30, ao0: 0.96, r1: outerCoveBaseR - 0.04, y1: wallH + 0.34, ao1: 0.98 },
      { r0: outerCoveBaseR - 0.04, y0: wallH + 0.34, ao0: 0.98, r1: outerCoveBaseR - 0.04, y1: wallH + 0.24, ao1: 1.0 },
      { r0: outerCoveBaseR - 0.04, y0: wallH + 0.24, ao0: 1.0, r1: outerWallR - 0.28, y1: wallH + 0.16, ao1: 0.99 },
      { r0: outerWallR - 0.28, y0: wallH + 0.16, ao0: 0.99, r1: outerWallR - 0.20, y1: wallH + 0.11, ao1: 0.97 },
      { r0: outerWallR - 0.20, y0: wallH + 0.11, ao0: 0.97, r1: outerWallR + 0.28, y1: wallH + 0.07, ao1: 0.93 }
    ];
    const lowerCornice = new THREE.Mesh(
      createCurvedProfileSweepGeometry(THREE, lowerStoneSegs, thetaMin, thetaMax, arcSegs, 10),
      materials.mouldingStoneMat
    );
    lowerCornice.castShadow = true;
    lowerCornice.receiveShadow = true;
    group.add(lowerCornice);

    // 2. Concealed indirect warm cove light channel nested behind cornice overhang
    const glowSegs = [
      { r0: innerCoveBaseR - 0.10, y0: wallH + 0.30, r1: innerCoveBaseR - 0.02, y1: wallH + 0.32 },
      { r0: outerCoveBaseR + 0.02, y0: wallH + 0.32, r1: outerCoveBaseR + 0.10, y1: wallH + 0.30 }
    ];
    group.add(new THREE.Mesh(
      createCurvedProfileSweepGeometry(THREE, glowSegs, thetaMin, thetaMax, 72, 1),
      materials.coveGlowMat
    ));

    // 3. Upper perimeter surround cornice & stepped frame bridging cove top to central vault
    const upperStoneSegs = [
      { r0: innerCoveTopR, y0: coveTopY, ao0: 0.90, r1: innerCoveTopR + 0.02, y1: coveTopY + 0.06, ao1: 0.94 },
      { r0: innerCoveTopR + 0.02, y0: coveTopY + 0.06, ao0: 0.94, r1: innerVaultEdgeR - 0.14, y1: coveTopY + 0.06, ao1: 0.97 },
      { r0: innerVaultEdgeR - 0.14, y0: coveTopY + 0.06, ao0: 0.97, r1: innerVaultEdgeR - 0.11, y1: coveTopY + 0.12, ao1: 0.99 },
      { r0: innerVaultEdgeR - 0.05, y0: coveTopY + 0.12, ao0: 0.95, r1: innerVaultEdgeR, y1: vaultEdgeY, ao1: 1.0 },

      { r0: outerVaultEdgeR, y0: vaultEdgeY, ao0: 1.0, r1: outerVaultEdgeR + 0.05, y1: coveTopY + 0.12, ao1: 0.95 },
      { r0: outerVaultEdgeR + 0.11, y0: coveTopY + 0.12, ao0: 0.99, r1: outerVaultEdgeR + 0.14, y1: coveTopY + 0.06, ao1: 0.97 },
      { r0: outerVaultEdgeR + 0.14, y0: coveTopY + 0.06, ao0: 0.97, r1: outerCoveTopR - 0.02, y1: coveTopY + 0.06, ao1: 0.94 },
      { r0: outerCoveTopR - 0.02, y0: coveTopY + 0.06, ao0: 0.94, r1: outerCoveTopR, y1: coveTopY, ao1: 0.90 }
    ];
    const upperCornice = new THREE.Mesh(
      createCurvedProfileSweepGeometry(THREE, upperStoneSegs, thetaMin, thetaMax, arcSegs, 10),
      materials.mouldingStoneMat
    );
    upperCornice.castShadow = true;
    upperCornice.receiveShadow = true;
    group.add(upperCornice);

    // 4. Crisp recessed shadow quirk grooves along upper perimeter cornice
    const quirkSegs = [
      { r0: innerVaultEdgeR - 0.11, y0: coveTopY + 0.12, ao0: 0.85, r1: innerVaultEdgeR - 0.08, y1: coveTopY + 0.16, ao1: 0.72 },
      { r0: innerVaultEdgeR - 0.08, y0: coveTopY + 0.16, ao0: 0.72, r1: innerVaultEdgeR - 0.05, y1: coveTopY + 0.12, ao1: 0.85 },
      { r0: outerVaultEdgeR + 0.05, y0: coveTopY + 0.12, ao0: 0.85, r1: outerVaultEdgeR + 0.08, y1: coveTopY + 0.16, ao1: 0.72 },
      { r0: outerVaultEdgeR + 0.08, y0: coveTopY + 0.16, ao0: 0.72, r1: outerVaultEdgeR + 0.11, y1: coveTopY + 0.12, ao1: 0.85 }
    ];
    const quirkMesh = new THREE.Mesh(
      createCurvedProfileSweepGeometry(THREE, quirkSegs, thetaMin, thetaMax, arcSegs, 1),
      materials.shadowGrooveMat
    );
    quirkMesh.receiveShadow = true;
    group.add(quirkMesh);

    return group;
  }
}

// ---------- CEILING COMPONENT 2: CeilingCofferBay ----------
export class CeilingCofferBay {
  static createSharedPack(THREE, opts = {}) {
    const {
      centerR = 27.0,
      wallH = 5.4,
      coveTopY = 6.50,
      vaultEdgeY = 6.62,
      vaultRise = 0.28,
      bayThetaSpan = 0.193,
      cofferDepth = 0.145
    } = opts;

    const halfTh = bayThetaSpan * 0.5;
    const vaultHalfW = 2.72;
    const vaultHeightAt = (d) => vaultEdgeY + vaultRise * Math.max(0, 1 - (d / vaultHalfW) * (d / vaultHalfW));

    // Coffer concentric elevation profile across normalized (u in [-1, 1], v in [-1, 1]) over bay central field
    const innerU = 0.72;
    const innerV = 0.72;
    const evalCofferPoint = (fu, fv) => {
      const u = (fu - 0.5) * 2;
      const v = (fv - 0.5) * 2;
      const d = v * vaultHalfW;
      const th = u * halfTh;
      const baseV = vaultHeightAt(d);

      // Chamfered corner-notched square norm for subtle Indian palace coffer silhouette
      const nu = Math.abs(u) / innerU;
      const nv = Math.abs(v) / innerV;
      const notch = Math.max(nu, nv, (nu + nv) * 0.62);

      let dy = 0;
      let ao = 0.99;
      let warm = 1.0;

      if (notch > 0.96) {
        // Outer vault frame field (~clean perimeter surround)
        dy = 0;
        ao = notch > 1.24 ? 0.95 : 1.0;
      } else if (notch > 0.90) {
        // Stepped downward framing lip around coffer perimeter
        const t = (0.96 - notch) / 0.06;
        dy = -0.028 * Math.sin(t * Math.PI * 0.5);
        ao = 0.92 + 0.06 * (1 - t);
      } else if (notch > 0.86) {
        // First deep recessed bevel riser into ceiling well
        const t = (0.90 - notch) / 0.04;
        dy = -0.028 + t * (cofferDepth * 0.58 + 0.028);
        ao = 0.78 + t * 0.08;
      } else if (notch > 0.78) {
        // Stepped intermediate stone ledge + shadow groove + inner notch bevel
        const t = (0.86 - notch) / 0.08;
        dy = cofferDepth * 0.58 + (t > 0.45 ? ((t - 0.45) / 0.55) * (cofferDepth * 0.42) : 0);
        ao = t < 0.45 ? 0.88 : 0.79 + (t - 0.45) * 0.16;
      } else {
        // Clean tranquil central recessed coffer field (bright center with gentle contact shadow at perimeter)
        dy = cofferDepth;
        const centerDist = notch / 0.78;
        ao = 1.02 - 0.10 * (centerDist * centerDist);
        warm = 1.015;
      }

      return { theta: th, r: centerR + d, y: baseV + dy, ao, warm, u: fu, v: fv };
    };

    // High-resolution coffer grid (44 x 36) cleanly resolves stepped notches & deep bevel edges along curve
    const centralVaultGeo = createCurvedGridGeometry(THREE, 44, 36, evalCofferPoint, false);

    // Build curved side cove plaster panels with shallow subtle frame depth & upward cove glow gradient
    const makeCoveGeo = (isInner) => {
      const rStart = isInner ? centerR - 4.16 : centerR + 3.06;
      const rEnd = isInner ? centerR - 3.06 : centerR + 4.16;
      const yStart = isInner ? wallH + 0.30 : coveTopY;
      const yEnd = isInner ? coveTopY : wallH + 0.30;

      return createCurvedGridGeometry(THREE, 24, 14, (fu, fv) => {
        const u = (fu - 0.5) * 2;
        const tCurve = isInner ? fv : 1 - fv;
        const th = u * halfTh;
        const r = rStart + fv * (rEnd - rStart);
        // Elliptical quarter-vault curve
        const curveY = wallH + 0.30 + (coveTopY - (wallH + 0.30)) * Math.sin(tCurve * Math.PI * 0.5);

        // Restrained shallow recessed trapezoidal cove frame inside each bay
        const nu = Math.abs(u);
        const nv = Math.abs(tCurve - 0.52) / 0.34;
        const inPanel = nu < 0.74 && nv < 1.0;
        const panelR = inPanel ? Math.min(1, Math.max(nu / 0.74, nv)) : 1;
        const offset = inPanel ? (1 - Math.pow(panelR, 6)) * 0.036 : 0;

        // Warm indirect gradient bright near lower cove shelf, tapering softly upward
        const glowGrad = 1.04 - 0.14 * tCurve;
        const panelAo = inPanel && panelR > 0.88 ? 0.89 : 1.0;

        return {
          theta: th,
          r: r + (isInner ? -offset : offset),
          y: curveY + offset * 0.45,
          ao: glowGrad * panelAo,
          warm: 1.06 - 0.05 * tCurve,
          u: fu,
          v: fv
        };
      }, false);
    };

    const innerCoveGeo = makeCoveGeo(true);
    const outerCoveGeo = makeCoveGeo(false);

    // Build stepped transverse arch rib beam shared across seams (centered at th = 0)
    const ribHalfThWide = 0.0068;
    const ribHalfThStep = 0.0044;
    const evalRibCross = (r, y, thHalf, ao) => [
      { theta: -thHalf, r, y, ao },
      { theta: thHalf, r, y, ao }
    ];
    // Transverse rib curved soffit + vertical cheeks sweeping full width innerWall -> outerWall
    const ribSamples = [];
    const spanSteps = 26;
    for (let i = 0; i <= spanSteps; i++) {
      const s = i / spanSteps;
      let r, y;
      if (s < 0.22) {
        const t = s / 0.22;
        r = (centerR - 4.46) + t * (4.46 - 3.06);
        y = wallH + 0.02 + (coveTopY - (wallH + 0.02)) * Math.sin(t * Math.PI * 0.5);
      } else if (s <= 0.78) {
        const t = (s - 0.22) / 0.56;
        const d = -vaultHalfW + t * (vaultHalfW * 2);
        r = centerR + d;
        y = vaultHeightAt(d) - 0.02;
      } else {
        const t = (s - 0.78) / 0.22;
        r = (centerR + 3.06) + t * (4.46 - 3.06);
        y = wallH + 0.02 + (coveTopY - (wallH + 0.02)) * Math.cos(t * Math.PI * 0.5);
      }
      ribSamples.push({ r, y });
    }

    const buildRibLayer = (halfThAngle, dropY, aoTop, aoBot) =>
      createCurvedGridGeometry(THREE, 3, spanSteps, (fu, fv) => {
        const idxSample = Math.round(fv * spanSteps);
        const { r, y } = ribSamples[idxSample];
        const profile = [
          { th: -halfThAngle * 1.15, dy: 0.04, ao: aoTop },
          { th: -halfThAngle, dy: -dropY, ao: aoBot },
          { th: halfThAngle, dy: -dropY, ao: aoBot },
          { th: halfThAngle * 1.15, dy: 0.04, ao: aoTop }
        ][Math.round(fu * 3)];
        return { theta: profile.th, r, y: y + profile.dy, ao: profile.ao };
      }, false);

    const ribUpperGeo = buildRibLayer(ribHalfThWide, 0.095, 0.88, 0.96);
    const ribLowerGeo = buildRibLayer(ribHalfThStep, 0.145, 0.94, 1.0);

    // Subtle notched inner coffer moulding collar strip + shadow ring
    const evalInnerCollar = (fu, fv) => evalCofferPoint(
      0.5 + (fu - 0.5) * 0.72,
      0.5 + (fv - 0.5) * 0.72
    );

    return {
      centralVaultGeo,
      innerCoveGeo,
      outerCoveGeo,
      ribUpperGeo,
      ribLowerGeo,
      cofferApexY: vaultEdgeY + vaultRise + cofferDepth,
      centerR,
      vaultHalfW,
      wallH,
      coveTopY,
      vaultEdgeY,
      vaultRise
    };
  }

  static create(THREE, opts = {}) {
    const {
      bayThetaCenter = 0,
      pack,
      materials
    } = opts;

    const group = new THREE.Group();
    group.name = "CeilingCofferBay";
    group.rotation.y = bayThetaCenter;

    const centralMesh = new THREE.Mesh(pack.centralVaultGeo, materials.cofferFieldMat);
    centralMesh.castShadow = true;
    centralMesh.receiveShadow = true;
    group.add(centralMesh);

    const innerCove = new THREE.Mesh(pack.innerCoveGeo, materials.plasterMat);
    innerCove.receiveShadow = true;
    group.add(innerCove);

    const outerCove = new THREE.Mesh(pack.outerCoveGeo, materials.plasterMat);
    outerCove.receiveShadow = true;
    group.add(outerCove);

    return group;
  }
}

// ---------- CEILING COMPONENT 3: CeilingTransverseRib ----------
export class CeilingTransverseRib {
  static create(THREE, opts = {}) {
    const {
      seamTheta = 0,
      pack,
      materials
    } = opts;

    const group = new THREE.Group();
    group.name = "CeilingTransverseRib";
    group.rotation.y = seamTheta;

    const upper = new THREE.Mesh(pack.ribUpperGeo, materials.mouldingStoneMat);
    upper.castShadow = true;
    upper.receiveShadow = true;
    group.add(upper);

    const lower = new THREE.Mesh(pack.ribLowerGeo, materials.mouldingStoneMat);
    lower.castShadow = true;
    lower.receiveShadow = true;
    group.add(lower);

    return group;
  }
}

// ---------- CEILING COMPONENT 4: CeilingOrnamentBatch (Instanced) ----------
export class CeilingOrnamentBatch {
  constructor(THREE) {
    this.THREE = THREE;
    this.lotusPetals = [];
    this.lotusRings = [];
    this.lotusBosses = [];
    this.dentils = [];
    this._dummy = new THREE.Object3D();
    this._up = new THREE.Vector3(0, 1, 0);
  }

  _downwardMatrix(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    // Base orientation points +Z downward (rotation.x = +Math.PI/2) so carved reliefs hang cleanly downward from ceiling
    const d = this._dummy;
    d.position.set(x, y, z);
    d.rotation.set(Math.PI / 2 + rx, ry, rz);
    d.scale.set(sx, sy, sz);
    d.updateMatrix();
    return d.matrix.clone();
  }

  addLotusMedallion(x, y, z, theta, radius = 0.52, depth = 0.022, petalCount = 12) {
    const THREE = this.THREE;
    const base = new THREE.Matrix4().makeTranslation(x, y, z)
      .multiply(new THREE.Matrix4().makeRotationY(theta))
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));

    for (let i = 0; i < petalCount; i++) {
      this._dummy.position.set(0, 0, 0);
      this._dummy.rotation.set(0, 0, (i / petalCount) * Math.PI * 2);
      this._dummy.scale.set(radius, radius, depth);
      this._dummy.updateMatrix();
      this.lotusPetals.push(new THREE.Matrix4().multiplyMatrices(base, this._dummy.matrix));
    }

    this._dummy.position.set(0, 0, depth * 0.25);
    this._dummy.rotation.set(0, 0, 0);
    this._dummy.scale.set(radius * 0.42, radius * 0.42, depth * 0.55);
    this._dummy.updateMatrix();
    this.lotusRings.push(new THREE.Matrix4().multiplyMatrices(base, this._dummy.matrix));

    this._dummy.position.set(0, 0, depth * 0.9);
    this._dummy.rotation.set(0, 0, 0);
    this._dummy.scale.set(radius * 0.16, radius * 0.16, depth * 0.85);
    this._dummy.updateMatrix();
    this.lotusBosses.push(new THREE.Matrix4().multiplyMatrices(base, this._dummy.matrix));
  }

  addDentilBracket(x, y, z, theta, scaleW = 0.08, scaleH = 0.075, scaleD = 0.14) {
    const THREE = this.THREE;
    const m = new THREE.Matrix4().makeTranslation(x, y, z)
      .multiply(new THREE.Matrix4().makeRotationY(theta))
      .multiply(new THREE.Matrix4().makeScale(scaleW, scaleH, scaleD));
    this.dentils.push(m);
  }

  buildGroup(materials) {
    const THREE = this.THREE;
    const group = new THREE.Group();
    group.name = "CeilingInstancedOrnaments";

    const addInst = (matrices, geo, mat, cast = false) => {
      if (!matrices.length) return;
      const im = new THREE.InstancedMesh(geo, mat, matrices.length);
      matrices.forEach((m, i) => im.setMatrixAt(i, m));
      im.instanceMatrix.needsUpdate = true;
      im.castShadow = cast;
      im.receiveShadow = true;
      group.add(im);
    };

    const petalGeo = createPetalGeometry(THREE, 1.0, 1.0);
    const ringGeo = new THREE.TorusGeometry(1, 0.14, 7, 24);
    const bossGeo = new THREE.SphereGeometry(1, 10, 8);

    addInst(this.lotusPetals, petalGeo, materials.carvedReliefMat, false);
    addInst(this.lotusRings, ringGeo, materials.carvedReliefMat, false);
    addInst(this.lotusBosses, bossGeo, materials.carvedReliefMat, false);

    // Bake repeating dentil brackets into 1 static non-instanced BufferGeometry mesh for guaranteed PBR lighting
    if (this.dentils.length) {
      const baseGeo = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
      const bPos = baseGeo.attributes.position.array;
      const bNorm = baseGeo.attributes.normal.array;
      const vCount = bPos.length / 3;
      const totalV = vCount * this.dentils.length;
      const outPos = new Float32Array(totalV * 3);
      const outNorm = new Float32Array(totalV * 3);
      const pTmp = new THREE.Vector3();
      const nTmp = new THREE.Vector3();
      const nMat = new THREE.Matrix3();

      this.dentils.forEach((m, idx) => {
        nMat.getNormalMatrix(m);
        const offset = idx * vCount * 3;
        for (let k = 0; k < vCount; k++) {
          const i3 = k * 3;
          pTmp.set(bPos[i3], bPos[i3 + 1], bPos[i3 + 2]).applyMatrix4(m);
          nTmp.set(bNorm[i3], bNorm[i3 + 1], bNorm[i3 + 2]).applyMatrix3(nMat).normalize();
          outPos[offset + i3] = pTmp.x;
          outPos[offset + i3 + 1] = pTmp.y;
          outPos[offset + i3 + 2] = pTmp.z;
          outNorm[offset + i3] = nTmp.x;
          outNorm[offset + i3 + 1] = nTmp.y;
          outNorm[offset + i3 + 2] = nTmp.z;
        }
      });

      const merged = new THREE.BufferGeometry();
      merged.setAttribute("position", new THREE.BufferAttribute(outPos, 3));
      merged.setAttribute("normal", new THREE.BufferAttribute(outNorm, 3));
      const dentilMesh = new THREE.Mesh(merged, materials.dentilStoneMat);
      dentilMesh.receiveShadow = true;
      group.add(dentilMesh);
    }

    return group;
  }
}

// ---------- CEILING COMPONENT 5: HeritagePalaceCeiling (Composite Orchestrator) ----------
export class HeritagePalaceCeiling {
  static create(THREE, opts = {}) {
    const {
      centerR = 27.0,
      halfSpan = 4.6,
      wallH = 5.4,
      coveTopY = 6.50,
      vaultEdgeY = 6.62,
      vaultRise = 0.28,
      cofferDepth = 0.145,
      thetaMin = -0.95,
      thetaMax = 0.98,
      bays = 10,
      sharedWallMats = null
    } = opts;

    const group = new THREE.Group();
    group.name = "HeritagePalaceCeiling";

    const materials = createCeilingMaterialSet(THREE, sharedWallMats);
    const thetaSpan = thetaMax - thetaMin;
    const bayThetaSpan = thetaSpan / bays;

    const pack = CeilingCofferBay.createSharedPack(THREE, {
      centerR,
      wallH,
      coveTopY,
      vaultEdgeY,
      vaultRise,
      bayThetaSpan,
      cofferDepth
    });

    // 1. Continuous curved layered perimeter cornices & indirect cove pockets
    group.add(HeritageCeilingCornice.create(THREE, {
      centerR,
      halfSpan,
      wallH,
      coveTopY,
      vaultEdgeY,
      thetaMin,
      thetaMax,
      arcSegs: 96,
      materials
    }));

    // 2. Repeating 3D recessed coffered vault bays + stepped transverse beams + instanced relief medallions/dentils
    const ornaments = new CeilingOrnamentBatch(THREE);

    for (let b = 0; b < bays; b++) {
      const bayTh = thetaMin + (b + 0.5) * bayThetaSpan;
      group.add(CeilingCofferBay.create(THREE, {
        bayThetaCenter: bayTh,
        pack,
        materials
      }));

      // Central restrained carved lotus medallion inside the deep recessed coffer
      ornaments.addLotusMedallion(
        Math.sin(bayTh) * centerR,
        pack.cofferApexY - 0.008,
        Math.cos(bayTh) * centerR,
        bayTh,
        0.54,
        0.022,
        12
      );

      // Four understated carved corner florets sitting cleanly inside the flat chamfered inner corners
      for (const sTh of [-1, 1]) {
        for (const sR of [-1, 1]) {
          const fTh = bayTh + sTh * bayThetaSpan * 0.205;
          const fR = centerR + sR * 1.10;
          const dNorm = (sR * 1.10) / pack.vaultHalfW;
          const fY = vaultEdgeY + vaultRise * (1 - dNorm * dNorm) + cofferDepth - 0.006;
          ornaments.addLotusMedallion(
            Math.sin(fTh) * fR,
            fY,
            Math.cos(fTh) * fR,
            fTh,
            0.115,
            0.014,
            8
          );
        }
      }

      // Repeating carved limestone modillion/dentil brackets tucked cleanly beneath cornice lip
      const dentilsPerBay = 6;
      for (let d = 0; d < dentilsPerBay; d++) {
        const dTh = thetaMin + (b + (d + 0.5) / dentilsPerBay) * bayThetaSpan;
        for (const dRad of [centerR - 4.21, centerR + 4.21]) {
          ornaments.addDentilBracket(
            Math.sin(dTh) * dRad,
            wallH + 0.195,
            Math.cos(dTh) * dRad,
            dTh,
            0.066,
            0.054,
            0.092
          );
        }
      }
    }

    // 3. Stepped transverse vault ribs aligned cleanly over bay pilasters + keystone rosettes
    for (let k = 0; k < bays; k++) {
      let seamTh = thetaMin + (k / bays) * thetaSpan;
      if (k === 0) seamTh += 0.008;
      group.add(CeilingTransverseRib.create(THREE, {
        seamTheta: seamTh,
        pack,
        materials
      }));

      ornaments.addLotusMedallion(
        Math.sin(seamTh) * centerR,
        vaultEdgeY + vaultRise - 0.165,
        Math.cos(seamTh) * centerR,
        seamTh,
        0.135,
        0.016,
        8
      );
    }

    group.add(ornaments.buildGroup(materials));

    return { group, materials, pack };
  }

  static createSanctuaryCofferedCeiling(THREE, opts = {}) {
    const { width = 6.8, depth = 7.2, ceilingY = 6.50, materials } = opts;
    const g = new THREE.Group();
    g.name = "SanctuaryCofferedCeiling";

    const outerFrame = new THREE.Mesh(
      createRectFrameGeometry(THREE, width, depth, 0.72, 0.16, 0.018),
      materials.dentilStoneMat
    );
    outerFrame.rotation.x = Math.PI / 2;
    outerFrame.position.set(0, ceilingY + 0.12, depth / 2);
    g.add(outerFrame);

    const innerWell = new THREE.Mesh(
      new THREE.PlaneGeometry(width - 1.1, depth - 1.1),
      materials.carvedReliefMat
    );
    innerWell.rotation.x = Math.PI / 2;
    innerWell.position.set(0, ceilingY + 0.14, depth / 2);
    g.add(innerWell);

    return g;
  }
}
