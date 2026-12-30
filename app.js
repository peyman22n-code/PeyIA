const translations = {
en:{newChat:"New conversation",workspace:"WORKSPACE",assistant:"peyIA Assistant",memory:"My Memory",identity:"peyIA ID",localPrototype:"Local prototype",personalSpace:"Your personal space",welcomeEyebrow:"A COMPANION FOR THE JOURNEY",greeting:"Your life.<br><em>One intelligence.</em>",welcomeText:"A place to think, learn, plan and grow — with an assistant that gets more useful over time.",helloMessage:"Hello. I'm the first interface of peyIA. I can help you organize thoughts and keep notes in this prototype. What would you like to work on?",messagePlaceholder:"Write a message...",prototypeNote:"Prototype mode: replies are local demonstrations, not connected to an AI model yet.",suggest1:"Plan my week",suggest2:"Save a memory",suggest3:"Learn something",memoryEyebrow:"YOUR PERSONAL CONTEXT",memoryTitle:"My Memory",memoryIntro:"Keep the details you want peyIA to retain. You stay in control.",memoryPlaceholder:"Add something you want to remember...",saveMemory:"Save memory",memoryPrivacy:"In this prototype, memories are stored only in this browser on this device. They are not synced or backed up.",identityTitle:"One identity. Every experience.",identityIntro:"Your future account will connect your settings, memory and experiences across peyIA products.",accountStatus:"ACCOUNT STATUS",guestMode:"Guest mode",identityStatus:"No account or cloud identity has been created in this prototype.",privacyTitle:"Privacy by design",privacyText:"Clear controls for viewing, editing, exporting and deleting personal data.",portableTitle:"Portable identity",portableText:"A consistent identity across web and mobile, designed for user-controlled portability.",footerText:"Built for a lifetime of learning.",emptyMemory:"No memories saved yet.",saved:"Saved to your local memory.",demoReply:"This is a demonstration response. The AI engine is not connected yet. Your message stays in this browser session. In a later build, peyIA ENGINE will process requests through a secure backend.",deleted:"Memory deleted."},
fa:{newChat:"گفتگوی جدید",workspace:"فضای کاری",assistant:"دستیار peyIA",memory:"حافظه من",identity:"شناسه peyIA",localPrototype:"نمونه محلی",personalSpace:"فضای شخصی شما",welcomeEyebrow:"همراهی برای مسیر زندگی",greeting:"زندگی تو.<br><em>یک هوش مرکزی.</em>",welcomeText:"جایی برای فکر کردن، یادگیری، برنامه‌ریزی و رشد؛ همراهی که با گذشت زمان مفیدتر می‌شود.",helloMessage:"سلام. من اولین رابط peyIA هستم. در این نسخه آزمایشی می‌توانم به مرتب‌کردن افکار و نگهداری یادداشت‌ها کمک کنم. دوست داری روی چه چیزی کار کنیم؟",messagePlaceholder:"پیامت را بنویس...",prototypeNote:"peyIA ENGINE فعال است؛ حافظه ابری و اجرای خودکار ابزارها هنوز در حال توسعه هستند.",suggest1:"برنامه‌ریزی هفته",suggest2:"ذخیره یک خاطره",suggest3:"یادگیری موضوعی تازه",memoryEyebrow:"اطلاعات شخصی تو",memoryTitle:"حافظه من",memoryIntro:"اطلاعاتی را که می‌خواهی peyIA نگه دارد ثبت کن. کنترل همیشه دست توست.",memoryPlaceholder:"چیزی برای به‌خاطر سپردن بنویس...",saveMemory:"ذخیره در حافظه",memoryPrivacy:"حافظه‌های حساب واردشده با فضای ابری همگام می‌شوند. مدیریت و کنترل اطلاعات در اختیار توست.",identityTitle:"یک هویت؛ تمام تجربه‌ها.",identityIntro:"حساب آینده تو، تنظیمات، حافظه و تجربه‌هایت را در محصولات peyIA به هم متصل می‌کند.",accountStatus:"وضعیت حساب",guestMode:"حالت مهمان",identityStatus:"در این نمونه هنوز حساب کاربری یا هویت ابری ساخته نشده است.",privacyTitle:"حریم خصوصی از ابتدا",privacyText:"کنترل روشن برای مشاهده، ویرایش، خروجی گرفتن و حذف اطلاعات شخصی.",portableTitle:"هویت قابل انتقال",portableText:"هویتی یکپارچه میان وب و موبایل با امکان کنترل و انتقال توسط کاربر.",footerText:"برای یک عمر یادگیری ساخته شده است.",emptyMemory:"هنوز چیزی در حافظه ذخیره نشده است.",saved:"در حافظه محلی ذخیره شد.",demoReply:"این یک پاسخ نمایشی است. موتور هوش مصنوعی هنوز متصل نشده است. پیام تو در همین نشست مرورگر باقی می‌ماند. در نسخه بعدی، peyIA ENGINE درخواست‌ها را از طریق یک سرور امن پردازش می‌کند.",deleted:"اطلاعات از حافظه حذف شد."},
de:{newChat:"Neues Gespräch",workspace:"ARBEITSBEREICH",assistant:"peyIA Assistent",memory:"Mein Gedächtnis",identity:"peyIA ID",localPrototype:"Lokaler Prototyp",personalSpace:"Dein persönlicher Bereich",welcomeEyebrow:"EIN BEGLEITER FÜR DEINEN WEG",greeting:"Dein Leben.<br><em>Eine Intelligenz.</em>",welcomeText:"Ein Ort zum Denken, Lernen, Planen und Wachsen.",helloMessage:"Hallo. Dies ist die erste Oberfläche von peyIA. Was möchtest du heute angehen?",messagePlaceholder:"Nachricht schreiben...",prototypeNote:"Prototyp: Antworten sind Demos und noch nicht mit einer KI verbunden.",suggest1:"Woche planen",suggest2:"Erinnerung speichern",suggest3:"Etwas lernen",memoryEyebrow:"DEIN PERSÖNLICHER KONTEXT",memoryTitle:"Mein Gedächtnis",memoryIntro:"Speichere, was peyIA behalten soll. Du behältst die Kontrolle.",memoryPlaceholder:"Erinnerung hinzufügen...",saveMemory:"Speichern",memoryPrivacy:"Daten bleiben in diesem Browser auf diesem Gerät.",identityTitle:"Eine Identität. Jede Erfahrung.",identityIntro:"Dein zukünftiges Konto verbindet Einstellungen und Erinnerungen.",accountStatus:"KONTOSTATUS",guestMode:"Gastmodus",identityStatus:"In diesem Prototyp wurde kein Konto erstellt.",privacyTitle:"Datenschutz von Anfang an",privacyText:"Kontrolle über persönliche Daten.",portableTitle:"Übertragbare Identität",portableText:"Eine Identität für Web und Mobilgeräte.",footerText:"Für lebenslanges Lernen.",emptyMemory:"Noch keine Erinnerungen.",saved:"Lokal gespeichert.",demoReply:"Dies ist eine Demoantwort. Die KI ist noch nicht verbunden.",deleted:"Erinnerung gelöscht."},
es:{newChat:"Nueva conversación",workspace:"ESPACIO DE TRABAJO",assistant:"Asistente peyIA",memory:"Mi memoria",identity:"peyIA ID",localPrototype:"Prototipo local",personalSpace:"Tu espacio personal",welcomeEyebrow:"UN COMPAÑERO PARA EL CAMINO",greeting:"Tu vida.<br><em>Una inteligencia.</em>",welcomeText:"Un lugar para pensar, aprender, planificar y crecer.",helloMessage:"Hola. Esta es la primera interfaz de peyIA. ¿En qué te gustaría trabajar?",messagePlaceholder:"Escribe un mensaje...",prototypeNote:"Prototipo: las respuestas son demostraciones y aún no están conectadas a una IA.",suggest1:"Planificar mi semana",suggest2:"Guardar un recuerdo",suggest3:"Aprender algo",memoryEyebrow:"TU CONTEXTO PERSONAL",memoryTitle:"Mi memoria",memoryIntro:"Guarda lo que quieras que peyIA recuerde. Tú tienes el control.",memoryPlaceholder:"Añade algo para recordar...",saveMemory:"Guardar",memoryPrivacy:"Los datos se guardan solo en este navegador y dispositivo.",identityTitle:"Una identidad. Cada experiencia.",identityIntro:"Tu futura cuenta conectará tus ajustes y recuerdos.",accountStatus:"ESTADO DE CUENTA",guestMode:"Modo invitado",identityStatus:"No se ha creado ninguna cuenta en este prototipo.",privacyTitle:"Privacidad desde el diseño",privacyText:"Control claro de tus datos personales.",portableTitle:"Identidad portátil",portableText:"Una identidad para web y móvil.",footerText:"Creado para aprender toda la vida.",emptyMemory:"Aún no hay recuerdos.",saved:"Guardado localmente.",demoReply:"Esta es una respuesta de demostración. La IA aún no está conectada.",deleted:"Recuerdo eliminado."},
fr:{newChat:"Nouvelle conversation",workspace:"ESPACE DE TRAVAIL",assistant:"Assistant peyIA",memory:"Ma mémoire",identity:"peyIA ID",localPrototype:"Prototype local",personalSpace:"Votre espace personnel",welcomeEyebrow:"UN COMPAGNON DE ROUTE",greeting:"Votre vie.<br><em>Une intelligence.</em>",welcomeText:"Un espace pour réfléchir, apprendre, planifier et évoluer.",helloMessage:"Bonjour. Voici la première interface de peyIA. Sur quoi souhaitez-vous travailler ?",messagePlaceholder:"Écrire un message...",prototypeNote:"Prototype : les réponses sont des démonstrations, sans IA connectée.",suggest1:"Planifier ma semaine",suggest2:"Enregistrer un souvenir",suggest3:"Apprendre quelque chose",memoryEyebrow:"VOTRE CONTEXTE PERSONNEL",memoryTitle:"Ma mémoire",memoryIntro:"Gardez les informations que peyIA doit retenir. Vous gardez le contrôle.",memoryPlaceholder:"Ajouter un souvenir...",saveMemory:"Enregistrer",memoryPrivacy:"Les données restent dans ce navigateur et sur cet appareil.",identityTitle:"Une identité. Chaque expérience.",identityIntro:"Votre futur compte reliera vos paramètres et vos souvenirs.",accountStatus:"ÉTAT DU COMPTE",guestMode:"Mode invité",identityStatus:"Aucun compte n'a été créé dans ce prototype.",privacyTitle:"Confidentialité dès la conception",privacyText:"Contrôle clair de vos données personnelles.",portableTitle:"Identité portable",portableText:"Une identité sur le web et mobile.",footerText:"Conçu pour apprendre toute la vie.",emptyMemory:"Aucun souvenir enregistré.",saved:"Enregistré localement.",demoReply:"Ceci est une réponse de démonstration. L'IA n'est pas encore connectée.",deleted:"Souvenir supprimé."},
ar:{newChat:"محادثة جديدة",workspace:"مساحة العمل",assistant:"مساعد peyIA",memory:"ذاكرتي",identity:"هوية peyIA",localPrototype:"نموذج محلي",personalSpace:"مساحتك الشخصية",welcomeEyebrow:"رفيق لرحلة الحياة",greeting:"حياتك.<br><em>ذكاء واحد.</em>",welcomeText:"مكان للتفكير والتعلم والتخطيط والنمو.",helloMessage:"مرحباً. هذه أول واجهة لـ peyIA. ما الذي ترغب في العمل عليه؟",messagePlaceholder:"اكتب رسالة...",prototypeNote:"نموذج تجريبي: الردود توضيحية وليست متصلة بذكاء اصطناعي بعد.",suggest1:"خطط لأسبوعي",suggest2:"احفظ ذكرى",suggest3:"تعلم شيئاً",memoryEyebrow:"سياقك الشخصي",memoryTitle:"ذاكرتي",memoryIntro:"احفظ ما تريد من peyIA تذكره. التحكم لك.",memoryPlaceholder:"أضف شيئاً لتتذكره...",saveMemory:"حفظ",memoryPrivacy:"تُحفظ البيانات في هذا المتصفح وعلى هذا الجهاز فقط.",identityTitle:"هوية واحدة. كل تجربة.",identityIntro:"سيربط حسابك المستقبلي إعداداتك وذكرياتك.",accountStatus:"حالة الحساب",guestMode:"وضع الضيف",identityStatus:"لم يتم إنشاء حساب في هذا النموذج.",privacyTitle:"الخصوصية من البداية",privacyText:"تحكم واضح في بياناتك الشخصية.",portableTitle:"هوية قابلة للنقل",portableText:"هوية موحدة للويب والهاتف.",footerText:"صُمم للتعلم مدى الحياة.",emptyMemory:"لا توجد ذكريات محفوظة بعد.",saved:"تم الحفظ محلياً.",demoReply:"هذا رد توضيحي. لم يتم ربط الذكاء الاصطناعي بعد.",deleted:"تم حذف الذكرى."}
};
let lang = localStorage.getItem("life-language") || "en";
const $ = s => document.querySelector(s);
const memoriesKey = "life-memories-v1";
const identityKey = "peyia-local-identity-v1";

