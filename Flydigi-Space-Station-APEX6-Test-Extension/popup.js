const statusEl=document.getElementById("status"),compatEl=document.getElementById("compatibility"),button=document.getElementById("toggle");
const testButton=document.getElementById("test-toggle"),testStatus=document.getElementById("test-status"),versionInput=document.getElementById("app-version");
const APP_URLS={space:"https://space_station.flydigi.com/",keyboard:"https://keyboard.flydigi.com/"};
let testEnabled=false;
function show(s){
 const siteName=s.site==="keyboard"?"Flydigi Keyboard":"Flydigi Space Station 5";
 statusEl.textContent=s.mode==="auto"?(s.russian?"Русский выбран автоматически.":\`Язык выбран автоматически: \${s.language}.\`):(s.russian?"Сейчас включён русский язык.":\`Исходный язык: \${s.language}.\`);
 const c=s.compatibility||{};
 compatEl.textContent=c.label||"Совместимость: нет данных.";
 compatEl.dataset.state=c.status||"checking";
 button.textContent=s.russian?"Переключить на Original":"Включить русский (RU)";
 button.disabled=false;
 button.title=siteName;
}
function openAsApp(url){
 chrome.windows.create({url,type:"popup",width:1440,height:960,focused:true},win=>{
  if(chrome.runtime.lastError)statusEl.textContent="Не удалось открыть отдельное окно: "+chrome.runtime.lastError.message;
  else if(!win)statusEl.textContent="Браузер не смог создать отдельное окно.";
 });
}
document.getElementById("open-space").addEventListener("click",()=>openAsApp(APP_URLS.space));
document.getElementById("open-keyboard").addEventListener("click",()=>openAsApp(APP_URLS.keyboard));
chrome.tabs.query({active:true,currentWindow:true},tabs=>{
 const tab=tabs&&tabs[0];
 const valid=tab?.url&&(tab.url.startsWith("https://space_station.flydigi.com/")||tab.url.startsWith("https://keyboard.flydigi.com/"));
 if(!valid){
  statusEl.textContent="Откройте Flydigi Space Station 5 или Flydigi Keyboard.";
  compatEl.textContent="Проверка доступна на страницах этих веб-приложений.";
  button.textContent="Недоступно на этой странице";return;
 }
 chrome.tabs.sendMessage(tab.id,{type:"get-state"},response=>{
  if(chrome.runtime.lastError||!response){
   statusEl.textContent="Не удалось связаться со страницей. Обновите её.";
   compatEl.textContent="Проверка совместимости недоступна.";
   button.textContent="Повторить после обновления";return;
  }
  show(response);
 });
});
button.addEventListener("click",()=>{
 button.disabled=true;
 chrome.tabs.query({active:true,currentWindow:true},tabs=>{
  const tab=tabs&&tabs[0];if(!tab){button.disabled=false;return;}
  chrome.tabs.sendMessage(tab.id,{type:"toggle"},response=>{
   if(chrome.runtime.lastError||!response?.ok){
    statusEl.textContent="Не удалось переключить язык. Обновите страницу.";
    button.disabled=false;return;
   }
   statusEl.textContent=response.russian?"Русский включён.":"Исходный язык восстановлен.";
   compatEl.textContent=(response.compatibility&&response.compatibility.label)||"Проверка совместимости…";
   button.textContent=response.russian?"RU включён":"Original включён";
  });
 });
});

function renderTestMode(){
 testButton.textContent=testEnabled?"Выключить тестовый сервер":"Включить тестовый сервер";
 testButton.classList.toggle("active",testEnabled);
 testStatus.textContent=testEnabled
  ?"ТЕСТОВЫЙ РЕЖИМ ВКЛЮЧЁН · запросы k6 / 149 идут на testapi.flydigi.com"
  :"Тестовый сервер выключен. Штатный API используется без изменений.";
}
chrome.storage.local.get(["apex6TestEnabled","apex6AppVersion"],data=>{
 testEnabled=!!data.apex6TestEnabled;
 versionInput.value=data.apex6AppVersion||"5.1.0.12";
 renderTestMode();
});
testButton.addEventListener("click",()=>{
 const appVersion=versionInput.value.trim();
 if(!appVersion){testStatus.textContent="Укажите версию приложения для заголовка appversion.";return;}
 testEnabled=!testEnabled;
 chrome.storage.local.set({apex6TestEnabled:testEnabled,apex6AppVersion:appVersion},()=>{
  renderTestMode();
  chrome.tabs.query({active:true,currentWindow:true},tabs=>{
   const tab=tabs&&tabs[0];
   if(tab?.url?.startsWith("https://space_station.flydigi.com/")){
    chrome.tabs.sendMessage(tab.id,{type:"set-apex6-test-mode",enabled:testEnabled,appVersion},()=>void chrome.runtime.lastError);
   }
  });
 });
});
