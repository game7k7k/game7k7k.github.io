/* Simple i18n: English default, Chinese optional.
 * Language order: ?lang= URL param > localStorage > 'en'.
 */
(function () {
  "use strict";

  var DICT = {
    en: {
      "meta.title": "NES Online Games Free - Play Famicom Classics in Browser | game7k7k",
      "header.title": "🎮 game7k7k · NES Online Emulator",
      "home.h1": "🎮 game7k7k: Play NES Online Games Free - Famicom Classics",
      "home.introTitle": "Free NES Online Games in Your Browser",
      "home.intro": "Want <a href=\"games.html\">NES online games free</a> to play? game7k7k lets you play classic <a href=\"games.html\">NES online games</a> instantly in your browser — no downloads or installs. Relive Famicom classics with an original <a href=\"guide.html?game=snow-bros-j\">play guide</a> for every title, plus remappable controls, gamepad and touch support.",
      "header.sub": "Play instantly, no downloads. Keyboard / gamepad / touch supported.",
      "games.title": "Games",
      "more.games": "More games →",
      "local.title": "Local ROM",
      "local.choose": "Choose a .nes file",
      "local.note": "You can also load your own backup ROM file. It runs locally and is never uploaded.",
      "tb.start": "Start Game",
      "tb.pause": "Pause",
      "tb.resume": "Resume",
      "tb.reset": "Reset",
      "tb.mute": "Mute",
      "tb.unmute": "Unmute",
      "tb.shot": "Screenshot",
      "tb.full": "Fullscreen",
      "tb.remap": "Remap Keys",
      "status.loading": "Loading game list…",
      "status.selectFirst": "Select a game, then click Start Game",
      "km.title": "Custom Keys (P1 / P2)",
      "km.desc": "Click a key on the right, then press the new key. Press <kbd>Esc</kbd> to cancel. Changes apply instantly and are saved in this browser.",
      "tab.p1": "P1 Gamepad",
      "tab.p2": "P2 Gamepad",
      "km.reset": "Reset to defaults",
      "help.title": "Keyboard controls (click Remap Keys in the toolbar to customize P1 / P2)",
      "help.gamepad": "Standard gamepads work plug-and-play.",
      "key.up": "Up",
      "key.down": "Down",
      "key.left": "Left",
      "key.right": "Right",
      "key.a": "A",
      "key.b": "B",
      "key.turboA": "Turbo A",
      "key.turboB": "Turbo B",
      "key.start": "Start",
      "key.select": "Select",
      "key.dir": "Directions",
      "key.unbound": "Unbound",
      "km.press": "Press a key… (Esc cancels)",
      "km.edit": "Edit",
      "s.err": "Emulator error: ",
      "s.cdn": "Emulator core failed to load (CDN unreachable). Check your connection and refresh.",
      "s.loadingGame": "Loading {name} …",
      "s.running": "Running: {name} — click Remap Keys to customize",
      "s.paused": "Paused",
      "s.resumed": "Resumed",
      "s.resetDone": "Reset",
      "s.resetFail": "Reset failed: ",
      "s.shotFail": "Screenshot failed: ",
      "s.fsFail": "Fullscreen failed: ",
      "s.romHttp": "ROM download failed: HTTP ",
      "s.loadFail": "Load failed: {msg}. Check your connection or the ROM URL.",
      "s.romParse": "Failed to parse ROM: ",
      "s.readingLocal": "Reading local file {name} …",
      "s.runningLocal": "Running local ROM: {name}",
      "s.localReadFail": "Failed to read local file",
      "s.bound": "Bound: {group} {label} → {key}",
      "s.keysReset": "Keys reset to defaults",
      "s.listFail": "Failed to load game list: ",
      "lib.title": "Free NES Online Games - Famicom Classics Library | game7k7k",
      "lib.h1": "Play Free Famicom & NES Online Games",
      "lib.intro": "All <strong>NES online games free</strong> to play in your browser — a classic collection of Famicom and NES games. Pick any title below to start instantly, no downloads. Every game ships with an original guide covering controls and tips.",
      "lib.sub": "Click Play to jump back to the emulator and auto-load.",
      "lib.back": "← Back to Emulator",
      "lib.searchPh": "Search games…",
      "lib.loading": "Loading…",
      "lib.play": "Play",
      "lib.total": "{n} games",
      "lib.matched": ", {n} matched",
      "lib.none": "No matching games",
      "lib.fail": "Failed to load game list: ",
      "nav.games": "Games",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.privacy": "Privacy Policy",
      "nav.sitemap": "Sitemap",
      "guide.link": "📖 Guide",
      "guide.back": "← Back to Library",
      "guide.play": "Play Now",
      "guide.prev": "← Prev",
      "guide.next": "Next →",
      "guide.related": "Related games",
      "guide.more": "Want more <a href=\"games.html\">free NES online games</a>? Browse the full library.",
      "guide.notfound": "Guide not found. Pick a game from the library.",
      "guide.titleSuffix": "Guide",
      "meta.index": "Play free NES online games in your browser with game7k7k. Relive Famicom classics with no downloads: instant play, remappable controls, gamepad support and original game guides.",
      "meta.lib": "Browse our classic collection of free NES online games, including Famicom classics. Play instantly in your browser; every NES game includes an original guide with controls and tips.",
      "meta.guide": "Original NES play guide: overview, goal, controls and tips.",
      "meta.about": "About game7k7k NES emulator: instant browser play, original game guides, remappable controls.",
      "meta.contact": "Contact the game7k7k NES emulator team via GitHub issues.",
      "meta.privacy": "Privacy policy of the game7k7k NES emulator site.",
      "meta.sitemap": "Sitemap of the game7k7k NES emulator site: all pages and game guides.",
      "sitemap.h1": "\U0001F5FA️ Sitemap",
      "sitemap.pages": "Main pages",
      "sitemap.guides": "Game guides",
      "about.h1": "📖 About",
      "about.p1": "This site is a free online NES (Famicom) emulator powered by the open-source jsnes core. Games run directly in your browser — no downloads or installs needed.",
      "about.p2": "Alongside instant play, we write an original play guide for every listed game, with remappable keyboard controls plus plug-and-play gamepad and touch buttons.",
      "about.p3": "ROM files come from the game_rom repository, and the emulator core is bfirsh/jsnes (Apache-2.0).",
      "contact.h1": "✉️ Contact",
      "contact.p1": "For gameplay questions, guide corrections, ROM suggestions, or ad inquiries, email us and we will reply as soon as possible.",
      "privacy.h1": "🔒 Privacy Policy",
      "privacy.data.h": "Local data",
      "privacy.data.p": "This site stores your language and key-mapping preferences in your browser's localStorage, only to remember your settings. Nothing is uploaded to any server.",
      "privacy.ads.h": "Ads & cookies",
      "privacy.ads.p": "This site plans to show Google AdSense ads. Google may use cookies to serve personalized ads; you can manage or opt out of personalization in Google Ads Settings.",
      "privacy.analytics.h": "Web analytics",
      "privacy.analytics.p": "This site uses Google Tag Manager and Google Analytics to measure visits, popular games and feature usage (such as game loads, searches, toolbar actions and play duration). These tools may set cookies and send standard log data, including page URL, browser type, device, country and approximate location. We do not collect your name; search keywords and local ROM file names are not recorded. You can block cookies in your browser settings or use Google's analytics opt-out.",
      "privacy.third.h": "Third-party resources",
      "privacy.third.p": "The emulator core and ROM files load via CDNs (unpkg, raw.githubusercontent.com), which are governed by their own privacy policies.",
      "privacy.contact.h": "Contact",
      "privacy.contact.p": "Questions about this policy? Reach us via the Contact page."
    },
    zh: {
      "meta.title": "红白机在线玩 - 经典FC NES游戏大全 | game7k7k",
      "header.title": "🎮 game7k7k · NES 在线模拟器",
      "home.h1": "🎮 game7k7k 红白机在线玩 - 小霸王经典游戏",
      "home.introTitle": "浏览器免费重温小霸王红白机经典",
      "home.intro": "想玩免费 <a href=\"games.html\">NES Online Games</a>（红白机 / 小霸王经典游戏）？game7k7k 让你在浏览器里即开即玩，无需下载安装。每款游戏都附带原创<a href=\"guide.html?game=snow-bros-j\">玩法攻略</a>，支持改键、手柄与触屏。",
      "header.sub": "打开即玩，无需下载。键盘 / 手柄 / 触屏均可操作。",
      "games.title": "游戏列表",
      "more.games": "更多游戏 →",
      "local.title": "本地 ROM",
      "local.choose": "选择 .nes 文件",
      "local.note": "也可以加载自己备份的 ROM 文件，仅在本地运行，不上传。",
      "tb.start": "开始游戏",
      "tb.pause": "暂停",
      "tb.resume": "继续",
      "tb.reset": "复位",
      "tb.mute": "静音",
      "tb.unmute": "取消静音",
      "tb.shot": "截图",
      "tb.full": "全屏",
      "tb.remap": "改键",
      "status.loading": "正在加载游戏列表...",
      "status.selectFirst": "选择游戏后点击「开始游戏」",
      "km.title": "自定义按键（P1 / P2）",
      "km.desc": "点击右侧按键，再按下键盘上的新按键即可绑定；按 <kbd>Esc</kbd> 取消。设置实时生效并保存在本机浏览器。",
      "tab.p1": "P1 手柄",
      "tab.p2": "P2 手柄",
      "km.reset": "恢复默认",
      "help.title": "键盘操作（点工具栏「改键」可修改 P1 / P2）",
      "help.gamepad": "支持标准手柄即插即玩。",
      "key.up": "上",
      "key.down": "下",
      "key.left": "左",
      "key.right": "右",
      "key.a": "A",
      "key.b": "B",
      "key.turboA": "连发 A",
      "key.turboB": "连发 B",
      "key.start": "Start",
      "key.select": "Select",
      "key.dir": "方向",
      "key.unbound": "未绑定",
      "km.press": "请按键…(Esc取消)",
      "km.edit": "修改",
      "s.err": "模拟器出错: ",
      "s.cdn": "模拟器内核加载失败（CDN 不可达），请检查网络后刷新页面",
      "s.loadingGame": "正在加载 {name} …",
      "s.running": "正在运行: {name} ｜ 点「改键」可自定义按键",
      "s.paused": "已暂停",
      "s.resumed": "继续运行",
      "s.resetDone": "已复位 (Reset)",
      "s.resetFail": "复位失败: ",
      "s.shotFail": "截图失败: ",
      "s.fsFail": "全屏失败: ",
      "s.romHttp": "ROM 下载失败: HTTP ",
      "s.loadFail": "加载失败: {msg}，请检查网络或 ROM 地址",
      "s.romParse": "ROM 解析失败: ",
      "s.readingLocal": "正在读取本地文件 {name} …",
      "s.runningLocal": "正在运行本地 ROM: {name}",
      "s.localReadFail": "本地文件读取失败",
      "s.bound": "已绑定：{group} {label} → {key}",
      "s.keysReset": "已恢复默认按键",
      "s.listFail": "游戏列表加载失败: ",
      "lib.title": "经典FC NES游戏大全 - 免费红白机游戏库 | game7k7k",
      "lib.h1": "经典FC NES游戏大全 - 免费在线玩",
      "lib.intro": "免费红白机 <strong>NES Online Games</strong>，本站精选小霸王时代经典FC游戏，打开浏览器即刻开玩，无需下载。每款游戏都附带原创攻略（含操作与技巧）。",
      "lib.sub": "点击「开始游玩」跳回模拟器自动加载。",
      "lib.back": "← 返回模拟器",
      "lib.searchPh": "搜索游戏…",
      "lib.loading": "正在加载…",
      "lib.play": "开始游玩",
      "lib.total": "共 {n} 款",
      "lib.matched": "，命中 {n}",
      "lib.none": "没有匹配的游戏",
      "lib.fail": "游戏列表加载失败: ",
      "nav.games": "游戏列表",
      "nav.about": "关于",
      "nav.contact": "联系",
      "nav.privacy": "隐私政策",
      "nav.sitemap": "站点地图",
      "guide.link": "📖 攻略",
      "guide.back": "← 返回游戏列表",
      "guide.play": "开始游玩",
      "guide.prev": "← 上一篇",
      "guide.next": "下一篇 →",
      "guide.related": "相关游戏",
      "guide.more": "想玩更多免费<a href=\"games.html\">红白机游戏（NES Online Games）</a>？去游戏库看看。",
      "guide.notfound": "未找到该游戏的攻略，请从游戏列表进入。",
      "guide.titleSuffix": "攻略",
      "meta.index": "免费红白机在线玩：在浏览器里重温小霸王经典FC游戏，即开即玩 NES Online Games，无需下载，支持改键、手柄与触屏，并附原创游戏攻略。",
      "meta.lib": "经典FC NES游戏大全：浏览免费红白机 / 小霸王经典游戏，在线玩 NES Online Games。每款游戏都附带原创攻略（含操作与技巧）。",
      "meta.guide": "红白机 NES 原创游戏攻略：简介、目标、操作与技巧。",
      "meta.about": "关于 game7k7k NES 模拟器：免下载即玩、原创攻略、可改键。",
      "meta.contact": "通过 GitHub Issues 联系 game7k7k NES 模拟器团队。",
      "meta.privacy": "game7k7k NES 模拟器站点的隐私政策。",
      "meta.sitemap": "game7k7k NES 模拟器站点的站点地图：全部页面与游戏攻略。",
      "sitemap.h1": "\U0001F5FA️ 站点地图",
      "sitemap.pages": "主要页面",
      "sitemap.guides": "游戏攻略",
      "about.h1": "📖 关于本站",
      "about.p1": "本站是一个红白机（NES）在线模拟器，带你重温小霸王时代的经典FC游戏，基于开源 jsnes 内核，打开网页即可游玩，无需下载安装。",
      "about.p2": "除了即开即玩，我们还为每款收录游戏编写了原创玩法攻略，并支持键盘改键、手柄即插即玩与触屏按钮。",
      "about.p3": "ROM 文件来自 game_rom 仓库；模拟器内核来自 bfirsh/jsnes（Apache-2.0）。",
      "contact.h1": "✉️ 联系我们",
      "contact.p1": "玩法问题、攻略纠错、ROM 收录建议或广告合作，欢迎发邮件联系我们，我们会尽快回复。",
      "privacy.h1": "🔒 隐私政策",
      "privacy.data.h": "本地数据",
      "privacy.data.p": "本站把语言与按键偏好保存在你浏览器的 localStorage 中，仅用于记住设置，不会上传到任何服务器。",
      "privacy.ads.h": "广告与 Cookie",
      "privacy.ads.p": "本站计划展示 Google AdSense 广告。Google 可能会使用 Cookie 投放个性化广告，你可以在 Google 广告设置中管理或停用个性化广告。",
      "privacy.analytics.h": "访问统计",
      "privacy.analytics.p": "本站使用 Google 跟踪管理器（GTM）与 Google Analytics 统计访问量、热门游戏与功能使用情况（如游戏加载、搜索、工具栏操作与游玩时长）。这些工具可能写入 Cookie，并上报页面网址、浏览器类型、设备、国家/地区与大致位置等标准日志信息。我们不收集你的姓名，也不会记录搜索关键词明文与本地 ROM 文件名。你可以在浏览器设置中禁用 Cookie，或使用 Google 提供的统计停用方式。",
      "privacy.third.h": "第三方资源",
      "privacy.third.p": "模拟器内核与 ROM 文件通过 CDN（unpkg、raw.githubusercontent.com）加载，访问这些资源时适用其各自的隐私政策。",
      "privacy.contact.h": "联系",
      "privacy.contact.p": "如对本政策有疑问，请通过联系页留言。"
    }
  };

  // Page language is fixed by URL: root pages are English, /zh/ pages are Chinese.
  // There is no runtime language switching anymore (it caused stale-cache confusion);
  // cross-language navigation is done via plain links, with hreflang annotations.
  var lang = "en";
  try {
    var docLang = String(document.documentElement.lang || "en").toLowerCase();
    if (docLang.indexOf("zh") === 0) lang = "zh";
  } catch (e0) {
    /* keep default */
  }

  // Map a path + legacy ?lang= value to the counterpart URL (testable pure logic).
  // Returns null when already on the right version.
  function resolveLangTarget(pathname, q, isZhPage) {
    if ((q === "zh") === isZhPage) return null;
    var parts = String(pathname).split("/").filter(function (p) {
      return p.length > 0;
    });
    var last = parts.length ? parts[parts.length - 1] : "";
    var isFile = /\.html?$/i.test(last);
    var dirs = isFile ? parts.slice(0, -1) : parts;
    var targetParts;
    if (q === "zh") {
      targetParts = dirs.concat(["zh", isFile ? last : "index.html"]);
    } else {
      var dp = dirs.slice();
      var zi = dp.indexOf("zh");
      if (zi < 0) return null;
      dp.splice(zi, 1);
      targetParts = dp.concat([isFile ? last : "index.html"]);
    }
    return "/" + targetParts.join("/");
  }

  // Old shared links like index.html?lang=zh keep working via redirect.
  try {
    var q = new URL(window.location.href).searchParams.get("lang");
    if ((q === "zh" && lang !== "zh") || (q === "en" && lang !== "en")) {
      var u = new URL(window.location.href);
      var target = resolveLangTarget(u.pathname, q, lang === "zh");
      if (target && target !== u.pathname) {
        u.searchParams.delete("lang");
        var qs = u.searchParams.toString();
        window.location.replace(target + (qs ? "?" + qs : ""));
      }
    }
  } catch (e1) {
    /* noop */
  }

  var SOURCE_IDS = ["github", "jsdelivr", "gitee"];
  var source = "github";
  try {
    var qs = new URL(window.location.href).searchParams.get("source");
    if (SOURCE_IDS.indexOf(qs) >= 0) {
      source = qs;
      try {
        window.localStorage.setItem("rom_source", qs);
      } catch (e3) {
        /* noop */
      }
    } else {
      var ss = window.localStorage.getItem("rom_source");
      if (SOURCE_IDS.indexOf(ss) >= 0) source = ss;
    }
  } catch (e) {
    /* keep defaults */
  }

  // Shared JS/data live next to the EN pages; /zh/ pages load them via ../ .
  // Derive the asset base from this script's own URL so every depth works.
  function assetBase() {
    try {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        var s = scripts[i].getAttribute("src") || "";
        var idx = s.indexOf("i18n.js");
        if (idx >= 0) return s.slice(0, idx);
      }
    } catch (e) {
      /* noop */
    }
    try {
      if (window.location.pathname.indexOf("/zh/") >= 0) return "../";
    } catch (e2) {
      /* noop */
    }
    return "";
  }

  function t(key, vars) {
    var s = (DICT[lang] && DICT[lang][key] != null ? DICT[lang][key] : DICT.en[key] != null ? DICT.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = String(s).split("{" + k + "}").join(vars[k]);
      });
    }
    return s;
  }

  function gameDesc(g) {
    if (lang === "zh") return g.desc || g.desc_en || g.file;
    return g.desc_en || g.desc || g.file;
  }

  function gameTitle(g) {
    if (lang === "zh") return g.title_zh || g.title;
    return g.title;
  }

  function applyStatic() {
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute("data-i18n"));
    var htmls = document.querySelectorAll("[data-i18n-html]");
    for (var j = 0; j < htmls.length; j++) htmls[j].innerHTML = t(htmls[j].getAttribute("data-i18n-html"));
    var phs = document.querySelectorAll("[data-i18n-ph]");
    for (var k = 0; k < phs.length; k++) phs[k].setAttribute("placeholder", t(phs[k].getAttribute("data-i18n-ph")));
    var cts = document.querySelectorAll("[data-i18n-content]");
    for (var n = 0; n < cts.length; n++) cts[n].setAttribute("content", t(cts[n].getAttribute("data-i18n-content")));
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    var ssrc = document.querySelectorAll("select[data-sourceselect]");
    for (var n2 = 0; n2 < ssrc.length; n2++) ssrc[n2].value = source;
  }

  function initSwitcher() {
    // 跨语言跳转：点击瞬间按当前地址实时拼接参数（game/source），去掉已废弃的 lang。
    // 不在初始化时写死 href，否则后续 URL 变化（加载游戏/切换数据源）会导致参数过期。
    // JS 禁用时回退为纯静态 href（无参数也能用）。
    var links = document.querySelectorAll("a.lang-link");
    for (var k = 0; k < links.length; k++) {
      (function (a) {
        var base = (a.getAttribute("href") || "").split("?")[0];
        a.addEventListener("click", function () {
          var s = "";
          try {
            var sp = new URLSearchParams(window.location.search);
            sp.delete("lang");
            s = sp.toString();
          } catch (e0) {
            /* noop */
          }
          a.setAttribute("href", base + (s ? "?" + s : ""));
        });
      })(links[k]);
    }
    var ssrc = document.querySelectorAll("select[data-sourceselect]");
    for (var j = 0; j < ssrc.length; j++) {
      (function (s) {
        s.addEventListener("change", function () {
          setSource(s.value);
        });
      })(ssrc[j]);
    }
  }

  function setSource(l) {
    if (SOURCE_IDS.indexOf(l) < 0) return;
    source = l;
    try {
      window.localStorage.setItem("rom_source", l);
    } catch (e) {
      /* noop */
    }
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("source", l);
      window.history.replaceState(null, "", u.toString());
    } catch (e) {
      /* noop */
    }
    applyStatic();
    if (window.__onSourceChange) window.__onSourceChange();
  }

  window.__t = t;
  window.__asset = assetBase;
  // 封面图走 jsDelivr 锁定版本（immutable 长缓存），不经过 Pages 流量。
  // 封面有更新时前移 COVER_REF 对应 tag，并同步更新此处版本号。
  window.__COVER_REF = "v1";
  window.__COVER_CDN =
    "https://cdn.jsdelivr.net/gh/game7k7k/game7k7k.github.io@" + window.__COVER_REF + "/covers/";
  window.__COVER_RAW =
    "https://raw.githubusercontent.com/game7k7k/game7k7k.github.io/master/covers/";
  window.__resolveLangTarget = resolveLangTarget;
  window.__getLang = function () {
    return lang;
  };
  window.__getSource = function () {
    return source;
  };
  window.__setSource = setSource;
  window.__gameDesc = gameDesc;
  window.__gameTitle = gameTitle;

  applyStatic();
  initSwitcher();
})();