function getPeyiaID(){
  let id = localStorage.getItem(identityKey);

  if(!id){
    const unique = crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);

    id = "PEY-" + unique.toUpperCase();
    localStorage.setItem(identityKey, id);
  }

  return id;
}

function renderIdentity(){
  const card = $("#identityView .identity-card");
  if(!card) return;
    let cloudSession = null;

  try {
    cloudSession = JSON.parse(
      localStorage.getItem("peyia-auth-session-v1") || "null"
    );
  } catch {}

  const heading = card.querySelector("h2");
  const description = card.querySelector("p");

  if (cloudSession && cloudSession.access_token) {
    if (heading) heading.textContent = "حساب ابری فعال";
    if (description) {
      description.textContent = cloudSession.user?.email
        ? "متصل به حساب: " + cloudSession.user.email
        : "نشست حساب ابری فعال است.";
    }
  }
  else {
  if (heading) heading.textContent = "حالت مهمان";
  if (description) {
    description.textContent = "از حساب ابری خارج شده‌ای.";
  }
}

  let panel = $("#peyiaLocalIdentity");

  if(!panel){
    panel = document.createElement("div");
    panel.id = "peyiaLocalIdentity";
    panel.style.cssText =
      "margin-top:14px;padding:18px;background:#111e30;border:1px solid #26364d;border-radius:14px;";

    card.after(panel);
  }

  const labels = {
    fa: ["شناسه اختصاصی peyIA", "تعداد حافظه‌های ذخیره‌شده", "شناسه محلی"],
    en: ["Your peyIA ID", "Saved memories", "Local identity"],
    de: ["Deine peyIA ID", "Gespeicherte Erinnerungen", "Lokale Identität"],
    fr: ["Votre peyIA ID", "Souvenirs enregistrés", "Identité locale"],
    es: ["Tu peyIA ID", "Recuerdos guardados", "Identidad local"],
    ar: ["معرّف peyIA الخاص بك", "الذكريات المحفوظة", "هوية محلية"]
  };

  const words = labels[lang] || labels.en;
  const count = getMemories().length;

  panel.innerHTML = `
    <div style="color:#8bd5c5;font-size:12px;margin-bottom:12px">
      ${words[2]}
    </div>
    <div style="font-size:13px;color:#9aabc1;margin-bottom:6px">
      ${words[0]}
    </div>
    <div style="font-size:16px;overflow-wrap:anywhere;letter-spacing:1px">
      ${getPeyiaID()}
    </div>
    <div style="margin-top:18px;color:#9aabc1;font-size:13px">
      ${words[1]}:
      <strong style="color:#8bd5c5">${count}</strong>
    </div>
  `;
    const backupLabels = {
    fa: ["دریافت فایل پشتیبان", "بازیابی از فایل", "شامل شناسه، حافظه‌ها و ۳۰ پیام آخر"],
    en: ["Export backup", "Restore from file", "Includes ID, memories and latest 30 messages"],
    de: ["Backup exportieren", "Aus Datei wiederherstellen", "Enthält ID, Erinnerungen und 30 letzte Nachrichten"],
    fr: ["Exporter la sauvegarde", "Restaurer depuis un fichier", "Inclut ID, souvenirs et 30 derniers messages"],
    es: ["Exportar copia", "Restaurar desde archivo", "Incluye ID, recuerdos y 30 mensajes"],
    ar: ["تصدير نسخة احتياطية", "استعادة من ملف", "تشمل الهوية والذكريات وآخر 30 رسالة"]
  };

  const backupWords = backupLabels[lang] || backupLabels.en;

  const actions = document.createElement("div");
  actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;";
  const logoutButton = document.createElement("button");
logoutButton.type = "button";
logoutButton.textContent = lang === "fa" ? "خروج از حساب" : "Sign out";

logoutButton.onclick = async () => {
  logoutButton.disabled = true;

  try {
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "logout",
        access_token: cloudSession.access_token
      })
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.error || "Logout failed");
    }

    localStorage.removeItem("peyia-auth-session-v1");

    const status = document.getElementById("authStatus");
    if (status) {
      status.textContent = "با موفقیت از حساب خارج شدی.";
    }

    renderIdentity();

  } catch (error) {
    logoutButton.disabled = false;

    const status = document.getElementById("authStatus");
    if (status) {
      status.textContent = "خروج انجام نشد: " + error.message;
    }
  }
};

