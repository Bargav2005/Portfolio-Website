/**
 * Roomturn-inspired interactive 3D photography portfolio & print studio.
 * Static data is isolated at the top so a separate backend API can replace it later.
 */

const STUDIO_CONFIG = {
  brand: "Jayathra Photography",
  subtitle: "Fine Art & Editorial Photography",
  email: "studio@jayathraphotography.com",
  location: "Zurich · Reykjavik · Tokyo",
  apiBaseUrl: null // Optional separate backend API URL
};

const COLLECTIONS = [
  {
    id: "open-air",
    name: "Open Air",
    description: "High-altitude silence, volcanic shorelines, and glacial rivers.",
    cover: "images/hero-landscape.jpg"
  },
  {
    id: "after-hours",
    name: "After Hours",
    description: "Rain-slicked city lanes, transit motion, and late desert light.",
    cover: "images/work-street.jpg"
  },
  {
    id: "form-light",
    name: "Form & Light",
    description: "Brutalist geometry, architectural shadow, and quiet studio studies.",
    cover: "images/work-architecture.jpg"
  }
];

const WORKS = [
  {
    id: "silent-ridge",
    code: "EV-01",
    title: "Silent Ridge at First Light",
    collectionId: "open-air",
    collectionName: "Open Air",
    year: "2026",
    location: "Dolomites, Italy",
    camera: "Hasselblad X2D 100C · 55mm f/2.5",
    settings: "f/8 · 1/125s · ISO 64",
    src: "images/hero-landscape.jpg",
    aspect: "aspect-[16/9]",
    ratio: 1.778,
    description: "First light catching jagged snow-dusted ridges above low valley cloud. Captured at dawn after a three-hour ascent along the eastern massif."
  },
  {
    id: "basalt-stillness",
    code: "EV-02",
    title: "Basalt Stillness",
    collectionId: "open-air",
    collectionName: "Open Air",
    year: "2025",
    location: "Vik, Iceland",
    camera: "Hasselblad X2D 100C · 38mm",
    settings: "f/11 · 30s · ISO 64",
    src: "images/work-coast.jpg",
    aspect: "aspect-[3/2]",
    ratio: 1.5,
    description: "Thirty-second twilight exposure turning Atlantic swells into mist around dark volcanic sea stacks."
  },
  {
    id: "glacial-braids",
    code: "EV-03",
    title: "Glacial Braids",
    collectionId: "open-air",
    collectionName: "Open Air",
    year: "2026",
    location: "Skaftafell, Iceland",
    camera: "Phase One IQ4 · 90mm HR",
    settings: "f/7.1 · 1/640s · ISO 100",
    src: "images/work-glacier.jpg",
    aspect: "aspect-[3/2]",
    ratio: 1.5,
    description: "Aerial study of mineral-rich turquoise meltwater weaving across black volcanic sand flats."
  },
  {
    id: "rain-in-yanaka",
    code: "EV-04",
    title: "Rain in Yanaka",
    collectionId: "after-hours",
    collectionName: "After Hours",
    year: "2025",
    location: "Tokyo, Japan",
    camera: "Leica M11 · 50mm Summilux",
    settings: "f/2 · 1/160s · ISO 1600",
    src: "images/work-street.jpg",
    aspect: "aspect-[3/2]",
    ratio: 1.5,
    description: "Warm paper-lantern reflections cutting across wet cobblestones in an old Tokyo lane after midnight rain."
  },
  {
    id: "red-line-dusk",
    code: "EV-05",
    title: "Red Line Dusk",
    collectionId: "after-hours",
    collectionName: "After Hours",
    year: "2025",
    location: "Chicago, USA",
    camera: "Leica M11 · 35mm Summicron",
    settings: "f/5.6 · 1/15s · ISO 400",
    src: "images/work-subway.jpg",
    aspect: "aspect-[3/2]",
    ratio: 1.5,
    description: "Elevated transit steel held crisp against a streaking crimson commuter car during blue hour."
  },
  {
    id: "ochre-solitude",
    code: "EV-06",
    title: "Ochre Solitude",
    collectionId: "after-hours",
    collectionName: "After Hours",
    year: "2025",
    location: "Wadi Rum, Jordan",
    camera: "Leica M11 · 50mm APO",
    settings: "f/2.8 · 1/1000s · ISO 100",
    src: "images/work-portrait.jpg",
    aspect: "aspect-[3/4]",
    ratio: 0.75,
    description: "Late-afternoon desert bounce light sculpting wool and weathered sandstone cliffs."
  },
  {
    id: "monolith-arc",
    code: "EV-07",
    title: "Monolith Arc",
    collectionId: "form-light",
    collectionName: "Form & Light",
    year: "2026",
    location: "Basel, Switzerland",
    camera: "Leica SL3 · 35mm APO",
    settings: "f/5.6 · 1/500s · ISO 100",
    src: "images/work-architecture.jpg",
    aspect: "aspect-[4/3]",
    ratio: 1.333,
    description: "Sweeping cast-concrete volumes sliced by low winter sunlight against a dusk sky."
  },
  {
    id: "spiral-at-noon",
    code: "EV-08",
    title: "Spiral at Noon",
    collectionId: "form-light",
    collectionName: "Form & Light",
    year: "2026",
    location: "Zurich, Switzerland",
    camera: "Hasselblad X2D 100C · 38mm",
    settings: "f/8 · 1/250s · ISO 64",
    src: "images/work-stairs.jpg",
    aspect: "aspect-[4/3]",
    ratio: 1.333,
    description: "Spiral concrete stair geometry reduced to crisp diagonal light and deep tonal shadow."
  },
  {
    id: "window-study-iv",
    code: "EV-09",
    title: "Window Study IV",
    collectionId: "form-light",
    collectionName: "Form & Light",
    year: "2024",
    location: "Zurich, Switzerland",
    camera: "Leica M6 · 35mm Summicron",
    settings: "f/2 · 1/250s · Kodak Portra 400",
    src: "images/about-portrait.jpg",
    aspect: "aspect-[3/4]",
    ratio: 0.75,
    description: "Unstaged north-window studio portrait captured on 35mm film between assignments."
  }
];

const AWARDS = [
  { year: "2026", title: "Sony World Photography Awards — Shortlist", category: "Landscape & Environment", work: "Silent Ridge at First Light", location: "Somerset House, London" },
  { year: "2025", title: "Leica Oskar Barnack Award — Finalist", category: "Documentary Series", work: "Rain in Yanaka", location: "Wetzlar, Germany" },
  { year: "2025", title: "International Photography Awards (IPA) — Gold", category: "Fine Art Architecture", work: "Monolith Arc", location: "New York, USA" },
  { year: "2024", title: "Nordic Light Festival — Emerging Talent", category: "Coastal Monograph", work: "Basalt Stillness", location: "Kristiansund, Norway" },
  { year: "2024", title: "Foam Talent — Exhibition Selection", category: "Editorial Portraiture", work: "Ochre Solitude", location: "Amsterdam, Netherlands" },
  { year: "2023", title: "Hasselblad Masters — Top 10 Nominee", category: "Art & Landscape", work: "Glacial Braids", location: "Gothenburg, Sweden" }
];

const EXHIBITIONS = [
  { year: "2026", title: "Silence in Stone", venue: "Kunsthalle Zürich (Group)", city: "Zurich" },
  { year: "2025", title: "After the Rain", venue: "21_21 Design Sight (Solo)", city: "Tokyo" },
  { year: "2024", title: "North Atlantic Horizons", venue: "Reykjavik Museum of Photography", city: "Reykjavik" },
  { year: "2023", title: "Forms of Light", venue: "Aperture Gallery (Juried)", city: "New York" }
];

// Global state
const state = {
  activeWorkIndex: 0,
  focusedWorkIndex: -1,
  worksFilter: "all",
  worksSearch: ""
};

let galleryController = null;

function navigateWithTransition(hash) {
  const curtain = document.getElementById("transition-curtain");
  if (!curtain) {
    window.location.hash = hash;
    return;
  }
  curtain.classList.remove("opacity-0");
  curtain.classList.add("opacity-100");
  setTimeout(() => {
    window.location.hash = hash;
    requestAnimationFrame(() => {
      curtain.classList.remove("opacity-100");
      curtain.classList.add("opacity-0");
    });
  }, 220);
}

function renderCollectionMenu() {
  const menu = document.getElementById("collection-menu");
  if (!menu) return;
  menu.innerHTML = COLLECTIONS.map((col) => {
    const count = WORKS.filter((w) => w.collectionId === col.id).length;
    return `
      <a href="#gallery/${col.id}" data-collection-jump="${col.id}"
        class="group flex sm:flex-col items-center sm:items-stretch gap-3 p-2 rounded-xl hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-all">
        <div class="w-16 sm:w-full aspect-[16/10] rounded-lg overflow-hidden bg-neutral-900 shrink-0">
          <img src="${col.cover}" alt="${col.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div class="sm:px-1 sm:pb-1">
          <strong class="block text-sm font-medium text-white">${col.name}</strong>
          <span class="block font-mono text-[11px] text-neutral-400 mt-0.5">${count} works</span>
        </div>
      </a>`;
  }).join("");
}

function setupNavigationChrome() {
  renderCollectionMenu();

  const colTrigger = document.getElementById("collections-trigger");
  const mobileColBtn = document.getElementById("mobile-collections-btn");
  const colMenu = document.getElementById("collection-menu");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");

  function toggleCollections(force) {
    const show = typeof force === "boolean" ? force : colMenu.classList.contains("hidden");
    colMenu.classList.toggle("hidden", !show);
    colTrigger?.setAttribute("aria-expanded", String(show));
  }

  colTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleCollections();
  });

  mobileColBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    mobileNav?.classList.add("hidden");
    toggleCollections();
  });

  mobileMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleCollections(false);
    const hidden = mobileNav.classList.toggle("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", String(!hidden));
  });

  document.addEventListener("click", (e) => {
    if (colMenu && !colMenu.contains(e.target) && e.target !== colTrigger) {
      toggleCollections(false);
    }
    if (mobileNav && !mobileNav.contains(e.target) && e.target !== mobileMenuBtn) {
      mobileNav.classList.add("hidden");
    }
  });

  colMenu?.addEventListener("click", () => toggleCollections(false));
  mobileNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileNav.classList.add("hidden"));
  });

  // Full lightbox close
  const fullLb = document.getElementById("full-lightbox");
  document.getElementById("close-full-lb")?.addEventListener("click", () => {
    fullLb?.classList.add("hidden");
    fullLb?.classList.remove("flex");
  });
  fullLb?.addEventListener("click", (e) => {
    if (e.target === fullLb) {
      fullLb.classList.add("hidden");
      fullLb.classList.remove("flex");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fullLb && !fullLb.classList.contains("hidden")) {
      fullLb.classList.add("hidden");
      fullLb.classList.remove("flex");
    }
  });
}

function updateActiveNav(routeName) {
  document.querySelectorAll(".nav-pill[data-nav]").forEach((el) => {
    const active = el.dataset.nav === routeName;
    el.classList.toggle("bg-[#53161D]", active);
    el.classList.toggle("text-[#FFFBF0]", active);
    el.classList.toggle("text-[#F8F1E7]/75", !active);
    const existingBar = el.querySelector(".nav-active-bar");
    if (active && !existingBar) {
      const bar = document.createElement("span");
      bar.className = "nav-active-bar absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-[2px] rounded-full bg-[#FFFBF0]";
      el.appendChild(bar);
    } else if (!active && existingBar) {
      existingBar.remove();
    }
  });
}

