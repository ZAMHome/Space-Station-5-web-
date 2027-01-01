(() => {
  const CHANNEL = "ZAMHOME_FSS5_APEX6_TEST";
  let ready = false;
  let settingsReady = false;
  let settings = {enabled:false, appVersion:"5.1.0.12"};

  function sendSettings() {
    if (!ready || !settingsReady) return;
    window.postMessage({
      channel:CHANNEL,
      type:"SETTINGS",
      enabled:!!settings.enabled,
      appVersion:String(settings.appVersion || "5.1.0.12")
    }, location.origin);
  }

  chrome.storage.local.get(["apex6TestEnabled","apex6AppVersion"], result => {
    settings = {
      enabled:!!result.apex6TestEnabled,
      appVersion:result.apex6AppVersion || "5.1.0.12"
    };
    settingsReady = true;
    sendSettings();
  });

  window.addEventListener("message", event => {
    if (event.source !== window || event.origin !== location.origin) return;
    const message = event.data;
    if (!message || message.channel !== CHANNEL) return;

    if (message.type === "READY") {
      ready = true;
      sendSettings();
      return;
    }

    if (message.type === "PROXY_REQUEST") {
      chrome.runtime.sendMessage({
        type:"fss5-apex6-proxy",
        id:message.id,
        method:message.method,
        body:message.body,
        appVersion:message.appVersion
      }, response => {
        const runtimeError = chrome.runtime.lastError;
        window.postMessage({
          channel:CHANNEL,
          type:"PROXY_RESPONSE",
          id:message.id,
          response:runtimeError ? {ok:false,error:runtimeError.message} : response
        }, location.origin);
      });
    }
  });

  if (window.__ZAMHOME_FSS5_APEX6_INTERCEPTOR__) {
    window.postMessage({channel:CHANNEL,type:"READY"},location.origin);
  }

  chrome.runtime.onMessage.addListener(message => {
    if (message?.type !== "set-apex6-test-mode") return;
    settings = {enabled:!!message.enabled, appVersion:message.appVersion || "5.1.0.12"};
    settingsReady = true;
    sendSettings();
  });
})();