if (cloudSession?.access_token) {
  actions.append(logoutButton);
}

  const exportButton = document.createElement("button");
  exportButton.type = "button";
  exportButton.textContent = backupWords[0];
  exportButton.onclick = exportPeyiaBackup;

  const importButton = document.createElement("button");
  importButton.type = "button";
  importButton.textContent = backupWords[1];

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "application/json,.json";
  fileInput.hidden = true;
  fileInput.onchange = () => {
    if (fileInput.files && fileInput.files[0]) {
      importPeyiaBackup(fileInput.files[0]);
    }
    fileInput.value = "";
  };

  importButton.onclick = () => fileInput.click();

  const note = document.createElement("p");
  note.textContent = backupWords[2];
  note.style.cssText = "color:#9aabc1;font-size:12px;margin:12px 0 0;";

  actions.append(exportButton, importButton, fileInput);
  panel.append(actions, note);
}
async function restorePeyiaSession(){
  const key = "peyia-auth-session-v1";
  const status = document.getElementById("authStatus");

  let oldSession;

  try {
    oldSession = JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    localStorage.removeItem(key);
    renderIdentity();
    return;
  }

  if (!oldSession) {
    renderIdentity();
    return;
  }

  if (!oldSession.refresh_token) {
    localStorage.removeItem(key);
    renderIdentity();
    return;
  }

  try {
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "refresh",
        refresh_token: oldSession.refresh_token
      })
    });

    const data = await response.json();

    if (!response.ok || !data.ok || !data.session?.access_token) {
      throw new Error("Session refresh failed");
    }

    localStorage.setItem(key, JSON.stringify({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: data.user || oldSession.user || null
    }));

    if (status) status.textContent = "نشست حساب با موفقیت بازیابی شد.";
        try {
      await syncPeyiaMemories();
      if (status) status.textContent = "حساب ابری و حافظه‌ها همگام شدند.";
    } catch (error) {
      if (status) status.textContent =
        "حساب فعال است؛ همگام‌سازی حافظه ناموفق بود: " + error.message;
    }
  } catch (error) {
    localStorage.removeItem(key);
    if (status) status.textContent = "نشست قبلی معتبر نبود؛ دوباره وارد حساب شو.";
  }

  renderIdentity();
}
async function peyiaMemoryRequest(method, body = null) {
  const session = JSON.parse(
    localStorage.getItem("peyia-auth-session-v1") || "null"
  );

  if (!session?.access_token) {
    throw new Error("حساب ابری فعال نیست.");
  }

  const response = await fetch("/api/memories", {
    method,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + session.access_token
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });

  const data = await response.json();

  if (!response.ok || !data.ok) {
    throw new Error(data.error || "خطا در ارتباط با حافظه ابری");
  }

  return data;
}

