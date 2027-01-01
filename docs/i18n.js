// Language (Arabic / English) and theme (light / dark) for every page of the Sahm site.
// The pages are written in Arabic; English comes from the table below, matched by the Arabic text
// of each element, so the HTML stays readable. The choice is remembered on this browser.
(function () {
  var LANG_KEY = "sahm-lang", THEME_KEY = "sahm-theme";

  var EN = {
    // shared
    "سهم": "Sahm",
    "سهم · مدير التحميل": "Sahm · Download Manager",
    "تخطّي للمحتوى": "Skip to content",
    "القائمة الرئيسية": "Main menu",
    "الوضع الداكن": "Dark mode",
    "الوضع الفاتح": "Light mode",
    "English": "العربية",
    // landing page
    "المميزات": "Features",
    "إزاي تبدأ": "Get started",
    "التحديثات": "Updates",
    "أسئلة شائعة": "FAQ",
    "حمّل مجانًا": "Download free",
    "الإصدار": "Version",
    "كل تحميلاتك في مكان واحد، وبسرعة أعلى": "All your downloads in one place, and faster",
    "سهم برنامج مجاني بينظّم تحميلاتك، ويسرّعها، ويكمّلها لو النت فصل. سهل من أول مرة.": "Sahm is a free app that organizes your downloads, speeds them up, and picks up where it left off if the connection drops. Easy from the first try.",
    "سهم برنامج مجاني بينظّم تحميلاتك، ويسرّعها، ويكمّلها لو النت فصل.": "Sahm is a free app that organizes your downloads, speeds them up, and resumes them if the connection drops.",
    "حمّل لويندوز": "Download for Windows",
    "شوف إزاي بيشتغل": "See how it works",
    "ويندوز ١٠ و١١ · مجاني": "Windows 10 and 11 · Free",
    "شكل البرنامج": "What the app looks like",
    "سهم — التحميلات": "Sahm — Downloads",
    "كل التحميلات": "All downloads",
    "مضغوطة": "Compressed",
    "مستندات": "Documents",
    "موسيقى": "Music",
    "برامج": "Programs",
    "فيديو": "Video",
    "الطابور الرئيسي": "Main queue",
    "جاري التحميل": "Downloading",
    "متوقف": "Paused",
    "اكتمل": "Complete",
    "ليه سهم؟": "Why Sahm?",
    "أسرع من المتصفح": "Faster than your browser",
    "بيقسم الملف لأجزاء ويحمّلها مع بعض عشان تستغل سرعة النت كلها.": "It splits a file into parts and downloads them together, so you use your full connection speed.",
    "مبيضيعش اللي اتحمّل": "Never loses what's downloaded",
    "لو النت فصل أو الجهاز قفل، بيكمّل من مكان ما وقف.": "If the connection drops or the PC shuts down, it resumes where it stopped.",
    "منظّم لوحده": "Organizes itself",
    "بيرتب الملفات في فولدرات حسب نوعها.": "It sorts files into folders by type.",
    "جدولة": "Scheduling",
    "حدد امتى التحميل يبدأ وامتى يخلص.": "Choose when downloads start and when they stop.",
    "من المتصفح على طول": "Straight from the browser",
    "أي لينك تحميل في المتصفح يروح لسهم.": "Any download link in your browser goes to Sahm.",
    "عربي بالكامل": "Arabic and English",
    "واجهة عربية من اليمين للشمال.": "A full right-to-left Arabic interface, or English if you prefer.",
    "خلص التحميل؟ ملفك على بُعد ضغطة": "Download done? Your file is one click away",
    "افتح الملف أو مجلده، انسخ الرابط، أو اسحب الأيقونة علشان تنسخ الملف لأي فولدر أو برنامج.": "Open the file or its folder, copy the link, or drag the icon to copy the file to any folder or app.",
    "اكتمل التحميل": "Download complete",
    "الرابط": "Link",
    "المجلد": "Folder",
    "فتح المجلد": "Open folder",
    "فتح الملف": "Open file",
    "تبدأ في ٣ خطوات": "Start in 3 steps",
    "١": "1", "٢": "2", "٣": "3",
    "حمّل البرنامج": "Download the app",
    "ملف تثبيت واحد من الموقع ده.": "One installer from this site.",
    "ثبّته وافتحه": "Install and open it",
    "خطوات التثبيت أقل من دقيقة.": "Setup takes less than a minute.",
    "الصق أي لينك": "Paste any link",
    "أو دوس تحميل في المتصفح، وسهم يتولى الباقي.": "Or click download in your browser, and Sahm takes care of the rest.",
    "آخر التحديثات": "Latest updates",
    "بنجيب آخر الإصدارات…": "Loading the latest releases…",
    "كل الإصدارات على GitHub": "All releases on GitHub",
    "هل سهم مجاني؟": "Is Sahm free?",
    "أيوه، سهم مجاني بالكامل.": "Yes, Sahm is completely free.",
    "بيشتغل على أنهي أنظمة؟": "Which systems does it run on?",
    "حاليًا على ويندوز ١٠ و١١.": "Windows 10 and 11 for now.",
    "إزاي أحدّث البرنامج؟": "How do I update the app?",
    "من جوه البرنامج: افتح «عن سهم» من قائمة الأدوات ودوس «حدّث دلوقتي»، وسهم كمان بيقولك لوحده لما تنزل نسخة جديدة. أو حمّل آخر إصدار من الصفحة دي وثبّته فوق القديم. تحميلاتك وإعداداتك بتفضل زي ما هي.": "Inside the app: open \"About Sahm\" from the Tools menu and click \"Update now\". Sahm also tells you on its own when a new version is out. Or download the latest version from this page and install it over the old one. Your downloads and settings stay as they are.",
    "هل الملف آمن؟": "Is the file safe?",
    "نزّل البرنامج من الموقع ده أو من صفحة GitHub الرسمية بس. كل إصدار منشور على GitHub Releases.": "Only download Sahm from this site or its official GitHub page. Every version is published on GitHub Releases.",
    "جاهز تحمّل أسرع؟": "Ready to download faster?",
    "آخر إصدار على GitHub Releases": "Latest version on GitHub Releases",
    "حمّل سهم مجانًا": "Download Sahm free",
    // owner page
    "تسجيل الدخول": "Sign in",
    "الإحصائيات": "Statistics",
    "الإيميل": "E-mail",
    "الباسورد": "Password",
    "دخول": "Sign in",
    "تحديث": "Refresh",
    "خروج": "Sign out",
    "نشطين النهارده": "Active today",
    "نشطين آخر 7 أيام": "Active, last 7 days",
    "نشطين آخر 30 يوم": "Active, last 30 days",
    "تحميلات البرنامج": "App downloads",
    "النشطين كل يوم · آخر 30 يوم": "Active each day · last 30 days",
    "النسخ المستخدمة · آخر 7 أيام": "Versions in use · last 7 days",
    "التحميلات لكل إصدار · GitHub": "Downloads per release · GitHub",
    "النشطين = الأجهزة اللي فتحت سهم في اليوم ده، من نسخة 2.14.0 وأحدث، واللي ما قفلتش «إحصائيات الاستخدام». التاريخ بتوقيت UTC.": "Active = computers that opened Sahm that day, on version 2.14.0 or newer, with \"usage stats\" left on. Dates are in UTC."
  };

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var lang = store.get(LANG_KEY) === "en" ? "en" : "ar";

  // ---------- theme ----------
  var dark = function () {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  };

  var paintThemeButtons = function () {
    var isDark = dark();
    Array.prototype.forEach.call(document.querySelectorAll("[data-theme-toggle]"), function (b) {
      b.innerHTML = isDark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
      var label = isDark ? "الوضع الفاتح" : "الوضع الداكن";
      b.setAttribute("aria-label", lang === "en" ? EN[label] : label);
      b.title = b.getAttribute("aria-label");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark ? "#1B1D22" : "#2352D9";
  };

  // ---------- language ----------
  var swapText = function (node) {
    if (node.nodeType === 3) {
      var raw = node.__ar != null ? node.__ar : node.nodeValue;
      var key = raw.trim();
      if (!key || !EN.hasOwnProperty(key)) return;
      if (node.__ar == null) node.__ar = raw;
      node.nodeValue = lang === "en" ? raw.replace(key, EN[key]) : raw;
      return;
    }
    if (node.nodeType !== 1 || node.tagName === "SCRIPT" || node.tagName === "STYLE" || node.hasAttribute("data-no-i18n")) return;
    ["aria-label", "placeholder", "title"].forEach(function (a) {
      var store = "data-ar-" + a;
      var orig = node.getAttribute(store) || node.getAttribute(a);
      if (!orig || !EN.hasOwnProperty(orig.trim())) return;
      node.setAttribute(store, orig);
      node.setAttribute(a, lang === "en" ? EN[orig.trim()] : orig);
    });
    for (var c = node.firstChild; c; c = c.nextSibling) swapText(c);
  };

  var applyLang = function () {
    var dir = lang === "en" ? "ltr" : "rtl";
    root.lang = lang;
    root.dir = dir;
    Array.prototype.forEach.call(document.querySelectorAll("[data-page]"), function (el) { el.dir = dir; });
    if (document.body) swapText(document.body);
    if (root.__title == null) root.__title = document.title;
    document.title = lang === "en" && EN[root.__title] ? EN[root.__title] : root.__title;
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang-toggle]"), function (b) {
      b.textContent = lang === "en" ? "ع" : "EN";
      b.setAttribute("aria-label", lang === "en" ? "العربية" : "English");
      b.lang = lang === "en" ? "ar" : "en";
    });
    paintThemeButtons();
    document.dispatchEvent(new CustomEvent("sahm:lang", { detail: lang }));
  };

  window.SahmI18n = {
    lang: function () { return lang; },
    t: function (ar, en) { return lang === "en" ? en : ar; },
    locale: function () { return lang === "en" ? "en-US" : "ar-EG"; }
  };

  // early: direction before the page paints (the theme is set by the small script in <head>)
  root.lang = lang;
  root.dir = lang === "en" ? "ltr" : "rtl";

  document.addEventListener("DOMContentLoaded", function () {
    applyLang();
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-lang-toggle],[data-theme-toggle]");
      if (!t) return;
      if (t.hasAttribute("data-lang-toggle")) {
        lang = lang === "en" ? "ar" : "en";
        store.set(LANG_KEY, lang);
        applyLang();
      } else {
        var next = dark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        store.set(THEME_KEY, next);
        paintThemeButtons();
      }
    });
    if (window.matchMedia) {
      var mq = matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) mq.addEventListener("change", paintThemeButtons);
    }
  });
})();
