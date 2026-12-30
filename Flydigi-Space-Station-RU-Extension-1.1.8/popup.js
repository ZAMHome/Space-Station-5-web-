const statusEl = document.getElementById("status");
const button = document.getElementById("toggle");
function show(state) {
  statusEl.textContent = state.russian ? "Сейчас включён русский язык." : `Исходный язык: ${state.language}.`;
  button.textContent = state.russian ? "Переключить на Original" : "Включить русский (RU)";
  button.disabled = false;
}
chrome.tabs.query({active:true,currentWindow:true}, tabs => {
  const tab = tabs && tabs[0];
  const supported = tab && tab.url && (tab.url.startsWith("https://space_station.flydigi.com/") || tab.url.startsWith("https://keyboard.flydigi.com/"));
  if (!supported) {
    statusEl.textContent = "Откройте Flydigi Space Station или Flydigi Keyboard.";
    button.textContent = "Недоступно на этой странице"; return;
  }
  chrome.tabs.sendMessage(tab.id,{type:"get-state"},response => {
    if (chrome.runtime.lastError || !response) {
      statusEl.textContent = "Не удалось связаться со страницей. Обновите её.";
      button.textContent = "Повторить после обновления"; return;
    }
    show(response);
  });
});
button.addEventListener("click",() => {
  button.disabled = true;
  chrome.tabs.query({active:true,currentWindow:true},tabs => {
    const tab = tabs && tabs[0]; if (!tab) return;
    chrome.tabs.sendMessage(tab.id,{type:"toggle"},response => {
      if (chrome.runtime.lastError || !response || !response.ok) {
        statusEl.textContent = "Не удалось переключить язык. Обновите страницу.";
        button.disabled = false; return;
      }
      statusEl.textContent = response.russian ? "Русский включён." : "Исходный язык восстановлен.";
      button.textContent = response.russian ? "RU включён" : "Original включён";
    });
  });
});