async function syncPeyiaMemories() {
  const cloudData = await peyiaMemoryRequest("GET");
  const cloudItems = cloudData.memories || [];

  const uniqueMemories = new Map();

  for (const item of cloudItems) {
    if (item.content && !uniqueMemories.has(item.content)) {
      uniqueMemories.set(item.content, {
        id: item.id,
        text: item.content,
        created: new Date(item.created_at).getTime()
      });
    }
  }

  const memories = Array.from(uniqueMemories.values());

  localStorage.setItem(memoriesKey, JSON.stringify(memories));

  renderMemories();

  return memories;
}
function t(key){return (translations[lang]||translations.en)[key] || translations.en[key] || key}
async function peyiaAuth(action) {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const status = document.getElementById("authStatus");

  if (!email || password.length < 8) {
    status.textContent = "ایمیل معتبر و رمز حداقل ۸ کاراکتری وارد کن.";
    return;
  }

  status.textContent = "در حال اتصال...";

  try {
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, email, password })
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.error || "خطا در احراز هویت");
    }

    if (data.session && data.session.access_token) {
      localStorage.setItem("peyia-auth-session-v1", JSON.stringify({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        user: data.user || null
      }));

      status.textContent = "ورود موفق بود. نشست حساب ذخیره شد.";
    } else {
      status.textContent = data.needsEmailConfirmation
        ? "ثبت‌نام انجام شد؛ ایمیلت را برای تأیید بررسی کن."
        : "نشست حساب دریافت نشد.";
    }

  } catch (error) {
    status.textContent = "خطا: " + error.message;
  }
}