// ---------- THREE.JS CURVED HERITAGE PALACE GALLERY ----------
function drawPlasterGrain(ctx, w, h, baseHex, alpha = 0.045) {
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, w, h);
  // Soft fine limestone plaster trowel variation (subtle, never blotchy)
  for (let i = 0; i < 360; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 14 + Math.random() * 42;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    const tone = Math.random() > 0.48 ? "148,128,104" : "255,251,240";
    g.addColorStop(0, `rgba(${tone},${alpha * 0.52})`);
    g.addColorStop(1, `rgba(${tone},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Fine limestone mineral speckles
  for (let i = 0; i < 950; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(120,100,80,0.032)" : "rgba(255,251,240,0.04)";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
}

function drawCuspedArchPath(ctx, cx, bottomY, halfW, height) {
  const springY = bottomY - height * 0.56;
  const apexY = bottomY - height;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, bottomY);
  ctx.lineTo(cx - halfW, springY);
  ctx.quadraticCurveTo(cx - halfW * 0.94, springY - height * 0.11, cx - halfW * 0.72, springY - height * 0.14);
  ctx.quadraticCurveTo(cx - halfW * 0.62, springY - height * 0.24, cx - halfW * 0.38, springY - height * 0.27);
  ctx.quadraticCurveTo(cx - halfW * 0.22, apexY + height * 0.09, cx, apexY);
  ctx.quadraticCurveTo(cx + halfW * 0.22, apexY + height * 0.09, cx + halfW * 0.38, springY - height * 0.27);
  ctx.quadraticCurveTo(cx + halfW * 0.62, springY - height * 0.24, cx + halfW * 0.72, springY - height * 0.14);
  ctx.quadraticCurveTo(cx + halfW * 0.94, springY - height * 0.11, cx + halfW, springY);
  ctx.lineTo(cx + halfW, bottomY);
}

const PALETTE = {
  bordeaux: "#53161D",
  burgundy: "#5B0F18",
  burgundyDark: "#38070D",
  burgundyLight: "#721D27",
  ivory: "#FFFBF0",
  cream: "#F8F1E7",
  black: "#0B0B0B"
};

function drawRosette(ctx, x, y, r, color, centerColor = PALETTE.ivory) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.62, r * 0.3, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
  ctx.restore();
}

function drawFloralSprig(ctx, x, y, scale, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 18);
  ctx.quadraticCurveTo(-2, 0, 0, -22);
  ctx.stroke();
  for (const ang of [-0.65, -0.32, 0, 0.32, 0.65]) {
    ctx.save();
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.ellipse(0, -16, 2.8, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(dir * 7, 3, 6.5, 2.4, dir * -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(dir * 5, -6, 5, 2, dir * -0.45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// PDF Page 3 (top-left): Kolam dot-and-loop geometric motif
function drawKolamMotif(ctx, cx, cy, size, color, lineWidth = 2.1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const step = size * 0.24;
  // 3x3 + corner diamond dots
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      ctx.beginPath();
      ctx.arc(gx * step, gy * step, size * 0.032, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Interlaced continuous Kolam loops (vertical & horizontal petals + diagonal diamond weave)
  for (const rot of [0, Math.PI / 2]) {
    ctx.save();
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.moveTo(0, -step * 1.55);
    ctx.bezierCurveTo(step * 1.25, -step * 1.55, step * 1.25, -step * 0.35, 0, 0);
    ctx.bezierCurveTo(-step * 1.25, step * 0.35, -step * 1.25, step * 1.55, 0, step * 1.55);
    ctx.bezierCurveTo(step * 1.25, step * 1.55, step * 1.25, step * 0.35, 0, 0);
    ctx.bezierCurveTo(-step * 1.25, -step * 0.35, -step * 1.25, -step * 1.55, 0, -step * 1.55);
    ctx.stroke();
    ctx.restore();
  }
  // Outer lotus-diamond Kolam frame
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.48);
  ctx.quadraticCurveTo(size * 0.38, -size * 0.38, size * 0.48, 0);
  ctx.quadraticCurveTo(size * 0.38, size * 0.38, 0, size * 0.48);
  ctx.quadraticCurveTo(-size * 0.38, size * 0.38, -size * 0.48, 0);
  ctx.quadraticCurveTo(-size * 0.38, -size * 0.38, 0, -size * 0.48);
  ctx.stroke();
  ctx.restore();
}

// PDF Page 3 (top-middle): Octagonal rosette & beaded dot-chain border
function drawOctagonalBorder(ctx, x, y, w, h, color, dotColor = PALETTE.black) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 1.3;
  ctx.strokeRect(x + 20, y + 20, w - 40, h - 40);

  const drawOctTile = (tx, ty, r) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4 + Math.PI / 8;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    drawRosette(ctx, 0, 0, r * 0.62, color, PALETTE.ivory);
    ctx.restore();
  };

  for (const rowY of [y + 10, y + h - 10]) {
    for (let px = x + 18; px < x + w - 14; px += 28) {
      drawOctTile(px, rowY, 7);
      if (px + 14 < x + w - 12) {
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(px + 14, rowY, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  for (const colX of [x + 10, x + w - 10]) {
    for (let py = y + 28; py < y + h - 20; py += 28) {
      drawOctTile(colX, py, 6.5);
    }
  }
  ctx.restore();
}

// PDF Page 3 (bottom-middle): Tone-on-tone Burgundy Velvet paisley-boteh damask
function drawPaisleyDamask(ctx, x, y, w, h, lightStroke, shadowFill) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const drawBoteh = (bx, by, sc, flip) => {
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(flip * sc, sc);
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(16, 18, 20, -2, 8, -14);
    ctx.bezierCurveTo(1, -22, -4, -27, -10, -24);
    ctx.bezierCurveTo(-15, -21, -7, -13, -11, -7);
    ctx.bezierCurveTo(-19, 4, -14, 18, 0, 18);
    ctx.closePath();
    ctx.fillStyle = shadowFill;
    ctx.fill();
    ctx.strokeStyle = lightStroke;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Inner paisley seed & filigree curl
    ctx.beginPath();
    ctx.ellipse(-1, 3, 5.5, 9, -0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-1, 4, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = lightStroke;
    ctx.fill();
    ctx.restore();
  };

  let rowIdx = 0;
  for (let py = y + 24; py < y + h + 30; py += 48) {
    const offset = (rowIdx % 2) * 26;
    for (let px = x - 12 + offset; px < x + w + 24; px += 52) {
      drawBoteh(px, py, 0.92, rowIdx % 2 === 0 ? 1 : -1);
      drawRosette(ctx, px + 26, py + 24, 5.5, lightStroke, shadowFill);
    }
    rowIdx++;
  }
  ctx.restore();
}

// PDF Page 3 (center-right): Concentric layered lotus-petal mandala
function drawConcentricMandala(ctx, cx, cy, maxR, strokeColor, fillAccent) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer scalloped & pointed lotus petal rings
  for (let ring = 0; ring < 3; ring++) {
    const rOuter = maxR * (1 - ring * 0.27);
    const rInner = rOuter * 0.56;
    const count = ring === 0 ? 16 : ring === 1 ? 12 : 8;
    for (let k = 0; k < count; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI * 2) / count);
      ctx.beginPath();
      ctx.moveTo(0, -rInner);
      ctx.quadraticCurveTo(rOuter * 0.2, -rOuter * 0.72, 0, -rOuter);
      ctx.quadraticCurveTo(-rOuter * 0.2, -rOuter * 0.72, 0, -rInner);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = ring === 0 ? 1.8 : 1.5;
      ctx.stroke();
      if (ring === 1 && k % 2 === 0) {
        ctx.fillStyle = fillAccent;
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, rInner, 0, Math.PI * 2);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // Central rosette heart
  ctx.beginPath();
  ctx.arc(0, 0, maxR * 0.16, 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
  drawRosette(ctx, 0, 0, maxR * 0.12, PALETTE.ivory, strokeColor);
  ctx.restore();
}

function makeHeritageWallTextures() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 1024;
  bump.height = 1024;
  const bCtx = bump.getContext("2d");

  const rough = document.createElement("canvas");
  rough.width = 1024;
  rough.height = 1024;
  const rCtx = rough.getContext("2d");

  // Base surfaces: Soft Cream plaster, neutral bump height (#84), matte plaster roughness (#dc)
  drawPlasterGrain(ctx, 1024, 1024, PALETTE.cream, 0.08);
  bCtx.fillStyle = "#848484";
  bCtx.fillRect(0, 0, 1024, 1024);
  rCtx.fillStyle = "#dcdcdc";
  rCtx.fillRect(0, 0, 1024, 1024);

  // Architectural pilasters framing tile seams (1024-periodic)
  for (const px of [0, 1000]) {
    ctx.fillStyle = "rgba(83,22,29,0.12)";
    ctx.fillRect(px, 0, 24, 1024);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(px === 0 ? 20 : 1000, 0, 4, 1024);

    bCtx.fillStyle = "#dadada";
    bCtx.fillRect(px, 0, 24, 1024);
    bCtx.fillStyle = "#f2f2f2";
    bCtx.fillRect(px + 4, 0, 16, 1024);
  }

  // Lower Ivory Whisper marble dado wainscoting (y = 772..1024)
  ctx.fillStyle = "#EFE6D8";
  ctx.fillRect(0, 772, 1024, 252);
  rCtx.fillStyle = "#969696";
  rCtx.fillRect(0, 772, 1024, 252);

  // Carved horizontal dado cornice & Deep Black / Bordeaux bevel
  ctx.fillStyle = PALETTE.bordeaux;
  ctx.fillRect(0, 764, 1024, 8);
  ctx.fillStyle = PALETTE.ivory;
  ctx.fillRect(0, 772, 1024, 5);
  ctx.fillStyle = PALETTE.black;
  ctx.fillRect(0, 777, 1024, 2);

  bCtx.fillStyle = "#ececec";
  bCtx.fillRect(0, 764, 1024, 14);

  // Balanced three-panel dado marble wainscoting aligned under flanking bays & central alcove
  for (const [bx, pw] of [[34, 206], [264, 496], [784, 206]]) {
    const py = 796;
    const ph = 204;
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(bx, py, pw, ph);
    drawOctagonalBorder(ctx, bx, py, pw, ph, PALETTE.bordeaux, PALETTE.black);

    bCtx.fillStyle = "#c8c8c8";
    bCtx.fillRect(bx, py, pw, ph);
    bCtx.strokeStyle = "#484848";
    bCtx.lineWidth = 10;
    bCtx.strokeRect(bx + 8, py + 8, pw - 16, ph - 16);
    bCtx.fillStyle = "#a8a8a8";
    bCtx.fillRect(bx + 22, py + 22, pw - 44, ph - 44);
    drawOctagonalBorder(bCtx, bx, py, pw, ph, "#efefef", "#e0e0e0");

    rCtx.fillStyle = "#868686";
    rCtx.fillRect(bx + 20, py + 20, pw - 40, ph - 40);

    if (pw > 300) {
      ctx.strokeStyle = "rgba(83,22,29,0.22)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(bx + pw / 2, py + 24);
      ctx.lineTo(bx + pw / 2, py + ph - 24);
      ctx.stroke();
    }
  }

  // Flanking horizontal molding across side bays only (stopping cleanly outside central alcove)
  for (const [sx, sw] of [[24, 224], [776, 224]]) {
    ctx.fillStyle = PALETTE.bordeaux;
    ctx.fillRect(sx, 380, sw, 6);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(sx, 386, sw, 4);
    bCtx.fillStyle = "#e6e6e6";
    bCtx.fillRect(sx, 379, sw, 12);
  }

  // Symmetrical flanking side bays with sculpted upper Kolam arches + lower relief moldings
  for (const cx of [136, 888]) {
    ctx.strokeStyle = "rgba(83,22,29,0.34)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(cx - 88, 46, 176, 314);
    bCtx.strokeStyle = "#dedede";
    bCtx.lineWidth = 6;
    bCtx.strokeRect(cx - 88, 46, 176, 314);

    ctx.save();
    drawCuspedArchPath(ctx, cx, 344, 72, 250);
    const recessGrad = ctx.createLinearGradient(cx, 94, cx, 344);
    recessGrad.addColorStop(0, "rgba(11,11,11,0.16)");
    recessGrad.addColorStop(0.28, "rgba(83,22,29,0.09)");
    recessGrad.addColorStop(1, "rgba(255,251,240,0.04)");
    ctx.fillStyle = recessGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.bordeaux;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.restore();

    bCtx.save();
    drawCuspedArchPath(bCtx, cx, 344, 72, 250);
    bCtx.fillStyle = "#343434";
    bCtx.fill();
    bCtx.strokeStyle = "#ededed";
    bCtx.lineWidth = 8;
    bCtx.stroke();
    bCtx.restore();

    ctx.save();
    drawCuspedArchPath(ctx, cx, 338, 60, 224);
    ctx.strokeStyle = PALETTE.ivory;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    drawKolamMotif(ctx, cx, 228, 78, "rgba(83,22,29,0.42)", 2.0);
    drawKolamMotif(bCtx, cx, 228, 78, "#aeaeae", 3.4);

    ctx.strokeStyle = "rgba(83,22,29,0.28)";
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 84, 412, 168, 326);
    bCtx.strokeStyle = "#dcdcdc";
    bCtx.lineWidth = 5;
    bCtx.strokeRect(cx - 84, 412, 168, 326);
  }

  // Centered Grand Cusped Alcove Arch (x = 512) lined in Burgundy Velvet Paisley Damask so artworks sit cleanly inside
  const alcCx = 512;
  ctx.strokeStyle = PALETTE.bordeaux;
  ctx.lineWidth = 2.8;
  ctx.strokeRect(alcCx - 252, 148, 504, 612);
  bCtx.strokeStyle = "#e8e8e8";
  bCtx.lineWidth = 8;
  bCtx.strokeRect(alcCx - 252, 148, 504, 612);

  ctx.save();
  drawCuspedArchPath(ctx, alcCx, 760, 240, 560);
  ctx.fillStyle = PALETTE.burgundy;
  ctx.fill();
  ctx.clip();

  drawPaisleyDamask(ctx, alcCx - 242, 200, 484, 560, PALETTE.burgundyLight, PALETTE.burgundyDark);

  // Recessed limestone jamb reveal & deep niche occlusion around top cusp, side jambs, and sill
  const archShadow = ctx.createLinearGradient(alcCx, 200, alcCx, 540);
  archShadow.addColorStop(0, "rgba(11,11,11,0.58)");
  archShadow.addColorStop(0.24, "rgba(11,11,11,0.22)");
  archShadow.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = archShadow;
  ctx.fillRect(alcCx - 242, 200, 484, 560);

  for (const [gx0, gx1] of [[alcCx - 242, alcCx - 196], [alcCx + 242, alcCx + 196]]) {
    const jambGrad = ctx.createLinearGradient(gx0, 0, gx1, 0);
    jambGrad.addColorStop(0, "rgba(11,11,11,0.46)");
    jambGrad.addColorStop(1, "rgba(11,11,11,0)");
    ctx.fillStyle = jambGrad;
    ctx.fillRect(Math.min(gx0, gx1), 200, 46, 560);
  }
  const sillAo = ctx.createLinearGradient(0, 760, 0, 728);
  sillAo.addColorStop(0, "rgba(11,11,11,0.34)");
  sillAo.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = sillAo;
  ctx.fillRect(alcCx - 242, 728, 484, 32);

  // Physical masonry stone reveal thickness inside the cusp opening
  drawCuspedArchPath(ctx, alcCx, 760, 240, 560);
  ctx.strokeStyle = "rgba(218,204,184,0.32)";
  ctx.lineWidth = 14;
  ctx.stroke();
  drawCuspedArchPath(ctx, alcCx, 760, 240, 560);
  ctx.strokeStyle = "rgba(11,11,11,0.52)";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  bCtx.save();
  drawCuspedArchPath(bCtx, alcCx, 760, 240, 560);
  bCtx.fillStyle = "#242424";
  bCtx.fill();
  bCtx.clip();
  drawPaisleyDamask(bCtx, alcCx - 242, 200, 484, 560, "#626262", "#404040");
  bCtx.restore();

  rCtx.save();
  drawCuspedArchPath(rCtx, alcCx, 760, 240, 560);
  rCtx.fillStyle = "#f2f2f2";
  rCtx.fill();
  rCtx.restore();

  ctx.save();
  drawCuspedArchPath(ctx, alcCx, 760, 240, 560);
  ctx.strokeStyle = PALETTE.ivory;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.bordeaux;
  ctx.lineWidth = 3.4;
  ctx.stroke();
  ctx.restore();

  bCtx.save();
  drawCuspedArchPath(bCtx, alcCx, 760, 240, 560);
  bCtx.strokeStyle = "#f4f4f4";
  bCtx.lineWidth = 10;
  bCtx.stroke();
  bCtx.restore();

  // Dense Bordeaux floral arabesque filigree in the spandrels & gentle upper frieze
  for (const side of [-1, 1]) {
    drawFloralSprig(ctx, alcCx + side * 195, 205, 1.4, PALETTE.bordeaux);
    drawFloralSprig(ctx, alcCx + side * 218, 268, 1.1, PALETTE.bordeaux);
    drawFloralSprig(ctx, alcCx + side * 145, 182, 0.95, PALETTE.bordeaux);
    drawRosette(ctx, alcCx + side * 214, 174, 6.8, PALETTE.bordeaux, PALETTE.ivory);
    drawRosette(ctx, alcCx + side * 172, 238, 5.2, PALETTE.bordeaux, PALETTE.ivory);

    drawFloralSprig(bCtx, alcCx + side * 195, 205, 1.4, "#d8d8d8");
    drawRosette(bCtx, alcCx + side * 214, 174, 6.8, "#e2e2e2", "#ffffff");
  }
  drawRosette(ctx, alcCx, 174, 6.5, PALETTE.bordeaux, PALETTE.ivory);
  drawRosette(bCtx, alcCx, 174, 6.5, "#e2e2e2", "#ffffff");

  for (const cx of [388, 636]) {
    ctx.save();
    drawCuspedArchPath(ctx, cx, 134, 96, 108);
    ctx.fillStyle = "rgba(83,22,29,0.06)";
    ctx.fill();
    ctx.strokeStyle = "rgba(83,22,29,0.42)";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();

    bCtx.save();
    drawCuspedArchPath(bCtx, cx, 134, 96, 108);
    bCtx.fillStyle = "#484848";
    bCtx.fill();
    bCtx.strokeStyle = "#e0e0e0";
    bCtx.lineWidth = 6;
    bCtx.stroke();
    bCtx.restore();
  }

  // Soft architectural Ambient Occlusion along ceiling cornice, dado underside, floor seam & pilasters
  const topAo = ctx.createLinearGradient(0, 0, 0, 48);
  topAo.addColorStop(0, "rgba(11,11,11,0.22)");
  topAo.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = topAo;
  ctx.fillRect(0, 0, 1024, 48);

  const dadoUnderAo = ctx.createLinearGradient(0, 777, 0, 816);
  dadoUnderAo.addColorStop(0, "rgba(11,11,11,0.24)");
  dadoUnderAo.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = dadoUnderAo;
  ctx.fillRect(0, 777, 1024, 39);

  const floorSeamAo = ctx.createLinearGradient(0, 1024, 0, 978);
  floorSeamAo.addColorStop(0, "rgba(11,11,11,0.26)");
  floorSeamAo.addColorStop(1, "rgba(11,11,11,0)");
  ctx.fillStyle = floorSeamAo;
  ctx.fillRect(0, 978, 1024, 46);

  for (const [ax0, ax1] of [[24, 42], [1000, 982]]) {
    const pilAo = ctx.createLinearGradient(ax0, 0, ax1, 0);
    pilAo.addColorStop(0, "rgba(11,11,11,0.18)");
    pilAo.addColorStop(1, "rgba(11,11,11,0)");
    ctx.fillStyle = pilAo;
    ctx.fillRect(Math.min(ax0, ax1), 0, 18, 1024);
  }

  return { color: c, bump, rough };
}

function makeHeritageCeilingTextures() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 1024;
  bump.height = 1024;
  const bCtx = bump.getContext("2d");

  drawPlasterGrain(ctx, 1024, 1024, PALETTE.cream, 0.1);
  bCtx.fillStyle = "#6c6c6c";
  bCtx.fillRect(0, 0, 1024, 1024);

  const edgeGrad = ctx.createLinearGradient(0, 0, 1024, 0);
  edgeGrad.addColorStop(0, "rgba(11,11,11,0.22)");
  edgeGrad.addColorStop(0.14, "rgba(11,11,11,0)");
  edgeGrad.addColorStop(0.86, "rgba(11,11,11,0)");
  edgeGrad.addColorStop(1, "rgba(11,11,11,0.22)");
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  const burgundy = PALETTE.burgundy;
  const softWine = "rgba(91,15,24,0.72)";

  for (const cy of [256, 768]) {
    ctx.strokeStyle = burgundy;
    ctx.lineWidth = 3.4;
    ctx.strokeRect(24, cy - 238, 976, 476);
    ctx.lineWidth = 1.6;
    ctx.strokeRect(42, cy - 220, 940, 440);

    bCtx.strokeStyle = "#ebebeb";
    bCtx.lineWidth = 10;
    bCtx.strokeRect(24, cy - 238, 976, 476);
    bCtx.lineWidth = 6;
    bCtx.strokeRect(42, cy - 220, 940, 440);

    ctx.strokeStyle = softWine;
    ctx.lineWidth = 2.5;
    bCtx.strokeStyle = "#dcdcdc";
    bCtx.lineWidth = 6;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const cornerX = 512 + sx * 470;
        const cornerY = cy + sy * 220;
        for (const target of [ctx, bCtx]) {
          target.beginPath();
          target.moveTo(512, cy);
          target.quadraticCurveTo(512 + sx * 240, cy + sy * 18, cornerX, cornerY);
          target.stroke();

          target.beginPath();
          target.moveTo(512 + sx * 190, cy);
          target.quadraticCurveTo(512 + sx * 350, cy + sy * 120, cornerX, cy + sy * 100);
          target.stroke();

          target.beginPath();
          target.moveTo(512, cy + sy * 130);
          target.quadraticCurveTo(512 + sx * 220, cy + sy * 195, 512 + sx * 330, cornerY);
          target.stroke();
        }

        drawFloralSprig(ctx, 512 + sx * 410, cy + sy * 175, 1.55, burgundy);
        drawFloralSprig(ctx, 512 + sx * 335, cy + sy * 185, 1.15, burgundy);
        drawFloralSprig(ctx, 512 + sx * 425, cy + sy * 95, 1.15, burgundy);
        drawRosette(ctx, 512 + sx * 270, cy + sy * 135, 7, burgundy, PALETTE.ivory);
      }
    }

    for (let x = 100; x <= 924; x += 103) {
      drawFloralSprig(ctx, x, cy - 185, 0.9, burgundy);
      drawFloralSprig(ctx, x, cy + 185, 0.9, burgundy);
    }

    // PDF Page 3 Concentric Mandala ceiling medallion with sculpted relief bump
    drawConcentricMandala(ctx, 512, cy, 146, burgundy, "rgba(83,22,29,0.22)");
    drawConcentricMandala(bCtx, 512, cy, 146, "#ececec", "#a8a8a8");
  }
  return { color: c, bump };
}

function makeCoveFriezeTextures() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext("2d");

  const bump = document.createElement("canvas");
  bump.width = 1024;
  bump.height = 256;
  const bCtx = bump.getContext("2d");

  drawPlasterGrain(ctx, 1024, 256, "#EDE3D4", 0.09);
  bCtx.fillStyle = "#6e6e6e";
  bCtx.fillRect(0, 0, 1024, 256);

  const burgundy = PALETTE.burgundy;

  // Top & bottom Bordeaux framing bands
  ctx.fillStyle = burgundy;
  ctx.fillRect(0, 8, 1024, 5);
  ctx.fillRect(0, 243, 1024, 5);
  bCtx.fillStyle = "#ebebeb";
  bCtx.fillRect(0, 6, 1024, 10);
  bCtx.fillRect(0, 240, 1024, 10);

  // Intersecting pointed rib-vault arches + floral sprigs + raised rib bumps
  for (let x = 0; x < 1024; x += 64) {
    for (const [target, col, lw] of [[ctx, burgundy, 2.3], [bCtx, "#e2e2e2", 5.5]]) {
      target.beginPath();
      target.moveTo(x, 244);
      target.quadraticCurveTo(x + 24, 70, x + 64, 18);
      target.quadraticCurveTo(x + 104, 70, x + 128, 244);
      target.strokeStyle = col;
      target.lineWidth = lw;
      target.stroke();
    }

    drawFloralSprig(ctx, x + 32, 165, 1.2, burgundy);
    drawRosette(ctx, x, 58, 5.5, PALETTE.bordeaux, PALETTE.ivory);
    drawRosette(bCtx, x, 58, 5.5, "#e6e6e6", "#ffffff");
  }
  return { color: c, bump };
}

function makeSandstoneFloorTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");
  drawPlasterGrain(ctx, 1024, 1024, "#DDD0BE", 0.045);

  // Honed natural limestone & sandstone slab grid with subtle bevel highlight & grout depth
  const cols = 8;
  const rows = 8;
  const tw = 1024 / cols;
  const th = 1024 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const shade = (Math.random() - 0.5) * 12;
      ctx.fillStyle = `rgba(${214 + shade},${198 + shade},${176 + shade},0.34)`;
      ctx.fillRect(col * tw + 2, r * th + 2, tw - 4, th - 4);
      ctx.strokeStyle = "rgba(255,251,240,0.22)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(col * tw + 2, r * th + 2, tw - 4, th - 4);
      ctx.strokeStyle = "rgba(83,22,29,0.22)";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(col * tw, r * th, tw, th);
    }
  }

  // Parallel Bordeaux Velvet & Deep Black inlaid floor runner borders
  for (const bx of [52, 932]) {
    ctx.fillStyle = PALETTE.bordeaux;
    ctx.fillRect(bx, 0, 40, 1024);
    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(bx + 6, 0, 28, 1024);
    ctx.fillStyle = PALETTE.black;
    ctx.fillRect(bx + 4, 0, 2, 1024);
    ctx.fillRect(bx + 34, 0, 2, 1024);
    for (let y = 16; y < 1024; y += 32) {
      drawRosette(ctx, bx + 20, y, 7.5, PALETTE.burgundy, PALETTE.ivory);
    }
  }

  // Wall-base perimeter ambient occlusion along left & right edges
  for (const [ax0, ax1] of [[0, 74], [1024, 950]]) {
    const edgeAo = ctx.createLinearGradient(ax0, 0, ax1, 0);
    edgeAo.addColorStop(0, "rgba(11,11,11,0.28)");
    edgeAo.addColorStop(1, "rgba(11,11,11,0)");
    ctx.fillStyle = edgeAo;
    ctx.fillRect(Math.min(ax0, ax1), 0, 74, 1024);
  }
  return c;
}

function makeEndPortalWallTexture() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext("2d");
  drawPlasterGrain(ctx, 1024, 768, PALETTE.cream, 0.08);

  const bordeaux = PALETTE.bordeaux;
  for (const bx of [24, 720]) {
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(bx, 580, 280, 176);
    drawOctagonalBorder(ctx, bx, 580, 280, 176, bordeaux, PALETTE.black);
  }
  for (const cx of [164, 860]) {
    drawCuspedArchPath(ctx, cx, 350, 120, 210);
    ctx.fillStyle = "rgba(83,22,29,0.06)";
    ctx.fill();
    ctx.strokeStyle = "rgba(83,22,29,0.45)";
    ctx.lineWidth = 3;
    ctx.stroke();
    drawKolamMotif(ctx, cx, 245, 76, "rgba(83,22,29,0.38)", 1.9);
  }

  ctx.strokeStyle = bordeaux;
  ctx.lineWidth = 3;
  ctx.strokeRect(320, 108, 384, 660);
  for (const side of [-1, 1]) {
    drawFloralSprig(ctx, 512 + side * 145, 165, 1.35, bordeaux);
    drawFloralSprig(ctx, 512 + side * 165, 225, 1.05, bordeaux);
    drawRosette(ctx, 512 + side * 115, 142, 6, bordeaux, PALETTE.ivory);
  }

  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  drawCuspedArchPath(ctx, 512, 768, 165, 585);
  ctx.closePath();
  ctx.fillStyle = "#000000";
  ctx.fill();
  ctx.restore();

  drawCuspedArchPath(ctx, 512, 768, 165, 585);
  ctx.strokeStyle = bordeaux;
  ctx.lineWidth = 6;
  ctx.stroke();

  return c;
}

function makeSpotlightConeTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  grad.addColorStop(0, "rgba(255,238,200,0.42)");
  grad.addColorStop(0.5, "rgba(255,222,174,0.14)");
  grad.addColorStop(1, "rgba(255,210,150,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return c;
}

function makeFocusBeamTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "rgba(255,244,216,0.22)");
  grad.addColorStop(0.35, "rgba(255,236,198,0.09)");
  grad.addColorStop(0.85, "rgba(255,228,185,0.025)");
  grad.addColorStop(1, "rgba(255,228,185,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  return c;
}

function makeFrameDropShadowTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);
  ctx.save();
  ctx.shadowColor = "rgba(11,11,11,0.72)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "rgba(11,11,11,0.75)";
  ctx.fillRect(36, 32, 184, 184);
  ctx.restore();
  return c;
}

function makeGlassReflectionTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 256, 256);
  // Subtle diagonal museum anti-reflective glazing sheen
  const g = ctx.createLinearGradient(0, 0, 256, 220);
  g.addColorStop(0, "rgba(255,251,240,0.14)");
  g.addColorStop(0.28, "rgba(255,251,240,0.05)");
  g.addColorStop(0.42, "rgba(255,251,240,0)");
  g.addColorStop(0.75, "rgba(255,251,240,0.035)");
  g.addColorStop(1, "rgba(255,251,240,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  // Subtle bevelled glass edge glint along top/left inner rabbet
  ctx.strokeStyle = "rgba(255,251,240,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(2, 2, 252, 252);
  return c;
}

function makeWallLabelCanvas(work) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 140;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "rgba(255,251,240,0.96)";
  ctx.fillRect(0, 0, 256, 140);
  ctx.strokeStyle = PALETTE.bordeaux;
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 252, 136);
  ctx.fillStyle = PALETTE.black;
  ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(work.title.slice(0, 18), 18, 46);
  ctx.fillStyle = PALETTE.bordeaux;
  ctx.font = "500 18px 'JetBrains Mono', monospace";
  ctx.fillText(`${work.code} / ${work.collectionName.toUpperCase()}`, 18, 82);
  ctx.fillText(`${work.year}`, 18, 112);
  return c;
}

function makeCollectionPlaqueCanvas(colName, count) {
  const c = document.createElement("canvas");
  c.width = 460;
  c.height = 140;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "rgba(255,251,240,0.96)";
  ctx.fillRect(2, 2, 456, 136);
  ctx.strokeStyle = PALETTE.bordeaux;
  ctx.lineWidth = 3.5;
  ctx.strokeRect(4, 4, 452, 132);
  ctx.fillStyle = PALETTE.bordeaux;
  ctx.font = "500 17px 'JetBrains Mono', monospace";
  ctx.fillText("✦  COLLECTION", 24, 38);
  ctx.fillStyle = PALETTE.black;
  ctx.font = "700 36px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(colName, 24, 86);
  ctx.fillStyle = PALETTE.burgundy;
  ctx.font = "500 17px 'JetBrains Mono', monospace";
  ctx.fillText(`${count} WORKS`, 24, 118);
  return c;
}

function createBeveledFrameGeometry(THREE, outerW, outerH, frameBorder = 0.058, depth = 0.058, bevel = 0.012) {
  const hw = (outerW + frameBorder * 2) / 2;
  const hh = (outerH + frameBorder * 2) / 2;
  const iw = Math.max(0.04, (outerW - 0.014) / 2);
  const ih = Math.max(0.04, (outerH - 0.014) / 2);
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -hh);
  shape.lineTo(hw, -hh);
  shape.lineTo(hw, hh);
  shape.lineTo(-hw, hh);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih);
  hole.lineTo(iw, -ih);
  hole.lineTo(iw, ih);
  hole.lineTo(-iw, ih);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function createCurvedStripGeometry(THREE, r0, y0, r1, y1, thetaStart, thetaEnd, radialSegs, uRepeat, vRepeat) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= radialSegs; i++) {
    const t = i / radialSegs;
    const th = thetaStart + t * (thetaEnd - thetaStart);
    const s = Math.sin(th);
    const co = Math.cos(th);

    positions.push(s * r0, y0, co * r0);
    uvs.push(t * uRepeat, 0);

    positions.push(s * r1, y1, co * r1);
    uvs.push(t * uRepeat, vRepeat);
  }

  for (let i = 0; i < radialSegs; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, c, b);
    indices.push(b, c, d);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

async function init3DGallery() {
  const canvas = document.getElementById("gallery-canvas");
  const fallback = document.getElementById("gallery-fallback");
  if (!canvas) return null;

  let THREE, Reflector, ArchKit;
  try {
    THREE = await import("three");
    ({ Reflector } = await import("three/addons/objects/Reflector.js"));
    ArchKit = await import("./gallery-architecture.js");
  } catch (err) {
    if (!THREE || !ArchKit) {
      console.warn("Three.js or architecture kit unavailable, switching to fallback:", err);
      canvas.classList.add("hidden");
      fallback?.classList.remove("hidden");
      return createFallbackGalleryController();
    }
    console.warn("Reflector addon unavailable, using stone floor fallback:", err);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  } catch (err) {
    canvas.classList.add("hidden");
    fallback?.classList.remove("hidden");
    return createFallbackGalleryController();
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0B0B0B");
  scene.fog = new THREE.FogExp2("#0B0B0B", 0.011);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 140);

  // Lighting calibrated for real 3D recessed arches, coffered ceiling vaults & warm indirect bounce
  scene.add(new THREE.AmbientLight(0xfff4e2, 0.25));
  scene.add(new THREE.HemisphereLight(0xfffbf0, 0x7c6450, 0.44));
  const hallDir = new THREE.DirectionalLight(0xfff4e0, 0.64);
  hallDir.position.set(10, 14, 12);
  scene.add(hallDir);

  // Curved corridor parameters (sweeping Roomturn curve + Rajasthani palace hall)
  const R = 27;
  const halfW = 4.6;
  const innerR = R - halfW;
  const outerR = R + halfW;
  const wallH = 5.4;
  const ceilingY = 6.35;
  const coveIn = 0.9;
  const innerCoveR = innerR + coveIn;
  const outerCoveR = outerR - coveIn;

  const arcTotal = Math.PI * 0.46;
  const startAngle = -arcTotal * 0.45;
  const thetaMin = -0.95;
  const thetaMax = 0.98;
  const thetaSpan = thetaMax - thetaMin;
  const segs = 128;

  // Synchronized 10-bay grid on both walls so every artwork centers precisely inside its burgundy cusped alcove
  const wallBays = 10;
  const outerWallU = wallBays;
  const innerWallU = wallBays;
  const outerCoveU = Math.round((outerR * thetaSpan) / 5.2);
  const innerCoveU = Math.round((innerR * thetaSpan) / 5.2);
  const ceilingU = Math.round((R * thetaSpan) / (outerCoveR - innerCoveR));
  const floorU = Math.round((R * (thetaSpan + 0.35)) / (outerR - innerR));

  // Procedural heritage textures with paired bump & roughness heightmaps
  const wallSet = makeHeritageWallTextures();
  const wallTex = new THREE.CanvasTexture(wallSet.color);
  wallTex.colorSpace = THREE.SRGBColorSpace;
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.wrapT = THREE.ClampToEdgeWrapping;
  wallTex.repeat.set(1, 1);

  const wallBumpTex = new THREE.CanvasTexture(wallSet.bump);
  wallBumpTex.wrapS = THREE.RepeatWrapping;
  wallBumpTex.wrapT = THREE.ClampToEdgeWrapping;

  const ceilingSet = makeHeritageCeilingTextures();
  const ceilingTex = new THREE.CanvasTexture(ceilingSet.color);
  ceilingTex.colorSpace = THREE.SRGBColorSpace;
  ceilingTex.wrapS = ceilingTex.wrapT = THREE.RepeatWrapping;

  const coveSet = makeCoveFriezeTextures();
  const coveTex = new THREE.CanvasTexture(coveSet.color);
  coveTex.colorSpace = THREE.SRGBColorSpace;
  coveTex.wrapS = THREE.RepeatWrapping;

  const floorTex = new THREE.CanvasTexture(makeSandstoneFloorTexture());
  floorTex.colorSpace = THREE.SRGBColorSpace;
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;

  const endWallTex = new THREE.CanvasTexture(makeEndPortalWallTexture());
  endWallTex.colorSpace = THREE.SRGBColorSpace;

  const haloTex = new THREE.CanvasTexture(makeSpotlightConeTexture());
  const beamTex = new THREE.CanvasTexture(makeFocusBeamTexture());
  const dropShadowTex = new THREE.CanvasTexture(makeFrameDropShadowTexture());
  const glassTex = new THREE.CanvasTexture(makeGlassReflectionTexture());
  glassTex.colorSpace = THREE.SRGBColorSpace;

  const trimCreamMat = new THREE.MeshStandardMaterial({ color: 0xf8f1e7, roughness: 0.62, metalness: 0.03, side: THREE.DoubleSide });
  const trimBordeauxMat = new THREE.MeshStandardMaterial({ color: 0x53161d, roughness: 0.56, metalness: 0.05, side: THREE.DoubleSide });
  const archMats = ArchKit.createSharedPBRMaterialSet(THREE);
  const dadoH = 1.32;
  const recessDepth = 0.50;

  const outerBayCfg = {
    bayWidth: 6.18,
    bayHeight: wallH,
    dadoHeight: dadoH,
    archHalfW: 1.24,
    archH: 2.96,
    recessDepth,
    blindX: 2.18,
    blindHalfW: 0.36,
    blindH: 1.38,
    blindBottomY: 3.28,
    wingW: 1.10,
    wingH: 1.46,
    dadoCenterW: 2.74,
    dadoSideW: 1.10,
    dadoSideX: 2.18,
    dadoPanelH: 0.84
  };
  const innerBayCfg = {
    bayWidth: 4.44,
    bayHeight: wallH,
    dadoHeight: dadoH,
    archHalfW: 1.06,
    archH: 2.86,
    recessDepth,
    blindX: 1.72,
    blindHalfW: 0.19,
    blindH: 1.26,
    blindBottomY: 3.32,
    wingW: 0.60,
    wingH: 1.42,
    dadoCenterW: 2.46,
    dadoSideW: 0.60,
    dadoSideX: 1.72,
    dadoPanelH: 0.84
  };

  const outerPack = ArchKit.createBayGeometryPack(THREE, outerBayCfg);
  const innerPack = ArchKit.createBayGeometryPack(THREE, innerBayCfg);
  const ornamentBatch = new ArchKit.InstancedOrnamentBatch(THREE);
  const ornDummy = new THREE.Object3D();
  const ornWorldMat = new THREE.Matrix4();
  const bayMatAt = (bayGroup, x, y, z) => {
    ornDummy.position.set(x, y, z);
    ornDummy.rotation.set(0, 0, 0);
    ornDummy.scale.set(1, 1, 1);
    ornDummy.updateMatrix();
    return new THREE.Matrix4().multiplyMatrices(bayGroup.matrixWorld, ornDummy.matrix);
  };

  const bayRecords = [];
  for (let b = 0; b < wallBays; b++) {
    const bayTh = thetaMin + ((b + 0.5) / wallBays) * thetaSpan;
    for (const [isInnerSide, rPos, cfg, pack] of [
      [false, outerR - 0.14, outerBayCfg, outerPack],
      [true, innerR + 0.04, innerBayCfg, innerPack]
    ]) {
      const bayGroup = new THREE.Group();
      bayGroup.position.set(Math.sin(bayTh) * rPos, 0, Math.cos(bayTh) * rPos);
      bayGroup.lookAt(Math.sin(bayTh) * R, 0, Math.cos(bayTh) * R);
      bayGroup.updateMatrixWorld(true);

      // Core 3D architectural modules: pierced wall, three-tier recessed arch, 5-layer moulding & lower dado panelling
      bayGroup.add(ArchKit.GalleryWall.create(THREE, {
        ...cfg,
        geometry: pack.wallOuter,
        material: archMats.limestoneMat
      }));

      bayGroup.add(ArchKit.RecessedArch.create(THREE, {
        width: cfg.bayWidth,
        height: cfg.bayHeight,
        dadoHeight: cfg.dadoHeight,
        halfWidth: cfg.archHalfW,
        archHeight: cfg.archH,
        depth: cfg.recessDepth,
        midMaterial: archMats.plasterRecessMat,
        deepMaterial: archMats.limestoneMat,
        backMaterial: archMats.burgundyNicheMat,
        ringMaterial: archMats.bordeauxMat,
        sillMaterial: archMats.trimStoneMat,
        geos: pack
      }));

      bayGroup.add(ArchKit.ArchMoulding.create(THREE, {
        dadoHeight: cfg.dadoHeight,
        halfWidth: cfg.archHalfW,
        archHeight: cfg.archH,
        stoneMaterial: archMats.trimStoneMat,
        accentMaterial: archMats.bordeauxMat,
        geos: pack
      }));

      bayGroup.add(ArchKit.LowerWallPanel.create(THREE, {
        width: cfg.bayWidth,
        height: cfg.dadoHeight,
        depth: cfg.recessDepth + 0.04,
        dadoPanelH: cfg.dadoPanelH,
        centerW: cfg.dadoCenterW,
        sideW: cfg.dadoSideW,
        sideX: cfg.dadoSideX,
        stoneMaterial: archMats.trimStoneMat,
        accentMaterial: archMats.bordeauxMat,
        wallMaterial: archMats.limestoneMat,
        geos: pack,
        studCallback: (sx, sy, sz, isAccent) => {
          ornWorldMat.copy(bayMatAt(bayGroup, sx, sy, sz));
          ornamentBatch.addOctagonStud(ornWorldMat, isAccent);
        }
      }));

      // Flanking 14cm recessed blind cusped arches, raised side tablets & instanced Kolam/rosette ornaments
      for (const sx of [-1, 1]) {
        const px = sx * cfg.blindX;
        bayGroup.add(ArchKit.DecorativeWallPanel.create(THREE, {
          variant: "blind-arch",
          width: cfg.wingW,
          archHalfW: cfg.blindHalfW,
          archH: cfg.blindH,
          stoneMaterial: archMats.trimStoneMat,
          accentMaterial: archMats.bordeauxMat,
          recessMaterial: archMats.plasterRecessMat,
          geos: pack,
          position: [px, cfg.blindBottomY, 0]
        }));

        bayGroup.add(ArchKit.DecorativeWallPanel.create(THREE, {
          variant: "raised-tablet",
          width: cfg.wingW,
          height: cfg.wingH,
          depth: 0.086,
          stoneMaterial: archMats.trimStoneMat,
          accentMaterial: archMats.bordeauxMat,
          geos: pack,
          position: [px, 2.25, 0]
        }));

        const rail = new THREE.Mesh(pack.sideRail, archMats.trimStoneMat);
        rail.position.set(px, 3.10, 0);
        rail.castShadow = true;
        rail.receiveShadow = true;
        bayGroup.add(rail);

        ornamentBatch.addKolam(bayMatAt(bayGroup, px, cfg.blindBottomY + cfg.blindH * 0.46, -0.115), cfg.blindHalfW * 1.05);
        ornamentBatch.addRosette(bayMatAt(bayGroup, px, 2.25, 0.095), isInnerSide ? 0.068 : 0.088, 0.028, true);

        // Arch spandrel rosettes
        ornamentBatch.addRosette(bayMatAt(bayGroup, sx * (cfg.archHalfW - 0.12), cfg.dadoHeight + cfg.archH - 0.10, 0.014), isInnerSide ? 0.105 : 0.135, 0.036, true);
      }
      ornamentBatch.addRosette(bayMatAt(bayGroup, 0, cfg.dadoHeight + cfg.archH + 0.15, 0.085), 0.105, 0.042, false);

      // Stepped crown entablature crowning each curved bay
      const cLower = new THREE.Mesh(pack.corniceLower, archMats.trimStoneMat);
      cLower.position.set(0, wallH - 0.24, -0.02);
      const cMid = new THREE.Mesh(pack.corniceMid, archMats.bordeauxMat);
      cMid.position.set(0, wallH - 0.12, -0.02);
      const cTop = new THREE.Mesh(pack.corniceTop, archMats.trimStoneMat);
      cTop.position.set(0, wallH + 0.01, -0.02);
      bayGroup.add(cLower, cMid, cTop);

      scene.add(bayGroup);
      bayRecords.push({ bayIndex: b, isInner: isInnerSide, theta: bayTh, bayGroup, cfg, pack });
    }
  }
  scene.add(ornamentBatch.buildGroup(archMats));

  // Bay-seam pilasters & transverse ceiling vault ribs joining angled curved wall bays seamlessly
  for (let k = 0; k <= wallBays; k++) {
    const th = thetaMin + (k / wallBays) * thetaSpan;
    for (const [rWall, dir] of [[outerR - 0.01, -1], [innerR + 0.04, 1]]) {
      const pilGroup = new THREE.Group();
      pilGroup.position.set(Math.sin(th) * (rWall + dir * 0.03), wallH / 2, Math.cos(th) * (rWall + dir * 0.03));
      pilGroup.lookAt(Math.sin(th) * R, wallH / 2, Math.cos(th) * R);

      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.24, wallH, 0.22), archMats.trimStoneMat);
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      pilGroup.add(shaft);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.26, 0.26), archMats.bordeauxMat);
      plinth.position.y = -wallH / 2 + 0.13;
      pilGroup.add(plinth);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.27), archMats.bordeauxMat);
      cap.position.y = wallH / 2 - 0.10;
      pilGroup.add(cap);

      scene.add(pilGroup);
    }
  }

  // Modular 3D Indian heritage palace coffered vault ceiling, layered perimeter cornices & indirect cove pockets
  const palaceCeiling = ArchKit.HeritagePalaceCeiling.create(THREE, {
    centerR: R,
    halfSpan: halfW,
    wallH,
    coveTopY: 6.50,
    vaultEdgeY: 6.62,
    vaultRise: 0.28,
    cofferDepth: 0.145,
    thetaMin,
    thetaMax,
    bays: wallBays,
    sharedWallMats: archMats
  });
  scene.add(palaceCeiling.group);

  // Real-time planar stone floor reflection beneath translucent honed limestone tiles
  let floorReflector = null;
  if (Reflector) {
    const reflPos = [];
    const reflIdx = [];
    const reflEnd = thetaMax + 0.35;
    for (let i = 0; i <= segs; i++) {
      const th = thetaMin + (i / segs) * (reflEnd - thetaMin);
      const s = Math.sin(th);
      const co = Math.cos(th);
      reflPos.push(s * innerR, -co * innerR, 0);
      reflPos.push(s * outerR, -co * outerR, 0);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      reflIdx.push(a, a + 1, a + 2);
      reflIdx.push(a + 1, a + 3, a + 2);
    }
    const reflGeo = new THREE.BufferGeometry();
    reflGeo.setAttribute("position", new THREE.Float32BufferAttribute(reflPos, 3));
    reflGeo.setIndex(reflIdx);
    reflGeo.computeVertexNormals();

    floorReflector = new Reflector(reflGeo, {
      clipBias: 0.003,
      textureWidth: Math.max(512, Math.floor(window.innerWidth * 0.65)),
      textureHeight: Math.max(512, Math.floor(window.innerHeight * 0.65)),
      color: 0xc2b29d
    });
    floorReflector.rotation.x = -Math.PI / 2;
    floorReflector.position.y = -0.002;
    scene.add(floorReflector);
  } else {
    const subFloorMat = new THREE.MeshBasicMaterial({ color: 0x261214, side: THREE.DoubleSide });
    scene.add(new THREE.Mesh(
      createCurvedStripGeometry(THREE, innerR, -0.05, outerR, -0.05, thetaMin, thetaMax + 0.35, segs, 1, 1),
      subFloorMat
    ));
  }

  // Curved polished sandstone & limestone inlaid floor letting real reflections shine softly through
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.16,
    metalness: 0.1,
    transparent: true,
    opacity: floorReflector ? 0.72 : 0.9,
    side: THREE.DoubleSide
  });
  floorTex.center.set(0.5, 0.5);
  floorTex.rotation = Math.PI / 2;
  const floorMesh = new THREE.Mesh(
    createCurvedStripGeometry(THREE, innerR, 0.005, outerR, 0.005, thetaMin, thetaMax + 0.35, segs, floorU, 1),
    floorMat
  );
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Curved cusped-arch end wall & inner sunlit sanctuary at thetaMax
  const endCenter = new THREE.Vector3(Math.sin(thetaMax) * R, 0, Math.cos(thetaMax) * R);
  const endGroup = new THREE.Group();
  endGroup.position.copy(endCenter);
  endGroup.rotation.y = thetaMax + Math.PI / 2;

  const sanctuaryH = 7.25;
  const endWall = new THREE.Mesh(
    new THREE.PlaneGeometry(halfW * 2 + 1.0, sanctuaryH),
    new THREE.MeshStandardMaterial({ map: endWallTex, transparent: true, alphaTest: 0.1, roughness: 0.88, side: THREE.DoubleSide })
  );
  endWall.position.set(0, sanctuaryH / 2, 0);
  endGroup.add(endWall);
  const endVaultLunette = new THREE.Mesh(
    new THREE.PlaneGeometry(halfW * 2 + 1.4, 0.96),
    palaceCeiling.materials.dentilStoneMat
  );
  endVaultLunette.position.set(0, 6.98, -0.006);
  endVaultLunette.rotation.y = Math.PI;
  endGroup.add(endVaultLunette);

  const innerMat = new THREE.MeshStandardMaterial({ color: 0xf8f1e7, roughness: 0.88, side: THREE.DoubleSide });
  const innerDepth = 7.2;
  const innerW = 6.8;
  const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(innerW, sanctuaryH), innerMat);
  innerBack.position.set(0, sanctuaryH / 2, innerDepth);
  endGroup.add(innerBack);
  const innerLeft = new THREE.Mesh(new THREE.PlaneGeometry(innerDepth, sanctuaryH), innerMat);
  innerLeft.position.set(-innerW / 2, sanctuaryH / 2, innerDepth / 2);
  innerLeft.rotation.y = Math.PI / 2;
  endGroup.add(innerLeft);
  const innerRight = new THREE.Mesh(new THREE.PlaneGeometry(innerDepth, sanctuaryH), innerMat);
  innerRight.position.set(innerW / 2, sanctuaryH / 2, innerDepth / 2);
  innerRight.rotation.y = -Math.PI / 2;
  endGroup.add(innerRight);
  endGroup.add(ArchKit.HeritagePalaceCeiling.createSanctuaryCofferedCeiling(THREE, {
    width: innerW,
    depth: innerDepth,
    ceilingY: sanctuaryH - 0.30,
    materials: palaceCeiling.materials
  }));
  const innerFloor = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerDepth), new THREE.MeshStandardMaterial({ color: 0xa67f52, roughness: 0.35 }));
  innerFloor.position.set(0, 0.01, innerDepth / 2);
  innerFloor.rotation.x = -Math.PI / 2;
  endGroup.add(innerFloor);

  const innerLight = new THREE.PointLight(0xffedd2, 26, 18, 1.35);
  innerLight.position.set(0, 4.6, 3.4);
  endGroup.add(innerLight);
  scene.add(endGroup);

  // Soft warm corridor bounce lights + pooled dynamic spotlights (no exposed industrial track hardware)
  for (const frac of [0.22, 0.72]) {
    const th = startAngle + frac * arcTotal;
    const pl = new THREE.PointLight(0xffead0, 12.5, 24, 1.25);
    pl.position.set(Math.sin(th) * R, 5.45, Math.cos(th) * R);
    scene.add(pl);
  }

  let needsRender = 6;
  THREE.DefaultLoadingManager.onLoad = () => { needsRender = 4; };
  THREE.DefaultLoadingManager.onProgress = () => { needsRender = 2; };

  // Mount artworks along the sweeping curved walls + 9th focal artwork in the far archway
  const texLoader = new THREE.TextureLoader();
  const clickableMeshes = [];
  const stationMeta = [];
  const seenCollections = new Set();

  WORKS.forEach((work, idx) => {
    const isPortalFocal = idx === WORKS.length - 1;
    // Place works 0..7 strictly at bay centers k = 1..8 so each sits recessed inside its modular pointed cusped arch
    const bayIdx = idx + 1;
    const theta = thetaMin + ((bayIdx + 0.5) / wallBays) * thetaSpan;
    const onInner = !isPortalFocal && (idx % 2 === 1);
    const bayRec = isPortalFocal
      ? null
      : bayRecords.find((r) => r.bayIndex === bayIdx && r.isInner === onInner);

    // Preserve natural aspect ratio while sizing cleanly within the 50 cm recessed maroon niche (clear span 1.74m inner / 2.10m outer)
    const maxW = 1.24;
    const maxH = 1.08;
    let frameH = maxH;
    let frameW = frameH * work.ratio;
    if (frameW > maxW) {
      frameW = maxW;
      frameH = frameW / work.ratio;
    }
    const centerY = 2.46;

    const artTex = texLoader.load(work.src);
    artTex.colorSpace = THREE.SRGBColorSpace;
    const labelTex = new THREE.CanvasTexture(makeWallLabelCanvas(work));
    labelTex.colorSpace = THREE.SRGBColorSpace;

    const frameRes = ArchKit.GalleryPhotoFrame.create(THREE, {
      width: frameW,
      height: frameH,
      depth: 0.072,
      matPad: 0.11,
      woodWidth: 0.064,
      cleatGap: 0.048,
      photoTexture: artTex,
      frameMaterial: archMats.darkWoodMat,
      filletMaterial: archMats.brassFilletMat,
      matteMaterial: archMats.matteMat,
      glassMaterial: archMats.glassMat,
      captionTexture: labelTex,
      plaqueEdgeMaterial: archMats.bordeauxMat,
      userData: { workId: work.id, index: idx },
      position: isPortalFocal
        ? [0, centerY, innerDepth - 0.06]
        : [0, centerY, -bayRec.cfg.recessDepth],
      rotation: isPortalFocal ? [0, Math.PI, 0] : [0, 0, 0]
    });

    const { outerW, outerH, artMesh } = frameRes;
    clickableMeshes.push(artMesh);

    if (isPortalFocal) {
      endGroup.add(frameRes.group);
    } else {
      bayRec.bayGroup.add(frameRes.group);

      // Focused warm wall-wash glow inside the maroon niche behind the recessed frame
      const halo = new THREE.Mesh(
        new THREE.PlaneGeometry(outerW + 1.5, outerH + 1.8),
        new THREE.MeshBasicMaterial({
          map: haloTex,
          transparent: true,
          opacity: 0.56,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        })
      );
      halo.position.set(0, centerY, -bayRec.cfg.recessDepth + 0.004);
      bayRec.bayGroup.add(halo);

      // Subtle warm floor spill beneath each wall bay
      const floorSpill = new THREE.Mesh(
        new THREE.PlaneGeometry(2.8, 2.8),
        new THREE.MeshBasicMaterial({
          map: haloTex,
          transparent: true,
          opacity: 0.14,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        })
      );
      floorSpill.rotation.x = -Math.PI / 2;
      floorSpill.position.set(0, 0.015, 1.15);
      bayRec.bayGroup.add(floorSpill);
    }

    // Collection plaque mounted cleanly on the outer frieze above the cusped arch (or sanctuary wall)
    if (!seenCollections.has(work.collectionId)) {
      seenCollections.add(work.collectionId);
      const count = WORKS.filter((w) => w.collectionId === work.collectionId).length;
      const plaqueTex = new THREE.CanvasTexture(makeCollectionPlaqueCanvas(work.collectionName, count));
      plaqueTex.colorSpace = THREE.SRGBColorSpace;
      const plaqueMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.16, 0.34),
        new THREE.MeshBasicMaterial({ map: plaqueTex, transparent: true })
      );
      if (isPortalFocal) {
        plaqueMesh.position.set(0, centerY + outerH / 2 + 0.42, innerDepth - 0.02);
        plaqueMesh.rotation.y = Math.PI;
        endGroup.add(plaqueMesh);
      } else {
        plaqueMesh.position.set(0, 4.74, 0.02);
        bayRec.bayGroup.add(plaqueMesh);
      }
    }

    // Resolve exact world-space position & outward normal of the mounted print inside its arch
    if (isPortalFocal) {
      endGroup.updateMatrixWorld(true);
    } else {
      bayRec.bayGroup.updateMatrixWorld(true);
    }
    const worldArt = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    artMesh.getWorldPosition(worldArt);
    artMesh.getWorldQuaternion(worldQuat);
    const artNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(worldQuat).normalize();

    // Discreet concealed architectural spotlight aperture recessed into the upper cove cornice reveal
    let spotLightPos;
    const spotTargetPos = worldArt.clone();
    if (!isPortalFocal) {
      const apertureR = onInner ? innerR + 1.54 : outerR - 1.54;
      const spotPos = new THREE.Vector3(Math.sin(theta) * apertureR, 6.56, Math.cos(theta) * apertureR);
      const beamDist = spotPos.distanceTo(worldArt);

      const spotGroup = new THREE.Group();
      spotGroup.position.copy(spotPos);
      spotGroup.lookAt(worldArt);

      // Flush recessed dark-bronze bezel tucked discretely inside the stepped cornice pocket
      const bezel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 0.032, 16),
        palaceCeiling.materials.concealedBezelMat
      );
      bezel.rotation.x = Math.PI / 2;
      spotGroup.add(bezel);

      const coneMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.88, beamDist, 20, 1, true),
        new THREE.MeshBasicMaterial({
          map: beamTex,
          transparent: true,
          opacity: 0.11,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide
        })
      );
      coneMesh.rotation.x = -Math.PI / 2;
      coneMesh.position.z = beamDist / 2 + 0.04;
      spotGroup.add(coneMesh);

      scene.add(spotGroup);
      spotLightPos = spotPos;
    } else {
      spotLightPos = new THREE.Vector3(0, 6.25, innerDepth - 2.6).applyMatrix4(endGroup.matrixWorld);
    }

    // Compute perpendicular focus camera pose looking cleanly through the arch onto the recessed print
    const tanHalf = Math.tan((44 * Math.PI) / 360);
    const distH = (outerH / 2) / (tanHalf * 0.54);
    const distW = (outerW / 2) / (tanHalf * 1.2 * 0.54);
    const focusDist = isPortalFocal ? 4.1 : Math.max(3.6, distH + 0.55, distW + 0.55);
    const focusPos = worldArt.clone().addScaledVector(artNormal, focusDist);
    focusPos.y = centerY - 0.12;
    const focusLook = worldArt.clone();
    focusLook.y = centerY - 0.16;

    // Smooth continuous polar station angle + focus pose + spotlight rig along the curved corridor
    stationMeta.push({
      theta: isPortalFocal ? thetaMax - 0.16 : theta,
      focusPos,
      focusLook,
      spotLightPos,
      spotTargetPos
    });
  });

  // Pooled 3 hero SpotLights (center hero SpotLight casts crisp soft shadows onto frames, jambs & curved walls)
  const spotPool = Array.from({ length: 3 }, (_, idx) => {
    const sl = new THREE.SpotLight(0xffe7c2, 48, 13, Math.PI / 6.2, 0.72, 1.35);
    if (idx === 1) {
      sl.castShadow = true;
      sl.shadow.mapSize.set(512, 512);
      sl.shadow.bias = -0.0002;
      sl.shadow.normalBias = 0.004;
      sl.shadow.camera.near = 0.6;
      sl.shadow.camera.far = 14;
    }
    scene.add(sl);
    scene.add(sl.target);
    return sl;
  });

  // Smooth frame-rate-independent camera walk + click-to-focus + inertial scroll + mouse-look parallax
  let targetProgress = state.activeWorkIndex;
  let currentProgress = targetProgress;
  let scrollVelocity = 0;
  let dragVelocity = 0;
  let focusedIndex = -1;
  let focusBlend = 0;
  let lastHudIndex = -1;
  let isDragging = false;
  let dragMoved = false;
  let prevX = 0;
  let prevMoveTime = performance.now();

  let targetMouseX = 0;
  let targetMouseY = 0;
  let smoothMouseX = 0;
  let smoothMouseY = 0;
  const worldUp = new THREE.Vector3(0, 1, 0);
  const camPosVec = new THREE.Vector3();
  const lookVec = new THREE.Vector3();
  const forwardVec = new THREE.Vector3();
  const rightVec = new THREE.Vector3();

  const firstTheta = stationMeta[0].theta - 0.24;
  const lastTheta = thetaMax - 0.20;

  function sampleCorridor(progress) {
    const clamped = Math.max(0, Math.min(WORKS.length - 1, progress));
    const t = WORKS.length > 1 ? clamped / (WORKS.length - 1) : 0;

    // Constant-radius circular glide (reuses vectors to prevent GC micro-stutters)
    const camTheta = firstTheta + (lastTheta - firstTheta) * t;
    const lookTheta = camTheta + 0.20;
    camPosVec.set(Math.sin(camTheta) * R, 2.05, Math.cos(camTheta) * R);
    lookVec.set(Math.sin(lookTheta) * R, 2.15, Math.cos(lookTheta) * R);
  }

  function syncHudIfChanged(idx, force = false) {
    if (force || idx !== lastHudIndex) {
      lastHudIndex = idx;
      updateGalleryHUD(idx);
    }
  }

  function setFocusIndex(idx) {
    focusedIndex = idx;
    state.focusedWorkIndex = idx;
    if (idx >= 0) {
      scrollVelocity = 0;
      dragVelocity = 0;
      targetProgress = idx;
      syncHudIfChanged(idx, true);
    } else {
      syncHudIfChanged(Math.round(currentProgress), true);
    }
  }

  function snapToIndex(index) {
    scrollVelocity = 0;
    dragVelocity = 0;
    if (focusedIndex >= 0) {
      focusedIndex = -1;
      state.focusedWorkIndex = -1;
    }
    targetProgress = Math.max(0, Math.min(WORKS.length - 1, index));
    syncHudIfChanged(Math.round(targetProgress), true);
  }

  // Responsive, silky inertial wheel scrolling anywhere on gallery view
  const galleryViewEl = document.getElementById("gallery-view");
  galleryViewEl?.addEventListener("wheel", (e) => {
    if (galleryViewEl.classList.contains("hidden")) return;
    e.preventDefault();
    let delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (e.deltaMode === 1) delta *= 28;
    if (e.deltaMode === 2) delta *= window.innerHeight;
    delta = Math.max(-140, Math.min(140, delta));
    if (focusedIndex >= 0 && Math.abs(delta) > 3) {
      setFocusIndex(-1);
    }
    scrollVelocity = Math.max(-4.8, Math.min(4.8, scrollVelocity + delta * 0.0145));
  }, { passive: false });

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragMoved = false;
    prevX = e.clientX;
    prevMoveTime = performance.now();
    scrollVelocity = 0;
    dragVelocity = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!galleryViewEl?.classList.contains("hidden")) {
      targetMouseX = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
      targetMouseY = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
    }
    if (!isDragging) return;
    const now = performance.now();
    const dtMove = Math.max(0.004, (now - prevMoveTime) / 1000);
    const dx = e.clientX - prevX;
    if (Math.abs(dx) > 5) {
      dragMoved = true;
      if (focusedIndex >= 0) setFocusIndex(-1);
    }
    prevX = e.clientX;
    prevMoveTime = now;
    const stepProgress = -dx * 0.0048;
    targetProgress = Math.max(0, Math.min(WORKS.length - 1, targetProgress + stepProgress));
    dragVelocity = Math.max(-4.2, Math.min(4.2, stepProgress / dtMove));
  });

  document.addEventListener("mouseleave", () => {
    targetMouseX = 0;
    targetMouseY = 0;
  });

  window.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (dragMoved) {
      scrollVelocity = dragVelocity * 0.55;
      dragVelocity = 0;
      return;
    }
    if (!galleryViewEl?.classList.contains("hidden") && e.target === canvas) {
      const rect = canvas.getBoundingClientRect();
      const pointer = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitIndex = hits[0].object.userData.index;
        const hitId = hits[0].object.userData.workId;
        if (focusedIndex === hitIndex) {
          navigateWithTransition(`#work/${hitId}`);
        } else {
          setFocusIndex(hitIndex);
        }
      } else if (focusedIndex >= 0) {
        setFocusIndex(-1);
      }
    }
  });

  window.addEventListener("keydown", (e) => {
    if (galleryViewEl?.classList.contains("hidden")) return;
    if (e.key === "Escape" && focusedIndex >= 0) {
      e.preventDefault();
      setFocusIndex(-1);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      snapToIndex(Math.round(targetProgress) + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      snapToIndex(Math.round(targetProgress) - 1);
    } else if (e.key === "Enter") {
      if (focusedIndex >= 0) {
        const focusedWork = WORKS[focusedIndex];
        if (focusedWork) navigateWithTransition(`#work/${focusedWork.id}`);
      } else {
        setFocusIndex(state.activeWorkIndex);
      }
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    if (floorReflector?.getRenderTarget) {
      floorReflector.getRenderTarget().setSize(
        Math.max(512, Math.floor(window.innerWidth * 0.65)),
        Math.max(512, Math.floor(window.innerHeight * 0.65))
      );
    }
    needsRender = 2;
  });

  let wasHidden = true;
  let lastFrameTime = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.033, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    if (galleryViewEl?.classList.contains("hidden")) {
      wasHidden = true;
      return;
    }
    if (wasHidden) {
      wasHidden = false;
      needsRender = 4;
    }

    // 1. Inertial scroll glide (only outside active drag & focus)
    if (!isDragging && focusedIndex < 0 && Math.abs(scrollVelocity) > 0.0005) {
      const nextTarget = targetProgress + scrollVelocity * dt;
      if (nextTarget <= 0 || nextTarget >= WORKS.length - 1) {
        targetProgress = Math.max(0, Math.min(WORKS.length - 1, nextTarget));
        scrollVelocity = 0;
      } else {
        targetProgress = nextTarget;
        scrollVelocity *= Math.exp(-4.5 * dt);
      }
    } else if (!isDragging) {
      scrollVelocity = 0;
    }

    // 2. Smoothly damped progress follower
    const followDamp = 1 - Math.exp(-9.5 * dt);
    currentProgress += (targetProgress - currentProgress) * followDamp;
    if (Math.abs(targetProgress - currentProgress) < 0.0002 && scrollVelocity === 0) {
      currentProgress = targetProgress;
    }

    // 3. Smooth transition blend between corridor walk and focused artwork inspection
    const targetFocus = focusedIndex >= 0 ? 1 : 0;
    const focusDamp = 1 - Math.exp(-6.2 * dt);
    focusBlend += (targetFocus - focusBlend) * focusDamp;
    if (Math.abs(targetFocus - focusBlend) < 0.0005) focusBlend = targetFocus;

    // 4. Smooth mouse-look camera angle parallax
    const mouseDamp = 1 - Math.exp(-4.5 * dt);
    smoothMouseX += (targetMouseX - smoothMouseX) * mouseDamp;
    smoothMouseY += (targetMouseY - smoothMouseY) * mouseDamp;

    const activeMotion =
      isDragging ||
      Math.abs(scrollVelocity) > 0.0005 ||
      Math.abs(targetProgress - currentProgress) > 0.0002 ||
      Math.abs(targetFocus - focusBlend) > 0.0005 ||
      Math.abs(targetMouseX - smoothMouseX) > 0.0005 ||
      Math.abs(targetMouseY - smoothMouseY) > 0.0005;

    if (!activeMotion && needsRender <= 0) return;
    if (needsRender > 0) needsRender--;

    sampleCorridor(currentProgress);

    if (focusBlend > 0.001 && (focusedIndex >= 0 || focusBlend > 0)) {
      const activeMeta = stationMeta[focusedIndex >= 0 ? focusedIndex : Math.round(currentProgress)];
      if (activeMeta) {
        camPosVec.lerp(activeMeta.focusPos, focusBlend);
        lookVec.lerp(activeMeta.focusLook, focusBlend);
      }
    }

    // Position the 3 hero SpotLights on distinct artworks around viewer, keeping shadow-casting spotlight[1] on the focused/hero work
    const anchor = focusedIndex >= 0
      ? focusedIndex
      : Math.max(1, Math.min(WORKS.length - 2, Math.round(currentProgress)));
    const activeIndices = [
      anchor === 0 ? 2 : anchor - 1,
      anchor,
      anchor === WORKS.length - 1 ? WORKS.length - 3 : anchor + 1
    ];
    spotPool.forEach((sl, sIdx) => {
      const st = stationMeta[activeIndices[sIdx]];
      if (st) {
        sl.position.copy(st.spotLightPos);
        sl.target.position.copy(st.spotTargetPos);
        sl.target.updateMatrixWorld();
      }
    });

    forwardVec.subVectors(lookVec, camPosVec).normalize();
    rightVec.crossVectors(forwardVec, worldUp).normalize();

    const parallaxScale = 1 - focusBlend * 0.72;
    camPosVec.addScaledVector(rightVec, smoothMouseX * 0.16 * parallaxScale);
    camPosVec.y += -smoothMouseY * 0.05 * parallaxScale;
    lookVec.addScaledVector(rightVec, smoothMouseX * 0.68 * parallaxScale);
    lookVec.y += -smoothMouseY * 0.34 * parallaxScale;

    if (focusedIndex < 0) syncHudIfChanged(Math.round(currentProgress));
    camera.position.copy(camPosVec);
    camera.lookAt(lookVec);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);

  return {
    goToIndex: (i) => snapToIndex(i),
    step: (delta) => snapToIndex(Math.round(targetProgress) + delta),
    focusIndex: (i) => setFocusIndex(i),
    goToCollection: (colId) => {
      const idx = WORKS.findIndex((w) => w.collectionId === colId);
      if (idx >= 0) snapToIndex(idx);
    }
  };
}

