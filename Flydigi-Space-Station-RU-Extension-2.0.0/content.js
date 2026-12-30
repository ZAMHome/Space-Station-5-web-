(()=>{
"use strict";
const host=location.hostname;
const keyboardSite=host==="keyboard.flydigi.com";
const spaceStationSite=host==="space_station.flydigi.com";
if(!keyboardSite&&!spaceStationSite)return;

const KEY=keyboardSite?"keyboard.standalone.locale":"flydigi.web.language";
const ORIGINAL=keyboardSite?"flydigi:display-language:original:keyboard":"flydigi.web.language.original.ru-extension";
const MODE=keyboardSite?"flydigi:display-language:mode:keyboard":"flydigi.web.language.mode.ru-extension";
const SUPPORTED=["en","zh-Hans","zh-Hant","ko","pt","es","ru","ja","pol"];
const EXPECTED_I18N=["i18n-UzTGDV__.js","i18n-BzR3bFg_.js"];
const EXPECTED_KEYBOARD=["index-BBTFRQvA.js"];
const TEXT_RU={
"Before using Space Station, please read and agree to our terms":"Перед использованием Space Station ознакомьтесь с условиями и подтвердите своё согласие.",
"We never record keystrokes, game account details, or computer folder paths.":"Мы никогда не записываем нажатия клавиш, данные игровых аккаунтов и пути к папкам на компьютере.",
"Terms of Service":"Условия использования",
"Privacy Policy":"Политика конфиденциальности",
"Flydigi Space Station Terms of Service":"Условия использования Flydigi Space Station",
"Version Date: 2025.9.12":"Дата редакции: 12.09.2025",
"This User Agreement (hereinafter referred to as \"this Agreement\") is an agreement entered into between the user (hereinafter referred to as \"you\") and Shanghai Flydigi Electronic Technology Co., Ltd. (hereinafter referred to as \"Flydigi\" or \"we\") regarding the use of the \"Flydigi Space Station\" (including all versions) software. Please carefully read and understand this Agreement before using this software. Once you click \"Agree\" or use this software, it indicates that you accept all the terms of this Agreement.":"Настоящее Пользовательское соглашение (далее — «Соглашение») заключено между пользователем (далее — «вы») и компанией Shanghai Flydigi Electronic Technology Co., Ltd. (далее — «Flydigi» или «мы») и регулирует использование программного обеспечения «Flydigi Space Station» (включая все его версии). Перед использованием программы внимательно прочитайте и уясните условия Соглашения. Нажимая «Согласен» или используя программу, вы подтверждаете принятие всех условий настоящего Соглашения.",
"1. Service Content":"1. Содержание услуг",
"Scope of Application The \"Services\" in this Agreement refer to all services provided by Flydigi to you through the \"Flydigi Space Station\" (hereinafter referred to as \"Flydigi Space Station\" or \"Software\") software, with the specific content subject to the functions in the software version you have downloaded. All functions and services provided by the Software are only valid for the genuine software downloaded from official channels (such as Flydigi's official website www.flydigi.com), and Flydigi shall not assume any liability for software applications downloaded from non-official channels or any losses caused thereby.":"Область применения. Под «Услугами» в настоящем Соглашении понимаются все услуги, которые Flydigi предоставляет вам через программу «Flydigi Space Station» (далее — «Flydigi Space Station» или «Программа»). Конкретный перечень услуг определяется функциями установленной вами версии программы. Все функции и услуги доступны только в подлинной версии программы, загруженной из официальных источников (например, с официального сайта Flydigi www.flydigi.com). Flydigi не несёт ответственности за приложения, загруженные из неофициальных источников, и за любые вызванные этим убытки.",
"Applicable equipment Flydigi Space Station \"is only applicable to connecting genuine hardware devices of Flydigi brand, including but not limited to controllers, radiators, and bases. Flydigi does not guarantee the functional experience or connection effect of the software for any hardware devices purchased through non-Flydigi official sales channels or modified without Flydigi authorization.":"Совместимое оборудование. Flydigi Space Station предназначена только для подключения оригинальных устройств Flydigi, включая, помимо прочего, геймпады, системы охлаждения и док-станции. Flydigi не гарантирует корректную работу программы и качество подключения с оборудованием, приобретённым не через официальные каналы продаж Flydigi или модифицированным без разрешения Flydigi.",
"Service Changes Flydigi reserves the right to change or suspend maintenance of certain features at any time. When the software version is updated, we will notify you via in-app notifications, official website announcements, etc.":"Изменение услуг. Flydigi оставляет за собой право в любое время изменять отдельные функции или прекращать их поддержку. При выпуске обновлений программы мы будем уведомлять вас с помощью внутриигровых уведомлений, объявлений на официальном сайте и другими способами.",
"2. Account":"2. Учётная запись",
"Account Registration To access and use all the functions of \"Flydigi Space Station\", you need to register a Flydigi account. When registering an account, you need to provide true, accurate, and complete information. If your information changes, please update it in your account in a timely manner. You are responsible for (a) the confidentiality of your account and the security of any passwords, authentication keys, and security credentials used to enable your access to the service, and (b) all activities under your account, whether they are your own or those of your end users. If there is any unauthorized or abusive behavior or any security incident related to the service under your account, you will immediately notify us. You acknowledge and agree that we will not be responsible for any unauthorized or abusive behavior in your account, unless it is caused by our breach of this Agreement.":"Регистрация учётной записи. Для доступа ко всем функциям Flydigi Space Station необходимо зарегистрировать учётную запись Flydigi. При регистрации указывайте достоверные, точные и полные сведения. Если данные изменятся, своевременно обновите их в своей учётной записи. Вы несёте ответственность за (а) конфиденциальность учётной записи и сохранность паролей, ключей аутентификации и других средств защиты, используемых для доступа к услугам, а также за (б) все действия, совершаемые под вашей учётной записью, вами или уполномоченными вами лицами. При обнаружении несанкционированных действий, злоупотреблений или инцидента безопасности, связанного с вашей учётной записью, незамедлительно сообщите нам об этом. Вы признаёте и соглашаетесь, что мы не отвечаем за несанкционированные действия или злоупотребления с вашей учётной записью, если они не стали следствием нарушения настоящего Соглашения с нашей стороны.",
"Account Security We recommend that you properly safeguard your registered email address, mobile phone number, password, and name. If you find that someone has used your account info without authorization or suspect that anyone may be able to access your account without authorization, you should immediately change your password and report it to us. Flydigi shall not be liable for any unauthorized access or the consequences thereof.":"Безопасность учётной записи. Рекомендуем надёжно хранить данные зарегистрированной электронной почты, номер мобильного телефона, пароль и имя. Если вы обнаружите, что кто-либо использовал данные вашей учётной записи без разрешения, или заподозрите возможность такого доступа, немедленно смените пароль и сообщите нам об этом. Flydigi не несёт ответственности за несанкционированный доступ и его последствия.",
"3. User Responsibilities":"3. Обязанности пользователя",
"Compliance Use When using this software, you shall comply with all applicable laws and regulations and shall not use the software for any illegal activities. For software modules involving content sharing, you shall be responsible for the legality, accuracy, completeness, and reliability of your content. Unless otherwise explicitly provided by law, Flydigi shall not assume any obligations or responsibilities related to your content. If you upload or store content that infringes upon others' intellectual property rights or other illegal or non-compliant content within Flydigi software, Flydigi has the right to delete it and reserve the right to transfer it to the judicial authorities for handling.":"Использование в соответствии с законом. При использовании программы вы обязаны соблюдать применимые законы и нормативные акты и не использовать программу в незаконных целях. В модулях, позволяющих делиться контентом, вы несёте ответственность за законность, точность, полноту и достоверность размещаемых материалов. Если иное прямо не предусмотрено законом, Flydigi не принимает на себя обязательств и ответственности за ваш контент. Если вы загрузите или сохраните в программе Flydigi материалы, нарушающие интеллектуальные права третьих лиц, либо иные незаконные или запрещённые материалы, Flydigi вправе удалить их и передать сведения о нарушении компетентным судебным органам.",
"Account Activity You shall be responsible for all your actions in using Flydigi Space Station and all activities under your account, whether they are carried out by you or others authorized by you. If it is found that you use Flydigi Space Station to engage in activities that violate laws and regulations, violate the provisions of this User Agreement, or otherwise infringe upon the interests of Flydigi and any third party, we reserve the right to suspend or terminate your account and report to the relevant authorities, and all losses (including but not limited to reasonable attorney's fees) or any legal liability incurred shall be borne entirely by you.":"Действия в учётной записи. Вы несёте ответственность за все свои действия при использовании Flydigi Space Station и за все действия, совершаемые под вашей учётной записью вами или лицами, которым вы предоставили доступ. Если выяснится, что вы используете Flydigi Space Station для действий, нарушающих законодательство, условия настоящего Соглашения или права и интересы Flydigi либо третьих лиц, мы вправе приостановить или прекратить действие вашей учётной записи и сообщить о нарушении компетентным органам. Все возникшие убытки (включая, помимо прочего, разумные расходы на юридическую помощь) и правовые последствия полностью возлагаются на вас.",
"4. Intellectual Property":"4. Интеллектуальная собственность",
"All rights, ownership, and interests in this software, including but not limited to software code, interface design, logos, and materials, etc., are owned by Flydigi. Without Flydigi's authorization, you shall not copy, modify, distribute, or use it for other unauthorized purposes; otherwise, you shall bear the corresponding legal liability.":"Все права на программу, включая, помимо прочего, программный код, дизайн интерфейса, логотипы и материалы, принадлежат Flydigi. Без разрешения Flydigi запрещается копировать, изменять, распространять программу или использовать её в иных неразрешённых целях. В противном случае вы несёте соответствующую юридическую ответственность.",
"5. Member Services":"5. Услуги для участников программы лояльности",
"Member services are available in some regions. If you can see the entrances to \"Member Center\" and \"Member Mall\" in your space station, the following terms apply to your region:":"Услуги для участников доступны не во всех регионах. Если в вашей Space Station отображаются разделы «Центр участников» и «Магазин участников», к вашему региону применяются следующие условия:",
"Member Levels and Privileges The Flydigi Space Station software provides a membership system, where users can accumulate growth points and points through consumption and other activities to upgrade their membership levels. Members of different levels enjoy different privileges and discounts. Flydigi has the right to modify the membership level settings and privilege settings, and your membership level may change when the rules are updated. In this regard, Flydigi shall not be liable for any compensation obligations.":"Уровни и привилегии участников. В Flydigi Space Station действует система членства: пользователи могут накапливать баллы роста и бонусные баллы за покупки и другие действия, повышая свой уровень. Участникам разных уровней доступны различные привилегии и скидки. Flydigi вправе изменять уровни членства и связанные с ними привилегии. При обновлении правил ваш уровень может измениться. В связи с этим Flydigi не несёт обязательств по выплате компенсации.",
"Points will be cleared If a member fails to use their points within the specified time, the points will be automatically cleared according to the platform's rules. Flydigi reserves the right to adjust the points system and will notify users through appropriate means.":"Сгорание баллов. Если участник не использует баллы в установленный срок, они автоматически аннулируются в соответствии с правилами платформы. Flydigi оставляет за собой право изменять систему баллов и уведомлять пользователей надлежащим способом.",
"Member Mall Members can use points or a combination of points and cash to redeem products at discounted prices in the Member Mall. Points can only be used within the Flydigi platform, have no cash value, and cannot be transferred or redeemed for cash. The acquisition, use, and valid period of points shall all be subject to the rules announced by the Flydigi platform.":"Магазин участников. Участники могут обменивать баллы или использовать баллы вместе с денежными средствами для приобретения товаров в Магазине участников по сниженным ценам. Баллы можно использовать только на платформе Flydigi; они не имеют денежного эквивалента, не передаются другим лицам и не обмениваются на деньги. Порядок начисления и использования баллов, а также срок их действия определяются правилами платформы Flydigi.",
"Returns and Refunds The return and refund policies of the Member Mall shall be subject to the detailed description of the corresponding product or the description on the payment interface. Your payment action is deemed as your acknowledgment of the return and refund policies of the corresponding product.":"Возврат и возмещение средств. Условия возврата товаров и денежных средств в Магазине участников определяются подробным описанием соответствующего товара или информацией на странице оплаты. Совершая оплату, вы подтверждаете, что ознакомились с условиями возврата для соответствующего товара.",
"Compliance Usage For points obtained through non-compliant channels (including but not limited to malicious purchases followed by returns, attacking the database to modify points, etc.), Flydigi has the right to cancel redemption orders related to such points and reclaim these points. For those with serious violations, Flydigi has the right to suspend point issuance to the account and reclaim the membership benefits that the account is eligible for.":"Недобросовестное использование. Если баллы получены незаконными способами (включая, помимо прочего, намеренную покупку товаров с последующим возвратом, взлом базы данных для изменения количества баллов и т. п.), Flydigi вправе отменить заказы, оплаченные такими баллами, и списать их. При серьёзных нарушениях Flydigi также вправе приостановить начисление баллов и отозвать привилегии, предоставленные учётной записи.",
"6. Disclaimer Clause":"6. Ограничение ответственности",
"Service Availability Although we will do our best to ensure the stability and reliability of the software, Flydigi shall not assume any liability for interruptions or losses caused by third-party factors (such as network instability, device compatibility, etc.).":"Доступность услуг. Мы приложим все усилия для обеспечения стабильной и надёжной работы программы. Однако Flydigi не несёт ответственности за перебои или убытки, вызванные сторонними факторами, такими как нестабильное сетевое соединение, совместимость устройств и т. п.",
"Unauthorized Downloads and Non-Genuine Devices Flydigi shall not be liable for any loss or damage caused by downloading software from non-official channels or using non-genuine Flydigi hardware devices.":"Неофициальные загрузки и неоригинальные устройства. Flydigi не несёт ответственности за ущерб или убытки, вызванные загрузкой программы из неофициальных источников либо использованием неоригинального оборудования Flydigi.",
"7. Service Change/Interruption/Termination":"7. Изменение, приостановка и прекращение услуг",
"We reserve the right to modify, suspend, or terminate this Agreement and the Services at any time. If there are significant changes to this Agreement, Flydigi will notify you through the software or the official website. If you continue to use the software, you will be deemed to have accepted the modified Agreement. Otherwise, you have the right to terminate the Service Agreement by ceasing to access Flydigi Space Station, refusing to use the Services, deleting your information and account on Flydigi Space Station, etc.":"Мы оставляем за собой право в любое время изменять или приостанавливать действие настоящего Соглашения и предоставление Услуг либо прекращать их. О существенных изменениях Соглашения Flydigi уведомит вас через программу или официальный сайт. Продолжая пользоваться программой, вы подтверждаете согласие с изменённой редакцией Соглашения. В противном случае вы вправе прекратить действие соглашения об оказании услуг, перестав пользоваться Flydigi Space Station и Услугами, а также удалив свои данные и учётную запись в Flydigi Space Station.",
"8. Special Agreement for Adolescents":"8. Особые условия для несовершеннолетних",
"Flydigi Space Station services are primarily intended for adults. If you are a juvenile, please ensure that your guardian has carefully read, understood, and accepted this Agreement, and use Flydigi Space Station or provide information to Flydigi only with your guardian's consent.":"Услуги Flydigi Space Station предназначены преимущественно для совершеннолетних пользователей. Если вы несовершеннолетний, убедитесь, что ваш законный представитель внимательно прочитал и принял настоящее Соглашение. Используйте Flydigi Space Station и предоставляйте Flydigi свои данные только с его согласия.",
"If your guardian does not consent to your use of the Flydigi Space Station service in accordance with this Agreement or to your provision of information to us, please immediately cease using our service and promptly notify us so that we can take appropriate measures.":"Если ваш законный представитель не согласен с использованием вами Flydigi Space Station на условиях настоящего Соглашения или с предоставлением нам ваших данных, немедленно прекратите пользоваться услугами и своевременно сообщите нам об этом, чтобы мы могли принять необходимые меры.",
"You hereby declare and warrant that you are a natural person with full capacity for civil conduct. If you violate the above warranty and engage in purchasing or consumption activities in the Flydigi Space Station, Flydigi shall not assume any legal liability, including but not limited to refunding the purchase price, and any losses caused thereby shall be borne by you or your guardian.":"Настоящим вы заявляете и гарантируете, что обладаете полной гражданской дееспособностью. Если вы нарушите данную гарантию и совершите покупки или иные платные действия в Flydigi Space Station, Flydigi не несёт юридической ответственности, в том числе не обязана возвращать уплаченные средства. Все возникшие убытки несёте вы или ваш законный представитель.",
"9. Governing Law and Dispute Resolution":"9. Применимое право и разрешение споров",
"The conclusion, effectiveness, interpretation, amendment, supplementation, termination, execution, and dispute resolution of this Agreement shall all be governed by the laws of the mainland of the People's Republic of China. In the absence of relevant legal provisions, commercial practices and/or industry practices shall be referred to.":"Заключение, вступление в силу, толкование, изменение, дополнение, прекращение и исполнение настоящего Соглашения, а также разрешение споров регулируются законодательством материковой части Китайской Народной Республики. В отсутствие соответствующих норм применяются деловые и/или отраслевые обычаи.",
"All disputes arising from your use of the Flydigi Space Station and related to this Agreement shall be resolved through consultation between Flydigi Technology and you. If consultation fails, either party may file a lawsuit with the people's court at the domicile of Flydigi Technology.":"Все споры, возникающие в связи с использованием Flydigi Space Station и настоящим Соглашением, разрешаются путём переговоров между вами и Flydigi Technology. Если договориться не удастся, любая из сторон вправе обратиться в народный суд по месту нахождения Flydigi Technology.",
"If a user engages in any illegal or infringing activities using this service, the user shall bear full responsibility, and Flydigi Technology shall not assume any legal liability. If any losses are caused to Flydigi Technology or any third party as a result, the user shall be responsible for full compensation.":"Если пользователь использует Услуги для незаконных действий или нарушения прав третьих лиц, он несёт полную ответственность, а Flydigi Technology не принимает на себя юридической ответственности за такие действия. Если в результате Flydigi Technology или третьим лицам причинён ущерб, пользователь обязан возместить его в полном объёме.",
"10. Contact Us":"10. Связаться с нами",
"When you have other issues related to complaints, suggestions, or feedback, please contact us via oversea_customer@flydigi.com.":"По вопросам, жалобам, предложениям и отзывам обращайтесь к нам по адресу oversea_customer@flydigi.com.",
"Please scroll to the bottom":"Прокрутите страницу до конца",
"Change anytime in Space Station Settings → Privacy & Data. No features are restricted.":"В любой момент это можно изменить в Space Station: «Настройки» → «Конфиденциальность и данные». Все функции остаются доступными.",
"Continue with Essential Only":"Продолжить только с обязательными данными",
"Agree & Help Improve":"Согласиться и помочь улучшить программу",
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
"删除":"Удалить","连接引导":"Как подключить","Connection Guide":"Как подключить","网页版尚未开放，请使用桌面版":"В веб-версии пока недоступно. Используйте приложение для ПК.",
"Not connected":"Не подключено",
"Firmware updates are available in the desktop app only.":"Обновление прошивки доступно только в приложении для ПК.",
"firmware.components.summary":"Версии прошивок компонентов",
"firmware.components.dongle":"Прошивка приёмника",
"firmware.components.si":"SI-прошивка",
"firmware.components.screen":"Прошивка экрана",
"firmware.components.rf":"RF-прошивка",
"firmware.components.main":"Прошивка основного контроллера",
"Flydigi Space Station Privacy Policy":"Политика конфиденциальности Flydigi Space Station",
"This Privacy Policy (hereinafter referred to as \"this Policy\") describes the policies and measures of the \"Flydigi Space Station\" software regarding the collection, use, and protection of users' personal information. Please read this Policy carefully so that you can understand how we protect your privacy.":"Настоящая Политика конфиденциальности (далее — «Политика») описывает правила и меры, применяемые программным обеспечением «Flydigi Space Station» при сборе, использовании и защите персональных данных пользователей. Внимательно ознакомьтесь с Политикой, чтобы понять, как мы защищаем вашу конфиденциальность.",
"Please carefully read and understand this Agreement before using this software. Once you click \"Agree\" or use this software, it indicates that you accept all the terms of this Agreement.":"Перед использованием программы внимательно прочитайте и уясните условия настоящего Соглашения. Нажимая «Согласен» или используя программу, вы подтверждаете принятие всех его условий.",
"1. Scope of Use of this Agreement":"1. Область применения настоящего Соглашения",
"This Agreement shall apply when you use any of our products and services, regardless of whether the product or service has a separate privacy policy, and regardless of whether you are a browsing user (visitor) or a registered and logged-in user. Please note that this Agreement does not apply to the following situations:":"Настоящее Соглашение применяется при использовании любых наших продуктов и услуг независимо от того, предусмотрена ли для конкретного продукта или услуги отдельная политика конфиденциальности, а также от того, являетесь ли вы посетителем или зарегистрированным пользователем, выполнившим вход в систему. Обратите внимание, что настоящее Соглашение не распространяется на следующие случаи:",
"Information collected through third-party services (including any third-party websites) accessed via our products and/or services;":"сбор информации сторонними сервисами (включая сторонние веб-сайты), к которым осуществляется доступ через наши продукты и/или услуги;",
"Information collected by other companies or institutions that provide advertising services in our products and/or services.":"сбор информации другими компаниями или организациями, предоставляющими рекламные услуги в наших продуктах и/или услугах.",
"Please be aware that if you provide your personal information to a third party when browsing a third-party website or using a third party's products and/or services, your information shall be subject to the third party's privacy statement or similar agreement. We shall not assume any legal liability for any improper use or disclosure of the information provided by you by any third party, regardless of whether you log in to or browse the above-mentioned website, software, or use its products and/or services based on a link or guidance from Flydigi Technology. We strongly recommend that you first understand and confirm the privacy protection situation of the service provider before using the above-mentioned third-party services.":"Обратите внимание: если при посещении стороннего веб-сайта или использовании продуктов и/или услуг третьей стороны вы предоставляете ей свои персональные данные, обработка этих данных регулируется политикой конфиденциальности или аналогичным соглашением соответствующей третьей стороны. Мы не несём юридической ответственности за неправомерное использование или разглашение третьими лицами предоставленной вами информации, независимо от того, перешли ли вы на указанный сайт, воспользовались программным обеспечением, продуктами или услугами по ссылке или рекомендации Flydigi Technology. Настоятельно рекомендуем до использования таких сторонних услуг ознакомиться с условиями защиты конфиденциальности соответствующего поставщика и убедиться в их приемлемости.",
"2. Information We Collect":"2. Информация, которую мы собираем",
"Registration Information":"Регистрационная информация",
"When registering for a software account, you need to provide your account name, mobile phone number or email address, set and confirm your login password to create and manage your account, as well as receive relevant business notifications (such as new product launches, promotional information, etc.). In addition, you can voluntarily fill in other information to enjoy more personalized services, such as your game information, purchase preferences, etc.":"При регистрации учётной записи в программе необходимо указать имя учётной записи, номер мобильного телефона или адрес электронной почты, а также задать и подтвердить пароль для входа. Эти данные нужны для создания и управления учётной записью, а также для получения соответствующих уведомлений (например, о выходе новых продуктов, акциях и т. п.). Кроме того, по желанию вы можете указать дополнительные сведения, чтобы получать более персонализированные услуги, например информацию об играх и предпочтениях при покупках.",
"Usage Data":"Данные об использовании",
"During your use of the software, we will collect data related to the connection and usage of your device, such as hardware characteristic information like device model and device unique identifier, device location (through IP Address, GPS location, and sensor information from Wi-Fi access points, Bluetooth, and base stations that can provide relevant information), and usage information such as active games. In cases of reporting faults, making inquiries, etc., we may also collect your account info and usage logs to respond to your help requests in a timely manner and improve our services.":"Во время использования программы мы собираем данные о подключении и использовании вашего устройства: характеристики оборудования, например модель и уникальный идентификатор устройства; сведения о местоположении устройства (на основании IP-адреса, данных GPS, а также информации от датчиков, точек доступа Wi-Fi, Bluetooth и базовых станций, позволяющей определить местоположение); сведения об использовании, например список запущенных игр. При сообщении о неисправностях, обращении с вопросами и в подобных случаях мы также можем собирать данные вашей учётной записи и журналы использования, чтобы своевременно отвечать на запросы о помощи и улучшать наши услуги.",
"Member Consumption Data and Personalized Services":"Данные о покупках участников и персонализированные услуги",
"For some regions that support membership services, in order to provide and optimize membership services, we may collect data related to user consumption behavior, such as consumption amount, points acquisition, membership level, and behavior of using the mall. Your membership level, points, and redemption records will be used to recommend suitable products or offers, and promotional information that matches your interests may be pushed through third-party platforms. All information processing and use comply with applicable privacy regulations and are carried out under reasonable security measures.":"В некоторых регионах, где доступны услуги для участников программы лояльности, для предоставления и улучшения этих услуг мы можем собирать данные о покупательской активности пользователей: суммы покупок, начислении баллов, уровне участника и использовании магазина. Ваш уровень участника, количество баллов и история их обмена могут использоваться для рекомендаций подходящих товаров и предложений. Рекламная информация, соответствующая вашим интересам, также может направляться через сторонние платформы. Вся обработка и использование информации осуществляются в соответствии с применимыми требованиями законодательства о конфиденциальности и с применением разумных мер безопасности.",
"3. Use of Data":"3. Использование данных",
"User Management":"Управление учётной записью пользователя",
"Your registration information will be used to create and manage your Flydigi account, including using features such as the membership system and points mall. Meanwhile, in order to provide services to you, we will send you information, notifications, or conduct business communication with you.":"Ваши регистрационные данные используются для создания и управления учётной записью Flydigi, в том числе для доступа к таким функциям, как программа лояльности и магазин баллов. Для предоставления вам услуг мы также будем отправлять информацию и уведомления, а также связываться с вами по вопросам обслуживания.",
"Member Services":"Услуги для участников",
"For users in some regions that support member services, we may collect usage data related to member points and the mall to record your point acquisition and consumption, and to provide corresponding member services.":"Для пользователей из некоторых регионов, где доступны услуги для участников, мы можем собирать данные об использовании баллов и магазина, чтобы учитывать начисление и расходование баллов и предоставлять соответствующие услуги.",
"Service Survey":"Опросы об услугах",
"We may send out surveys regarding our products and services. Whether to participate in the survey will be entirely up to you, and you can choose which information to provide on your own.":"Мы можем предлагать вам пройти опросы о наших продуктах и услугах. Участие в опросе является добровольным; вы самостоятельно решаете, участвовать ли в нём и какую информацию предоставлять.",
"Software certification or management software upgrade":"Проверка подлинности программного обеспечения или обновление управляющего ПО",
"Data retrieval for necessary purposes such as security and legal investigations":"Получение данных в необходимых целях, например для обеспечения безопасности и проведения юридических расследований",
"4. Information Sharing":"4. Передача информации",
"We will not share your personal information with other organizations or individuals, except in the following circumstances:":"Мы не передаём ваши персональные данные другим организациям или физическим лицам, за исключением следующих случаев:",
"Third-Party Services":"Сторонние сервисы",
"In the Member Mall, your information will be shared with third-party service providers (such as payment service providers) to complete your purchases and order operations. We will only provide necessary information and require all third parties to strictly protect the security of your information and not use your information for other purposes without your permission.":"В Магазине участников ваши данные могут передаваться сторонним поставщикам услуг (например, платёжным сервисам) для обработки покупок и заказов. Мы предоставляем только необходимую информацию и требуем от всех третьих сторон обеспечивать её надлежащую защиту и не использовать её в иных целях без вашего разрешения.",
"Shared under other circumstances stipulated by laws and regulations":"Передача информации в иных случаях, предусмотренных законами и нормативными актами",
"In the following circumstances, sharing, transferring, or publicly disclosing your personal information does not require prior authorization and consent from you: - Related to national security and national defense security; - Related to public safety, public health, and major public interests; - Related to criminal investigation, prosecution, trial, and execution of judgments; - For the purpose of safeguarding your or other individuals' major legitimate rights and interests such as life and property, but it is difficult to obtain the consent of the individual; - Personal information that you have publicly disclosed to the public on your own; - Collecting personal information from legally publicly disclosed information, such as through channels like legal news coverage and government information disclosure; - Necessary for providing you with products or services as required by you; - Other circumstances stipulated by laws and regulations.":"В следующих случаях передача, распространение или публичное раскрытие ваших персональных данных допускается без предварительного получения вашего разрешения и согласия: если это связано с национальной безопасностью или обороной; общественной безопасностью, охраной здоровья населения или значимыми общественными интересами; расследованием преступлений, уголовным преследованием, судебным разбирательством или исполнением судебных решений; необходимо для защиты жизни, имущества и других существенных законных интересов ваших или иных лиц, когда получить согласие соответствующего лица затруднительно; если персональные данные были самостоятельно опубликованы вами; если данные получены из законно раскрытых источников, например новостных материалов или государственных информационных ресурсов; если это необходимо для предоставления запрошенных вами продуктов или услуг; а также в иных случаях, предусмотренных законами и нормативными актами.",
"5. Data Storage":"5. Хранение данных",
"Data Storage and Processing":"Хранение и обработка данных",
"The personal information collected and generated by Flydigi during its operations will be stored in Alibaba Cloud servers and strictly comply with the data security and privacy protection regulations of the People's Republic of China.":"Персональные данные, собираемые и создаваемые Flydigi в ходе деятельности компании, хранятся на серверах Alibaba Cloud. Их обработка осуществляется в строгом соответствии с требованиями Китайской Народной Республики в области безопасности данных и защиты конфиденциальности.",
"Data Security":"Безопасность данных",
"We use reasonable technical and administrative measures to protect the security of user data and prevent information leakage, loss, or damage. However, please understand and be aware that in the Internet industry, due to technological limitations, rapid development, and various possible malicious attack methods, even if we do our best to strengthen security measures, it is impossible to always guarantee 100% security of information. Therefore, we strongly recommend that you take proactive measures to protect the security of your personal information, including but not limited to using complex passwords, regularly changing passwords, and not disclosing personal information such as your account password to others.":"Мы применяем разумные технические и административные меры для защиты пользовательских данных и предотвращения утечки, утраты или повреждения информации. Вместе с тем просим учитывать, что в сфере интернет-технологий из-за технических ограничений, быстрого развития технологий и разнообразия возможных вредоносных атак даже при максимальном усилении мер безопасности невозможно гарантировать абсолютную защиту информации во всех случаях. Поэтому настоятельно рекомендуем самостоятельно принимать меры для защиты персональных данных: использовать сложные пароли, регулярно менять их и не сообщать другим лицам конфиденциальные сведения, в том числе пароль от учётной записи.",
"6. Changes to the Privacy Policy":"6. Изменения Политики конфиденциальности",
"If a significant change occurs to this Agreement, Flydigi will notify you through the software or the official website. Your continued use of the software shall be deemed as acceptance of the revised Privacy Agreement.":"В случае существенных изменений настоящей Политики Flydigi уведомит вас через программу или официальный сайт. Продолжение использования программы будет означать ваше согласие с обновлённой Политикой конфиденциальности.",
"7. Contact Us":"7. Связаться с нами",
"When you have other issues related to complaints, suggestions, or feedback, please contact us viaoversea_customer@flydigi.com.":"Если у вас есть жалобы, предложения или отзывы, связанные с работой сервиса, свяжитесь с нами по адресу viaoversea_customer@flydigi.com.",
};

 // The agreement is rendered as separate bold headings and paragraph text nodes.
 // Split the existing full-paragraph translations so both DOM layouts are covered.
 const AGREEMENT_HEADINGS=[
  "Scope of Application","Applicable equipment","Service Changes",
  "Account Registration","Account Security","Compliance Use","Account Activity",
  "Member Levels and Privileges","Points will be cleared","Member Mall",
  "Returns and Refunds","Compliance Usage","Service Availability",
  "Unauthorized Downloads and Non-Genuine Devices"
 ];
 for(const heading of AGREEMENT_HEADINGS){
  const source=Object.keys(TEXT_RU).find(key=>key.startsWith(heading+" "));
  if(!source)continue;
  const translated=TEXT_RU[source];
  const separator=translated.indexOf(". ");
  if(separator<0)continue;
  const bodySource=source.slice(heading.length).trim();
  const bodyTranslation=translated.slice(separator+2).trim();
  TEXT_RU[heading]=translated.slice(0,separator);
  TEXT_RU[bodySource]=bodyTranslation;
 }
 // In the current web build, the first heading is split into two <strong> nodes.
 TEXT_RU["Scope of"]="Область";
 TEXT_RU["Application"]="применения";

 TEXT_RU['The "Services" in this Agreement refer to all services provided by Flydigi to you through the "Flydigi Space Station" (hereinafter referred to as "Flydigi Space Station" or "Software") software, with the specific content subject to the functions in the software version you have downloaded. All functions and services provided by the Software are only valid for the genuine software downloaded from official channels (such as Flydigi\'s official website ']='Под «Услугами» в настоящем Соглашении понимаются все услуги, которые Flydigi предоставляет вам через программу «Flydigi Space Station» (далее — «Flydigi Space Station» или «Программа»). Конкретный перечень услуг определяется функциями установленной вами версии программы. Все функции и услуги доступны только в подлинной версии программы, загруженной из официальных источников (например, с официального сайта Flydigi ';
 TEXT_RU['), and Flydigi shall not assume any liability for software applications downloaded from non-official channels or any losses caused thereby.']= '), загруженные из неофициальных источников приложения и вызванные этим убытки не входят в сферу ответственности Flydigi.';

 // The contact email is a separate link node in the agreement.
 TEXT_RU["When you have other issues related to complaints, suggestions, or feedback, please contact us via"]="По вопросам, жалобам, предложениям и отзывам обращайтесь к нам по адресу";

const ATTRS=["title","aria-label","placeholder","alt"];
function normalizeLanguage(value){
 const raw=String(value||"").replaceAll("_","-").toLowerCase();
 if(raw==="zh"||raw==="zh-cn"||raw==="zh-sg"||raw.startsWith("zh-hans"))return"zh-Hans";
 if(raw==="zh-tw"||raw==="zh-hk"||raw==="zh-mo"||raw.startsWith("zh-hant"))return"zh-Hant";
 if(raw==="pl"||raw.startsWith("pl-")||raw==="pol")return"pol";
 const base=raw.split("-")[0];
 return SUPPORTED.includes(base)?base:null;
}
function browserLanguage(){
 const candidates=[...(Array.isArray(navigator.languages)?navigator.languages:[]),navigator.language];
 try{candidates.push(Intl.DateTimeFormat().resolvedOptions().locale);}catch{}
 const normalized=candidates.map(normalizeLanguage).filter(Boolean);
 return normalized.includes("ru")?"ru":normalized[0]||"en";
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
 const detected=browserLanguage();
 let language=detected,original=detected,mode="auto";
 try{
  mode=localStorage.getItem(MODE)||"";
  if(!mode){
   const legacyLanguage=localStorage.getItem(KEY);
   const legacyOriginal=localStorage.getItem(ORIGINAL);
   mode=legacyOriginal||(legacyLanguage&&legacyLanguage!=="ru")?"manual":"auto";
   localStorage.setItem(MODE,mode);
  }
  if(mode==="auto"){
   // If the web app changes its language after startup, preserve the user's
   // selection instead of forcing the browser-detected language back.
   const storedLanguage=normalizeLanguage(localStorage.getItem(KEY));
   const automaticLanguage=detected==="ru"?"ru":null;
   if(storedLanguage&&storedLanguage!==automaticLanguage){
    mode="manual";
    localStorage.setItem(MODE,"manual");
    localStorage.setItem(ORIGINAL,detected);
   }
  }
  if(mode==="auto"){
   language=detected;
   if(detected==="ru")localStorage.setItem(KEY,"ru");
   else localStorage.removeItem(KEY);
   localStorage.removeItem(ORIGINAL);
  }else{
   language=normalizeLanguage(localStorage.getItem(KEY))||detected;
   original=localStorage.getItem(ORIGINAL)||(language==="ru"?"en":language);
  }
 }catch{}
 compatibility=inspectCompatibility();
 return{language,original,russian:language==="ru",mode,site:keyboardSite?"keyboard":"space-station",compatibility};
}

chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{
 if(!message||!["get-state","toggle"].includes(message.type))return;
 if(message.type==="get-state"){sendResponse(state());return;}
 try{
  const current=state();
  if(current.russian){
   const restore=localStorage.getItem(ORIGINAL)||current.original||"en";
   localStorage.setItem(KEY,restore);localStorage.removeItem(ORIGINAL);
   localStorage.setItem(MODE,"manual");
  }else{
   localStorage.setItem(ORIGINAL,current.language);localStorage.setItem(KEY,"ru");
   localStorage.setItem(MODE,"manual");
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
let lastObservedLanguage=state().language;
let languageReloadScheduled=false;
const textObserver=new MutationObserver(records=>{
 const currentLanguage=state().language;
 if(currentLanguage!==lastObservedLanguage){
  lastObservedLanguage=currentLanguage;
  if(!languageReloadScheduled){
   languageReloadScheduled=true;
   location.reload();
  }
  return;
 }
 if(currentLanguage!=="ru")return;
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
function isDeviceCenterPage(){
 return spaceStationSite&&location.hash.split("?")[0]==="#/deviceCenter";
}
function credit(){
 let node=document.getElementById(ID);
 if(!isDeviceCenterPage()){node?.remove();return;}
 if(node||!document.body)return;
 node=document.createElement("div");node.id=ID;
 node.style.cssText="position:fixed;right:82px;bottom:8px;z-index:2147483000;display:flex;align-items:center;justify-content:flex-end;gap:4px;max-width:calc(100vw - 110px);white-space:normal;text-align:right;font:12px/18px Arial,sans-serif;color:#8792a3;background:rgba(20,24,32,.72);padding:2px 6px;border-radius:4px;pointer-events:auto";
 const add=(label,url)=>{const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;a.style.cssText="color:#8fb4ff;text-decoration:none";node.append(a);};
 add("При поддержке Flydigi Russia.","https://vk.ru/flydigi");
 const version=chrome.runtime.getManifest().version;
 const creditText=document.createElement("span");
 creditText.textContent="Версия плагина RU-локализации: "+version+". Автор плагина → ";
 node.append(creditText);
 add("ZAMHome","https://vk.ru/zamhomegamepad");
 node.append(document.createTextNode("."));
 document.body.append(node);
}
const pageObserver=new MutationObserver(credit);
const start=()=>{
 credit();startTextTranslation();startKeyboardPatch();
 if(spaceStationSite&&document.body)pageObserver.observe(document.body,{childList:true,subtree:true});
 compatibility=inspectCompatibility();
};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
window.addEventListener("load",()=>{setTimeout(()=>{compatibility=inspectCompatibility();credit();},500);},{once:true});
if("PerformanceObserver"in window){
 try{new PerformanceObserver(()=>{compatibility=inspectCompatibility();}).observe({type:"resource",buffered:true});}catch{}
}
window.addEventListener("popstate",credit);
window.addEventListener("hashchange",credit);
for(const method of["pushState","replaceState"]){
 const original=history[method].bind(history);
 history[method]=(...args)=>{const result=original(...args);queueMicrotask(credit);return result;};
}
})();