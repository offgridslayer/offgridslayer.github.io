/**
 * @OffGridSlayer — Single-file Configuration
 * Replace the URLs below once your Payhip / Fourthwall / affiliate accounts are live.
 * Leave leadFormEndpoint empty ("") to use preview mode until your form backend is connected.
 */
const CONFIG = {
  siteUrl: "https://offgridslayer.github.io",
  cheatsheetPrice: "€9", // Update price label here (e.g. "$7", "$9", "$12")
  freeSpecPdfUrl: "", // Paste Payhip/Gumroad $0 product or direct PDF URL when live
  links: {
    cheatsheetCheckout: "https://packindex.gumroad.com/l/kkzggp?wanted=true",
    gumroadSubscribe: "https://packindex.gumroad.com/subscribe",
    shop: "https://packindex.gumroad.com/",
    youtube: "https://www.youtube.com/@offgridslayer",
    instagram: "https://www.instagram.com/offgridslayer/",
    tiktok: "https://www.tiktok.com/@offgridslayer",
    ecoflow: "https://us.ecoflow.com/",
    renogy: "https://www.renogy.com/",
    bluetti: "https://www.bluettipower.com/",
    signature: "https://signaturesolar.com/",
  },
};

const CUTAWAY_SPECS = {
  roof: {
    code: "ZONE 01 · ROOF",
    status: "VERIFIED [COUNTED]",
    title: "Asymmetric Dual-Slope Roof · ~R-20.5",
    desc: "29-ga forest green ribbed steel → 2×4 flat purlins → 2×6 rafters (12' main + 7' porch) w/ R-19 Kraft batts → 1×8 T&G pine ceiling. Upgrade tip: add synthetic anti-condensation underlayment.",
  },
  stove: {
    code: "ZONE 02 · HEATING",
    status: "CRITICAL AUDIT #1 & #2",
    title: "Camp Chef Alpine Cylinder Stove · 6\" Thru-Wall",
    desc: "Firebrick-lined firebox, 5\"→6\" adapter, 24\"×24\" galvanized wall thimble + corrugated corner shields. Must upgrade: NFPA 211 hearth pad (+$120) & Class-A insulated exterior stack (+$350–$450).",
  },
  walls: {
    code: "ZONE 03 · ENVELOPE",
    status: "VERIFIED [STATED]",
    title: "2×4 @ 24\" O.C. Insulated Walls · ~R-14.5",
    desc: "1/2\" bare CDX sheathing → Knauf R-13 Kraft fiberglass batts → 1×8 T&G knotty pine (front/rear) & bright white 4'×8' paneling (ends). Add breathable WRB wrap + rain-screen siding for longevity.",
  },
  foundation: {
    code: "ZONE 04 · FOUNDATION",
    status: "VERIFIED [COUNTED]",
    title: "12 Buried PT Posts · Zero Concrete",
    desc: "8× 6×6 cabin posts + 4× continuous 4×4 porch posts buried ~3'-6\" (1.07 m) in packed pan-sand. Elevated 18\"–24\" (0.46–0.61 m) above grade for snow clearance & dry subfloor airflow.",
  },
};

/* ---------- UTM Attribution ---------- */
function getUtmParams() {
  const incoming = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content"];
  const collected = {};

  keys.forEach((k) => {
    const val = incoming.get(k);
    if (val) {
      collected[k] = val;
      try {
        sessionStorage.setItem(`ogs_${k}`, val);
      } catch (_) {}
    } else {
      try {
        const stored = sessionStorage.getItem(`ogs_${k}`);
        if (stored) collected[k] = stored;
      } catch (_) {}
    }
  });

  if (!collected.utm_source) {
    collected.utm_source = "offgridslayer_hub";
  }
  return collected;
}

function decorateUrl(baseUrl, linkKey) {
  try {
    const url = new URL(baseUrl);
    const utm = getUtmParams();
    Object.entries(utm).forEach(([k, v]) => {
      if (!url.searchParams.has(k)) url.searchParams.set(k, v);
    });
    if (!url.searchParams.has("utm_content")) {
      url.searchParams.set("utm_content", linkKey);
    }
    return url.toString();
  } catch (_) {
    return baseUrl;
  }
}

function wireOutboundLinks() {
  document.querySelectorAll("[data-outbound]").forEach((el) => {
    const key = el.getAttribute("data-outbound");
    const target = CONFIG.links[key];
    if (!target) return;
    if (key === "shop") {
      // Allow smooth scroll to shop panel if clicked on primary stack, external on button
      if (el.id === "shop-link") return;
    }
    el.setAttribute("href", decorateUrl(target, key));
    el.setAttribute("target", "_blank");
    const isAffiliate = ["ecoflow", "renogy", "bluetti", "signature"].includes(key);
    el.setAttribute("rel", isAffiliate ? "noopener noreferrer sponsored" : "noopener noreferrer");
  });

  ["direct-pdf-btn", "inline-direct-pdf-btn"].forEach((id) => {
    const pdfBtn = document.getElementById(id);
    if (!pdfBtn) return;
    if (CONFIG.freeSpecPdfUrl) {
      pdfBtn.setAttribute("href", decorateUrl(CONFIG.freeSpecPdfUrl, "free_spec_pdf"));
      pdfBtn.setAttribute("target", "_blank");
      pdfBtn.setAttribute("rel", "noopener noreferrer");
      pdfBtn.textContent = "Open Full Spec Sheet / PDF →";
    } else {
      pdfBtn.setAttribute("href", "#teardown-table");
      pdfBtn.removeAttribute("target");
      pdfBtn.textContent = "View Full Spec Table Below ↓";
    }
  });
}