function createFallbackGalleryController() {
  function syncFallback(idx) {
    const prev = WORKS[(idx - 1 + WORKS.length) % WORKS.length];
    const curr = WORKS[idx];
    const next = WORKS[(idx + 1) % WORKS.length];
    const fbPrev = document.getElementById("fb-prev");
    const fbCenter = document.getElementById("fb-center");
    const fbNext = document.getElementById("fb-next");
    const fbLink = document.getElementById("fb-center-link");
    if (fbPrev) fbPrev.src = prev.src;
    if (fbCenter) { fbCenter.src = curr.src; fbCenter.alt = curr.title; }
    if (fbNext) fbNext.src = next.src;
    if (fbLink) fbLink.href = `#work/${curr.id}`;
    updateGalleryHUD(idx);
  }
  syncFallback(state.activeWorkIndex);
  return {
    goToIndex: (i) => syncFallback(Math.max(0, Math.min(WORKS.length - 1, i))),
    goToCollection: (colId) => {
      const idx = WORKS.findIndex((w) => w.collectionId === colId);
      if (idx >= 0) syncFallback(idx);
    }
  };
}

function updateGalleryHUD(index) {
  state.activeWorkIndex = index;
  const work = WORKS[index] || WORKS[0];
  const isFocused = state.focusedWorkIndex === index;
  const counterEl = document.getElementById("hud-counter");
  const hintEl = document.getElementById("hud-hint");
  const colEl = document.getElementById("hud-collection");
  const titleEl = document.getElementById("hud-work-title");
  const codeEl = document.getElementById("hud-work-code");
  const actionEl = document.getElementById("hud-work-action");
  const pillEl = document.getElementById("hud-work-pill");
  const dotsEl = document.getElementById("step-dots");

  if (counterEl) counterEl.textContent = `FLOOR 1 · ${String(index + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`;
  if (hintEl) hintEl.textContent = isFocused ? "Click the print again to open it · Esc to walk" : "Scroll, drag, or use arrow keys to walk";
  if (colEl) colEl.textContent = work.collectionName;
  if (titleEl) titleEl.textContent = work.title;
  if (codeEl) codeEl.textContent = work.code;
  if (actionEl) actionEl.textContent = isFocused ? "↗" : "+";
  if (pillEl) pillEl.href = `#work/${work.id}`;

  if (dotsEl) {
    if (!dotsEl.dataset.ready) {
      dotsEl.innerHTML = WORKS.map(
        (w, i) => `
          <button type="button" data-step-dot="${i}" aria-label="${w.title}"
            class="h-1.5 rounded-full transition-all duration-300 w-1.5 bg-white/30 hover:bg-white/60"></button>`
      ).join("");
      dotsEl.querySelectorAll("[data-step-dot]").forEach((btn) => {
        btn.addEventListener("click", () => galleryController?.goToIndex(Number(btn.dataset.stepDot)));
      });
      dotsEl.dataset.ready = "1";
    }
    dotsEl.querySelectorAll("[data-step-dot]").forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle("w-5", active);
      btn.classList.toggle("bg-[#FFFBF0]", active);
      btn.classList.toggle("w-1.5", !active);
      btn.classList.toggle("bg-[#F8F1E7]/35", !active);
    });
  }
}

