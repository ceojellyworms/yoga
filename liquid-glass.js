(() => {
  const root = document.documentElement;
  const supportsGlass = CSS.supports("backdrop-filter", "blur(1px)")
    || CSS.supports("-webkit-backdrop-filter", "blur(1px)");

  root.classList.add(supportsGlass ? "has-liquid-glass" : "glass-fallback");
})();