document.getElementById("signupButton").addEventListener("click", () => peyiaAuth("signup"));
document.getElementById("loginButton").addEventListener("click", () => peyiaAuth("login"));
const recoverButton = document.getElementById("recoverButton");

if (recoverButton) {
  recoverButton.addEventListener("click", () => {
    const status = document.getElementById("authStatus");
    if (status) {
      status.textContent = "بازیابی رمز عبور هنوز در حال تکمیل است.";
    }
  });
}
async function peyiaAuth(action) {
  const emailInput = document.getElementById("authEmail");
  const passwordInput = document.getElementById("authPassword");
  const status = document.getElementById("authStatus");
  const signupButton = document.getElementById("signupButton");
  const loginButton = document.getElementById("loginButton");

  if (!emailInput || !passwordInput || !status) return;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "ایمیل معتبر وارد کن.";
    return;
  }

  if (action !== "recover" && password.length < 8) {
    status.textContent = "رمز عبور باید حداقل ۸ کاراکتر باشد.";
    return;
  }

  status.textContent = "در حال اتصال...";

  if (signupButton) signupButton.disabled = true;
  if (loginButton) loginButton.disabled = true;

  try {
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, email, password })
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.error || "خطا در احراز هویت");
    }

    if (data.session?.access_token) {
      localStorage.setItem("peyia-auth-session-v1", JSON.stringify({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        user: data.user || null
      }));

      status.textContent = "ورود موفق بود. نشست حساب ذخیره شد.";
    } else {
      status.textContent = data.needsEmailConfirmation
        ? "ثبت‌نام انجام شد؛ ایمیلت را برای تأیید بررسی کن."
        : "درخواست انجام شد، اما نشست حساب دریافت نشد.";
    }
  } catch (error) {
    status.textContent = "خطا: " + error.message;
  } finally {
    if (signupButton) signupButton.disabled = false;
    if (loginButton) loginButton.disabled = false;
  }
}
function applyLanguage(){
  const dict=translations[lang]||translations.en, rtl=["fa","ar"].includes(lang);
  document.documentElement.lang=lang; document.documentElement.dir=rtl?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(dict[k])el.innerHTML=dict[k]});
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const k=el.dataset.i18nPlaceholder;if(dict[k])el.placeholder=dict[k]});
  $("#language").value=lang; renderMemories();
}
function getMemories(){try{return JSON.parse(localStorage.getItem(memoriesKey)||"[]")}catch{return []}}
function renderMemories(){
  const list=$("#memoryList"), items=getMemories(); list.innerHTML="";
  renderIdentity();
  if(!items.length){list.innerHTML=`<div class="empty-state">${t("emptyMemory")}</div>`;return}
  items.forEach(item=>{
    const row=document.createElement("div");row.className="memory-item";
    const p=document.createElement("p");p.textContent=item.text;
    const date=document.createElement("small");date.textContent=new Date(item.created).toLocaleDateString(lang);
    const del=document.createElement("button");del.textContent="×";del.setAttribute("aria-label","Delete memory");
    del.onclick = async () => {
  const status = $("#authStatus");

  if (status) status.textContent = "در حال حذف حافظه...";

  del.disabled = true;

  try {
    const session = JSON.parse(
      localStorage.getItem("peyia-auth-session-v1") || "null"
    );

    if (session?.access_token) {
      await peyiaMemoryRequest("DELETE", { id: item.id });

localStorage.setItem(
  memoriesKey,
  JSON.stringify(getMemories().filter(x => x.id !== item.id))
);

renderMemories();

if (status) status.textContent = "حافظه از فضای ابری حذف شد.";
    } else {
      localStorage.setItem(
        memoriesKey,
        JSON.stringify(getMemories().filter(x => x.id !== item.id))
      );

      renderMemories();

      if (status) status.textContent = "حافظه از دستگاه حذف شد.";
    }
  } catch (error) {
    del.disabled = false;

    if (status) {
      status.textContent = "خطا در حذف: " + error.message;
    }
  }
};
    row.append(p,date,del);list.append(row);
  });
}
function exportPeyiaBackup(){
  const backup = {
    format: "peyia-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    identity: getPeyiaID(),
    language: lang,
    memories: getMemories(),
    chatHistory: getChatHistory()
  };

  const blob = new Blob(
    [JSON.stringify(backup, null, 2)],
    {type: "application/json"}
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "peyia-backup.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
function importPeyiaBackup(file){
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const backup = JSON.parse(reader.result);

      const validId =
        typeof backup.identity === "string" &&
        /^PEY-[A-Z0-9-]{8,}$/.test(backup.identity);

      const validMemories =
        Array.isArray(backup.memories) &&
        backup.memories.every(x =>
          x && typeof x.text === "string" &&
          typeof x.created === "number"
        );

      const validChat =
        Array.isArray(backup.chatHistory) &&
        backup.chatHistory.every(x =>
          x &&
          ["user", "assistant"].includes(x.role) &&
          typeof x.content === "string"
        );

      if (
        backup.format !== "peyia-backup" ||
        backup.version !== 1 ||
        !validId ||
        !validMemories ||
        !validChat
      ) {
        throw new Error("Invalid backup");
      }

      if (!confirm(
        lang === "fa"
          ? "اطلاعات فعلی با نسخه پشتیبان جایگزین می‌شود. ادامه می‌دهی؟"
          : "Current data will be replaced. Continue?"
      )) return;

      localStorage.setItem(identityKey, backup.identity);
      localStorage.setItem(memoriesKey, JSON.stringify(backup.memories));
      localStorage.setItem(
        chatHistoryKey,
        JSON.stringify(backup.chatHistory.slice(-30))
      );

      if (translations[backup.language]) {
        lang = backup.language;
        localStorage.setItem("life-language", lang);
      }

      chatHistory = getChatHistory();
      applyLanguage();
      restoreChatHistory();

      alert(lang === "fa"
        ? "پشتیبان با موفقیت بازیابی شد."
        : "Backup restored successfully.");

    } catch (error) {
      alert(lang === "fa"
        ? "فایل پشتیبان معتبر نیست."
        : "Invalid backup file.");
    }
  };

  reader.readAsText(file);
}
const chatHistoryKey = "peyia-chat-history-v1";