// ---------- PDF DESIGN MOTIFS (SVGs) ----------
const DAMASK_SVG_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23FFFBF0' stroke-opacity='0.075' stroke-width='1.1'%3E%3Cpath d='M24 44c10 0 13-13 5-21-4-4-7-8-11-6-3 2 1 8-2 11-5 7-2 16 8 16z'/%3E%3Ccircle cx='23' cy='31' r='3'/%3E%3Cpath d='M72 92c10 0 13-13 5-21-4-4-7-8-11-6-3 2 1 8-2 11-5 7-2 16 8 16z'/%3E%3Ccircle cx='71' cy='79' r='3'/%3E%3Ccircle cx='72' cy='24' r='4'/%3E%3Ccircle cx='24' cy='72' r='4'/%3E%3C/g%3E%3C/svg%3E")`;

const MANDALA_SVG = `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
  <circle cx="100" cy="100" r="88" stroke="#FFFBF0" stroke-opacity="0.16" stroke-width="1"/>
  <circle cx="100" cy="100" r="62" stroke="#FFFBF0" stroke-opacity="0.18" stroke-width="1"/>
  <circle cx="100" cy="100" r="34" stroke="#FFFBF0" stroke-opacity="0.22" stroke-width="1.2"/>
  <g stroke="#FFFBF0" stroke-opacity="0.2" stroke-width="1.1">
    ${Array.from({ length: 12 }, (_, k) => `<path d="M100 38 Q114 66 100 100 Q86 66 100 38 Z" transform="rotate(${k * 30} 100 100)"/>`).join("")}
    ${Array.from({ length: 16 }, (_, k) => `<path d="M100 12 Q108 32 100 50 Q92 32 100 12 Z" transform="rotate(${k * 22.5} 100 100)"/>`).join("")}
  </g>
</svg>`;