/* ---------- Cutaway Interactive Hotspots ---------- */
function initCutawayHotspots() {
  const buttons = document.querySelectorAll(".hotspot");
  const codeEl = document.getElementById("spec-code");
  const statusEl = document.getElementById("spec-status");
  const titleEl = document.getElementById("spec-title");
  const descEl = document.getElementById("spec-desc");
  const layer = document.getElementById("hotspot-layer");
  const toggleBtn = document.getElementById("toggle-hotspots-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-spec");
      const spec = CUTAWAY_SPECS[key];
      if (!spec) return;
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      codeEl.textContent = spec.code;
      statusEl.textContent = spec.status;
      titleEl.textContent = spec.title;
      descEl.textContent = spec.desc;
    });
  });

  if (toggleBtn && layer) {
    toggleBtn.addEventListener("click", () => {
      const hidden = layer.classList.toggle("is-hidden");
      toggleBtn.textContent = hidden ? "Show labels" : "Hide labels";
      toggleBtn.setAttribute("aria-pressed", String(!hidden));
    });
  }
}

/* ---------- Off-Grid Solar & LiFePO4 Calculator ---------- */
function initSolarCalculator() {
  const whInput = document.getElementById("input-wh");
  const sunInput = document.getElementById("input-sun");
  const daysInput = document.getElementById("input-days");
  const tempInput = document.getElementById("input-temp");

  const whVal = document.getElementById("val-wh");
  const sunVal = document.getElementById("val-sun");
  const daysVal = document.getElementById("val-days");
  const tempVal = document.getElementById("val-temp");

  const outSolar = document.getElementById("out-solar");
  const outPanels = document.getElementById("out-panels");
  const outBattery = document.getElementById("out-battery");
  const outVolt = document.getElementById("out-volt");
  const outMppt = document.getElementById("out-mppt");
  const outCost = document.getElementById("out-cost");
  const tempAlert = document.getElementById("temp-alert");

  function fmt(num) {
    return num.toLocaleString("en-US");
  }

  function update() {
    const wh = Number(whInput.value);
    const sun = Number(sunInput.value);
    const days = Number(daysInput.value);
    const tempF = Number(tempInput.value);
    const tempC = Math.round(((tempF - 32) * 5) / 9);

    whVal.textContent = `${fmt(wh)} Wh/day`;
    sunVal.textContent = `${sun.toFixed(1)} hrs`;
    daysVal.textContent = `${days} ${days === 1 ? "day" : "days"}`;
    tempVal.textContent = `${tempF}°F (${tempC > 0 ? "+" : ""}${tempC}°C)`;

    // Conservative 76% real-world derate (MPPT + cold wiring + inverter idle draw)
    const rawSolarW = wh / (sun * 0.76);
    const panelCount = Math.max(1, Math.ceil(rawSolarW / 400));
    const arrayW = panelCount * 400;

    // 80% usable depth of discharge for LiFePO4
    const batteryKwh = Math.ceil(((wh * days) / 0.8) / 100) / 10;

    // System voltage recommendation
    let sysVolt = 12;
    let voltLabel = "12V (compact starter)";
    if (batteryKwh >= 7.5 || arrayW >= 2400) {
      sysVolt = 48;
      voltLabel = "48V (low wire loss)";
    } else if (batteryKwh >= 3.5 || arrayW >= 1200) {
      sysVolt = 24;
      voltLabel = "24V (balanced cabin)";
    }

    const mpptAmps = Math.ceil((arrayW / sysVolt) * 1.15 / 5) * 5;
    const diyEst = Math.round((panelCount * 185 + batteryKwh * 290 + 380 + mpptAmps * 4.2) / 50) * 50;

    outSolar.textContent = `${fmt(arrayW)} W`;
    outPanels.textContent = `${panelCount}× 400W panels`;
    outBattery.textContent = `${batteryKwh.toFixed(1)} kWh`;
    outVolt.textContent = voltLabel;
    outMppt.textContent = `${mpptAmps} A`;
    outCost.textContent = `$${fmt(diyEst)}`;

    if (tempF <= 32) {
      tempAlert.hidden = false;
    } else {
      tempAlert.hidden = true;
    }
  }

  [whInput, sunInput, daysInput, tempInput].forEach((el) => el.addEventListener("input", update));
  update();
}

/* ---------- Lead Magnet Modal ---------- */
function initLeadModal() {
  const modal = document.getElementById("spec-modal");
  const openBtn = document.getElementById("open-spec-modal-btn");
  const closeBtn = document.getElementById("close-spec-modal-btn");
  const directBtn = document.getElementById("direct-pdf-btn");
  if (!modal || !openBtn || !closeBtn) return;

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const subBtn = document.getElementById("modal-gumroad-subscribe-btn");
    if (subBtn) setTimeout(() => subBtn.focus(), 50);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
  if (directBtn) {
    directBtn.addEventListener("click", () => {
      if (!CONFIG.freeSpecPdfUrl) closeModal();
    });
  }
}

/* ---------- Paid Offer: Top 10 Mistakes Cheatsheet ---------- */
function initCheatsheetOffer() {
  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = CONFIG.cheatsheetPrice;
  });

  const buyBtn = document.getElementById("buy-cheatsheet-btn");
  const fallback = document.getElementById("checkout-fallback");
  if (!buyBtn || !fallback) return;

  if (!CONFIG.links.cheatsheetCheckout) {
    buyBtn.addEventListener("click", (e) => {
      e.preventDefault();
      fallback.hidden = false;
      fallback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  wireOutboundLinks();
  initCheatsheetOffer();
  initCutawayHotspots();
  initSolarCalculator();
  initLeadModal();
});
