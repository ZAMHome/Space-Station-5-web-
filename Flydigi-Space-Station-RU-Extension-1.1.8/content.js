(() => {
  const host = location.hostname;
  const keyboardSite = host === "keyboard.flydigi.com";
  const LANGUAGE_KEY = keyboardSite ? "keyboard.standalone.locale" : "flydigi:display-language";
  const ORIGINAL_KEY = keyboardSite ? "flydigi:display-language:original:keyboard" : "flydigi:display-language:original";
  function browserOriginal() {
    if (!keyboardSite) return "en";
    const lang = (navigator.language || "en").toLowerCase();
    if (lang === "ru" || lang.startsWith("ru-")) return "ru";
    if (lang.startsWith("zh-tw") || lang.startsWith("zh-hk") || lang.startsWith("zh-mo") || lang === "zh-hant") return "zh-Hant";
    if (lang.startsWith("zh")) return "zh-Hans";
    if (lang.startsWith("ko")) return "ko";
    if (lang.startsWith("ja")) return "ja";
    if (lang === "pol" || lang.startsWith("pl")) return "pol";
    return "en";
  }
  function readState() {
    let current = browserOriginal(), original = browserOriginal();
    try {
      current = localStorage.getItem(LANGUAGE_KEY) || current;
      original = localStorage.getItem(ORIGINAL_KEY) || (current === "ru" ? "en" : current);
    } catch (_) {}
    return {language: current, original, russian: current === "ru", site: keyboardSite ? "keyboard" : "space-station"};
  }
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || !["get-state", "toggle"].includes(message.type)) return;
    if (message.type === "get-state") { sendResponse(readState()); return; }
    try {
      const state = readState();
      if (state.russian) {
        localStorage.setItem(LANGUAGE_KEY, localStorage.getItem(ORIGINAL_KEY) || state.original || "en");
        localStorage.removeItem(ORIGINAL_KEY);
      } else {
        localStorage.setItem(ORIGINAL_KEY, state.language);
        localStorage.setItem(LANGUAGE_KEY, "ru");
      }
      sendResponse({ok: true, ...readState()});
      setTimeout(() => location.reload(), 80);
    } catch (error) { sendResponse({ok: false, error: String(error)}); }
    return true;
  });
  // Keep the standalone firmware navigation label consistent across site builds.
  function patchUpdateLabel(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.nodeValue || "";
      if (value.trim() === "Обновление") {
        node.nodeValue = value.replace("Обновление", "Обновление →");
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    if (node.nodeType === Node.ELEMENT_NODE && /^(SCRIPT|STYLE|NOSCRIPT)$/i.test(node.tagName)) return;
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) {
      const value = textNode.nodeValue || "";
      if (value.trim() === "Обновление") {
        textNode.nodeValue = value.replace("Обновление", "Обновление →");
      }
    }
  }
  const updateLabelObserver = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") patchUpdateLabel(record.target);
      for (const node of record.addedNodes || []) patchUpdateLabel(node);
    }
  });
  updateLabelObserver.observe(document, {subtree: true, childList: true, characterData: true});
  if (document.documentElement) patchUpdateLabel(document.documentElement);

  // Show the attribution only on the Space Station device-home screen.
  const CREDIT_ID = "flydigi-ru-extension-credit";
  const FLYDIGI_RUSSIA_URL = "https://vk.ru/flydigi";
  const CREDIT_URL = "https://vk.ru/@zamhomegamepad-flydigi-space-station-5-rasshirenie-dlya-chromeedge-s-ru-lok";
  function isDeviceHome() {
    if (keyboardSite || location.hostname !== "space_station.flydigi.com") return false;
    // Space Station is an SPA: its settings pages keep the same pathname.
    // The device-home component exposes stable data-spec/data-state markers.
    return !!document.querySelector(
      'main[data-spec="device-home-root"][data-state="carousel"], ' +
      'main[data-spec="device-home-root"][data-state="empty-default"]'
    );
  }
  function ensureExtensionCredit() {
    const existing = document.getElementById(CREDIT_ID);
    if (!isDeviceHome()) {
      existing?.remove();
      return;
    }
    if (!document.body || existing) return;
    const credit = document.createElement("div");
    credit.id = CREDIT_ID;
    credit.setAttribute("data-flydigi-ru-extension", "true");
    credit.style.cssText = [
      "position:fixed", "right:82px", "bottom:8px", "z-index:2147483000",
      "display:flex", "align-items:center", "gap:8px",
      "max-width:calc(100vw - 110px)", "overflow:hidden", "white-space:nowrap",
      "text-overflow:ellipsis", "font:12px/18px Arial,sans-serif",
      "color:#8792a3", "pointer-events:auto"
    ].join(";");
    function makeCreditLink(label, url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      link.style.cssText = "color:#8fb4ff;text-decoration:none;cursor:pointer";
      link.addEventListener("mouseenter", () => { link.style.textDecoration = "underline"; });
      link.addEventListener("mouseleave", () => { link.style.textDecoration = "none"; });
      return link;
    }
    credit.append(makeCreditLink("При поддержке Flydigi Russia", FLYDIGI_RUSSIA_URL));
    credit.append(makeCreditLink("Расширение V1.1.8. Русская локализация от ZAMHome", CREDIT_URL));
    document.body.append(credit);
  }
  const creditObserver = new MutationObserver(ensureExtensionCredit);
  function startCredit() {
    ensureExtensionCredit();
    if (document.body) creditObserver.observe(document.body, {childList:true,subtree:true});
  }
  // Re-check after client-side navigation between the device home and settings pages.
  for (const method of ["pushState", "replaceState"]) {
    const original = history[method].bind(history);
    history[method] = (...args) => {
      const result = original(...args);
      queueMicrotask(ensureExtensionCredit);
      return result;
    };
  }
  window.addEventListener("popstate", ensureExtensionCredit);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startCredit, {once:true});
  } else {
    startCredit();
  }

})();
