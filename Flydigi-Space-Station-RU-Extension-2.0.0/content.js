(()=>{
"use strict";
const host=location.hostname;
const keyboardSite=host==="keyboard.flydigi.com";
const spaceStationSite=host==="space_station.flydigi.com";
if(!keyboardSite&&!spaceStationSite)return;

const KEY=keyboardSite?"keyboard.standalone.locale":"flydigi.web.language";
const ORIGINAL=keyboardSite?"flydigi:display-language:original:keyboard":"flydigi.web.language.original.ru-extension";
const SUPPORTED=["en","zh-Hans","zh-Hant","ko","pt","es","ru","ja","pol"];
const EXPECTED_I18N=["i18n-UzTGDV__.js","i18n-BzR3bFg_.js"];
const EXPECTED_KEYBOARD=["index-BBTFRQvA.js"];
const TEXT_RU={
"Welcome to Flydigi Space Station!":"Добро пожаловать в Flydigi Space Station!",
"Welcome to Flydigi Space Station":"Добро пожаловать в Flydigi Space Station!",
"欢迎使用飞智空间站！":"Добро пожаловать в Flydigi Space Station!",
"Add Device":"Добавить устройство","添加设备":"Добавить устройство",
"Privacy & Data":"Конфиденциальность и данные",
"Turning an option off immediately stops that data collection. Device connection, button mapping, and haptics keep working.":"При отключении параметра сбор соответствующих данных сразу прекращается. Подключение устройств, настройка кнопок и вибрация продолжают работать.",
"Basic runtime and error reporting":"Основные отчёты о работе и ошибках",
"Automatically reports app launch, exit, controller connection mode (with device ID), and split-audio or connection errors so we can pinpoint problems faster.":"Автоматически отправляются сведения о запуске и закрытии приложения, режиме подключения контроллера (с идентификатором устройства), а также об ошибках разделения аудио и подключения. Это помогает быстрее находить причины неисправностей.",
"Experience analytics and game support records":"Аналитика использования и данные для поддержки игр",
"Records frequently played games (including custom game names and playtime), haptics presets, and config types to improve game support. It never records keystrokes, accounts, chats, or computer folder paths.":"Записываются часто запускаемые игры (включая пользовательские названия и время игры), профили вибрации и типы конфигураций для улучшения поддержки игр. Нажатия клавиш, учётные записи, переписки и пути к папкам на компьютере не записываются.",
"Experience feedback invitations":"Приглашения оставить отзыв",
"Occasionally invites you to rate your experience. You can turn this off anytime without affecting any feature.":"Время от времени приложение предлагает оценить работу. Эту функцию можно отключить в любой момент — на остальные возможности это не повлияет.",
"Service Agreement":"Пользовательское соглашение","Privacy Policy":"Политика конфиденциальности",
"Service Agreement and Privacy Policy":"Пользовательское соглашение и политика конфиденциальности",
"Controller Charging Dock 2 Pro":"Зарядная док-станция 2 Pro","Lighting":"Подсветка",
"Dock connected":"Док-станция подключена","Dock lighting":"Подсветка док-станции",
"Configure Dock lighting effects and device display.":"Настройка эффектов подсветки док-станции и отображения устройства.",
"Custom settings":"Свои настройки","Current material":"Текущий материал","No material selected":"Материал не выбран",
"Choose an official material or upload a local image.":"Выберите официальный материал или загрузите изображение с компьютера.",
"Options":"Параметры","Smart start/stop":"Умный старт/стоп","Lighting sync":"Синхронизация подсветки",
"Lights off with system":"Выключать подсветку вместе с системой","Battery display":"Индикация батареи",
"Preset lighting":"Предустановленная подсветка","Custom lighting":"Своя подсветка",
"Connected":"Подключён","Loading":"Загрузка…","Apply to dock":"Применить к док-станции",
"Select a charging dock":"Выберите зарядную док-станцию",
"ENGINE REQUIRED":"ДЛЯ РАБОТЫ НУЖЕН X-HAPTIC ENGINE",
"X-HAPTIC ENGINE REQUIRED":"ДЛЯ РАБОТЫ НУЖЕН X-HAPTIC ENGINE",
"Available in the desktop app only":"Доступно только в приложении для ПК",
"This feature is provided by the local Engine inside the desktop app, which a browser cannot start. Please use the desktop app.":"Эта функция работает через локальный движок Engine в приложении для ПК, который невозможно запустить из браузера. Пожалуйста, используйте приложение для ПК.",
"Download the desktop app":"Скачать приложение для ПК",
"未连接!":"Не подключено!","未连接！":"Не подключено!","未连接":"Не подключено",
"删除":"Удалить","连接引导":"Как подключить","Connection Guide":"Как подключить",
"Not connected":"Не подключено",
"Firmware updates are available in the desktop app only.":"Обновление прошивки доступно только в приложении для ПК.",
"firmware.components.summary":"Версии прошивок компонентов",
"firmware.components.dongle":"Прошивка приёмника",
"firmware.components.si":"SI-прошивка",
"firmware.components.screen":"Прошивка экрана",
"firmware.components.rf":"RF-прошивка",
"firmware.components.main":"Прошивка основного контроллера"
};
const ATTRS=["title","aria-label","placeholder","alt"];
function browserLanguage(){
 const raw=(navigator.language||"en").replaceAll("_","-").toLowerCase();
 if(raw==="zh"||raw==="zh-cn"||raw==="zh-sg"||raw.startsWith("zh-hans"))return"zh-Hans";
 if(raw==="zh-tw"||raw==="zh-hk"||raw==="zh-mo"||raw.startsWith("zh-hant"))return"zh-Hant";
 if(raw==="pl"||raw.startsWith("pl-")||raw==="pol")return"pol";
 const base=raw.split("-")[0];
 return SUPPORTED.includes(base)?base:"en";
}
function inspectCompatibility(){
 const names=[...new Set(performance.getEntriesByType("resource").map(entry=>{
  try{return new URL(entry.name,location.href).pathname.split("/").pop();}catch{return"";}
 }).filter(name=>keyboardSite?/^index-[^/]+\.js$/i.test(name):/^i18n-[^/]+\.js$/i.test(name)))];
 const expected=keyboardSite?EXPECTED_KEYBOARD:EXPECTED_I18N;
 if(expected.every(name=>names.includes(name)))return{status:"compatible",label:"Совместимость: текущая версия поддерживается."};
 if(names.length>0&&(names.length>=expected.length||document.readyState==="complete"))
  return{status:"changed",label:"Обнаружены новые языковые файлы Flydigi. Может потребоваться обновление расширения."};
 if(document.readyState==="complete")return{status:"unknown",label:"Не удалось определить языковые файлы сайта. Проверьте работу переводов."};
 return{status:"checking",label:"Совместимость: проверка языковых файлов…"};
}
let compatibility=inspectCompatibility();
function state(){
 let language=browserLanguage(),original=language;
 try{
  language=localStorage.getItem(KEY)||language;
  original=localStorage.getItem(ORIGINAL)||(language==="ru"?"en":language);
 }catch{}
 compatibility=inspectCompatibility();
 return{language,original,russian:language==="ru",site:keyboardSite?"keyboard":"space-station",compatibility};
}
try{if(!localStorage.getItem(KEY)&&browserLanguage()==="ru")localStorage.setItem(KEY,"ru");}catch{}

chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{
 if(!message||!["get-state","toggle"].includes(message.type))return;
 if(message.type==="get-state"){sendResponse(state());return;}
 try{
  const current=state();
  if(current.russian){
   const restore=localStorage.getItem(ORIGINAL)||current.original||"en";
   localStorage.setItem(KEY,restore);localStorage.removeItem(ORIGINAL);
  }else{
   localStorage.setItem(ORIGINAL,current.language);localStorage.setItem(KEY,"ru");
  }
  sendResponse({ok:true,...state()});
  setTimeout(()=>location.reload(),80);
 }catch(error){sendResponse({ok:false,error:String(error)});}
 return true;
});

function translateNode(node){
 if(!spaceStationSite||!state().russian||!node)return;
 const walk=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
 let textNode;
 while((textNode=walk.nextNode())){
  const parent=textNode.parentElement;
  if(!parent||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT)$/i.test(parent.tagName))continue;
  const raw=textNode.nodeValue,trimmed=raw.trim(),translated=TEXT_RU[trimmed];
  if(translated)textNode.nodeValue=raw.replace(trimmed,translated);
 }
 const elements=node.nodeType===Node.ELEMENT_NODE?[node,...node.querySelectorAll("*")]:
  node.querySelectorAll?[...node.querySelectorAll("*")]:[];
 for(const el of elements){
  for(const attr of ATTRS){const value=el.getAttribute(attr);if(value&&TEXT_RU[value])el.setAttribute(attr,TEXT_RU[value]);}
  if(el.shadowRoot){
   translateNode(el.shadowRoot);
   try{textObserver.observe(el.shadowRoot,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});}catch{}
  }
 }
}
const textObserver=new MutationObserver(records=>{
 if(!state().russian)return;
 for(const record of records){
  if(record.type==="characterData")translateNode(record.target.parentElement||document);
  for(const node of record.addedNodes||[])if(node.nodeType===Node.ELEMENT_NODE||node.nodeType===Node.DOCUMENT_FRAGMENT_NODE)translateNode(node);
  if(record.type==="attributes")translateNode(record.target);
 }
});
function startTextTranslation(){
 if(!spaceStationSite||!document.documentElement)return;
 translateNode(document.documentElement);
 textObserver.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}