const KOLAM_BADGE_SVG = `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 shrink-0">
  <path d="M18 3C22 10 26 14 33 18C26 22 22 26 18 33C14 26 10 22 3 18C10 14 14 10 18 3Z" stroke="#FFFBF0" stroke-width="1.3"/>
  <circle cx="18" cy="18" r="2.2" fill="#FFFBF0"/>
  <circle cx="18" cy="10" r="1.1" fill="#F8F1E7" fill-opacity="0.7"/>
  <circle cx="18" cy="26" r="1.1" fill="#F8F1E7" fill-opacity="0.7"/>
  <circle cx="10" cy="18" r="1.1" fill="#F8F1E7" fill-opacity="0.7"/>
  <circle cx="26" cy="18" r="1.1" fill="#F8F1E7" fill-opacity="0.7"/>
</svg>`;

// ---------- VIEW RENDERERS (WORKS, WORK DETAIL, AWARDS, ABOUT) ----------
function renderWorksPage() {
  const container = document.getElementById("content-view");
  const featured = WORKS[0];
  const filtered = WORKS.filter((w) => {
    const matchCol = state.worksFilter === "all" || w.collectionId === state.worksFilter;
    const q = state.worksSearch.trim().toLowerCase();
    const matchQ = !q || w.title.toLowerCase().includes(q) || w.location.toLowerCase().includes(q) || w.collectionName.toLowerCase().includes(q);
    return matchCol && matchQ;
  });

  const grouped = COLLECTIONS.map((col) => ({
    ...col,
    items: filtered.filter((w) => w.collectionId === col.id)
  })).filter((g) => g.items.length > 0);

  container.innerHTML = `
    <div class="max-w-[1320px] mx-auto px-4 sm:px-8 pt-24 sm:pt-28 pb-24">
      <!-- Split Hero Banner (Bordeaux Velvet & Ivory Whisper PDF Palette) -->
      <div class="rounded-2xl border border-[#53161D]/70 bg-[#14080A] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
        <div class="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center relative">
          <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F8F1E7]/70 mb-4">
            <span class="text-[#FFFBF0]">✦</span>
            <span>Curated Monograph</span>
          </div>
          <h1 class="text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#FFFBF0] leading-[0.95]">
            Selected<br />works.
          </h1>
          <p class="mt-5 text-sm sm:text-base text-[#F8F1E7]/78 leading-relaxed max-w-sm">
            Explore Jayathra Photography’s curated series across high-altitude landscapes, urban dusk, and architectural form.
          </p>
          <div class="mt-8">
            <button id="scroll-to-catalog" type="button"
              class="px-6 py-3 rounded-full bg-[#53161D] border border-[#FFFBF0]/25 text-[#FFFBF0] text-xs font-semibold tracking-wide hover:bg-[#5B0F18] transition-colors inline-flex items-center gap-2">
              Browse works <span>&darr;</span>
            </button>
          </div>
        </div>
        <div class="lg:col-span-7 relative bg-[#5B0F18] min-h-[320px] sm:min-h-[400px] flex items-center justify-center p-8 sm:p-12 overflow-hidden"
          style="background-image: ${DAMASK_SVG_BG}, radial-gradient(circle at 50% 42%, rgba(255,251,240,0.12), rgba(11,11,11,0.52));">
          <div class="pointer-events-none absolute -right-16 -top-16 w-64 h-64 opacity-40">${MANDALA_SVG}</div>
          <a href="#work/${featured.id}" class="relative z-10 block max-w-[380px] w-full shadow-2xl border-4 border-[#0B0B0B] ring-1 ring-[#FFFBF0]/20 hover:scale-[1.02] transition-transform duration-500">
            <img src="${featured.src}" alt="${featured.title}" class="w-full ${featured.aspect} object-cover" />
          </a>
          <a href="#work/${featured.id}"
            class="absolute bottom-5 right-5 z-20 px-4 py-2.5 rounded-xl bg-[#0B0B0B]/88 backdrop-blur-md border border-[#F8F1E7]/20 hover:border-[#FFFBF0]/50 flex items-center gap-4 transition-colors">
            <div>
              <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#F8F1E7]/65">✦ Featured study</span>
              <strong class="block text-sm font-medium text-[#FFFBF0]">${featured.title}</strong>
            </div>
            <span class="w-7 h-7 rounded-full border border-[#F8F1E7]/25 text-[#FFFBF0] flex items-center justify-center text-xs">&nearr;</span>
          </a>
        </div>
      </div>

      <!-- Filter & Search Bar -->
      <div id="works-catalog-top" class="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" data-filter="all"
            class="px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
              state.worksFilter === "all"
                ? "bg-[#53161D] text-[#FFFBF0] border-[#FFFBF0]/35"
                : "border-[#F8F1E7]/20 text-[#F8F1E7]/75 hover:border-[#FFFBF0]/45 hover:text-[#FFFBF0]"
            }">All works</button>
          ${COLLECTIONS.map(
            (col) => `
            <button type="button" data-filter="${col.id}"
              class="px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                state.worksFilter === col.id
                  ? "bg-[#53161D] text-[#FFFBF0] border-[#FFFBF0]/35"
                  : "border-[#F8F1E7]/20 text-[#F8F1E7]/75 hover:border-[#FFFBF0]/45 hover:text-[#FFFBF0]"
              }">${col.name}</button>`
          ).join("")}
        </div>
        <div class="relative w-full md:w-64">
          <input id="works-search-input" type="search" placeholder="Search works" value="${state.worksSearch}"
            class="w-full px-4 py-2 rounded-full bg-[#14080A] border border-[#53161D]/70 text-xs text-[#FFFBF0] placeholder:text-[#F8F1E7]/45 focus:outline-none focus:border-[#FFFBF0]/50" />
        </div>
      </div>

      <p class="mt-4 font-mono text-xs text-[#F8F1E7]/65">${filtered.length} ${filtered.length === 1 ? "work" : "works"}</p>

      <!-- Grouped Collection Grids -->
      <div class="mt-8 space-y-16">
        ${
          grouped.length > 0
            ? grouped
                .map(
                  (g) => `
                  <section>
                    <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#53161D]/65">
                      <div class="flex items-center gap-3">
                        ${KOLAM_BADGE_SVG}
                        <h2 class="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#FFFBF0]">${g.name}</h2>
                      </div>
                      <p class="text-xs sm:text-sm text-[#F8F1E7]/70">${g.description}</p>
                    </div>
                    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      ${g.items
                        .map(
                          (item) => `
                          <a href="#work/${item.id}" class="group block rounded-2xl bg-[#14080A] border border-[#53161D]/60 hover:border-[#FFFBF0]/40 p-4 transition-all">
                            <div class="overflow-hidden rounded-xl bg-[#0B0B0B] ${item.aspect}">
                              <img src="${item.src}" alt="${item.title}" loading="lazy"
                                class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                            </div>
                            <div class="mt-4 flex items-baseline justify-between gap-3">
                              <div>
                                <h3 class="text-base font-semibold tracking-[-0.02em] text-[#FFFBF0] group-hover:text-[#F8F1E7]">${item.title}</h3>
                                <p class="font-mono text-[11px] text-[#F8F1E7]/65 mt-1">${item.location} · ${item.year}</p>
                              </div>
                              <span class="font-mono text-xs text-[#F8F1E7]/50 shrink-0">${item.code}</span>
                            </div>
                          </a>`
                        )
                        .join("")}
                    </div>
                  </section>`
                )
                .join("")
            : `<p class="py-16 text-center text-sm text-[#F8F1E7]/70">No works match that search.</p>`
        }
      </div>
    </div>`;

  document.getElementById("scroll-to-catalog")?.addEventListener("click", () => {
    document.getElementById("works-catalog-top")?.scrollIntoView({ behavior: "smooth" });
  });

  container.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.worksFilter = btn.dataset.filter;
      renderWorksPage();
    });
  });

  const searchInput = document.getElementById("works-search-input");
  searchInput?.addEventListener("input", (e) => {
    const caret = e.target.selectionStart;
    state.worksSearch = e.target.value;
    renderWorksPage();
    const nextInput = document.getElementById("works-search-input");
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(caret, caret);
    }
  });
}

function renderWorkDetailPage(workId) {
  const idx = Math.max(0, WORKS.findIndex((w) => w.id === workId));
  const work = WORKS[idx] || WORKS[0];
  const prevWork = WORKS[(idx - 1 + WORKS.length) % WORKS.length];
  const nextWork = WORKS[(idx + 1) % WORKS.length];
  const container = document.getElementById("content-view");

  container.innerHTML = `
    <div class="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      <!-- Left 50% Exhibition Artwork Stage (Burgundy Velvet + Mandala Halo) -->
      <div class="lg:col-span-6 relative min-h-[480px] lg:h-screen lg:sticky lg:top-0 bg-[#5B0F18] overflow-hidden flex items-center justify-center p-8 sm:p-14"
        style="background-image: ${DAMASK_SVG_BG}, radial-gradient(circle at 50% 42%, rgba(255,251,240,0.14), rgba(11,11,11,0.72));">
        <div class="pointer-events-none absolute w-[420px] h-[420px] opacity-35">${MANDALA_SVG}</div>
        <div class="relative z-10 max-w-[460px] w-full">
          <div class="p-3 sm:p-4 bg-[#FFFBF0] shadow-[0_28px_64px_rgba(0,0,0,0.72)] ring-8 ring-[#3A0F15]">
            <img src="${work.src}" alt="${work.title}" class="w-full ${work.aspect} object-cover block" />
          </div>
        </div>

        <a href="#gallery"
          class="absolute top-20 sm:top-24 left-4 sm:left-6 z-20 px-4 py-1.5 rounded-full bg-[#0B0B0B]/85 backdrop-blur-md border border-[#F8F1E7]/20 text-xs font-medium text-[#FFFBF0] hover:border-[#FFFBF0]/50 transition-colors">
          &lsaquo; Gallery
        </a>

        <button id="open-full-view" type="button"
          class="absolute top-20 sm:top-24 right-4 sm:right-6 z-20 px-4 py-1.5 rounded-full bg-[#0B0B0B]/85 backdrop-blur-md border border-[#F8F1E7]/20 text-xs font-medium text-[#F8F1E7] hover:border-[#FFFBF0]/50 transition-colors">
          Full view
        </button>

        <div class="absolute bottom-5 inset-x-4 sm:inset-x-6 z-20 flex items-center justify-between gap-2">
          <a href="#work/${prevWork.id}"
            class="px-4 py-2 rounded-full bg-[#0B0B0B]/85 backdrop-blur-md border border-[#F8F1E7]/20 text-xs font-medium text-[#F8F1E7] hover:border-[#FFFBF0]/50 transition-colors">
            &larr; ${prevWork.title}
          </a>
          <a href="#work/${nextWork.id}"
            class="px-4 py-2 rounded-full bg-[#0B0B0B]/85 backdrop-blur-md border border-[#F8F1E7]/20 text-xs font-medium text-[#F8F1E7] hover:border-[#FFFBF0]/50 transition-colors">
            ${nextWork.title} &rarr;
          </a>
        </div>
      </div>

      <!-- Right 50% Editorial Story & EXIF Metadata (Deep Black + Bordeaux Surface) -->
      <div class="lg:col-span-6 pt-10 lg:pt-32 pb-16 px-5 sm:px-10 lg:px-14 bg-[#0B0B0B] flex flex-col justify-center">
        <div class="max-w-xl mx-auto w-full">
          <div class="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#F8F1E7]/70">
            <span>✦ ${work.collectionName}</span>
            <span>${work.code}</span>
          </div>

          <h1 class="mt-3 text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#FFFBF0]">${work.title}</h1>
          <p class="mt-5 text-sm sm:text-base text-[#F8F1E7]/82 leading-relaxed">${work.description}</p>

          <!-- Field & Technical Notes -->
          <div class="mt-8 p-6 rounded-2xl border border-[#53161D]/75 bg-[#14080A] space-y-4">
            <h2 class="font-mono text-xs uppercase tracking-[0.18em] text-[#F8F1E7]/70">Field &amp; Technical Notes</h2>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt class="font-mono text-[11px] uppercase text-[#F8F1E7]/50">Location</dt>
                <dd class="mt-1 text-[#FFFBF0]">${work.location}</dd>
              </div>
              <div>
                <dt class="font-mono text-[11px] uppercase text-[#F8F1E7]/50">Year</dt>
                <dd class="mt-1 text-[#FFFBF0]">${work.year}</dd>
              </div>
              <div>
                <dt class="font-mono text-[11px] uppercase text-[#F8F1E7]/50">Camera &amp; Lens</dt>
                <dd class="mt-1 text-[#FFFBF0]">${work.camera}</dd>
              </div>
              <div>
                <dt class="font-mono text-[11px] uppercase text-[#F8F1E7]/50">Exposure</dt>
                <dd class="mt-1 font-mono text-xs text-[#F8F1E7]">${work.settings}</dd>
              </div>
            </dl>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a href="#works"
              class="px-6 py-3 rounded-full bg-[#53161D] border border-[#FFFBF0]/25 text-[#FFFBF0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#5B0F18] transition-colors">
              All Works
            </a>
            <a href="mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(`Exhibition inquiry: ${work.title} (${work.code})`)}"
              class="px-6 py-3 rounded-full border border-[#F8F1E7]/25 text-xs font-medium text-[#F8F1E7] hover:border-[#FFFBF0]/55 hover:text-[#FFFBF0] transition-colors">
              Exhibition &amp; Commission Inquiry
            </a>
          </div>
        </div>
      </div>
    </div>`;

  document.getElementById("open-full-view")?.addEventListener("click", () => {
    const lb = document.getElementById("full-lightbox");
    const img = document.getElementById("full-lb-img");
    const cap = document.getElementById("full-lb-caption");
    if (img) { img.src = work.src; img.alt = work.title; }
    if (cap) cap.textContent = `${work.title} · ${work.location} · ${work.camera}`;
    lb?.classList.remove("hidden");
    lb?.classList.add("flex");
  });
}

function renderAwardsPage() {
  const container = document.getElementById("content-view");
  container.innerHTML = `
    <div class="relative max-w-[1320px] mx-auto px-4 sm:px-8 pt-24 sm:pt-32 pb-24 overflow-hidden">
      <div class="pointer-events-none absolute -right-24 top-12 w-80 h-80 opacity-30">${MANDALA_SVG}</div>

      <div class="relative z-10 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F8F1E7]/75">
        <span class="text-[#FFFBF0]">✦</span>
        <span>Recognition &amp; Exhibitions</span>
      </div>
      <h1 class="relative z-10 mt-3 text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-[#FFFBF0]">Awards &amp; honors.</h1>

      <!-- Featured Honored Monograph -->
      <div class="relative z-10 mt-10 rounded-2xl border border-[#53161D]/75 bg-[#5B0F18] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
        style="background-image: ${DAMASK_SVG_BG};">
        <div class="lg:col-span-6 h-full">
          <img src="images/work-coast.jpg" alt="Basalt Stillness coastal photograph" class="w-full h-full min-h-[280px] max-h-[380px] object-cover" />
        </div>
        <div class="lg:col-span-6 p-8 sm:p-12 space-y-4">
          <span class="font-mono text-xs uppercase tracking-[0.18em] text-[#F8F1E7]/75">✦ Featured Monograph · 2024–2026</span>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#FFFBF0]">Basalt Stillness &amp; Alpine Studies</h2>
          <p class="text-sm sm:text-base text-[#F8F1E7]/85 leading-relaxed">
            Recognized by the Sony World Photography Awards, Leica Oskar Barnack Award, and Nordic Light Festival for quiet long-exposure studies of Atlantic shores and high-altitude ridges.
          </p>
          <div class="pt-2">
            <a href="#work/basalt-stillness" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B0B0B]/70 border border-[#FFFBF0]/30 text-xs font-medium text-[#FFFBF0] hover:bg-[#0B0B0B] transition-colors">
              View photograph &rarr;
            </a>
          </div>
        </div>
      </div>

      <!-- Honors List -->
      <section class="relative z-10 mt-16">
        <div class="flex items-center gap-3 pb-4 border-b border-[#53161D]/70">
          ${KOLAM_BADGE_SVG}
          <h2 class="font-mono text-xs uppercase tracking-[0.2em] text-[#F8F1E7]/75">Honors &amp; Shortlists</h2>
        </div>
        <div>
          ${AWARDS.map(
            (a) => `
            <div class="py-6 border-b border-[#53161D]/45 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline">
              <span class="md:col-span-2 font-mono text-xs text-[#F8F1E7]/65">${a.year}</span>
              <div class="md:col-span-6">
                <h3 class="text-lg font-semibold tracking-[-0.02em] text-[#FFFBF0]">${a.title}</h3>
                <p class="text-xs text-[#F8F1E7]/65 mt-1">${a.category} — <span class="text-[#FFFBF0]">${a.work}</span></p>
              </div>
              <span class="md:col-span-4 md:text-right font-mono text-xs text-[#F8F1E7]/65">${a.location}</span>
            </div>`
          ).join("")}
        </div>
      </section>

      <!-- Exhibitions -->
      <section class="relative z-10 mt-16">
        <div class="flex items-center gap-3 mb-6">
          ${KOLAM_BADGE_SVG}
          <h2 class="font-mono text-xs uppercase tracking-[0.2em] text-[#F8F1E7]/75">Selected Exhibitions</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${EXHIBITIONS.map(
            (ex) => `
            <div class="p-6 rounded-2xl border border-[#53161D]/70 bg-[#14080A] flex flex-col justify-between gap-4">
              <div class="flex items-center justify-between font-mono text-xs text-[#F8F1E7]/65">
                <span>${ex.year}</span>
                <span>${ex.city}</span>
              </div>
              <div>
                <h3 class="text-xl font-semibold tracking-[-0.02em] text-[#FFFBF0]">${ex.title}</h3>
                <p class="text-sm text-[#F8F1E7]/70 mt-1">${ex.venue}</p>
              </div>
            </div>`
          ).join("")}
        </div>
      </section>
    </div>`;
}

function renderAboutPage() {
  const container = document.getElementById("content-view");
  container.innerHTML = `
    <div class="relative max-w-[1220px] mx-auto px-4 sm:px-8 pt-28 sm:pt-36 pb-24 overflow-hidden">
      <div class="pointer-events-none absolute -left-24 top-20 w-80 h-80 opacity-25">${MANDALA_SVG}</div>

      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div class="lg:col-span-6 space-y-6">
          <div class="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F8F1E7]/75">
            <span class="text-[#FFFBF0]">✦</span>
            <span>${STUDIO_CONFIG.brand}</span>
          </div>
          <h1 class="text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#FFFBF0] leading-[0.98]">
            Light in three collections.
          </h1>
          <p class="text-sm sm:text-base text-[#F8F1E7]/82 leading-relaxed max-w-lg">
            Jayathra Photography is a fine-art and editorial photography studio working between Zurich, Reykjavik, and Tokyo. Open Air follows high-altitude weather and coastlines, After Hours traces urban transit and dusk, and Form &amp; Light studies architectural shadow.
          </p>
          <p class="text-sm sm:text-base text-[#F8F1E7]/82 leading-relaxed max-w-lg">
            Walk through the 3D exhibition corridor or browse the selected works archive to explore field notes, camera settings, and full-frame studies.
          </p>

          <div class="pt-4 grid grid-cols-3 gap-6 border-t border-[#53161D]/65 max-w-lg text-xs">
            <div>
              <span class="block font-mono text-[#F8F1E7]/55 uppercase">Primary Kit</span>
              <span class="block text-[#FFFBF0] mt-1">Hasselblad X2D<br/>Leica M11 &amp; M6</span>
            </div>
            <div>
              <span class="block font-mono text-[#F8F1E7]/55 uppercase">Editions</span>
              <span class="block text-[#FFFBF0] mt-1">Archival Cotton<br/>Signed &amp; Numbered</span>
            </div>
            <div>
              <span class="block font-mono text-[#F8F1E7]/55 uppercase">Contact</span>
              <a href="mailto:${STUDIO_CONFIG.email}" class="block text-[#FFFBF0] hover:text-[#F8F1E7] mt-1 underline underline-offset-4">Studio Email</a>
            </div>
          </div>

          <div class="pt-2">
            <a href="#gallery"
              class="inline-block px-6 py-3 rounded-lg bg-[#53161D] border border-[#FFFBF0]/25 hover:bg-[#5B0F18] text-xs font-semibold text-[#FFFBF0] transition-colors">
              Enter the gallery
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="overflow-hidden rounded-xl border border-[#53161D]/75 bg-[#14080A] max-w-[460px] lg:ml-auto shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
            <img src="images/about-portrait.jpg" alt="Jayathra Photography studio portrait" class="w-full aspect-[3/4] object-cover" />
          </div>
        </div>
      </div>
    </div>`;
}

// ---------- HASH ROUTER ----------
function handleRoute() {
  const hash = window.location.hash || "#gallery";
  const galleryView = document.getElementById("gallery-view");
  const contentView = document.getElementById("content-view");

  if (hash.startsWith("#gallery")) {
    galleryView.classList.remove("hidden");
    contentView.classList.add("hidden");
    updateActiveNav("gallery");
    document.title = "Gallery — Jayathra Photography";

    const colId = hash.split("/")[1];
    if (colId && galleryController) {
      galleryController.goToCollection(colId);
    }
    return;
  }

  galleryView.classList.add("hidden");
  contentView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });

  if (hash.startsWith("#work/")) {
    const workId = hash.slice("#work/".length);
    updateActiveNav("works");
    const work = WORKS.find((w) => w.id === workId);
    document.title = `${work ? work.title : "Work"} — Jayathra Photography`;
    renderWorkDetailPage(workId);
  } else if (hash === "#works") {
    updateActiveNav("works");
    document.title = "Works — Jayathra Photography";
    renderWorksPage();
  } else if (hash === "#awards") {
    updateActiveNav("awards");
    document.title = "Awards — Jayathra Photography";
    renderAwardsPage();
  } else if (hash === "#about") {
    updateActiveNav("about");
    document.title = "About — Jayathra Photography";
    renderAboutPage();
  } else {
    window.location.hash = "#gallery";
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  setupNavigationChrome();
  updateGalleryHUD(0);

  document.getElementById("prev-work")?.addEventListener("click", () => {
    galleryController?.step ? galleryController.step(-1) : galleryController?.goToIndex(state.activeWorkIndex - 1);
  });
  document.getElementById("next-work")?.addEventListener("click", () => {
    galleryController?.step ? galleryController.step(1) : galleryController?.goToIndex(state.activeWorkIndex + 1);
  });
  document.getElementById("hud-work-pill")?.addEventListener("click", (e) => {
    if (!galleryController?.focusIndex) return;
    e.preventDefault();
    if (state.focusedWorkIndex === state.activeWorkIndex) {
      const w = WORKS[state.activeWorkIndex];
      if (w) navigateWithTransition(`#work/${w.id}`);
    } else {
      galleryController.focusIndex(state.activeWorkIndex);
    }
  });

  galleryController = await init3DGallery();
  window.addEventListener("hashchange", handleRoute);
  handleRoute();

  // Dismiss initial loader cleanly
  setTimeout(() => {
    document.getElementById("page-loader")?.classList.add("is-done");
  }, 350);
});
