(() => {
  const CHANNEL = "ZAMHOME_FSS5_APEX6_TEST";
  if (window.__ZAMHOME_FSS5_APEX6_INTERCEPTOR__) return;
  window.__ZAMHOME_FSS5_APEX6_INTERCEPTOR__ = true;

  let settings = {enabled:false,appVersion:"5.1.0.12"};
  let nextId = 1;
  const pending = new Map();

  function post(type, data={}) {
    window.postMessage({channel:CHANNEL,type,...data}, location.origin);
  }

  window.addEventListener("message", event => {
    if (event.source !== window || event.origin !== location.origin) return;
    const message = event.data;
    if (!message || message.channel !== CHANNEL) return;
    if (message.type === "SETTINGS") {
      settings = {enabled:!!message.enabled,appVersion:String(message.appVersion || "5.1.0.12")};
      console.info("[ZAMHome APEX6] Настройки перехвата:", settings.enabled ? "ВКЛЮЧЕН" : "выключен");
    } else if (message.type === "PROXY_RESPONSE") {
      const entry = pending.get(message.id);
      if (!entry) return;
      pending.delete(message.id);
      clearTimeout(entry.timer);
      entry.resolve(message.response);
    }
  });

  post("READY");

  function parseTarget(url, method, body) {
    if (!settings.enabled || String(method || "GET").toUpperCase() !== "POST") return null;
    let parsedUrl;
    try { parsedUrl = new URL(url, location.href); } catch { return null; }
    if (parsedUrl.origin !== location.origin || parsedUrl.pathname !== "/api/Update/firmware") return null;
    if (typeof body !== "string") return null;
    try {
      const data = JSON.parse(body);
      if (String(data.device_code || "").toLowerCase() !== "k6") return null;
      return data;
    } catch { return null; }
  }

  function sendToTestServer(body, data) {
    return new Promise((resolve, reject) => {
      const id = "apex6-" + (nextId++);
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new TypeError("Истекло время ожидания ответа тестового сервера Flydigi."));
      }, 60000);
      pending.set(id,{resolve,reject,timer});
      post("PROXY_REQUEST",{
        id,
        method:"POST",
        body,
        appVersion:String(data.app_version || data.appversion || settings.appVersion || "")
      });
    });
  }

  const originalFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const options = init || {};
    const requestUrl = input instanceof Request ? input.url : String(input);
    const method = options.method || (input instanceof Request ? input.method : "GET");
    let body = options.body;
    if (body === undefined && input instanceof Request) {
      try { body = await input.clone().text(); } catch {}
    }
    const target = parseTarget(requestUrl, method, body);
    if (!target) return originalFetch(input, init);
    console.info("[ZAMHome APEX6] Перехвачен fetch проверки прошивки:", requestUrl);
    const result = await sendToTestServer(body,target);
    if (!result?.ok) throw new TypeError(result?.error || "Не удалось выполнить запрос к тестовому серверу.");
    const headers = new Headers(result.headers || {});
    return new Response(result.body, {
      status:result.status || 200,
      statusText:result.statusText || "",
      headers
    });
  };

  const xhrPrototype = XMLHttpRequest.prototype;
  const nativeOpen = xhrPrototype.open;
  const nativeSend = xhrPrototype.send;
  const nativeSetRequestHeader = xhrPrototype.setRequestHeader;
  const xhrMeta = new WeakMap();

  xhrPrototype.open = function(method,url,...rest) {
    xhrMeta.set(this,{method:String(method || "GET"),url:String(url),headers:{}});
    return nativeOpen.call(this,method,url,...rest);
  };

  xhrPrototype.setRequestHeader = function(name,value) {
    const meta = xhrMeta.get(this);
    if (meta) meta.headers[String(name).toLowerCase()] = String(value);
    return nativeSetRequestHeader.call(this,name,value);
  };

  xhrPrototype.send = function(body) {
    const meta = xhrMeta.get(this);
    const target = meta && parseTarget(meta.url,meta.method,body);
    if (!target) return nativeSend.call(this,body);
    console.info("[ZAMHome APEX6] Перехвачен XHR проверки прошивки:", meta.url);

    const xhr = this;
    let state = 1, status = 0, statusText = "", responseText = "", responseUrl = "";
    let responseHeaders = {};
    let failed = false;

    const define = (name,getter) => {
      try { Object.defineProperty(xhr,name,{configurable:true,enumerable:true,get:getter}); }
      catch { failed = true; }
    };
    define("readyState",() => state);
    define("status",() => status);
    define("statusText",() => statusText);
    define("responseText",() => responseText);
    define("responseURL",() => responseUrl);
    define("response",() => {
      const type = xhr.responseType;
      if (type === "json") { try { return JSON.parse(responseText); } catch { return null; } }
      if (type === "arraybuffer") return new TextEncoder().encode(responseText).buffer;
      if (type === "blob") return new Blob([responseText],{type:responseHeaders["content-type"] || "text/plain"});
      return responseText;
    });
    try {
      xhr.getResponseHeader = name => responseHeaders[String(name).toLowerCase()] || null;
      xhr.getAllResponseHeaders = () => Object.entries(responseHeaders).map(([k,v])=>k+": "+v+"\r\n").join("");
    } catch { failed = true; }

    if (failed) {
      console.warn("[ZAMHome APEX6] Не удалось перехватить XMLHttpRequest; запрос оставлен без изменения.");
      return nativeSend.call(xhr,body);
    }

    const fire = type => {
      try { xhr.dispatchEvent(new ProgressEvent(type,{lengthComputable:false,loaded:responseText.length,total:responseText.length})); }
      catch { xhr.dispatchEvent(new Event(type)); }
    };
    const setState = value => { state=value; fire("readystatechange"); };

    sendToTestServer(body,target).then(result => {
      if (!result?.ok) throw new Error(result?.error || "Ошибка тестового API");
      status = result.status || 200;
      statusText = result.statusText || "";
      responseText = String(result.body ?? "");
      responseUrl = result.url || "https://testapi.flydigi.com/pc/Update/firmware";
      responseHeaders = Object.fromEntries(Object.entries(result.headers || {}).map(([k,v])=>[k.toLowerCase(),String(v)]));
      setState(2);
      setState(3);
      setState(4);
      fire("load");
      fire("loadend");
    }).catch(error => {
      status=0; statusText=""; responseText=""; responseUrl="";
      fire("error");
      setState(4);
      fire("loadend");
      console.error("[ZAMHome APEX6] Ошибка тестового запроса:",error);
    });
  };
})();
