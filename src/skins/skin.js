// Skins are pure CSS scoped under html[data-skin="..."]; "default" is the original look.
// The choice lives on the user's account. localStorage only caches it so a reload
// does not flash Classic while /me is loading.
export const SKINS = [
  { id: "default", label: "Classic" },
  { id: "a", label: "Runner HUD" },
  { id: "b", label: "Print Zine" }
];

const CACHE_KEY = "mambasplit.skin";

// Fonts are loaded per skin, non-blocking (<link> + display=swap) instead of CSS @import,
// so only the active skin's families are ever requested.
const FONT_URLS = {
  default: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap",
  a: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=Chakra+Petch:wght@600;700&family=JetBrains+Mono:wght@400;700&display=swap",
  b: "https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&family=Space+Mono:wght@400;700&display=swap"
};

function ensureFonts(id) {
  if (document.querySelector(`link[data-skin-font="${id}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = FONT_URLS[id];
  link.setAttribute("data-skin-font", id);
  document.head.appendChild(link);
}

export function normalizeSkin(id) {
  return SKINS.some((s) => s.id === id) ? id : "default";
}

export function getCachedSkin() {
  try {
    return normalizeSkin(window.localStorage.getItem(CACHE_KEY));
  } catch {
    return "default";
  }
}

export function applySkin(id) {
  const skin = normalizeSkin(id);
  ensureFonts(skin);
  document.documentElement.setAttribute("data-skin", skin);
  try {
    window.localStorage.setItem(CACHE_KEY, skin);
  } catch {
    // storage unavailable
  }
}