function getChatHistory(){
  try {
    const items = JSON.parse(localStorage.getItem(chatHistoryKey) || "[]");
    return Array.isArray(items)
      ? items.filter(x => x && ["user","assistant"].includes(x.role) && typeof x.content === "string").slice(-30)
      : [];
  } catch {
    return [];
  }
}

let chatHistory = getChatHistory();

  
function addMessage(text,kind,save=true){
  if(save && ["user","assistant"].includes(kind)){
    chatHistory.push({role:kind,content:text});
    chatHistory=chatHistory.slice(-30);
    localStorage.setItem(chatHistoryKey,JSON.stringify(chatHistory));
  }

  const box=$("#messages");
  if(!box)return;

  const message=document.createElement("div");
  message.className="message "+(kind==="user"?"user-message":"assistant-message");

  const avatar=document.createElement("div");
  avatar.className="avatar";
  avatar.textContent=kind==="user"?"U":"P";

  const bubble=document.createElement("div");
  bubble.className="bubble";
  bubble.textContent=text;

  message.append(avatar,bubble);
  box.appendChild(message);
  box.scrollTop=box.scrollHeight;
}

function restoreChatHistory(){
  const box=$("#messages");
  if(!box)return;

  box.innerHTML="";

  if(chatHistory.length){
    chatHistory.forEach(item=>addMessage(item.content,item.role,false));
  } else {
    addMessage(t("helloMessage"),"assistant",false);
  }
}