// Preserve the small keyboard-site navigation label adjustment from v1.1.8.
function patchKeyboardUpdateLabel(node){
 if(!keyboardSite||!node)return;
 if(node.nodeType===Node.TEXT_NODE){
  const value=node.nodeValue||"";
  if(value.trim()==="Обновление")node.nodeValue=value.replace("Обновление","Обновление →");
  return;
 }
 if(node.nodeType!==Node.ELEMENT_NODE&&node.nodeType!==Node.DOCUMENT_NODE)return;
 if(node.nodeType===Node.ELEMENT_NODE&&/^(SCRIPT|STYLE|NOSCRIPT)$/i.test(node.tagName))return;
 const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);let textNode;
 while((textNode=walker.nextNode())){
  const value=textNode.nodeValue||"";
  if(value.trim()==="Обновление")textNode.nodeValue=value.replace("Обновление","Обновление →");
 }
}
const keyboardObserver=new MutationObserver(records=>{
 for(const record of records){
  if(record.type==="characterData")patchKeyboardUpdateLabel(record.target);
  for(const node of record.addedNodes||[])patchKeyboardUpdateLabel(node);
 }
});
function startKeyboardPatch(){
 if(!keyboardSite)return;
 keyboardObserver.observe(document,{subtree:true,childList:true,characterData:true});
 if(document.documentElement)patchKeyboardUpdateLabel(document.documentElement);
}

