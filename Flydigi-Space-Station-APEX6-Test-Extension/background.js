const TEST_API_URL = "https://testapi.flydigi.com/pc/Update/firmware";
const SPACE_ORIGIN = "https://space_station.flydigi.com";

function isApex6Payload(bodyText) {
  try {
    const data = JSON.parse(bodyText);
    return String(data.device_code || "").toLowerCase() === "k6" &&
      String(data.device_id || "") === "149";
  } catch {
    return false;
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type !== "fss5-apex6-proxy") return;
  (async () => {
    try {
      const senderUrl = sender.tab?.url || "";
      if (!senderUrl.startsWith(SPACE_ORIGIN + "/")) {
        throw new Error("Запрос разрешён только со страницы Flydigi Space Station.");
      }
      if (message.method !== "POST" || !isApex6Payload(message.body)) {
        throw new Error("Запрос не распознан как проверка прошивки APEX 6 (k6 / 149).");
      }
      const payload = JSON.parse(message.body);
      const appVersion = String(payload.app_version || payload.appversion || message.appVersion || "").trim();
      if (!appVersion) {
        throw new Error("В запросе отсутствует версия приложения для заголовка appversion.");
      }

      const response = await fetch(TEST_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json, text/plain, */*",
          "appversion": appVersion
        },
        body: message.body,
        credentials: "omit",
        redirect: "follow"
      });
      const responseBody = await response.text();
      const responseHeaders = {};
      for (const [name, value] of response.headers.entries()) {
        if (name.toLowerCase() === "content-type" || name.toLowerCase() === "cache-control") {
          responseHeaders[name] = value;
        }
      }
      sendResponse({
        ok: true,
        status: response.status,
        statusText: response.statusText,
        url: response.url,
        headers: responseHeaders,
        body: responseBody
      });
    } catch (error) {
      sendResponse({ok:false,error:String(error?.message || error)});
    }
  })();
  return true;
});
