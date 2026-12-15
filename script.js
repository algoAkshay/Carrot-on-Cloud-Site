// Single source of truth for the Chrome Web Store and fallback zip URLs.
const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/carrot-on-cloud/glkembmpddpfbaologfmlbkebjcnakmf";
const DOWNLOAD_URL =
  "https://github.com/algoAkshay/Carrot-on-Cloud/releases/latest/download/carrot-on-cloud-extension.zip";

function bindDownloadLinks() {
  const storeLinks = document.querySelectorAll(".js-store-link");
  for (const link of storeLinks) {
    link.setAttribute("href", CHROME_WEB_STORE_URL);
  }

  const downloadLinks = document.querySelectorAll(".js-download-link");
  for (const link of downloadLinks) {
    link.setAttribute("href", DOWNLOAD_URL);
  }
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return fallbackCopy(text);
}

function fallbackCopy(text) {
  return new Promise((resolve, reject) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);

    try {
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      if (ok) {
        resolve();
      } else {
        reject(new Error("Copy command returned false"));
      }
    } catch (err) {
      document.body.removeChild(area);
      reject(err);
    }
  });
}

function showCopiedFeedback(button) {
  const original = button.dataset.originalLabel || button.textContent;
  button.dataset.originalLabel = original;
  button.textContent = "Copied";

  if (button._resetTimer) {
    clearTimeout(button._resetTimer);
  }
  button._resetTimer = setTimeout(() => {
    button.textContent = original;
  }, 2200);
}

function bindCopyButtons() {
  const copyButtons = document.querySelectorAll(".js-copy-btn");
  for (const button of copyButtons) {
    button.addEventListener("click", () => {
      const selector = button.getAttribute("data-copy-target");
      const target = selector ? document.querySelector(selector) : null;
      const text = target ? target.textContent.trim() : "";
      if (!text) return;

      copyText(text)
        .then(() => showCopiedFeedback(button))
        .catch(() => {});
    });
  }

  const pageUrlButtons = document.querySelectorAll(".js-copy-page-url");
  for (const button of pageUrlButtons) {
    button.addEventListener("click", () => {
      copyText(window.location.href)
        .then(() => showCopiedFeedback(button))
        .catch(() => {});
    });
  }
}

function updateMobileExperience() {
  const isSmallOrTouch = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
  const notice = document.getElementById("mobile-notice");
  const desktopActions = document.querySelectorAll(".desktop-only-action");
  const mobileActions = document.querySelectorAll(".mobile-only-action");
  const mailtoLinks = document.querySelectorAll(".js-mailto-link");

  if (notice) {
    notice.hidden = !isSmallOrTouch;
  }

  for (const el of desktopActions) {
    el.hidden = isSmallOrTouch;
  }

  for (const el of mobileActions) {
    el.hidden = !isSmallOrTouch;
  }

  const pageUrl = window.location.href;
  const subject = encodeURIComponent("Carrot on Cloud — Chrome extension install guide");
  const body = encodeURIComponent(`Open this page in Chrome on a computer to install Carrot on Cloud:\n${pageUrl}`);
  for (const link of mailtoLinks) {
    link.setAttribute("href", `mailto:?subject=${subject}&body=${body}`);
  }
}

function initHeroAnimation() {
  const table = document.getElementById("hero-example-table");
  if (!table) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    table.classList.add("is-revealed");
    return;
  }

  table.classList.add("is-animating");
  requestAnimationFrame(() => {
    setTimeout(() => {
      table.classList.remove("is-animating");
      table.classList.add("is-revealed");
    }, 220);
  });
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = next;

  const toggle = document.querySelector(".js-theme-toggle");
  if (toggle) {
    if (next === "dark") {
      toggle.textContent = "Light mode";
      toggle.setAttribute("aria-label", "Switch to light mode");
    } else {
      toggle.textContent = "Dark mode";
      toggle.setAttribute("aria-label", "Switch to dark mode");
    }
  }
}

function initThemeToggle() {
  let initial = "dark";
  try {
    if (localStorage.getItem("carrot-theme") === "light") {
      initial = "light";
    }
  } catch {}
  applyTheme(initial);

  const toggle = document.querySelector(".js-theme-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("carrot-theme", next);
    } catch {}
  });
}

initThemeToggle();
bindDownloadLinks();
bindCopyButtons();
updateMobileExperience();
initHeroAnimation();

window.addEventListener("resize", updateMobileExperience);