const ID="flydigi-ru-extension-credit";
function credit(){
 const home=document.querySelector('main[data-spec="device-home-root"][data-state="carousel"],main[data-spec="device-home-root"][data-state="empty-default"]');
 let node=document.getElementById(ID);
 if(!spaceStationSite||!home){node?.remove();return;}
 if(node||!document.body)return;
 node=document.createElement("div");node.id=ID;
 node.style.cssText="position:fixed;right:82px;bottom:8px;z-index:2147483000;display:flex;gap:8px;max-width:calc(100vw - 110px);white-space:nowrap;font:12px/18px Arial,sans-serif;color:#8792a3";
 const add=(label,url)=>{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;a.style.cssText="color:#8fb4ff;text-decoration:none";node.append(a);};
 add("При поддержке Flydigi Russia","https://vk.ru/flydigi");
 add("Расширение V2.2.0. Русская локализация от ZAMHome","https://vk.ru/@zamhomegamepad-flydigi-space-station-5-rasshirenie-dlya-chromeedge-s-ru-lok");
 document.body.append(node);
}
const pageObserver=new MutationObserver(credit);
const start=()=>{
 credit();startTextTranslation();startKeyboardPatch();
 if(spaceStationSite&&document.body)pageObserver.observe(document.body,{childList:true,subtree:true});
 compatibility=inspectCompatibility();
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
window.addEventListener("load",()=>{setTimeout(()=>{compatibility=inspectCompatibility();},500);},{once:true});
if("PerformanceObserver"in window){
 try{new PerformanceObserver(()=>{compatibility=inspectCompatibility();}).observe({type:"resource",buffered:true});}catch{}
}
window.addEventListener("popstate",credit);
for(const method of["pushState","replaceState"]){
 const original=history[method].bind(history);
 history[method]=(...args)=>{const result=original(...args);queueMicrotask(credit);return result;};
}
})();