$("#language").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("life-language",lang);applyLanguage()});
document.querySelectorAll(".nav-item").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("active"));btn.classList.add("active");document.querySelectorAll(".view").forEach(x=>x.classList.remove("active"));$("#"+btn.dataset.tab+"View").classList.add("active");$("#sidebar").classList.remove("open")}));
$("#menuButton").onclick=()=>$("#sidebar").classList.toggle("open");
$("#chatForm").addEventListener("submit", async e => {
  e.preventDefault();

  const input = $("#messageInput");
  const value = input.value.trim();

  if (!value) return;

  addMessage(value, "user");
  input.value = "";
try {


const session = JSON.parse(
  localStorage.getItem("peyia-auth-session-v1") || "null"
);

if (!session?.access_token) {
  throw new Error("برای استفاده از هوش مصنوعی ابتدا وارد حساب شو.");
}

const response = await fetch("/api/engine", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + session.access_token
  },
  body: JSON.stringify({
    message: value,
    messages: chatHistory.slice(-20),
    memories: getMemories().slice(0, 20).map(item => item.text)
  })
});

    const data = await response.json();

if (!response.ok || !data.ok) {
  throw new Error(
    `${data.error || "AI request failed"} | Status: ${data.providerStatus || response.status} | Details: ${data.details || "No details"}`
  );
}

    addMessage(data.reply || "No response received.", "assistant");

if (data.memorySuggestion) {
  const box = document.createElement("div");
  box.style.cssText = "margin:12px;padding:14px;border:1px solid #888;border-radius:12px;";

  const title = document.createElement("p");
  title.textContent = lang === "fa"
    ? "پیشنهاد ذخیره در حافظه"
    : "Memory suggestion";

  const content = document.createElement("p");
  content.textContent = data.memorySuggestion;

  const save = document.createElement("button");
  save.textContent = lang === "fa" ? "تأیید و ذخیره" : "Approve and save";

  const reject = document.createElement("button");
  reject.textContent = lang === "fa" ? "رد کردن" : "Dismiss";
  reject.style.marginInlineStart = "8px";

  save.onclick = async () => {
  const status = $("#authStatus");
  save.disabled = true;

  try {
    const session = JSON.parse(
      localStorage.getItem("peyia-auth-session-v1") || "null"
    );

    const items = getMemories();
    const exists = items.some(
      x => x.text === data.memorySuggestion
    );

    if (!exists) {
      if (session?.access_token) {
        await peyiaMemoryRequest("POST", {
          content: data.memorySuggestion
        });

        await syncPeyiaMemories();

        if (status) {
          status.textContent = "پیشنهاد در حافظه ابری ذخیره شد.";
        }
      } else {
        items.unshift({
          id: crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()),
          text: data.memorySuggestion,
          created: Date.now()
        });

        localStorage.setItem(
          memoriesKey,
          JSON.stringify(items)
        );

        renderMemories();

        if (status) {
          status.textContent = "پیشنهاد در دستگاه ذخیره شد.";
        }
      }
    } else {
      if (status) {
        status.textContent = "این حافظه قبلاً ذخیره شده است.";
      }
    }

    box.remove();
  } catch (error) {
    save.disabled = false;

    if (status) {
      status.textContent = "خطا در ذخیره پیشنهاد: " + error.message;
    }
  }
};

  reject.onclick = () => box.remove();

  box.append(title, content, save, reject);
  $("#messages").appendChild(box);
}

  } catch (error) {
  addMessage("خطا: " + error.message, "assistant");
  }
});
$("#memoryForm").addEventListener("submit", async e => {
  e.preventDefault();

  const input = $("#memoryInput");
  const value = input.value.trim();
  const status = $("#authStatus");

  if (!value) return;

  const session = JSON.parse(
    localStorage.getItem("peyia-auth-session-v1") || "null"
  );

  const button = e.submitter;
  if (button) button.disabled = true;

  try {
    if (session?.access_token) {
      await peyiaMemoryRequest("POST", { content: value });
      await syncPeyiaMemories();

      if (status) status.textContent = "حافظه با موفقیت در فضای ابری ذخیره شد.";
    } else {
      const items = getMemories();
      items.unshift({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        text: value,
        created: Date.now()
      });

      localStorage.setItem(memoriesKey, JSON.stringify(items));
      renderMemories();

      if (status) status.textContent = "حافظه فقط در این دستگاه ذخیره شد.";
    }

    input.value = "";
  } catch (error) {
    if (status) status.textContent = "خطا در ذخیره حافظه: " + error.message;
  } finally {
    if (button) button.disabled = false;
  }
});
document.querySelectorAll("[data-prompt]").forEach(btn=>btn.onclick=()=>{document.querySelector('[data-tab="chat"]').click();$("#messageInput").value=btn.dataset.prompt;$("#messageInput").focus()});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{})
applyLanguage();restoreChatHistory();restorePeyiaSession();
