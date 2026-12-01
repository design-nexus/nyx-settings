/* Classic script — works with file:// (ES modules do not). */
(function () {
  const CATS = [
    { id: "home", name: "Home", sub: "This computer and updates", href: "home.html", c: "c-home" },
    { id: "accounts", name: "Accounts", sub: "You, online, VPN", href: "accounts.html", c: "c-accounts" },
    { id: "appearance", name: "Appearance", sub: "Theme, windows", href: "appearance.html", c: "c-appearance" },
    { id: "displays", name: "Displays", sub: "Screens, night light", href: "displays.html", c: "c-displays" },
    { id: "desktop", name: "Desktop", sub: "Bar, Dock, Windows", href: "desktop.html", c: "c-desktop" },
    { id: "input", name: "Input", sub: "Keyboard, mouse, shortcuts", href: "input.html", c: "c-input" },
    { id: "network", name: "Network", sub: "Wi-Fi, VPN, devices", href: "network.html", c: "c-network" },
    { id: "sound", name: "Sound", sub: "Volume and devices", href: "sound.html", c: "c-sound" },
    { id: "power", name: "Power", sub: "Battery and profiles", href: "power.html", c: "c-power" },
    { id: "security", name: "Security", sub: "Sign-in, lock screen", href: "security.html", c: "c-security" },
    { id: "apps", name: "Apps & Defaults", sub: "Defaults, software, extensions", href: "apps.html", c: "c-apps" },
    { id: "ai", name: "AI", sub: "Assistant, Agents, AI Core", href: "ai.html", c: "c-ai" },
    { id: "storage", name: "Storage & Backup", sub: "Disk manager, mounts", href: "storage.html", c: "c-storage" },
    { id: "system", name: "System", sub: "Time, boot, updates", href: "system.html", c: "c-system" },
  ];

  /* Search lands on the control, not only the parent tab. */
  const SEARCH = [
    { q: "quota", title: "Quotas in the AI Hub", where: "AI → Agents", href: "ai.html#agents" },
    { q: "wake word", title: "Wake word", where: "AI → Assistant", href: "ai.html#assistant" },
    { q: "format", title: "Format partition", where: "Storage → Disks", href: "storage.html#disks" },
    { q: "partition", title: "Partition map", where: "Storage → Disks", href: "storage.html#disks" },
    { q: "vrr", title: "Variable refresh", where: "Displays → Advanced", href: "displays.html#displays" },
    { q: "night light", title: "Night Light", where: "Displays", href: "displays.html#nightlight" },
    { q: "lid", title: "Lid and power button", where: "Power", href: "power.html" },
    { q: "lock", title: "Lock Screen", where: "Security", href: "security.html#lock" },
    { q: "fingerprint", title: "Fingerprint", where: "Security → Sign-in", href: "security.html#signin" },
    { q: "eq", title: "Equalizer", where: "Sound", href: "sound.html" },
    { q: "plugins", title: "Plugins", where: "Desktop → Bar", href: "desktop.html#bar" },
    { q: "reminder", title: "Reminders", where: "Desktop → Capture", href: "desktop.html#capture" },
    { q: "ai core", title: "Nyx AI Core", where: "AI → AI Core", href: "ai.html#core" },
    { q: "model", title: "Models", where: "AI → AI Core", href: "ai.html#core" },
    { q: "default agent", title: "Default agent", where: "Apps → Defaults", href: "apps.html#defaults" },
    { q: "new session", title: "New session agent", where: "AI → Agents", href: "ai.html#agents" },
    { q: "firewall", title: "Firewall rules", where: "Network", href: "network.html#network" },
    { q: "vpn", title: "VPN settings", where: "Network → VPN", href: "network.html#vpn" },
    { q: "tor", title: "Tor", where: "Network → VPN", href: "network.html#vpn" },
    { q: "vpn account", title: "VPN accounts", where: "Accounts → VPN", href: "accounts.html#vpn" },
    { q: "wifi", title: "Wi-Fi", where: "Network → Wi-Fi", href: "network.html#wifi" },
    { q: "connected devices", title: "Connected Devices", where: "Network", href: "network.html#devices" },
    { q: "mime", title: "By file type", where: "Apps → Defaults", href: "apps.html#defaults" },
    { q: "extension", title: "Extensions", where: "Apps → Extensions", href: "apps.html#extensions" },
  ];

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    accounts: '<path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z"/>',
    appearance: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/>',
    displays: '<path d="M3 5h18v12H3zm5 14h8v1H8z"/>',
    desktop: '<path d="M3 4h18v12H3zm2 14h14v2H5z"/>',
    input: '<path d="M3 7h18v10H3zm3 3h2v2H6zm4 0h2v2h-2zm4 0h2v2h-2zm-8 3h10v2H6z"/>',
    network: '<path d="M12 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-5.5-4.5a7.8 7.8 0 0 1 11 0l-1.4 1.4a5.8 5.8 0 0 0-8.2 0zm-3-3a12 12 0 0 1 17 0l-1.4 1.4a10 10 0 0 0-14.2 0z"/>',
    sound: '<path d="M4 10v4h3l4 4V6L7 10zm12.5 2a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 16.5 12z"/>',
    power: '<path d="M13 2 4 14h7l-1 8 10-14h-7z"/>',
    security: '<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/>',
    apps: '<path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/>',
    ai: '<path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-.5l-.5 5H8l-.5-5H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4zm-2 16h4v2H10z"/>',
    storage: '<path d="M4 6h16v4H4zm0 6h16v6H4zm3 2h2v2H7z"/>',
    system: '<path d="M12 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm9 4-1.6 1.1.3 2-2.1.7L16.4 18l-1.1 1.6H12l-1.1-1.6-2.2-.2-1.2-2.1-2.1-.7.3-2L4 12l1.6-1.1-.3-2 2.1-.7L8.6 6l1.1-1.6h2.6L13.4 6l2.2.2 1.2 2.1 2.1.7-.3 2z"/>',
  };

  function svg(id) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[id] || ICONS.system) + "</svg>";
  }

  function mountSidebar(active) {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;
    nav.innerHTML = CATS.map(function (c) {
      return (
        '<a class="nav-item ' +
        (c.id === active ? "active" : "") +
        '" href="' +
        c.href +
        '" title="' +
        c.name +
        " — " +
        c.sub +
        '">' +
        '<span class="tile ' +
        c.c +
        '">' +
        svg(c.id) +
        "</span>" +
        '<span class="nav-copy">' +
        '<span class="nav-name">' +
        c.name +
        "</span>" +
        '<span class="nav-sub">' +
        c.sub +
        "</span>" +
        "</span></a>"
      );
    }).join("");
  }

  function activeTabId() {
    var t = document.querySelector(".tab.active");
    return t ? t.getAttribute("data-tab") : "";
  }

  function activeSubId() {
    var s = document.querySelector("[data-sub].on");
    return s ? s.getAttribute("data-sub") : "";
  }

  /** Live deep-link: #tab, #sub, or #tab/sub — used by Before/After. */
  function mockHash() {
    var tab = activeTabId();
    var sub = activeSubId();
    if (tab && sub) return "#" + tab + "/" + sub;
    if (tab) return "#" + tab;
    if (sub) return "#" + sub;
    return "";
  }

  function writeMockHash() {
    if (!history.replaceState) return;
    var file = (location.pathname.split("/").pop() || "").split("?")[0];
    var h = mockHash();
    history.replaceState(null, "", h || file || location.pathname);
  }

  function openSubpanel(id) {
    if (!id) return false;
    var sub = document.querySelector('[data-sub="' + id + '"]');
    if (!sub) return false;
    var scope = scopeOf(sub);
    var main = scope.querySelector("[data-main]");
    scope.querySelectorAll("[data-sub]").forEach(function (s) {
      s.classList.remove("on");
    });
    if (main) main.hidden = true;
    sub.classList.add("on");
    return true;
  }

  function activateTab(id) {
    if (!id) return;
    document.querySelectorAll("[data-tabs]").forEach(function (bar) {
      var panels = document.querySelector(bar.getAttribute("data-tabs"));
      if (!panels) return;
      var tab = bar.querySelector('.tab[data-tab="' + id + '"]');
      if (!tab) return;
      // Apply without relying on click (avoids clobbering a pending #tab/sub restore)
      bar.querySelectorAll(".tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
      });
      panels.querySelectorAll(":scope > .panel").forEach(function (p) {
        p.hidden = p.getAttribute("data-panel") !== id;
      });
      var title = document.querySelector("[data-page-title]");
      var about = document.querySelector("[data-page-about]");
      if (title && tab.dataset.title) title.textContent = tab.dataset.title;
      if (about && tab.dataset.about) about.textContent = tab.dataset.about;
    });
  }

  function restoreMockState() {
    var raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return;
    var parts = raw.split("/");
    var tabId = parts[0] || "";
    var subId = parts[1] || "";
    // #sub alone (no tabs on page): treat as subpanel id if it matches
    if (tabId && !subId && !document.querySelector('.tab[data-tab="' + tabId + '"]')) {
      if (openSubpanel(tabId)) return;
    }
    if (tabId) activateTab(tabId);
    if (subId) openSubpanel(subId);
    writeMockHash();
  }

  function wireTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (bar) {
      var panels = document.querySelector(bar.getAttribute("data-tabs"));
      if (!panels) return;
      bar.querySelectorAll(".tab").forEach(function (tab) {
        tab.addEventListener("click", function () {
          bar.querySelectorAll(".tab").forEach(function (t) {
            t.classList.toggle("active", t === tab);
          });
          var id = tab.getAttribute("data-tab");
          panels.querySelectorAll(":scope > .panel").forEach(function (p) {
            p.hidden = p.getAttribute("data-panel") !== id;
          });
          var title = document.querySelector("[data-page-title]");
          var about = document.querySelector("[data-page-about]");
          if (title && tab.dataset.title) title.textContent = tab.dataset.title;
          if (about && tab.dataset.about) about.textContent = tab.dataset.about;
          // Close drill-ins when switching tabs
          panels.querySelectorAll("[data-sub].on").forEach(function (s) {
            s.classList.remove("on");
          });
          panels.querySelectorAll("[data-main]").forEach(function (m) {
            m.hidden = false;
          });
          writeMockHash();
        });
      });
    });
  }

  function scopeOf(el) {
    return el.closest(".panel") || el.closest(".split") || document;
  }

  
  function wireChoices(root) {
    root = root || document;
    root.querySelectorAll("[data-choice]").forEach(function (g) {
      if (g.dataset.choiceWired) return;
      g.dataset.choiceWired = "1";
      if (!g.getAttribute("role")) g.setAttribute("role", "radiogroup");
      var items = g.querySelectorAll(".choice-card, .device-card, .net-row, .pwr-profile, .theme, .mon-box, .ws-tile, .disk-seg");
      items.forEach(function (b) {
        if (!b.getAttribute("role")) b.setAttribute("role", "radio");
        if (b.classList.contains("on")) b.setAttribute("aria-checked", "true");
        else b.setAttribute("aria-checked", "false");
        b.addEventListener("click", function (e) {
          if (e.target.closest(".btn, button.btn")) return;
          items.forEach(function (x) {
            x.classList.remove("on");
            x.setAttribute("aria-checked", "false");
            if (x.hasAttribute("aria-selected")) x.setAttribute("aria-selected", "false");
          });
          b.classList.add("on");
          b.setAttribute("aria-checked", "true");
          if (b.hasAttribute("aria-selected")) b.setAttribute("aria-selected", "true");
          var mark = b.querySelector(".dc-mark");
          if (mark) {
            g.querySelectorAll(".dc-mark").forEach(function (m) { m.textContent = "Available"; });
            mark.textContent = "In use";
          }
        });
      });
    });
    root.querySelectorAll("[data-chips]").forEach(function (g) {
      if (g.dataset.chipsWired) return;
      g.dataset.chipsWired = "1";
      g.querySelectorAll(".chip").forEach(function (c) {
        c.addEventListener("click", function () {
          g.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("active"); x.classList.remove("on"); });
          c.classList.add("active");
          if (typeof g._onChip === "function") g._onChip(c);
        });
      });
    });
  }

  var BTN_GLYPHS = {
    Update: "download",
    Install: "install",
    Download: "download",
    Add: "plus",
    "Set up": "setup",
    Setup: "setup",
    Set: "check",
    Browse: "browse",
    Pair: "pair",
    Link: "link",
    Connect: "connect",
    Join: "join",
    Edit: "edit",
    Manage: "manage",
    Change: "change",
    Choose: "choose",
    Open: "open",
    "Open in AI Hub": "external",
    Save: "save",
    Reset: "reset",
    Check: "check",
    Review: "check",
    Delete: "delete",
    Remove: "remove",
    Forget: "remove",
    Unpin: "remove",
    Disconnect: "disconnect",
    Eject: "eject",
    Unmount: "eject",
    Lock: "lock",
    "Lock Screen": "lock",
    Sleep: "sleep",
    Restart: "restart",
    Refresh: "refresh",
    Import: "install",
    Export: "external",
    Print: "browse",
    Run: "setup",
    Show: "browse",
    Preview: "browse",
    Identify: "browse",
    Clean: "trash",
    Empty: "trash",
    Format: "edit",
    Rename: "edit",
    Resize: "edit",
    Unload: "eject",
    Stop: "remove",
    Back: "back",
    About: "dot",
    "Shut down": "power",
    "Mount at startup": "setup",
    "Lid & sleep": "power",
    "Lid, sleep, power button": "power",
    "Closed-lid display": "manage",
    "Keep screen on when closed": "manage",
    "Lock Screen timing": "lock",
    "Night Light": "setup",
  };

  function glyphForLabel(label, el) {
    label = (label || "").replace(/\s+/g, " ").trim().replace(/&amp;/g, "&");
    if (BTN_GLYPHS[label]) return BTN_GLYPHS[label];
    var lower = label.toLowerCase();
    if ((el && el.classList.contains("back")) || lower === "back") return "back";
    if (/^add\b/.test(lower)) return "plus";
    if (/update|install|download/.test(lower)) return "download";
    if (/delete|trash|empty|stop/.test(lower)) return "delete";
    if (/edit|rename|resize|format/.test(lower)) return "edit";
    if (/manage|settings|timing|display|config/.test(lower)) return "manage";
    if (/browse|open/.test(lower)) return "browse";
    if (/pair|bluetooth/.test(lower)) return "pair";
    if (/link|hub/.test(lower)) return "link";
    if (/join|connect/.test(lower)) return "connect";
    if (/forget|remove|unpin|disconnect|eject|unmount/.test(lower)) return "remove";
    if (/choose|folder|import/.test(lower)) return "choose";
    if (/save/.test(lower)) return "save";
    if (/reset|change|refresh|restart/.test(lower)) return "reset";
    if (/lock/.test(lower)) return "lock";
    if (/sleep|power|shut|lid/.test(lower)) return "power";
    if (/check|review|show|preview|identify|run|print|set\b/.test(lower)) return "check";
    return "dot";
  }

  function glyphForButton(el) {
    var clone = el.cloneNode(true);
    clone.querySelectorAll(".btn-ico").forEach(function (n) { n.remove(); });
    return glyphForLabel(el.getAttribute("data-icon") || clone.textContent, el);
  }

  function wireButtonGlyphs(root) {
    root = root || document;
    root.querySelectorAll("button.btn, a.btn, span.btn").forEach(function (b) {
      if (b.querySelector(".btn-ico")) return;
      var text = b.textContent.replace(/\s+/g, " ").trim();
      if (text === "⋮" || !text) return;
      // Flat utility: only Back gets a glyph
      if (b.classList.contains("flat") && !b.classList.contains("back") && text.toLowerCase() !== "back")
        return;
      var name = glyphForButton(b);
      if (!name) return;
      var ico = document.createElement("span");
      ico.className = "btn-ico " + name;
      ico.setAttribute("aria-hidden", "true");
      b.insertBefore(ico, b.firstChild);
    });
  }

  function wireUI(root) {
    root = root || document;
    wireChoices(root);
    wireButtonGlyphs(root);
    root.querySelectorAll(".toggle").forEach(function (t) {
      if (t.dataset.wired) return;
      t.dataset.wired = "1";
      t.setAttribute("role", "switch");
      t.setAttribute("aria-checked", t.classList.contains("on") ? "true" : "false");
      t.addEventListener("click", function () {
        t.classList.toggle("on");
        t.setAttribute("aria-checked", t.classList.contains("on") ? "true" : "false");
      });
    });
    root.querySelectorAll(".seg").forEach(function (g) {
      if (g.dataset.wired) return;
      g.dataset.wired = "1";
      if (!g.getAttribute("role")) g.setAttribute("role", "radiogroup");
      g.querySelectorAll("button").forEach(function (b) {
        if (!b.getAttribute("role")) b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", b.classList.contains("active") ? "true" : "false");
        b.addEventListener("click", function () {
          g.querySelectorAll("button").forEach(function (x) {
            x.classList.remove("active");
            x.setAttribute("aria-checked", "false");
          });
          b.classList.add("active");
          b.setAttribute("aria-checked", "true");
        });
      });
    });
    root.querySelectorAll("[data-open]").forEach(function (el) {
      if (el.dataset.wired) return;
      el.dataset.wired = "1";
      el.addEventListener("click", function () {
        var scope = scopeOf(el);
        var main = scope.querySelector("[data-main]");
        var sub = scope.querySelector('[data-sub="' + el.getAttribute("data-open") + '"]');
        if (!main || !sub) return;
        scope.querySelectorAll("[data-sub]").forEach(function (s) {
          s.classList.remove("on");
        });
        main.hidden = true;
        sub.classList.add("on");
        writeMockHash();
      });
    });
    root.querySelectorAll("[data-back]").forEach(function (el) {
      if (el.dataset.wired) return;
      el.dataset.wired = "1";
      el.addEventListener("click", function () {
        var scope = scopeOf(el);
        scope.querySelectorAll("[data-sub]").forEach(function (s) {
          s.classList.remove("on");
        });
        var main = scope.querySelector("[data-main]");
        if (main) main.hidden = false;
        writeMockHash();
      });
    });
  }

  function ensureSearchUI() {
    if (document.getElementById("search-pop")) return;
    var pop = document.createElement("div");
    pop.id = "search-pop";
    pop.className = "search-pop";
    pop.hidden = true;
    pop.innerHTML = '<div class="search-pop-head">Search</div><div class="search-pop-list"></div><p class="search-pop-foot">Results open the setting, not only its category.</p>';
    document.body.appendChild(pop);
  }

  function wireSearch() {
    ensureSearchUI();
    var pop = document.getElementById("search-pop");
    var list = pop.querySelector(".search-pop-list");
    document.querySelectorAll(".search input").forEach(function (input) {
      input.removeAttribute("readonly");
      input.addEventListener("focus", function () {
        pop.hidden = false;
        renderSearch(input.value);
      });
      input.addEventListener("input", function () {
        pop.hidden = false;
        renderSearch(input.value);
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          pop.hidden = true;
          input.blur();
        }
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".search") && !e.target.closest(".search-pop")) {
        pop.hidden = true;
      }
    });
    function renderSearch(q) {
      q = (q || "").trim().toLowerCase();
      var hits = !q
        ? SEARCH.slice(0, 6)
        : SEARCH.filter(function (s) {
            return (
              s.q.indexOf(q) >= 0 ||
              s.title.toLowerCase().indexOf(q) >= 0 ||
              s.where.toLowerCase().indexOf(q) >= 0
            );
          }).slice(0, 8);
      list.innerHTML = hits
        .map(function (s) {
          return (
            '<a class="search-hit" href="' +
            s.href +
            '"><span class="search-hit-title">' +
            s.title +
            '</span><span class="search-hit-where">' +
            s.where +
            "</span></a>"
          );
        })
        .join("");
      if (!hits.length) {
        list.innerHTML = '<div class="search-empty">No settings match</div>';
      }
    }
  }

  function pageFile() {
    return (location.pathname.split("/").pop() || "index.html").split("?")[0] || "index.html";
  }

  function isAppPage() {
    var f = pageFile();
    return f === "files.html" || f === "mail.html";
  }

  function compareSide() {
    var path = location.pathname || "";
    if (isAppPage()) {
      return path.indexOf("/before/") !== -1 ? "apps-before" : "apps-after";
    }
    if (path.indexOf("/before/") !== -1) return "before";
    if (path.indexOf("/pass1/") !== -1) return "pass1";
    return "after";
  }

  function compareHref(side) {
    var hash = mockHash() || location.hash || "";
    var cur = compareSide();
    var file = pageFile();
    var settingsFile = isAppPage() ? "home.html" : file;
    var appFile = isAppPage() ? file : "files.html";

    /* Apps Before/After — same app file across before/ and root */
    if (cur === "apps-before" || cur === "apps-after") {
      if (side === "before" || side === "apps-before") {
        return cur === "apps-before" ? appFile : "before/" + appFile;
      }
      if (side === "apps-after") {
        return cur === "apps-after" ? appFile : "../" + appFile;
      }
      if (side === "settings" || side === "after") {
        return cur === "apps-before" ? "../home.html" : "home.html";
      }
      if (side === "pass1") return cur === "apps-before" ? "../pass1/home.html" : "pass1/home.html";
      return cur === "apps-before" ? "../" + appFile : appFile;
    }

    if (side === "apps") {
      if (cur === "before") return "files.html"; /* before/files.html */
      if (cur === "pass1") return "../before/files.html";
      return "files.html";
    }

    var map = {
      before: { before: settingsFile, pass1: "../pass1/" + settingsFile, after: "../" + settingsFile },
      pass1: { before: "../before/" + settingsFile, pass1: settingsFile, after: "../" + settingsFile },
      after: { before: "before/" + settingsFile, pass1: "pass1/" + settingsFile, after: settingsFile }
    };
    return (map[cur][side] || map.after[side]) + hash;
  }

  function mountCompareBar() {
    if (document.querySelector(".compare-bar")) return;
    var side = compareSide();
    var onApps = side === "apps-before" || side === "apps-after";
    var hints = {
      before: "Settings · original snapshot",
      pass1: "Settings · previous polish",
      after: "Settings · current polish",
      "apps-before": "Files & Mail · current UI",
      "apps-after": "Files & Mail · Design 3.0"
    };
    var tabs;
    if (onApps) {
      tabs =
        '<a href="#" data-compare="apps-before" class="' + (side === "apps-before" ? "on" : "") + '">Before</a>' +
        '<a href="#" data-compare="apps-after" class="' + (side === "apps-after" ? "on" : "") + '">After</a>' +
        '<a href="#" data-compare="settings">Settings</a>';
    } else {
      tabs =
        '<a href="#" data-compare="before" class="' + (side === "before" ? "on" : "") + '">Before</a>' +
        '<a href="#" data-compare="pass1" class="' + (side === "pass1" ? "on" : "") + '">Pass 1</a>' +
        '<a href="#" data-compare="after" class="' + (side === "after" ? "on" : "") + '">After</a>' +
        '<a href="#" data-compare="apps">Apps</a>';
    }
    var bar = document.createElement("div");
    bar.className = "compare-bar";
    bar.innerHTML =
      '<span class="compare-label">Mock review</span>' +
      '<nav class="compare-tabs" aria-label="Compare polish passes">' +
      tabs +
      "</nav>" +
      '<span class="compare-hint">' + (hints[side] || "") + "</span>";
    bar.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-compare]");
      if (!a) return;
      e.preventDefault();
      location.href = compareHref(a.getAttribute("data-compare"));
    });
    document.body.classList.add("has-compare");
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function boot(active) {
    mountCompareBar();
    mountSidebar(active);
    wireTabs();
    wireUI();
    wireSearch();
    restoreMockState();
  }

  function bootApp() {
    mountCompareBar();
    wireUI();
  }

  window.SettingsMock = { boot: boot, bootApp: bootApp, mountSidebar: mountSidebar, wireTabs: wireTabs, wireUI: wireUI, wireChoices: wireChoices, SEARCH: SEARCH, CATS: CATS };

  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.getAttribute("data-app")) {
      bootApp();
      return;
    }
    var active = document.body.getAttribute("data-boot");
    if (active) boot(active);
    else mountCompareBar();
  });
})();
