// Owner page: signs in with Supabase Auth (e-mail + password) and shows the totals from sahm_stats(),
// which only the owner's account may call, plus the download counts GitHub publishes for each release.
(function () {
  var SUPABASE_URL = "https://yiaswydzoifmbzqkagav.supabase.co";   // Project URL
  var SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlpYXN3eWR6b2lmbWJ6cWthZ2F2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg4MzE3MDAsImV4cCI6MjExNDQwNzcwMH0.7GXPc7PJr_s24bSknADAqLCSjTnnlsXEMj7d93zgwRM";   // the public "anon" key (safe to publish: the database only lets it add today's ping)
  var REPO = "AFawzy07/sahm-downloader";
  var SESSION = "sahm-owner-session";

  var $ = function (id) { return document.getElementById(id); };
  var T = function (ar, en) { return window.SahmI18n ? SahmI18n.t(ar, en) : ar; };
  var fmt = function (n) { return Number(n || 0).toLocaleString(window.SahmI18n ? SahmI18n.locale() : "ar-EG"); };
  var last = null;   // the last numbers shown, drawn again when the language changes

  function show(which) {
    $("login").hidden = which !== "login";
    $("dash").hidden = which !== "dash";
  }

  function saveSession(s) { sessionStorage.setItem(SESSION, JSON.stringify(s)); }
  function loadSession() { try { return JSON.parse(sessionStorage.getItem(SESSION)); } catch (e) { return null; } }

  function auth(grant, body) {
    return fetch(SUPABASE_URL + "/auth/v1/token?grant_type=" + grant, {
      method: "POST",
      headers: { "apikey": SUPABASE_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error_description || j.msg || j.error || "login failed");
        return j;
      });
    });
  }

  function stats(token) {
    return fetch(SUPABASE_URL + "/rest/v1/rpc/sahm_stats", {
      method: "POST",
      headers: { "apikey": SUPABASE_KEY, "Authorization": "Bearer " + token, "Content-Type": "application/json" },
      body: "{}"
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) { var e = new Error(j.message || "error"); e.status = r.status; throw e; }
        return j;
      });
    });
  }

  // an expired sign-in is renewed once with the refresh token
  function statsWithRenew() {
    var s = loadSession();
    if (!s) return Promise.reject(new Error("signed out"));
    return stats(s.access_token).catch(function (e) {
      if (e.status !== 401 || !s.refresh_token) throw e;
      return auth("refresh_token", { refresh_token: s.refresh_token }).then(function (n) {
        saveSession(n);
        return stats(n.access_token);
      }, function () {
        var out = new Error("signed out");   // the sign-in can't be renewed: back to the form
        out.status = 401;
        throw out;
      });
    });
  }

  function github() {
    return fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=100")
      .then(function (r) { return r.ok ? r.json() : []; })
      .catch(function () { return []; });
  }

  function rows(table, list) {
    table.textContent = "";
    if (!list.length) {
      var tr = table.insertRow(), td = tr.insertCell();
      td.className = "muted"; td.textContent = T("لسه مفيش بيانات", "No data yet");
      return;
    }
    list.forEach(function (x) {
      var tr = table.insertRow();
      var a = tr.insertCell(); a.textContent = x[0]; a.dir = "ltr"; a.style.textAlign = "start";
      var b = tr.insertCell(); b.className = "n"; b.textContent = fmt(x[1]);
    });
  }

  function drawChart(daily) {
    var byDay = {};
    daily.forEach(function (d) { byDay[d.day] = d.n; });
    var days = [], today = new Date();
    for (var i = 29; i >= 0; i--) {
      var d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
      var key = d.toISOString().slice(0, 10);
      days.push({ key: key, n: byDay[key] || 0 });
    }
    var max = Math.max.apply(null, days.map(function (d) { return d.n; }).concat([1]));
    var chart = $("chart");
    chart.textContent = "";
    days.forEach(function (d) {
      var bar = document.createElement("div");
      bar.className = "bar";
      bar.style.height = Math.max(2, Math.round(d.n / max * 100)) + "%";
      bar.title = d.key + " · " + fmt(d.n);
      if (!d.n) bar.style.opacity = "0.25";
      chart.appendChild(bar);
    });
    var end = days[days.length - 1];
    chart.setAttribute("aria-label", T("النشطين كل يوم في آخر 30 يوم، أعلى يوم ", "Active each day in the last 30 days, highest ") + fmt(max) + T("، والنهارده ", ", today ") + fmt(end.n));
    $("axStart").textContent = days[0].key;
    $("axEnd").textContent = end.key;
  }

  function load() {
    $("dashErr").textContent = "";
    $("updated").textContent = T("بيحمّل…", "Loading…");
    return Promise.all([statsWithRenew(), github()]).then(function (res) {
      last = res;
      show_(res);
    }).catch(function (e) {
      $("updated").textContent = "";
      if (/not allowed/i.test(e.message)) { $("dashErr").textContent = T("الحساب ده ما عندوش صلاحية.", "This account has no access."); return; }
      if (e.message === "signed out" || e.status === 401) { sessionStorage.removeItem(SESSION); show("login"); return; }
      $("dashErr").textContent = T("ما قدرتش أجيب الأرقام: ", "Couldn't load the numbers: ") + e.message;
    });
  }

  function show_(res) {
      var s = res[0], rel = res[1];
      $("mToday").textContent = fmt(s.today);
      $("mWeek").textContent = fmt(s.week);
      $("mMonth").textContent = fmt(s.month);
      $("mMore").textContent = T("أجهزة من الأول: ", "Computers so far: ") + fmt(s.total) + T("  ·  أجهزة جديدة آخر 7 أيام: ", "  ·  new in the last 7 days: ") + fmt(s.new_week);
      drawChart(s.daily || []);
      rows($("versions"), (s.versions || []).map(function (v) { return [v.version, v.n]; }));
      var total = 0, list = [];
      rel.forEach(function (r) {
        var n = 0;
        (r.assets || []).forEach(function (a) { if (/\.exe$/i.test(a.name)) n += a.download_count; });
        total += n;
        list.push([r.tag_name, n]);
      });
      $("mDownloads").textContent = fmt(total);
      rows($("releases"), list);
      $("updated").textContent = T("آخر تحديث ", "Updated ") + new Date().toLocaleTimeString(window.SahmI18n ? SahmI18n.locale() : "ar-EG", { hour: "2-digit", minute: "2-digit" });
  }

  document.addEventListener("sahm:lang", function () { if (last && !$("dash").hidden) show_(last); });

  $("login").addEventListener("submit", function (ev) {
    ev.preventDefault();
    $("loginErr").textContent = "";
    if (!SUPABASE_URL) { $("loginErr").textContent = T("الصفحة لسه ما اتوصلتش بقاعدة البيانات.", "This page isn't connected to the database yet."); return; }
    auth("password", { email: $("email").value.trim(), password: $("password").value }).then(function (s) {
      $("password").value = "";
      saveSession(s);
      show("dash");
      load();
    }).catch(function () { $("loginErr").textContent = T("الإيميل أو الباسورد غلط.", "Wrong e-mail or password."); });
  });

  $("refresh").addEventListener("click", load);
  $("logout").addEventListener("click", function () {
    var s = loadSession();
    sessionStorage.removeItem(SESSION);
    if (s) fetch(SUPABASE_URL + "/auth/v1/logout", { method: "POST", headers: { "apikey": SUPABASE_KEY, "Authorization": "Bearer " + s.access_token } }).catch(function () {});
    show("login");
  });

  if (loadSession()) { show("dash"); load(); } else show("login");
})();
