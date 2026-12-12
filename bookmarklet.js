(function () {
  // ===== CONFIG: SITES & THEMES =====
  var BLUE_THEME = {
    background: "#ffffff",
    accentTop: "#2563eb",
    badgeBg: "#1e3a8a",
    badgeColor: "#ffffff",
    inputBg: "#f8fafc",
    inputBorder: "#cbd5e1",
    inputColor: "#0f172a",
    buttonBg: "#eff6ff",
    buttonColor: "#1e40af",
  };

  var SITES_CONFIG = [
    {
      domains: ["naurok.com.ua", "naurok.com", "naurok.ua"],
      // multiSelector: ".tb-answer-tick",
      container: ".tb-stagebox",
      question: ".tb-question-text",
      answers: ".tb-answer, .tb-arcade-opt",
      typeInput: "form.tb-type-answer input.tb-big-input, .tb-type-answer input",
      theme: {
        background: "#ffffff",
        accentTop: "#f59e0b",
        badgeBg: "#232a34",
        badgeColor: "#ffffff",
        inputBg: "#f8fafc",
        inputBorder: "#cbd5e1",
        inputColor: "#1e293b",
        buttonBg: "#f1f5f9",
        buttonColor: "#334155",
      },
    },
    {
      domains: ["aigt.eschool-ua.com"],
      question: "#root h2",
      answers: "h2 + div > button, h2 + .space-y-3 > button",
      typeInput:
        'h2 + div textarea, h2 + .space-y-2 textarea, .tiptap.ProseMirror.essay-editor[contenteditable="true"], [contenteditable="true"]',
      theme: {
        background: "#ffffff",
        accentTop: "#4f46e5",
        badgeBg: "#1e1b4b",
        badgeColor: "#ffffff",
        inputBg: "#f8fafc",
        inputBorder: "#cbd5e1",
        inputColor: "#0f172a",
        buttonBg: "#eef2ff",
        buttonColor: "#3730a3",
      },
    },
    {
      domains: ["liveworksheets.com"],
      container: ".grid-paper, #worksheet-preview",
      question: "#worksheet-preview",
      answers: "#worksheet-preview-elements .worksheet-select-div.worksheet-clickable-element",
      typeInput: '#worksheet-preview-elements .worksheet-textfield[contenteditable="true"]',
      theme: {
        background: "#ffffff",
        accentTop: "#0ea5e9",
        badgeBg: "#0369a1",
        badgeColor: "#ffffff",
        inputBg: "#f8fafc",
        inputBorder: "#cbd5e1",
        inputColor: "#0f172a",
        buttonBg: "#e0f2fe",
        buttonColor: "#0369a1",
      },
    },
    {
      domains: ["vseosvita.ua"],
      container: ".v-test-questions-block",
      shellForms: ["execution-settings-form"],
      quietSubmitForms: ["execution-settings-form"],
      blockFullscreen: false,
      question: ".v-test-questions-title",
      answers: ".v-test-questions-radio-block, .v-test-questions-checkbox-block",
      multiSelector: ".v-test-questions-checkbox-block",
      typeInput: '.a-test-lab-inp input[type="text"]',
      accentFromCard: true,
      theme: BLUE_THEME,
    },
    {
      domains: ["classtime.com"],
      container: "main, [role='main'], body",
      blockFullscreen: false,
      classtimeShellJoin: true,
      question: ".styles__textToSpeechText-ecc10d, [class*='textToSpeechText']",
      answers: "label.MuiFormControlLabel-root",
      multiSelector: 'input[type="checkbox"]',
      typeInput: 'input[type="text"], textarea',
      accentFromCard: true,
      theme: BLUE_THEME,
    },
  ];

  // ===== MESSAGES =====
  var MSG = {
    thinking: "Думаю...",
    thinkingAgain: "Снова думаю...",
    alreadyThought: "Это уже продуманный ответ",
    notRecognized: "Ответ не распознан",
    apiError: "Ошибка Gemini API",
    apiErrorBadge: "ОШИБКА GEMINI API",
    unknownError: "Неизвестная ошибка",
    timeout: "Превышено время ожидания ответа",
    noApiKey: "Не задан Gemini API Key",
    noAnswers: "Варианты ответа не найдены",
    siteUnsupported: "Этот сайт не поддерживается",
    markupActive: "Режим разметки активен",
    fullscreenBlocked: "Полноэкранный режим на сайте отключён, но выходить со страницы нельзя",
    shellBlocked: "Сайт заблокировал режим удержания вкладки",
    topicSaved: "Тема сохранена",
    textCleared: "Текст очищен",
    reloadedSafely: "Тест безопасно обновлён",
    topicBadge: "ТЕМА ТЕСТА",
    topicPlaceholder:
      "Укажите тему теста (например: Зарубежная литература, 11 класс, Чума)",
    reloadBadge: "ОБНОВЛЕНИЕ СТРАНИЦЫ",
    reloadBody:
      "Чтобы обновить страницу полностью (скрипт пропадёт), обновите её 2 раза подряд.\n\nЧтобы обновить тест и оставить скрипт рабочим, нажмите «Безопасно обновить».",
    reloadGuard: function (sec) {
      return (
        "Обновите ещё раз, чтобы обновить полностью (скрипт пропадёт).\nНажмите здесь — другие варианты (" +
        sec +
        "с)"
      );
    },
    requestRunning: "Запрос уже идёт.\nОтвет появится сам, подождите",
    tapDetails: "Нажмите — подробности",
    reasonQuota: "квота/лимит",
    reasonKey: "ключ/доступ",
    reasonNetwork: "сеть/таймаут",
    reasonFormat: "формат ответа",
    reasonServer: "сервер Gemini",
    reasonModel: "модель не найдена",
    reasonUnknown: "неизвестная причина",
    badFormat: "Неверный формат ответа Gemini",
    btnClose: "Закрыть",
    btnClosePanel: "Закрыть панель",
    btnCloseError: "Закрыть окно ошибки",
    btnSave: "Сохранить",
    btnSaveAria: "Сохранить тему",
    btnClear: "Очистить",
    btnClearAria: "Очистить заметку",
    btnCancel: "Отмена",
    btnCancelAria: "Отменить обновление",
    btnReloadSafe: "Безопасно обновить",
    btnReloadSafeAria: "Безопасное обновление",
  };

  // ===== CONSTANTS: API =====
  var GEMINI_API_KEY = window.__BM_KEY || "";

  try { delete window.__BM_KEY; } catch (e) { window.__BM_KEY = undefined; }

  var GEMINI_MODEL = "gemini-3.5-flash-lite";
  var GEMINI_HOST = "generativelanguage" + ".googleapis.com";

  var GEMINI_URL =
    window.location.protocol +
    String.fromCharCode(47, 47) +
    GEMINI_HOST +
    "/v1beta/models/" +
    GEMINI_MODEL +
    ":generateContent";

  // ===== CONSTANTS: DOM IDS, CLASSES, TIMINGS =====
  var ANSWER_CLASS = "bm-answer-outline";
  var LOADER_CLASS = "bm-spinner";
  var TOAST_ID = "__bm_toast__";
  var STYLE_ID = "__bm_style__";
  var PANEL_ID = "__bm_note__";
  var MODAL_ID = "__bm_err_modal__";
  var FRAME_ID = "__bm_shell_frame__";
  var NOTE_KEY = "__bm_note_" + window.location.hostname;
  var TOAST_MS = 2000;
  var TOAST_ACTION_MS = 4500;
  var DOUBLE_TAP_MS = 300;
  var PANEL_MS = 250;
  var REQUEST_TIMEOUT_MS = 25000;
  var FILL_STEP_MS = 250;
  var FS_TOAST_COOLDOWN_MS = 5000;
  var FONT_FAMILY = "-apple-system,BlinkMacSystemFont,Arial,sans-serif";
  var RUN_ID = String(Date.now()) + "_" + Math.random();
  var CLEANUP_KEY = "__bmCleanupFn";

  // ===== STATE =====
  var panel = null;
  var boundTargets = [];
  var noteInput = null;
  var reloadArmedUntil = 0;
  var reloadGuardUntil = 0;
  var reloadCountdownTimer = null;
  var lastFsToastAt = 0;

  // ===== UTILS =====
  var trackListener = function (target, type, fn, opts) {
    if (!target || !target.addEventListener) {
      return;
    }
    target.addEventListener(type, fn, opts);
    boundTargets.push({ target: target, type: type, fn: fn, opts: opts });
  };

  var withTimeout = function (promise, ms) {
    return new Promise(function (resolve) {
      var timer = setTimeout(function () {
        resolve(null);
      }, ms);
      promise.then(
        function (v) {
          clearTimeout(timer);
          resolve(v);
        },
        function () {
          clearTimeout(timer);
          resolve(null);
        }
      );
    });
  };

  // ===== SITE DETECTION =====
  var findConfig = function () {
    var host = window.location.hostname.toLowerCase();
    for (var i = 0; i < SITES_CONFIG.length; i++) {
      var domains = SITES_CONFIG[i].domains;
      for (var j = 0; j < domains.length; j++) {
        if (host === domains[j] || host.endsWith("." + domains[j])) {
          return SITES_CONFIG[i];
        }
      }
    }
    return null;
  };

  var isClasstimeSite = function () {
    return (
      (config && config.domains && config.domains.indexOf("classtime.com") !== -1) ||
      /(^|\.)classtime\.com$/i.test(window.location.hostname || "")
    );
  };

  // ===== TOAST & MODALS =====
  var removeToast = function () {
    var t = document.getElementById(TOAST_ID);
    if (t) {
      t.remove();
    }
  };

  var showToast = function (text, onClick, kind) {
    var old = document.getElementById(TOAST_ID);
    if (old) {
      old.remove();
    }
    var t = document.createElement("div");
    t.id = TOAST_ID;
    t.textContent = text;
    var pointerCss = onClick
      ? "pointer-events:auto;cursor:pointer;"
      : "pointer-events:none;";
    var toastBg = kind === "error" ? "rgba(127,29,29,0.96)" : "rgba(17,24,39,0.96)";
    t.style.cssText =
      "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:max-content;max-width:92vw;max-width:min(92vw,420px);padding:10px 14px;border-radius:12px;background:" +
      toastBg +
      ";color:#f9fafb;box-shadow:0 8px 24px rgba(0,0,0,0.28);font:600 14px/1.4 " +
      FONT_FAMILY +
      ";text-align:left;white-space:pre-line;overflow-wrap:anywhere;" +
      pointerCss;
    var shown = document.getElementById(PANEL_ID);
    if (shown && shown.style.visibility === "visible") {
      t.style.top = shown.getBoundingClientRect().bottom + 8 + "px";
    }
    if (onClick) {
      t.addEventListener("click", function () {
        t.remove();
        onClick();
      });
    }
    document.body.appendChild(t);
    setTimeout(function () {
      if (t.parentNode) {
        t.remove();
      }
    }, onClick ? TOAST_ACTION_MS : TOAST_MS);
  };

  var closeModal = function () {
    var old = document.getElementById(MODAL_ID);
    if (old) {
      old.remove();
    }
  };

  var makeModal = function (badgeText, closeAria, bodyText, bodyExtraCss, buildFooter) {
    closeModal();
    var theme = config.theme || {};

    var overlay = document.createElement("div");
    overlay.id = MODAL_ID;
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;";

    var box = document.createElement("div");
    box.style.cssText =
      "width:100%;max-width:460px;box-sizing:border-box;padding:14px 16px 16px;border-radius:14px;background:" +
      (theme.background || "#ffffff") +
      ";border-top:4px solid " +
      (theme.accentTop || "#f59e0b") +
      ";box-shadow:0 18px 48px rgba(15,23,42,0.3),0 2px 6px rgba(15,23,42,0.12);display:flex;flex-direction:column;gap:12px;";

    var header = document.createElement("div");
    header.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;gap:8px;";

    var badge = document.createElement("span");
    badge.textContent = badgeText;
    badge.style.cssText =
      "all:unset;border-radius:999px;padding:5px 10px;font:700 11px/1 " +
      FONT_FAMILY +
      ";background:" +
      (theme.badgeBg || "#232a34") +
      ";color:" +
      (theme.badgeColor || "#ffffff") +
      ";";

    var closeBtn = makeButton(
      "✕",
      closeAria,
      theme,
      "width:28px;height:28px;font:600 13px/28px " + FONT_FAMILY + ";"
    );
    closeBtn.addEventListener("click", closeModal);

    var body = document.createElement("div");
    body.textContent = bodyText;
    body.style.cssText =
      "box-sizing:border-box;width:100%;padding:10px 12px;border-radius:10px;border:1px solid " +
      (theme.inputBorder || "#cbd5e1") +
      ";background:" +
      (theme.inputBg || "#f8fafc") +
      ";color:" +
      (theme.inputColor || "#1e293b") +
      ";font:14px/1.5 " +
      FONT_FAMILY +
      ";white-space:pre-wrap;overflow-wrap:anywhere;" +
      (bodyExtraCss || "");

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        closeModal();
      }
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    box.appendChild(header);
    box.appendChild(body);
    if (buildFooter) {
      box.appendChild(buildFooter(theme));
    }
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  };

  var showErrorModal = function (errText) {
    makeModal(
      MSG.apiErrorBadge,
      MSG.btnCloseError,
      errText || MSG.unknownError,
      "max-height:50vh;overflow:auto;word-break:break-word;-webkit-user-select:text;user-select:text;"
    );
  };

  var showReloadModal = function () {
    makeModal(MSG.reloadBadge, MSG.btnClose, MSG.reloadBody, "", function (theme) {
      var footer = document.createElement("div");
      footer.style.cssText =
        "display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:8px;";

      var cancelBtn = makeButton(
        MSG.btnCancel,
        MSG.btnCancelAria,
        theme,
        "padding:7px 12px;font:600 13px/1.2 " + FONT_FAMILY + ";"
      );
      cancelBtn.addEventListener("click", closeModal);

      var safeBtn = makeButton(
        MSG.btnReloadSafe,
        MSG.btnReloadSafeAria,
        theme,
        "padding:7px 14px;font:600 13px/1.2 " +
          FONT_FAMILY +
          ";background:" +
          (theme.badgeBg || "#232a34") +
          ";color:" +
          (theme.badgeColor || "#ffffff") +
          ";"
      );
      safeBtn.addEventListener("click", function () {
        closeModal();
        safeReloadFrame();
      });

      footer.appendChild(cancelBtn);
      footer.appendChild(safeBtn);
      return footer;
    });
  };

  // ===== RELOAD GUARD =====
  var stopReloadCountdown = function () {
    if (reloadCountdownTimer) {
      clearInterval(reloadCountdownTimer);
      reloadCountdownTimer = null;
    }
  };

  var safeReloadFrame = function () {
    var f = document.getElementById(FRAME_ID);
    if (f && f.style.display === "block") {
      try {
        f.contentWindow.location.reload();
        showToast(MSG.reloadedSafely);
        return;
      } catch (e) {}
    }
    window.location.reload();
  };

  var triggerReloadGuard = function () {
    stopReloadCountdown();
    var sec = 3;
    reloadGuardUntil = Date.now() + 3000;
    showToast(MSG.reloadGuard(sec), function () {
      reloadGuardUntil = 0;
      stopReloadCountdown();
      showReloadModal();
    });
    reloadCountdownTimer = setInterval(function () {
      sec--;
      var toastEl = document.getElementById(TOAST_ID);
      if (sec <= 0 || !toastEl || Date.now() > reloadGuardUntil) {
        stopReloadCountdown();
        reloadGuardUntil = 0;
        if (toastEl) {
          toastEl.remove();
        }
        return;
      }
      toastEl.textContent = MSG.reloadGuard(sec);
    }, 1000);
  };

  var fullReloadToTest = function () {
    reloadGuardUntil = 0;
    stopReloadCountdown();
    removeToast();
    reloadArmedUntil = Date.now() + 5000;
    var shell = window.__bmNavShell;
    var url = shell && typeof shell.getUrl === "function" ? shell.getUrl() : "";
    if (url && url !== window.location.href) {
      window.location.assign(url);
      return;
    }
    window.location.reload();
  };

  var handleReloadAttempt = function () {
    if (Date.now() < reloadGuardUntil) {
      fullReloadToTest();
      return;
    }
    triggerReloadGuard();
  };

  var handlePcReloadKey = function (e) {
    var isKey =
      e.key === "F5" ||
      e.keyCode === 116 ||
      ((e.ctrlKey || e.metaKey) && (e.key === "r" || e.key === "R" || e.keyCode === 82));
    if (!isKey) {
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    handleReloadAttempt();
  };

  // ===== FULLSCREEN BLOCKING =====
  var FS_REQUEST_NAMES = [
    "requestFullscreen",
    "webkitRequestFullscreen",
    "webkitRequestFullScreen",
    "mozRequestFullScreen",
    "mozRequestFullscreen",
    "msRequestFullscreen",
  ];

  var exitFullscreenIfActive = function (doc) {
    try {
      if (!(doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement)) {
        return;
      }
      var ex =
        doc.exitFullscreen ||
        doc.webkitExitFullscreen ||
        doc.webkitCancelFullScreen ||
        doc.mozCancelFullScreen ||
        doc.msExitFullscreen;
      var r = ex && ex.call(doc);
      if (r && r.catch) {
        r.catch(function () {});
      }
      notifyFullscreenBlocked();
    } catch (e) {}
  };

  var disableFullscreen = function (win) {
    if (!win || !win.Element || !win.Element.prototype) {
      return;
    }
    if (config && config.blockFullscreen === false) {
      return;
    }
    if (win.__bmFsRun === RUN_ID) {
      return;
    }
    try {
      win.__bmFsRun = RUN_ID;
    } catch (e) {}
    var proto = win.Element.prototype;
    var fakeFs = function () {
      notifyFullscreenBlocked();
      return win.Promise ? win.Promise.resolve() : undefined;
    };
    for (var i = 0; i < FS_REQUEST_NAMES.length; i++) {
      try {
        Object.defineProperty(proto, FS_REQUEST_NAMES[i], {
          value: fakeFs,
          writable: true,
          configurable: true,
        });
      } catch (e) {
        try {
          proto[FS_REQUEST_NAMES[i]] = fakeFs;
        } catch (e2) {}
      }
    }
    
    var d = win.document;
    if (d) {
      exitFullscreenIfActive(d);
      var onFsChange = function () {
        exitFullscreenIfActive(d);
      };
      trackListener(d, "fullscreenchange", onFsChange, true);
      trackListener(d, "webkitfullscreenchange", onFsChange, true);
    }
  };

  var notifyFullscreenBlocked = function () {
    if (config && config.blockFullscreen === false) {
      return;
    }
    var now = Date.now();
    if (now - lastFsToastAt < FS_TOAST_COOLDOWN_MS) {
      return;
    }
    lastFsToastAt = now;
    showToast(MSG.fullscreenBlocked);
  };

  // ===== NOTE PANEL =====
  var readNote = function () {
    try {
      return window.sessionStorage.getItem(NOTE_KEY) || "";
    } catch (err) {
      return "";
    }
  };

  var writeNote = function (text) {
    try {
      if (text) {
        window.sessionStorage.setItem(NOTE_KEY, text);
      } else {
        window.sessionStorage.removeItem(NOTE_KEY);
      }
    } catch (err) {
      return;
    }
  };

  var currentNoteText = function () {
    var stored = readNote();
    if (stored) {
      return stored;
    }
    if (noteInput && noteInput.value.trim()) {
      return noteInput.value.trim();
    }
    var frameEl = document.getElementById(FRAME_ID);
    var targetDoc = document;
    try {
      if (frameEl && frameEl.contentDocument) {
        targetDoc = frameEl.contentDocument;
      }
    } catch (e) {
      targetDoc = document;
    }
    var hudName = targetDoc.querySelector(".tb-hud-name");
    if (hudName && hudName.textContent.trim()) {
      return hudName.textContent.trim();
    }
    return (targetDoc.title || document.title).replace(/^Тест:\s*/i, "").trim();
  };

  var setPanelOpen = function (open) {
    if (open) {
      panel.style.transition =
        "transform " +
        PANEL_MS +
        "ms ease, opacity " +
        PANEL_MS +
        "ms ease, visibility 0s";
      panel.style.transform = "translateY(0)";
      panel.style.opacity = "1";
      panel.style.visibility = "visible";
      return;
    }
    panel.style.transition =
      "transform " +
      PANEL_MS +
      "ms ease, opacity " +
      PANEL_MS +
      "ms ease, visibility 0s linear " +
      PANEL_MS +
      "ms";
    panel.style.transform = "translateY(-130%)";
    panel.style.opacity = "0";
    panel.style.visibility = "hidden";
  };

  var makeButton = function (label, aria, theme, extraCss) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", aria);
    b.style.cssText =
      "all:unset;box-sizing:border-box;cursor:pointer;border-radius:999px;text-align:center;-webkit-tap-highlight-color:transparent;background:" +
      (theme.buttonBg || "#f1f5f9") +
      ";color:" +
      (theme.buttonColor || "#334155") +
      ";" +
      extraCss;
    return b;
  };

  var buildPanel = function () {
    var theme = config.theme || {};

    panel = document.createElement("div");
    panel.id = PANEL_ID;
    panel.style.cssText =
      "position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top, 0px) + 8px);margin:0 auto;max-width:560px;box-sizing:border-box;z-index:2147483647;padding:10px 12px 12px;border-radius:16px;background:" +
      (theme.background || "#ffffff") +
      ";border-top:4px solid " +
      (theme.accentTop || "#f59e0b") +
      ";box-shadow:0 10px 28px rgba(15, 23, 42, 0.12);display:flex;flex-direction:column;gap:8px;transform:translateY(-130%);opacity:0;visibility:hidden;";

    var header = document.createElement("div");
    header.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;gap:8px;";

    var badge = document.createElement("span");
    badge.textContent = MSG.topicBadge;
    badge.style.cssText =
      "all:unset;border-radius:999px;padding:5px 10px;font:700 11px/1 " +
      FONT_FAMILY +
      ";background:" +
      (theme.badgeBg || "#232a34") +
      ";color:" +
      (theme.badgeColor || "#ffffff") +
      ";";

    var closeBtn = makeButton(
      "✕",
      MSG.btnClosePanel,
      theme,
      "width:28px;height:28px;font:600 13px/28px " + FONT_FAMILY + ";"
    );
    closeBtn.addEventListener("click", function () {
      setPanelOpen(false);
      noteInput.blur();
    });

    noteInput = document.createElement("textarea");
    noteInput.placeholder = MSG.topicPlaceholder;
    noteInput.rows = 2;
    noteInput.style.cssText =
      "all:unset;box-sizing:border-box;display:block;width:100%;min-height:56px;max-height:40vh;overflow:auto;padding:8px 12px;border-radius:12px;border:1px solid " +
      (theme.inputBorder || "#cbd5e1") +
      ";background:" +
      (theme.inputBg || "#f8fafc") +
      ";color:" +
      (theme.inputColor || "#1e293b") +
      ";font:16px/1.4 " +
      FONT_FAMILY +
      ";white-space:pre-wrap;-webkit-user-select:text;user-select:text;";
    noteInput.addEventListener("input", function () {
      writeNote(noteInput.value);
    });

    var footer = document.createElement("div");
    footer.style.cssText =
      "display:flex;justify-content:flex-end;align-items:center;gap:8px;";

    var footerBtnCss = "padding:6px 14px;font:600 13px/1.2 " + FONT_FAMILY + ";";

    var saveBtn = makeButton(MSG.btnSave, MSG.btnSaveAria, theme, footerBtnCss);
    saveBtn.addEventListener("click", function () {
      writeNote(noteInput.value);
      setPanelOpen(false);
      noteInput.blur();
      showToast(MSG.topicSaved);
    });

    var clearBtn = makeButton(MSG.btnClear, MSG.btnClearAria, theme, footerBtnCss);
    clearBtn.addEventListener("click", function () {
      noteInput.value = "";
      writeNote("");
      showToast(MSG.textCleared);
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    footer.appendChild(clearBtn);
    footer.appendChild(saveBtn);
    panel.appendChild(header);
    panel.appendChild(noteInput);
    panel.appendChild(footer);
    document.body.appendChild(panel);
  };

  var openPanel = function () {
    panel = document.getElementById(PANEL_ID);
    if (!panel) {
      buildPanel();
    }
    noteInput = panel.querySelector("textarea");
    var saved = readNote();
    if (saved) {
      noteInput.value = saved;
    } else if (noteInput.value) {
      writeNote(noteInput.value);
    }
    void panel.offsetHeight;
    setPanelOpen(true);
    try {
      noteInput.focus({ preventScroll: true });
    } catch (err) {
      noteInput.focus();
    }
  };

  // ===== COLORS & ANSWER MARKS =====
  var ACCENT_PALETTE = ["#ef4444", "#3b82f6", "#f59e0b", "#10b981", "#ec4899", "#14b8a6"];

  var parseRgb = function (c) {
    var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/.exec(
      String(c || "")
    );
    if (!m) {
      return null;
    }
    var a = m[4] === undefined ? 1 : String(m[4]).indexOf("%") > -1 ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return { r: +m[1], g: +m[2], b: +m[3], a: a };
  };

  var isColorful = function (c) {
    var p = parseRgb(c);
    if (!p || p.a < 0.3) {
      return false;
    }
    return Math.max(p.r, p.g, p.b) - Math.min(p.r, p.g, p.b) >= 18;
  };

  var cardAccent = function (el) {
    var win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
    var nodes = [el];
    var label = el.querySelector && el.querySelector("label");
    if (label) {
      nodes.push(label);
    }
    var found = "";
    try {
      for (var n = 0; n < nodes.length && !found; n++) {
        var cs = win.getComputedStyle(nodes[n]);
        var sides = ["Bottom", "Top", "Left", "Right"];
        for (var i = 0; i < sides.length && !found; i++) {
          if (parseFloat(cs["border" + sides[i] + "Width"]) > 0 && isColorful(cs["border" + sides[i] + "Color"])) {
            found = cs["border" + sides[i] + "Color"];
          }
        }
        var shadows = String(cs.boxShadow || "").match(/rgba?\([^)]*\)/g) || [];
        for (var k = 0; k < shadows.length && !found; k++) {
          if (isColorful(shadows[k])) {
            found = shadows[k];
          }
        }
        if (!found && isColorful(cs.backgroundColor)) {
          found = cs.backgroundColor;
        }
      }
    } catch (e) {
      found = "";
    }
    if (found) {
      return found;
    }
    var cm = /(?:^|\s)color-(\d+)(?:\s|$)/.exec(el.className || "");
    var idx = cm ? (parseInt(cm[1], 10) - 1) % ACCENT_PALETTE.length : 0;
    return ACCENT_PALETTE[idx < 0 ? 0 : idx];
  };

  var cardSurface = function (el) {
    var win = (el.ownerDocument && el.ownerDocument.defaultView) || window;
    var label = el.querySelector && el.querySelector("label");
    var pick = function (node) {
      var cs = win.getComputedStyle(node);
      var bw = Math.max(
        parseFloat(cs.borderTopWidth) || 0,
        parseFloat(cs.borderRightWidth) || 0,
        parseFloat(cs.borderBottomWidth) || 0,
        parseFloat(cs.borderLeftWidth) || 0
      );
      var bc = parseRgb(cs.borderBottomColor);
      var bg = parseRgb(cs.backgroundColor);
      var hasBorder = bw > 0 && (!bc || bc.a > 0.05);
      var hasBg = !!bg && bg.a > 0.05;
      return { visible: hasBorder || hasBg, border: hasBorder ? bw : 0 };
    };
    try {
      if (label) {
        var l = pick(label);
        if (l.visible) {
          return { kind: "label", border: l.border };
        }
      }
      return { kind: "block", border: pick(el).border };
    } catch (e) {
      return { kind: "block", border: 0 };
    }
  };

  var setAnswerMark = function (answerEl) {
    if (isClasstimeSite() && answerEl) {
      answerEl.style.setProperty("--bm-ans", "#64748b");
      answerEl.style.setProperty("--bm-ring", "2px");
      answerEl.style.borderRadius = "10px";
      answerEl.style.borderBottomColor = "transparent";
      answerEl.style.outline = "2px solid #475569";
      answerEl.style.outlineOffset = "-2px";
      answerEl.classList.add(ANSWER_CLASS);
      return;
    }
    if (config.accentFromCard) {
      var surf = cardSurface(answerEl);
      answerEl.style.setProperty("--bm-ans", cardAccent(answerEl));
      answerEl.style.setProperty("--bm-ring", Math.max(0, 2 - surf.border) + "px");
      answerEl.classList.add(surf.kind === "label" ? "bm-card-label" : "bm-card-block");
    }
    answerEl.classList.add(ANSWER_CLASS);
  };

  var clearMarks = function (scope) {
    var existing = scope.querySelectorAll("." + ANSWER_CLASS);
    Array.prototype.forEach.call(existing, function (el) {
      el.classList.remove(ANSWER_CLASS, "bm-card-label", "bm-card-block");
        el.style.borderBottomColor = "";
        el.style.outline = "";
        el.style.outlineOffset = "";
        el.style.borderRadius = "";
      el.style.removeProperty("--bm-ans");
      el.style.removeProperty("--bm-ring");
    });
  };

  // ===== MEDIA & IMAGES =====
  var DATA_URL_RE = /^data:([^;]+);base64,(.+)$/;
  var IMG_ATTEMPT_MS = 8000;

  var guessMimeFromUrl = function (url) {
    var path = String(url || "").split("#")[0].split("?")[0].toLowerCase();
    if (/\.png$/.test(path)) return "image/png";
    if (/\.gif$/.test(path)) return "image/gif";
    if (/\.webp$/.test(path)) return "image/webp";
    if (/\.svg$/.test(path)) return "image/svg+xml";
    return "image/jpeg";
  };

  var partFromDataUrl = function (dataUrl, forcedMime) {
    var m = String(dataUrl || "").match(DATA_URL_RE);
    if (!m) {
      return null;
    }
    return { inlineData: { mimeType: forcedMime || m[1], data: m[2] } };
  };

  var blobToPart = function (blob, src) {
    if (!blob || !blob.size) {
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      var reader = new FileReader();
      reader.onloadend = function () {
        var mime = /^image\//.test(blob.type || "") ? blob.type : guessMimeFromUrl(src);
        resolve(partFromDataUrl(String(reader.result || ""), mime));
      };
      reader.onerror = function () {
        resolve(null);
      };
      reader.readAsDataURL(blob);
    });
  };

  var imgViaFetch = function (src, init) {
    return withTimeout(
      fetch(src, init)
        .then(function (res) {
          if (!res.ok) {
            throw new Error("HTTP " + res.status);
          }
          return res.blob();
        })
        .then(function (blob) {
          return blobToPart(blob, src);
        }),
      IMG_ATTEMPT_MS
    );
  };

  var imgToCanvasPart = function (imgEl) {
    try {
      if (!imgEl || !imgEl.complete || !imgEl.naturalWidth) {
        return null;
      }
      var cdoc = imgEl.ownerDocument || document;
      var canvas = cdoc.createElement("canvas");
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      var ctx = canvas.getContext("2d");
      if (!ctx) {
        return null;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(imgEl, 0, 0);
      return partFromDataUrl(canvas.toDataURL("image/jpeg", 0.85), "image/jpeg");
    } catch (e) {
      return null;
    }
  };

  var imgViaCorsImage = function (src, imgEl) {
    return withTimeout(
      new Promise(function (resolve) {
        var cdoc = (imgEl && imgEl.ownerDocument) || document;
        var tmp = cdoc.createElement("img");
        tmp.crossOrigin = "anonymous";
        tmp.onload = function () {
          resolve(imgToCanvasPart(tmp));
        };
        tmp.onerror = function () {
          resolve(null);
        };
        tmp.src = src;
      }),
      IMG_ATTEMPT_MS
    );
  };

  var imgAsRemoteUrlPart = function (src) {
    if (!/^https?:\/\//i.test(src)) {
      return null;
    }
    return { fileData: { mimeType: guessMimeFromUrl(src), fileUri: src } };
  };

  var imgToInlinePart = function (imgEl) {
    if (!imgEl) {
      return Promise.resolve(null);
    }
    var src = imgEl.currentSrc || imgEl.src || "";
    if (!src) {
      return Promise.resolve(null);
    }
    if (src.indexOf("data:") === 0) {
      return Promise.resolve(partFromDataUrl(src));
    }

    var attempts = [
      function () {
        return imgViaFetch(src, { mode: "cors", credentials: "omit" });
      },
      function () {
        return imgViaFetch(src, { mode: "cors", credentials: "omit", cache: "reload" });
      },
      function () {
        return imgViaCorsImage(src, imgEl);
      },
      function () {
        return Promise.resolve(imgToCanvasPart(imgEl));
      },
      function () {
        return Promise.resolve(imgAsRemoteUrlPart(src));
      },
    ];
    return attempts.reduce(function (chain, attempt) {
      return chain.then(function (part) {
        return part || attempt();
      });
    }, Promise.resolve(null));
  };

  var imgSrcOf = function (imgEl) {
    return imgEl ? imgEl.currentSrc || imgEl.src || "" : "";
  };

  var withImgSrc = function (text, src) {
    return text + (src ? "[" + src + "]" : "");
  };

  var collectQuestionMedia = function (qEl, answerEls) {
    var items = [];
    var seenImgs = [];
    var pushImg = function (label, imgEl) {
      if (!imgEl || seenImgs.indexOf(imgEl) !== -1) {
        return;
      }
      seenImgs.push(imgEl);
      items.push({ label: label, img: imgEl });
    };

    var qContainer =
      (qEl && (qEl.closest(".tb-question") || getAigtQuestionBox(qEl) || qEl.parentNode)) || qEl;
    if (qContainer && qContainer.querySelectorAll) {
      var qImgs = qContainer.querySelectorAll("img");
      for (var i = 0; i < qImgs.length; i++) {
        pushImg("Картинка к вопросу", qImgs[i]);
      }
    }
    var qScope = (qEl && config.container && qEl.closest(config.container)) || null;
    if (qScope) {
      var qExtra = qScope.querySelectorAll(
        ".tb-question-img img, .tb-question-text img, #worksheet-medias img, .worksheet-preview img"
      );
      for (var e = 0; e < qExtra.length; e++) {
        pushImg("Картинка к вопросу", qExtra[e]);
      }
    }
    for (var a = 0; a < answerEls.length; a++) {
      var aImgs = answerEls[a].querySelectorAll ? answerEls[a].querySelectorAll("img") : [];
      for (var j = 0; j < aImgs.length; j++) {
        pushImg("Картинка к варианту " + a, aImgs[j]);
      }
    }
    return Promise.all(
      items.map(function (it) {
        return imgToInlinePart(it.img).then(function (part) {
          return part ? { label: it.label, part: part } : null;
        });
      })
    ).then(function (resolved) {
      var valid = [];
      for (var k = 0; k < resolved.length; k++) {
        if (resolved[k]) {
          valid.push(resolved[k]);
        }
      }
      return valid;
    });
  };

  // ===== AIGT PAIRS =====
  var AIGT_PAIR_ATTR = "data-bm-aigt-pair";
  var AIGT_BADGE_CLASS = "bm-aigt-helper-label";
  var AIGT_UNLINK_CLASS = "bm-aigt-unlink-btn";

  var AIGT_PAIR_TEXT_COLORS = [
    "#dc2626",
    "#2563eb", 
    "#16a34a",
    "#d97706",
    "#9333ea", 
    "#db2777",
  ];

  var getAigtQuestionBox = function (qEl) {
    if (!qEl || !qEl.parentElement) {
      return qEl ? qEl.parentNode : null;
    }
    var cur = qEl.parentElement;
    for (var depth = 0; depth < 4 && cur; depth++) {
      var hasAnswersOrPairs =
        cur.querySelector &&
        (cur.querySelector(".space-y-3 > button") ||
          cur.querySelector("button[data-right-group]") ||
          cur.querySelector(".tiptap.ProseMirror.essay-editor, [contenteditable='true']") ||
          cur.querySelector("textarea"));
      if (hasAnswersOrPairs) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return qEl.parentElement;
  };

  var getAigtAnswerElements = function (qEl, scope) {
    var box = getAigtQuestionBox(qEl) || scope;
    if (!box || !box.querySelectorAll) {
      return [];
    }
    var direct = box.querySelectorAll(".space-y-3 > button, h2 ~ div > button");
    if (direct && direct.length) {
      return Array.prototype.slice.call(direct);
    }
    var grid = box.querySelector(".grid.grid-cols-2, .grid");
    if (grid && grid.children && grid.children.length >= 2) {
      var leftBtns = grid.children[0].querySelectorAll("button");
      if (leftBtns && leftBtns.length) {
        return Array.prototype.slice.call(leftBtns);
      }
    }
    return [];
  };

  var clearSingleAigtPairBtn = function (btn) {
    if (!btn) {
      return;
    }
    btn.removeAttribute(AIGT_PAIR_ATTR);
    var extras = btn.querySelectorAll
      ? btn.querySelectorAll("." + AIGT_BADGE_CLASS + ", ." + AIGT_UNLINK_CLASS)
      : [];
    for (var i = 0; i < extras.length; i++) {
      extras[i].remove();
    }
  };

  var markAigtPair = function (leftBtn, rightBtn, pairIndex) {
    var doc = (leftBtn && leftBtn.ownerDocument) || document;
    var textColor = AIGT_PAIR_TEXT_COLORS[pairIndex % AIGT_PAIR_TEXT_COLORS.length];
    var pairNum = pairIndex + 1;
    var pair = [leftBtn, rightBtn];
    for (var i = 0; i < pair.length; i++) {
      var btn = pair[i];
      if (!btn) {
        continue;
      }
      clearSingleAigtPairBtn(btn);
      btn.setAttribute(AIGT_PAIR_ATTR, String(pairNum));

      var label = doc.createElement("span");
      label.className = AIGT_BADGE_CLASS + " block mt-1 text-[11px] font-bold";
      label.style.setProperty("color", textColor, "important");
      label.textContent = "Помогатор " + pairNum;

      btn.appendChild(label);
    }
  };

  var clearAigtPairs = function (scope) {
    var root = scope || document;
    var els = root.querySelectorAll ? root.querySelectorAll("[" + AIGT_PAIR_ATTR + "]") : [];
    for (var i = 0; i < els.length; i++) {
      clearSingleAigtPairBtn(els[i]);
    }
  };

  // ===== INPUT HELPERS =====
  var isContentEditableEl = function (el) {
    if (!el) {
      return false;
    }
    return (
      el.isContentEditable === true ||
      el.getAttribute("contenteditable") === "true" ||
      (el.classList && el.classList.contains("ProseMirror"))
    );
  };

  var readEditableValue = function (el) {
    if (!el) {
      return "";
    }
    if (isContentEditableEl(el)) {
      return (el.innerText || el.textContent || "").replace(/\u00a0/g, " ");
    }
    return el.value || "";
  };

  var setContentEditableValue = function (el, val) {
    var doc = (el && el.ownerDocument) || document;
    var win = (doc && doc.defaultView) || window;
    var text = val == null ? "" : String(val);

    try {
      if (typeof el.focus === "function") {
        el.focus({ preventScroll: true });
      }
    } catch (e) {
      try {
        el.focus();
      } catch (e2) {}
    }

    var lines = text.split("\n");
    var paragraphs = el.querySelectorAll ? el.querySelectorAll("p") : [];
    if (text.length > 0 && paragraphs.length > 0) {
      paragraphs[0].classList.remove("is-empty", "is-editor-empty");
      paragraphs[0].textContent = lines[0];
      for (var i = 1; i < lines.length; i++) {
        var p = doc.createElement("p");
        p.textContent = lines[i];
        paragraphs[0].parentNode.insertBefore(p, paragraphs[i] || null);
      }
      for (var k = paragraphs.length - 1; k >= Math.max(1, lines.length); k--) {
        paragraphs[k].remove();
      }
    } else if (text.length === 0) {
      var allP = el.querySelectorAll ? el.querySelectorAll("p") : [];
      if (allP.length > 0) {
        for (var pIdx = allP.length - 1; pIdx >= 1; pIdx--) {
          allP[pIdx].remove();
        }
        allP[0].classList.add("is-empty", "is-editor-empty");
        allP[0].innerHTML = '<br class="ProseMirror-trailingBreak">';
      } else {
        el.innerHTML = '<p data-placeholder="" class="is-empty is-editor-empty"><br class="ProseMirror-trailingBreak"></p>';
      }
    } else {
      el.textContent = text;
    }

    var InputEventCtor = win.InputEvent || win.Event;
    try {
      el.dispatchEvent(
        new InputEventCtor("beforeinput", {
          bubbles: true,
          cancelable: true,
          inputType: text ? "insertText" : "deleteContentBackward",
          data: text,
        })
      );
    } catch (e) {}

    try {
      el.dispatchEvent(
        new InputEventCtor("input", {
          bubbles: true,
          cancelable: true,
          inputType: text ? "insertText" : "deleteContentBackward",
          data: text,
        })
      );
    } catch (e) {
      el.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
    }

    el.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
  };

  var setNativeInputValue = function (inputEl, val) {
    if (!inputEl) {
      return;
    }
    if (isContentEditableEl(inputEl)) {
      setContentEditableValue(inputEl, val);
      return;
    }
    var isTextarea = inputEl.tagName === "TEXTAREA";
    var proto = isTextarea
      ? window.HTMLTextAreaElement && window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement && window.HTMLInputElement.prototype;
    var desc = proto && Object.getOwnPropertyDescriptor(proto, "value");
    if (desc && typeof desc.set === "function") {
      desc.set.call(inputEl, val);
    } else {
      inputEl.value = val;
    }
    inputEl.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
    inputEl.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
  };

  var setEditableOrInputValue = function (inp, ansVal) {
    if (!inp) return;
    var isEditable =
      inp.isContentEditable ||
      (inp.getAttribute && inp.getAttribute("contenteditable") === "true");
    if (!isEditable) {
      setNativeInputValue(inp, ansVal);
      return;
    }
    var doc = inp.ownerDocument || document;
    var win = (doc && doc.defaultView) || window;
    var text = ansVal == null ? "" : String(ansVal);

    try {
      if (typeof inp.focus === "function") {
        inp.focus({ preventScroll: true });
      }
    } catch (e) {
      try {
        inp.focus();
      } catch (e2) {}
    }

    inp.textContent = text;

    try {
      var sel = win.getSelection && win.getSelection();
      if (sel && doc.createRange && inp.firstChild) {
        var range = doc.createRange();
        range.setStart(inp.firstChild, inp.firstChild.nodeValue ? inp.firstChild.nodeValue.length : 0);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } catch (e) {}

    var InputEventCtor = win.InputEvent || win.Event;
    try {
      inp.dispatchEvent(
        new InputEventCtor("beforeinput", {
          bubbles: true,
          cancelable: true,
          inputType: text ? "insertText" : "deleteContentBackward",
          data: text,
        })
      );
    } catch (e) {}

    try {
      inp.dispatchEvent(
        new InputEventCtor("input", {
          bubbles: true,
          cancelable: true,
          inputType: text ? "insertText" : "deleteContentBackward",
          data: text,
        })
      );
    } catch (e) {
      inp.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
    }

    inp.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));

    setTimeout(function () {
      try {
        if (typeof inp.blur === "function") {
          inp.blur();
        }
      } catch (e) {}
      try {
        inp.dispatchEvent(new Event("blur", { bubbles: true, cancelable: false }));
      } catch (e) {}
    }, 30);
  };

  // ===== GEMINI API =====
  var resolveTopicText = function (rawTopic) {
    var t = (rawTopic || "").trim();
    if (t) {
      return t;
    }
    if (typeof document === "undefined" || typeof location === "undefined") {
      return "";
    }
    if (!/liveworksheets\.com/i.test(location.hostname || "")) {
      return "";
    }
    var h1 = document.querySelector("h1 span, h1");
    if (h1) {
      var h1Topic = (h1.textContent || "").replace(/\s+/g, " ").trim();
      if (h1Topic && !/^liveworksheets$/i.test(h1Topic)) {
        return h1Topic;
      }
    }
    var img = document.querySelector("#worksheet-medias img, .worksheet-preview img, img");
    if (img) {
      var imgTopic = (img.getAttribute("alt") || img.getAttribute("title") || "").trim();
      if (imgTopic) {
        return imgTopic;
      }
    }
    if (document.title) {
      var cleanTitle = document.title
        .replace(/\s*[\|\-–—]\s*liveworksheets.*$/i, "")
        .replace(/\s+worksheet$/i, "")
        .trim();
      if (cleanTitle) {
        return cleanTitle;
      }
    }
    return "";
  };

  var buildTopicPart = function (topicText) {
    var resolved = resolveTopicText(topicText);
    return resolved ? "Тема теста: " + resolved + "\n" : "";
  };

  var buildMediaNote = function (mediaItems) {
    if (!mediaItems || !mediaItems.length) {
      return "";
    }
    return (
      "\nПрикреплённые изображения по порядку:\n" +
      mediaItems
        .map(function (m, idx) {
          return idx + 1 + ". " + m.label;
        })
        .join("\n") +
      "\n"
    );
  };

  var classifyGeminiError = function (err) {
    var status = err && err.status;
    var text = String((err && err.message) || "");
    if (err && err.kind === "network") {
      return MSG.reasonNetwork;
    }
    if (err && err.kind === "format") {
      return MSG.reasonFormat;
    }
    if (status === 429 || /quota|rate.?limit|RESOURCE_EXHAUSTED/i.test(text)) {
      return MSG.reasonQuota;
    }
    if (
      status === 401 ||
      status === 403 ||
      /api key|permission|PERMISSION_DENIED|UNAUTHENTICATED/i.test(text)
    ) {
      return MSG.reasonKey;
    }
    if (status === 404) {
      return MSG.reasonModel;
    }
    if (status >= 500) {
      return MSG.reasonServer;
    }
    if (status) {
      return "HTTP " + status;
    }
    return MSG.reasonUnknown;
  };

  var taggedError = function (message, kind, status) {
    var er = new Error(message);
    if (kind) {
      er.kind = kind;
    }
    if (status) {
      er.status = status;
    }
    return er;
  };

  var isRemoteMedia = function (m) {
    return !!(m && m.part && m.part.fileData);
  };

  var postGemini = function (prompt, mediaItems) {
    var parts = [{ text: prompt }];
    if (mediaItems && mediaItems.length) {
      for (var p = 0; p < mediaItems.length; p++) {
        parts.push(mediaItems[p].part);
      }
    }

    return fetch(GEMINI_URL + "?key=" + encodeURIComponent(GEMINI_API_KEY), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: parts }],
        generationConfig: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: "medium" },
        },
      }),
    })
      .catch(function (err) {
        throw taggedError(err && err.message ? err.message : String(err), "network");
      })
      .then(function (res) {
        if (!res.ok) {
          return res.text().then(function (txt) {
            var details = txt;
            try {
              var j = JSON.parse(txt);
              if (j && j.error && j.error.message) {
                details = j.error.message;
              }
            } catch (e) {
              details = txt;
            }
            throw taggedError("HTTP " + res.status + ": " + details, "", res.status);
          });
        }
        return res.json().catch(function (err) {
          throw taggedError(MSG.badFormat + ": " + (err && err.message), "format");
        });
      });
  };

  var callGemini = function (buildPrompt, mediaItems, extractList, onSuccess, onError) {
    var items = mediaItems || [];
    var hasRemote = items.some(isRemoteMedia);

    postGemini(buildPrompt(items), items)
      .catch(function (err) {
        if (hasRemote && err && err.kind !== "network") {
          var inlineOnly = items.filter(function (m) {
            return !isRemoteMedia(m);
          });
          return postGemini(buildPrompt(inlineOnly), inlineOnly);
        }
        throw err;
      })
      .then(function (data) {
        var list;
        try {
          var raw = data.candidates[0].content.parts[0].text;
          list = extractList(JSON.parse(raw));
        } catch (err) {
          var feedback =
            data && data.promptFeedback ? "\n" + JSON.stringify(data.promptFeedback) : "";
          throw taggedError(
            MSG.badFormat + ": " + (err && err.message) + feedback,
            "format"
          );
        }
        onSuccess(list);
      })
      .catch(function (err) {
        var msg = err && err.message ? err.message : String(err);
        onError(msg, classifyGeminiError(err));
      });
  };

  var askTextAnswer = function (
    topicText,
    questionText,
    inputCount,
    mediaItems,
    onSuccess,
    onError,
    isDetailedEssay
  ) {
    var countHint =
      inputCount > 1
        ? "На странице " +
          inputCount +
          " полей/слотов ответа по порядку (сверху вниз, от 1 до " +
          inputCount +
          '). Сопоставь каждому слоту соответствующее слово/значение по порядку (используя прикреплённое изображение листа) и верни JSON {"answers": ["ответ1", "ответ2", ...]}.'
        : isDetailedEssay
          ? 'КРИТИЧНО: пиши ВСЁ решение и пояснения СТРОГО тем же языком, на котором написан сам текст вопроса (если вопрос на украинском — весь текст от начала до конца должен быть на украинском языке, без русского!). Это вопрос «Розгорнута відповідь». Напиши краткое, но понятное решение простым текстом без LaTeX-команд (без \\cdot, \\frac, \\sqrt, \\text и т.п.; умножение пиши через * или ·, дроби через /). Разбей шаги на отдельные строки через перенос строки (\\n) и в конце укажи итоговый ответ в нужных единицах. Верни JSON вида {"answers": ["строка 1\\nстрока 2\\nВідповідь: ..."]}.'
          : 'Это вопрос с вводом ответа текстом. Верни краткий точный ответ в виде JSON {"answers": ["..."]}.';
    var buildPrompt = function (items) {
      var langHint = /[іїєґ]/i.test(String(questionText || ""))
        ? "Мова питання: українська (відповідай виключно українською).\n"
        : "";
      return (
        buildTopicPart(topicText) +
        langHint +
        "Вопрос: " +
        questionText +
        buildMediaNote(items) +
        "\n" +
        countHint
      );
    };

    callGemini(
      buildPrompt,
      mediaItems,
      function (parsed) {
        var list = Array.isArray(parsed)
          ? parsed
          : parsed && Array.isArray(parsed.answers)
            ? parsed.answers
            : parsed && typeof parsed.answer === "string"
              ? [parsed.answer]
              : typeof parsed === "string"
                ? [parsed]
                : [];
        var cleanPlainMathText = function (s) {
          return String(s || "")
            .replace(/\r\n?/g, "\n")
            .replace(/\\cdot\b/g, "·")
            .replace(/\\times\b/g, "×")
            .replace(/\\text\{([^}]*)\}/g, "$1")
            .replace(/[{}]/g, "")
            .trim();
        };

        return list.map(function (item) {
          if (typeof item === "string") {
            return cleanPlainMathText(item);
          }
          if (item && typeof item === "object") {
            return JSON.stringify(item);
          }
          return "";
        });
      },
      onSuccess,
      onError
    );
  };

  var askGemini = function (
    topicText,
    questionText,
    answersList,
    isMulti,
    mediaItems,
    onSuccess,
    onError,
    rightList,
    inputsList
  ) {
    var hasPairs = Array.isArray(rightList) && rightList.length > 0;
    var hasInputs = Array.isArray(inputsList) && inputsList.length > 0;
    var isLwSheet =
      typeof location !== "undefined" && /liveworksheets\.com/i.test(location.hostname || "");
    var lines = [];
    for (var i = 0; i < answersList.length; i++) {
      lines.push(i + ": " + (answersList[i] || "[блок на листе]"));
    }
    var inputLines = [];
    if (hasInputs) {
      for (var k = 0; k < inputsList.length; k++) {
        inputLines.push(k + ": " + (inputsList[k] || "[поле ввода на листе]"));
      }
    }
    var rightLines = [];
    if (hasPairs) {
      for (var r = 0; r < rightList.length; r++) {
        rightLines.push(r + ": " + (rightList[r] || "[формула/картинка]"));
      }
    }
    var maxIdx = Math.max(0, answersList.length - 1);
    var maxInputIdx = Math.max(0, (inputsList ? inputsList.length : 1) - 1);
    var rulePart = hasPairs
      ? 'Это задание на сопоставление (левый столбец с правым). Сопоставь каждому левому элементу подходящий правый и верни JSON вида {"pairs": [[leftIdx, rightIdx], ...]}.'
      : isLwSheet
        ? "Это рабочий лист Liveworksheets с разными заданиями. Внимательно сверяй тему листа (если указана), инструкции каждого раздела, контекст предложения и координаты (top/left в пикселях на листе) с изображением. " +
          (answersList.length
            ? "Кликабельные блоки (индексы 0.." +
              maxIdx +
              "): выбирай только действительно верные варианты по смыслу и грамматике/правилу задания. Если элементы сгруппированы парами или строками (близкие top), по умолчанию выбирай один верный вариант на пару/пункт, если в инструкции явно не сказано иное. Не пропускай пункты, для которых есть верный вариант. Для каждого выбранного блока укажи index и label с картинки. "
            : "") +
          (hasInputs
            ? "Текстовые поля ввода (индексы 0.." +
              maxInputIdx +
              "): сопоставь каждое поле с его местом на картинке и впиши точный короткий ответ в value в нужной форме/единицах (если в скобках дан глагол или подсказка — учитывай правило и время/согласование). "
            : "") +
          'Верни ТОЛЬКО JSON вида {"picks": [{"index": 1, "label": "..."}], "inputs": [{"index": 0, "value": "..."}]}.'
        : isMulti
          ? 'Здесь НЕСКОЛЬКО правильных вариантов. Верни JSON вида {"indexes": [N1, N2]}, где N1, N2 — номера всех правильных вариантов.'
          : 'Здесь ОДИН правильный вариант. Верни JSON вида {"indexes": [N]}, где N — номер правильного варианта.';
    var buildPrompt = function (items) {
      var body =
        buildTopicPart(topicText) +
        "Вопрос: " +
        questionText +
        "\n";
      if (answersList.length || !hasInputs) {
        body += (hasPairs ? "Левый столбец:\n" : "Элементы/варианты:\n") + lines.join("\n") + "\n";
      }
      if (hasInputs) {
        body += "Поля ввода:\n" + inputLines.join("\n") + "\n";
      }
      if (hasPairs) {
        body += "Правый столбец:\n" + rightLines.join("\n") + "\n";
      }
      return body.replace(/\n+$/, "") + buildMediaNote(items) + "\n" + rulePart;
    };

    callGemini(
      buildPrompt,
      mediaItems,
      function (parsed) {
        if (hasPairs && parsed && Array.isArray(parsed.pairs)) {
          return parsed.pairs;
        }
        var indexes = [];
        if (parsed && Array.isArray(parsed.picks)) {
          for (var p = 0; p < parsed.picks.length; p++) {
            var item = parsed.picks[p];
            if (item && typeof item.index === "number") {
              indexes.push(item.index);
            } else if (typeof item === "number") {
              indexes.push(item);
            }
          }
        } else if (Array.isArray(parsed)) {
          indexes = parsed;
        } else if (parsed && Array.isArray(parsed.indexes)) {
          indexes = parsed.indexes;
        } else if (parsed && typeof parsed.index === "number") {
          indexes = [parsed.index];
        }
        if (
          isLwSheet &&
          answersList.length > 6 &&
          indexes.length >= Math.ceil(answersList.length * 0.85)
        ) {
          indexes = [];
        }

        var inputs = [];
        if (parsed && Array.isArray(parsed.inputs)) {
          for (var u = 0; u < parsed.inputs.length; u++) {
            var inpItem = parsed.inputs[u];
            if (inpItem && typeof inpItem.index === "number" && inpItem.value != null) {
              inputs.push({ index: inpItem.index, value: String(inpItem.value).trim() });
            }
          }
        }

        if (isLwSheet || hasInputs) {
          return { indexes: indexes, inputs: inputs };
        }
        return indexes;
      },
      onSuccess,
      onError
    );
  };

  // ===== QUESTIONS & ANSWERS =====
  var findQuestion = function (e) {
    var t = e.target;
    if (!t || !t.closest) {
      return null;
    }
    return t.closest(config.question);
  };

  var getQuestionSig = function (qText, answersText) {
    return qText + "|" + answersText.join("|");
  };

  var hasValidIndexes = function (answerCount, idxList) {
    if (!Array.isArray(idxList)) return false;
    for (var i = 0; i < idxList.length; i++) {
      var idx = parseInt(idxList[i], 10);
      if (!isNaN(idx) && idx >= 0 && idx < answerCount) {
        return true;
      }
    }
    return false;
  };

  var applyIndexes = function (answerEls, idxList) {
    var count = 0;
    for (var i = 0; i < idxList.length; i++) {
      var idx = parseInt(idxList[i], 10);
      if (!isNaN(idx) && answerEls[idx]) {
        setAnswerMark(answerEls[idx]);
        count++;
      }
    }
    return count > 0;
  };

  // ===== DOCUMENT BINDING =====
  var resetDocBound = function (doc) {
    try {
      delete doc.__bmDocBound;
    } catch (e) {
      doc.__bmDocBound = false;
    }
  };

  var bindToDocument = function (doc, win) {
    if (!doc || doc.__bmDocBound) {
      return;
    }
    doc.__bmDocBound = true;
    if (/liveworksheets\.com/i.test(win.location.hostname || "") && !doc.getElementById("bm-lw-style")) {
      var lwStyle = doc.createElement("style");
      lwStyle.id = "bm-lw-style";
      lwStyle.textContent =
        "#worksheet-preview .worksheet-select-div.bm-answer-outline{" +
        "outline:3px solid #0369a1 !important;" +
        "outline-offset:1px !important;" +
        "background-color:rgba(2,132,199,0.24) !important;" +
        "box-shadow:0 0 0 2px #38bdf8,0 0 10px rgba(3,105,161,0.55) !important;" +
        "border-radius:4px !important;" +
        "z-index:6 !important;" +
        "}";
      (doc.head || doc.documentElement).appendChild(lwStyle);
    }
    disableFullscreen(win);

    var clearSelection = function () {
      var s = win.getSelection && win.getSelection();
      if (s && s.removeAllRanges) {
        s.removeAllRanges();
      }
    };

    var showLoader = function (scope, q) {
      var qBox = (q.closest && q.closest(".tb-question")) || q.parentNode;
      if (!qBox) {
        return null;
      }
      var numEl = qBox.querySelector(".tb-question-num");
      var sp = doc.createElement("div");
      sp.className = LOADER_CLASS;
      sp.style.cssText =
        "width:20px;height:20px;border:3px solid #78909c;border-right-color:transparent;border-radius:50%;-webkit-animation:bm-spin .7s linear infinite;animation:bm-spin .7s linear infinite;-webkit-transform:translateZ(0);transform:translateZ(0);will-change:transform;cursor:pointer;flex:none;";
      sp.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        sp.remove();
      });
      if (numEl && numEl.parentNode === qBox) {
        qBox.insertBefore(sp, numEl);
        return sp;
      }
      qBox.insertBefore(sp, qBox.firstChild);
      return sp;
    };

    var lastToggle = 0;
    var lastTap = 0;
    var lastTapEl = null;

    var answerCache = {};
    var pendingReqs = {};

    var getScope = function (q) {
      var scope =
        (q.closest && config.container && q.closest(config.container)) ||
        doc.body ||
        doc.documentElement;
      if (scope && !scope.dataset) {
        scope.dataset = {};
      }
      return scope;
    };


    var cleanTextSpaces = function (str) {
      return String(str || "").replace(/\s+/g, " ").trim();
    };

    var getClasstimeQuestionText = function (q, scope) {
      var target = q;
      if (target && target.matches && !target.matches("[class*='textToSpeechText']")) {
        var innerQ = target.querySelector("[class*='textToSpeechText']");
        if (innerQ && cleanTextSpaces(innerQ.textContent)) {
          target = innerQ;
        }
      }
      if (!target || !cleanTextSpaces(target.textContent)) {
        var docQ = doc.querySelector(".styles__textToSpeechText-ecc10d, [class*='textToSpeechText']");
        if (docQ && cleanTextSpaces(docQ.textContent)) {
          target = docQ;
        }
      }
      return cleanTextSpaces(target ? target.textContent : scope ? scope.textContent : "");
    };

    var getClasstimeAnswers = function (q, scope) {
      var roots = [];
      if (q && q.parentElement) {
        var p = q.parentElement;
        for (var step = 0; step < 6 && p && p !== doc.body; step++) {
          var found = p.querySelectorAll("label.MuiFormControlLabel-root");
          if (found.length >= 2) {
            roots.push(p);
            break;
          }
          p = p.parentElement;
        }
      }
      if (scope && roots.indexOf(scope) === -1) {
        roots.push(scope);
      }
      roots.push(doc);

      for (var r = 0; r < roots.length; r++) {
        var list = Array.prototype.slice.call(
          roots[r].querySelectorAll("label.MuiFormControlLabel-root")
        ).filter(function (lbl) {
          var rect = lbl.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        });
        if (list.length) {
          return list;
        }
      }
      return [];
    };

    var readClasstimeOptionText = function (lbl) {
      if (!lbl) {
        return "";
      }
      var contentEl = lbl.querySelector(
        "#classtime-mathjax-content [data-contents='true'], #classtime-mathjax-content, .MuiFormControlLabel-label"
      );
      return cleanTextSpaces((contentEl || lbl).textContent);
    };

    var readState = function (q) {
      var scope = getScope(q);
      var isCt = isClasstimeSite();
      var qText = isCt ? getClasstimeQuestionText(q, scope) : (q.textContent || "").trim();
      var qBox =
        (q.closest && q.closest(".tb-question")) || getAigtQuestionBox(q) || q.parentNode;
      var qImgSrc = imgSrcOf(qBox && qBox.querySelector ? qBox.querySelector("img") : null);

      var isAigt = config.domains && config.domains.indexOf("aigt.eschool-ua.com") !== -1;
      var isLiveworksheets = config.domains && config.domains.indexOf("liveworksheets.com") !== -1;
      var qParent = q.parentElement;
      var rawAnswers = isCt
        ? getClasstimeAnswers(q, scope)
        : config.answers && qParent
          ? qParent.querySelectorAll(config.answers)
          : [];
      if ((!rawAnswers || !rawAnswers.length) && isAigt) {
        rawAnswers = getAigtAnswerElements(q, scope);
      }
      if ((!rawAnswers || !rawAnswers.length) && config.answers) {
        rawAnswers = scope.querySelectorAll(config.answers);
      }
      var answerEls = Array.prototype.slice.call(rawAnswers);
      if (isLiveworksheets && answerEls.length > 1) {
        answerEls.sort(function (a, b) {
          var ta = parseFloat(a.style.top) || 0;
          var tb = parseFloat(b.style.top) || 0;
          if (Math.abs(ta - tb) > 12) {
            return ta - tb;
          }
          return (parseFloat(a.style.left) || 0) - (parseFloat(b.style.left) || 0);
        });
      }

      var rightEls = [];
      if (isAigt && qBox && qBox.querySelectorAll) {
        rightEls = Array.prototype.slice.call(qBox.querySelectorAll("button[data-right-group]"));
      }
      var isMatching = rightEls.length > 0 && answerEls.length > 0;

      var searchRoot = qBox || scope;
      var rawInputs = config.typeInput ? searchRoot.querySelectorAll(config.typeInput) : [];
      if ((!rawInputs || !rawInputs.length) && config.typeInput && searchRoot !== scope) {
        rawInputs = scope.querySelectorAll(config.typeInput);
      }
      var typeInputs = Array.prototype.slice.call(rawInputs);
      if (config.domains && config.domains.indexOf("liveworksheets.com") !== -1 && typeInputs.length > 1) {
        typeInputs.sort(function (a, b) {
          var ta = parseFloat(a.style.top) || 0;
          var tb = parseFloat(b.style.top) || 0;
          if (Math.abs(ta - tb) > 12) {
            return ta - tb;
          }
          return (parseFloat(a.style.left) || 0) - (parseFloat(b.style.left) || 0);
        });
      }
      var isText = !answerEls.length && typeInputs.length > 0;

      var readItemText = function (el) {
        var richEl = el.querySelector(".tb-rich");
        if (richEl) {
          return richEl.textContent.trim();
        }
        var clone = el.cloneNode(true);
        var noise = clone.querySelectorAll(
          '[role="button"], [aria-label*="єднати"], svg, .' +
            AIGT_BADGE_CLASS +
            ", ." +
            AIGT_UNLINK_CLASS
        );
        for (var n = 0; n < noise.length; n++) {
          noise[n].remove();
        }
        var katexNodes = clone.querySelectorAll(".katex, math");
        for (var k = 0; k < katexNodes.length; k++) {
          var ann = katexNodes[k].querySelector('annotation[encoding="application/x-tex"]');
          if (ann) {
            katexNodes[k].textContent = " $" + ann.textContent.trim() + "$ ";
          }
        }
        return clone.textContent
          .replace(/(?:роз['’]єднати(?:\s+всі)?|з['’]єднано)/gi, "")
          .replace(/\s+/g, " ")
          .trim();
      };

      var answersText = [];
      var inputsText = [];
      var rightAnswersText = [];
      var sigParts = [];
      for (var i = 0; i < answerEls.length; i++) {
        var txt = isCt ? readClasstimeOptionText(answerEls[i]) : readItemText(answerEls[i]);
        if (!txt && isLiveworksheets) {
          var topVal = parseFloat(answerEls[i].style.top) || 0;
          var leftVal = parseFloat(answerEls[i].style.left) || 0;
          txt = "Блок (top:" + topVal + ", left:" + leftVal + ")";
        }
        answersText.push(txt);
        sigParts.push(withImgSrc(txt, imgSrcOf(answerEls[i].querySelector("img"))));
      }
      for (var k = 0; k < typeInputs.length; k++) {
        var inpEl = typeInputs[k];
        var iTop = parseFloat(inpEl.style.top) || 0;
        var iLeft = parseFloat(inpEl.style.left) || 0;
        var iLabel = isLiveworksheets
          ? "Поле #" + (k + 1) + " (top:" + iTop + ", left:" + iLeft + ")"
          : "Поле #" + (k + 1);
        inputsText.push(iLabel);
        sigParts.push("INP:" + k + ":" + iTop + ":" + iLeft);
      }
      for (var r = 0; r < rightEls.length; r++) {
        var rTxt = readItemText(rightEls[r]);
        rightAnswersText.push(rTxt);
        sigParts.push("R:" + withImgSrc(rTxt, imgSrcOf(rightEls[r].querySelector("img"))));
      }
      var qSig = withImgSrc(qText, qImgSrc);
      var sig = getQuestionSig(qSig, sigParts);

      return {
        scope: scope,
        qText: qText,
        answerEls: answerEls,
        rightEls: rightEls,
        isMatching: isMatching,
        typeInputs: typeInputs,
        isText: isText,
        answersText: answersText,
        inputsText: inputsText,
        rightAnswersText: rightAnswersText,
        sig: sig,
      };
    };

    var resolveCurrent = function (q, sig) {
      var cq = q && q.isConnected ? q : doc.querySelector(config.question);
      if (!cq) {
        return null;
      }
      var cst = readState(cq);
      return { q: cq, scope: cst.scope, st: cst };
    };

    var clearFillTimers = function (scope) {
      var timers = scope.__bmFillTimers || [];
      for (var t = 0; t < timers.length; t++) {
        clearTimeout(timers[t]);
      }
      scope.__bmFillTimers = [];
      return scope.__bmFillTimers;
    };

    var normalizeEditableText = function (s) {
      return String(s == null ? "" : s)
        .replace(/\u00a0/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    };

    var fillInputs = function (scope, inputs, vals) {
      var timers = clearFillTimers(scope);
      var isClearing = !vals || !vals.length;
      var mapByIndex = {};
      if (Array.isArray(vals)) {
        for (var v = 0; v < vals.length; v++) {
          var entry = vals[v];
          if (entry && typeof entry === "object" && typeof entry.index === "number") {
            mapByIndex[entry.index] = entry.value == null ? "" : String(entry.value);
          }
        }
      }
      var pendingIdx = 0;
      Array.prototype.forEach.call(inputs, function (inp, idx) {
        var ansVal = isClearing
          ? ""
          : Object.prototype.hasOwnProperty.call(mapByIndex, idx)
            ? mapByIndex[idx]
            : vals && typeof vals[idx] === "string"
              ? vals[idx]
              : "";
        var currentVal = readEditableValue(inp);
        if (normalizeEditableText(currentVal) === normalizeEditableText(ansVal)) {
          return;
        }
        if (isClearing || !ansVal) {
          setEditableOrInputValue(inp, "");
          return;
        }
        var delay = pendingIdx * FILL_STEP_MS;
        pendingIdx++;
        var id = setTimeout(function () {
          if (normalizeEditableText(readEditableValue(inp)) === normalizeEditableText(ansVal)) {
            return;
          }
          setEditableOrInputValue(inp, ansVal);
        }, delay);
        timers.push(id);
      });
    };

    var removeLoaders = function (scope) {
      Array.prototype.forEach.call(scope.querySelectorAll("." + LOADER_CLASS), function (el) {
        el.remove();
      });
    };

    var hideAllForScope = function (scope, typeInputsToClear) {
      clearMarks(scope);
      clearAigtPairs(scope);
      delete scope.dataset.bmMarkSig;
      if (typeInputsToClear && typeInputsToClear.length) {
        fillInputs(scope, typeInputsToClear, []);
      } else {
        clearFillTimers(scope);
      }
      removeLoaders(scope);
      removeToast();
    };

    var applyPairsToDom = function (leftEls, rightEls, pairs) {
      var applied = 0;
      for (var i = 0; i < pairs.length; i++) {
        var pair = pairs[i];
        if (!Array.isArray(pair) || pair.length < 2) {
          continue;
        }
        var lIdx = parseInt(pair[0], 10);
        var rIdx = parseInt(pair[1], 10);
        if (!isNaN(lIdx) && !isNaN(rIdx) && leftEls[lIdx] && rightEls[rIdx]) {
          markAigtPair(leftEls[lIdx], rightEls[rIdx], applied);
          applied++;
        }
      }
      return applied > 0;
    };

    var showChoice = function (st, entry) {
      clearMarks(st.scope);
      clearAigtPairs(st.scope);
      if (st.isMatching && entry.pairs) {
        applyPairsToDom(st.answerEls, st.rightEls, entry.pairs);
      } else {
        applyIndexes(st.answerEls, entry.idx);
      }
      if (entry.inputs && entry.inputs.length && st.typeInputs && st.typeInputs.length) {
        fillInputs(st.scope, st.typeInputs, entry.inputs);
      }
      st.scope.dataset.bmMarkSig = st.sig;
      entry.shown = true;
    };

    var showText = function (st, entry) {
      fillInputs(st.scope, st.typeInputs, entry.answers);
      entry.shown = true;
    };

    var runRequest = function (q, st, toastText, ask, onResult) {
      var sig = st.sig;
      pendingReqs[sig] = true;
      var done = false;
      var timer = null;
      var loaderEl = null;
      var finish = function () {
        done = true;
        clearTimeout(timer);
        delete pendingReqs[sig];
        if (loaderEl && loaderEl.parentNode) {
          loaderEl.remove();
        }
      };

      timer = setTimeout(function () {
        if (done) {
          return;
        }
        finish();
        if (resolveCurrent(q, sig)) {
          showToast(MSG.timeout, null, "error");
        }
      }, REQUEST_TIMEOUT_MS);

      loaderEl = showLoader(st.scope, q);
      showToast(toastText);

      collectQuestionMedia(q, st.answerEls).then(function (mediaItems) {
        if (done) {
          return;
        }
        ask(
          mediaItems,
          function (result) {
            if (done) {
              return;
            }
            finish();
            onResult(result, resolveCurrent(q, sig));
          },
          function (errMsg, reason) {
            if (done) {
              return;
            }
            finish();
            if (resolveCurrent(q, sig)) {
              showToast(
                MSG.apiError + " (" + reason + ")\n" + MSG.tapDetails,
                function () {
                  showErrorModal(errMsg);
                },
                "error"
              );
            }
          }
        );
      });
    };

    var runTextSearch = function (q, st, toastText) {
      runRequest(
        q,
        st,
        toastText,
        function (mediaItems, onSuccess, onError) {
          var isDetailedEssay =
            !!(st.scope && st.scope.querySelector && st.scope.querySelector(".essay-editor")) ||
            /розгорнута відповідь/.test((st.scope && st.scope.textContent) || "");
          askTextAnswer(
            currentNoteText().trim(),
            st.qText,
            st.typeInputs.length,
            mediaItems,
            onSuccess,
            onError,
            isDetailedEssay
          );
        },
        function (ansList, cur) {
          var hasAny = ansList.some(function (x) {
            return !!x;
          });
          if (!hasAny) {
            if (cur) {
              showToast(MSG.notRecognized);
            }
            return;
          }
          var entry = { type: "text", answers: ansList, shown: false };
          answerCache[st.sig] = entry;
          if (!cur) {
            return;
          }
          showText(cur.st, entry);
        }
      );
    };

    var detectMultiChoice = function (scope) {
      if (!scope) {
        return false;
      }
      if (config.multiSelector && scope.querySelector(config.multiSelector)) {
        return true;
      }
      if (scope.querySelector(".tb-multi-hint") && !scope.querySelector(".tb-type-answer")) {
        return true;
      }
      var txt = (scope.textContent || "").toLowerCase();
      return /кілька відповідей|декілька відповідей|несколько ответов|multiple choice/.test(txt);
    };

    var runGeminiSearch = function (q, st, toastText) {
      var isMulti = detectMultiChoice(st.scope);
      // if (config.multiSelector && st.answerEls && st.answerEls.length) {
      //   isMulti = st.answerEls.some(function (el) {
      //     return (
      //       (el.matches && el.matches(config.multiSelector)) ||
      //       !!(el.querySelector && el.querySelector(config.multiSelector))
      //     );
      //   });
      // }
      // multi, potom

      runRequest(
        q,
        st,
        toastText,
        function (mediaItems, onSuccess, onError) {
          askGemini(
            currentNoteText().trim(),
            st.qText,
            st.answersText,
            isMulti,
            mediaItems,
            onSuccess,
            onError,
            st.isMatching ? st.rightAnswersText : null,
            st.inputsText
          );
        },
        function (resultList, cur) {
          if (st.isMatching) {
            var rawList = Array.isArray(resultList)
              ? resultList
              : resultList && Array.isArray(resultList.pairs)
                ? resultList.pairs
                : [];
            var validPairs = [];
            var usedLeft = {};
            for (var pi = 0; pi < rawList.length; pi++) {
              var p = rawList[pi];
              if (!Array.isArray(p) || p.length < 2) {
                continue;
              }
              var li = parseInt(p[0], 10);
              var ri = parseInt(p[1], 10);
              if (
                !isNaN(li) &&
                !isNaN(ri) &&
                li >= 0 &&
                li < st.answerEls.length &&
                ri >= 0 &&
                ri < st.rightEls.length &&
                !usedLeft[li]
              ) {
                usedLeft[li] = true;
                validPairs.push([li, ri]);
              }
            }
            if (!validPairs.length) {
              if (cur) {
                clearAigtPairs(cur.scope);
                showToast(MSG.notRecognized);
              }
              return;
            }
            var pairEntry = { type: "choice", pairs: validPairs, shown: false };
            answerCache[st.sig] = pairEntry;
            if (!cur) {
              return;
            }
            showChoice(cur.st, pairEntry);
            return;
          }

          var rawIndexes =
            resultList && !Array.isArray(resultList) && Array.isArray(resultList.indexes)
              ? resultList.indexes
              : Array.isArray(resultList)
                ? resultList
                : [];
          var rawInputs =
            resultList && !Array.isArray(resultList) && Array.isArray(resultList.inputs)
              ? resultList.inputs
              : [];

          var normalizedIndexes = [];
          if (Array.isArray(rawIndexes)) {
            var seenIdx = {};
            var chosenRowTops = [];
            var isLwRow =
              config.domains && config.domains.indexOf("liveworksheets.com") !== -1;
            for (var rIdx = 0; rIdx < rawIndexes.length; rIdx++) {
              var cand = parseInt(rawIndexes[rIdx], 10);
              if (isNaN(cand) || cand < 0 || cand >= st.answerEls.length || seenIdx[cand]) {
                continue;
              }
              if (isLwRow && !isMulti) {
                var candTop = parseFloat(st.answerEls[cand].style.top) || 0;
                var sameRow = chosenRowTops.some(function (t) {
                  return Math.abs(t - candTop) <= 12;
                });
                if (sameRow) {
                  continue;
                }
                chosenRowTops.push(candTop);
              }
              seenIdx[cand] = true;
              normalizedIndexes.push(cand);
            }
          }
          rawIndexes = normalizedIndexes;
          var hasChoice = hasValidIndexes(st.answerEls.length, rawIndexes);

          var validInputs = [];
          if (st.typeInputs && st.typeInputs.length && rawInputs.length) {
            for (var ii = 0; ii < rawInputs.length; ii++) {
              var item = rawInputs[ii];
              var idx =
                item && typeof item === "object" ? parseInt(item.index, 10) : ii;
              var val =
                item && typeof item === "object"
                  ? item.value == null
                    ? ""
                    : String(item.value).trim()
                  : item == null
                    ? ""
                    : String(item).trim();
              if (!isNaN(idx) && idx >= 0 && idx < st.typeInputs.length && val !== "") {
                validInputs.push({ index: idx, value: val });
              }
            }
          }
          var hasInputs = validInputs.length > 0;

          if (!hasChoice && !hasInputs) {
            if (cur) {
              clearMarks(cur.scope);
              showToast(MSG.notRecognized);
            }
            return;
          }

          var entry = {
            type: hasChoice ? "choice" : "text",
            idx: hasChoice ? rawIndexes : [],
            inputs: validInputs,
            shown: false,
          };
          answerCache[st.sig] = entry;
          if (!cur) {
            return;
          }
          var isLwBg =
            typeof location !== "undefined" && /liveworksheets\.com/i.test(location.hostname || "");
          if (isLwBg && (hasChoice || hasInputs)) {
            runBackgroundVerifyAll(
              cur.q,
              cur.st,
              hasChoice ? entry : null,
              hasInputs ? validInputs : null
            );
          } else {
            if (hasChoice) {
              showChoice(cur.st, entry);
            }
            if (hasInputs) {
              if (typeof showText === "function") {
                showText(cur.st, { type: "text", answers: validInputs, shown: false });
              } else {
                fillInputs(cur.scope, cur.st.typeInputs, validInputs);
              }
            }
          }
        }
      );
    };

    var applyText = function (q, st) {
      var entry = answerCache[st.sig];
      if (entry && entry.type === "text") {
        if (entry.shown) {
          hideAllForScope(st.scope, st.typeInputs);
          entry.shown = false;
        } else {
          showText(st, entry);
        }
        return;
      }
      var hasFilled = Array.prototype.some.call(st.typeInputs, function (inp) {
        var v = readEditableValue(inp);
        return v && v.trim() !== "";
      });
      if (hasFilled) {
        hideAllForScope(st.scope, st.typeInputs);
        return;
      }
      runTextSearch(q, st, MSG.thinking);
    };

    var runBackgroundVerifyAll = function (q, st, choiceEntry, inputAnswers) {
      var isLw =
        typeof location !== "undefined" && /liveworksheets\.com/i.test(location.hostname || "");
      var hasChoiceList = choiceEntry && Array.isArray(choiceEntry.idx) && choiceEntry.idx.length > 0;
      var hasInputList = Array.isArray(inputAnswers) && inputAnswers.length > 0;

      var finishAndShow = function (finalIdx, finalInputs) {
        if (hasChoiceList && Array.isArray(finalIdx) && finalIdx.length) {
          choiceEntry.idx = finalIdx;
          showChoice(st, choiceEntry);
        } else if (hasChoiceList) {
          showChoice(st, choiceEntry);
        }
        if (hasInputList && Array.isArray(finalInputs) && finalInputs.length) {
          if (typeof showText === "function") {
            showText(st, { type: "text", answers: finalInputs, shown: false });
          } else {
            fillInputs(st.scope, st.typeInputs, finalInputs);
          }
        }
      };

      if (!isLw || (!hasChoiceList && !hasInputList)) {
        finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
        return;
      }

      var frame = doc.createElement("iframe");
      frame.style.cssText =
        "position:fixed;left:-99999px;top:0;width:1280px;height:900px;opacity:0;pointer-events:none;";
      frame.setAttribute("aria-hidden", "true");
      var cleaned = false;
      var cleanup = function () {
        if (cleaned) {
          return;
        }
        cleaned = true;
        if (frame && frame.parentNode) {
          frame.parentNode.removeChild(frame);
        }
      };
      var guardTimer = setTimeout(function () {
        cleanup();
        finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
      }, 18000);

      var clickByText = function (fDoc, regexList) {
        var nodes = Array.prototype.slice.call(
          fDoc.querySelectorAll("button, a, input[type='button'], input[type='submit'], div, span")
        );
        for (var r = 0; r < regexList.length; r++) {
          var rx = regexList[r];
          var found = nodes.find(function (el) {
            var txt = (el.textContent || el.value || "").replace(/\s+/g, " ").trim().toLowerCase();
            return txt && txt.length < 60 && rx.test(txt);
          });
          if (found) {
            found.click();
            return true;
          }
        }
        return false;
      };

      frame.onload = function () {
        setTimeout(function () {
          try {
            var fDoc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
            if (!fDoc) {
              throw new Error("no frame doc");
            }
            var fSelects = fDoc.querySelectorAll(".worksheet-select-div");
            var fFields = fDoc.querySelectorAll(".worksheet-textfield");
            if (!fSelects.length && !fFields.length) {
              throw new Error("no interactive elements in frame");
            }

            if (hasChoiceList && fSelects.length) {
              choiceEntry.idx.forEach(function (idx) {
                var el = fSelects[idx];
                if (el) {
                  el.click();
                }
              });
            }

            if (hasInputList && fFields.length) {
              inputAnswers.forEach(function (item) {
                var el = fFields[item.index];
                if (!el) {
                  return;
                }
                el.focus();
                el.textContent = item.value;
                el.dispatchEvent(new Event("input", { bubbles: true }));
                el.dispatchEvent(new Event("change", { bubbles: true }));
                el.blur();
              });
            }

            setTimeout(function () {
              try {
                var finishBtns = Array.prototype.slice.call(
                  fDoc.querySelectorAll(".worksheet-finish-button, #worksheet-buttons button")
                );
                var targetFinish =
                  finishBtns.find(function (b) {
                    var r = b.getBoundingClientRect();
                    return r.width > 0 && r.height > 0;
                  }) || finishBtns[0];
                var clickedFinish = false;
                if (targetFinish) {
                  targetFinish.click();
                  clickedFinish = true;
                } else {
                  clickedFinish = clickByText(fDoc, [/^finish\b/i, /finish/i]);
                }
                setTimeout(function () {
                  try {
                    var clickedCheck = clickByText(fDoc, [
                      /check my answers/i,
                      /check answers/i,
                      /check answer/i,
                      /check/i,
                    ]);
                    setTimeout(function () {
                      try {
                        var finalIdx = choiceEntry ? choiceEntry.idx.slice() : [];
                        if (hasChoiceList && fSelects.length) {
                          var rows = Array.prototype.slice.call(fSelects).map(function (el, i) {
                            var r = el.getBoundingClientRect();
                            var cls = el.className || "";
                            var isWrong = /!?\bbg-(?:red|rose)-\d+|wrong|incorrect|error/i.test(cls);
                            var isCorrect = /!?\bbg-(?:green|emerald|teal|lime)-\d+|correct|right|success/i.test(cls);
                            return {
                              index: i,
                              top: parseFloat(el.style.top) || r.top || 0,
                              isWrong: isWrong,
                              isCorrect: isCorrect,
                            };
                          });

                          var pickedSet = {};
                          choiceEntry.idx.forEach(function (i) {
                            pickedSet[i] = true;
                          });

                          var nextIdx = [];
                          var usedRowKeys = {};
                          rows.forEach(function (item) {
                            var rowKey = Math.round(item.top / 12);
                            if (pickedSet[item.index] && !item.isWrong) {
                              nextIdx.push(item.index);
                              usedRowKeys[rowKey] = true;
                            }
                          });

                          rows.forEach(function (item) {
                            var rowKey = Math.round(item.top / 12);
                            if (pickedSet[item.index] && item.isWrong && !usedRowKeys[rowKey]) {
                              var alt = rows.find(function (cand) {
                                return (
                                  cand.index !== item.index &&
                                  Math.round(cand.top / 12) === rowKey &&
                                  !cand.isWrong
                                );
                              });
                              if (alt && nextIdx.indexOf(alt.index) === -1) {
                                nextIdx.push(alt.index);
                                usedRowKeys[rowKey] = true;
                              }
                            }
                          });

                          if (nextIdx.length) {
                            finalIdx = nextIdx;
                          }
                        }

                        var wrongInputIndexes = [];
                        if (hasInputList && fFields.length) {
                          inputAnswers.forEach(function (item) {
                            var el = fFields[item.index];
                            if (!el) {
                              return;
                            }
                            var cls = el.className || "";
                            if (/!?\bbg-(?:red|rose)-\d+|wrong|incorrect|error/i.test(cls)) {
                              wrongInputIndexes.push(item.index);
                            }
                          });
                        }

                        clearTimeout(guardTimer);
                        cleanup();

                        if (wrongInputIndexes.length && typeof askGemini === "function") {
                          var hintNote =
                            currentNoteText().trim() +
                            (currentNoteText().trim() ? " | " : "") +
                            "Поля с индексами [" +
                            wrongInputIndexes.join(", ") +
                            "] были отмечены как неверные — дай для них исправленные точные формы.";
                          askGemini(
                            hintNote,
                            st.qText,
                            st.answersText,
                            detectMultiChoice(st.scope),
                            [],
                            function (retryRes) {
                              var retryMap = {};
                              if (retryRes && Array.isArray(retryRes.inputs)) {
                                retryRes.inputs.forEach(function (ri) {
                                  if (ri && typeof ri.index === "number" && ri.value != null) {
                                    retryMap[ri.index] = String(ri.value).trim();
                                  }
                                });
                              }
                              var mergedInputs = inputAnswers.map(function (orig) {
                                if (
                                  wrongInputIndexes.indexOf(orig.index) !== -1 &&
                                  Object.prototype.hasOwnProperty.call(retryMap, orig.index) &&
                                  retryMap[orig.index] !== ""
                                ) {
                                  return { index: orig.index, value: retryMap[orig.index] };
                                }
                                return orig;
                              });
                              finishAndShow(finalIdx, mergedInputs);
                            },
                            function () {
                              finishAndShow(finalIdx, inputAnswers);
                            },
                            st.isMatching ? st.rightAnswersText : null,
                            st.inputsText
                          );
                        } else {
                          finishAndShow(finalIdx, inputAnswers);
                        }
                      } catch (e4) {
                        clearTimeout(guardTimer);
                        cleanup();
                        finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
                      }
                    }, 1200);
                  } catch (e3) {
                    clearTimeout(guardTimer);
                    cleanup();
                    finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
                  }
                }, 900);
              } catch (e2) {
                clearTimeout(guardTimer);
                cleanup();
                finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
              }
            }, 800);
          } catch (e1) {
            clearTimeout(guardTimer);
            cleanup();
            finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
          }
        }, 1500);
      };

      frame.onerror = function () {
        clearTimeout(guardTimer);
        cleanup();
        finishAndShow(choiceEntry && choiceEntry.idx, inputAnswers);
      };

      frame.src = location.href;
      doc.body.appendChild(frame);
    };

    var applyChoice = function (q, st) {
      var scope = st.scope;
      var entry = answerCache[st.sig];
      if (entry && entry.type === "choice") {
        if (entry.shown) {
          hideAllForScope(scope, st.typeInputs);
          entry.shown = false;
        } else {
          showChoice(st, entry);
          if (typeof showToast === "function" && MSG && MSG.alreadyThought) {
            showToast(MSG.alreadyThought, function () {
              var cur = resolveCurrent(q, st.sig);
              if (!cur) {
                return;
              }
              hideAllForScope(cur.scope, cur.st.typeInputs);
              delete answerCache[cur.st.sig];
              runGeminiSearch(cur.q, cur.st, MSG.thinkingAgain);
            });
          }
        }
        return;
      }
      clearMarks(scope);
      clearAigtPairs(scope);
      runGeminiSearch(q, st, MSG.thinking);
    };

    var apply = function (q) {
      var now = Date.now();
      if (now - lastToggle < 400) {
        return;
      }
      lastToggle = now;
      clearSelection();

      if (!GEMINI_API_KEY) {
        showToast(MSG.noApiKey);
        return;
      }

      var st = readState(q);
      if (!st.isText && !st.answerEls.length) {
        showToast(MSG.noAnswers);
        return;
      }

      if (pendingReqs[st.sig]) {
        showToast(MSG.requestRunning);
        return;
      }

      if (st.isText) {
        applyText(q, st);
      } else {
        applyChoice(q, st);
      }
    };

    var oldStyle = doc.getElementById(STYLE_ID);
    if (oldStyle) {
      oldStyle.remove();
    }
    var style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "@-webkit-keyframes bm-spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg);}100%{-webkit-transform:rotate(360deg);transform:rotate(360deg);}}" +
      "@keyframes bm-spin{0%{-webkit-transform:rotate(0deg);transform:rotate(0deg);}100%{-webkit-transform:rotate(360deg);transform:rotate(360deg);}}" +
      config.question +
      "{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;}" +
      "." +
      ANSWER_CLASS +
      (config.accentFromCard
        ? "{transform:translateY(-2px);--bm-dark:var(--bm-ans);}" +
          "@supports (color:color-mix(in srgb,red,blue)){." +
          ANSWER_CLASS +
          "{--bm-dark:color-mix(in srgb,var(--bm-ans) 62%,#000);}}" +
          "@supports (color:oklch(from red l c h)){." +
          ANSWER_CLASS +
          "{--bm-dark:oklch(from var(--bm-ans) clamp(0.42,calc(l * 0.62),0.58) max(calc(c * 1.8),0.1) h);}}" +
          "." +
          ANSWER_CLASS +
          ".bm-card-block,." +
          ANSWER_CLASS +
          ".bm-card-label label{border-color:var(--bm-dark) !important;box-shadow:inset 0 0 0 var(--bm-ring,2px) var(--bm-dark),0 4px 0 var(--bm-dark) !important;}"
        : "{transform:translateY(-2px);box-shadow:0 7px 0 var(--p-d, var(--line-2)) !important;border-color:var(--c, var(--sky)) !important;}");
    (doc.head || doc.documentElement).appendChild(style);

    var lastTouchTime = 0;

    doc.documentElement.style.overscrollBehaviorY = "contain";
    if (doc.body) {
      doc.body.style.overscrollBehaviorY = "contain";
    }
    var pullStartY = 0;
    var pullTriggered = false;
    trackListener(doc, 
      "touchstart",
      function (e) {
        var scroller = doc.scrollingElement || doc.documentElement;
        if (scroller && scroller.scrollTop <= 0 && e.touches && e.touches.length === 1) {
          pullStartY = e.touches[0].clientY;
          pullTriggered = false;
        } else {
          pullStartY = 0;
        }
      },
      { passive: true, capture: true }
    );

    trackListener(doc, 
      "touchmove",
      function (e) {
        if (!pullStartY || pullTriggered || !e.touches || !e.touches.length) {
          return;
        }
        if (e.touches[0].clientY - pullStartY > 95) {
          pullTriggered = true;
          pullStartY = 0;
          handleReloadAttempt();
        }
      },
      { passive: true, capture: true }
    );

    trackListener(doc, "keydown", handlePcReloadKey, true);

    trackListener(doc, 
      "dblclick",
      function (e) {
        if (Date.now() - lastTouchTime < 600) {
          return;
        }
        var q = findQuestion(e);
        if (!q) {
          return;
        }
        e.preventDefault();
        apply(q);
      },
      true
    );

    trackListener(doc, 
      "touchend",
      function (e) {
        lastTouchTime = Date.now();
        var q = findQuestion(e);
        if (!q) {
          return;
        }
        if (lastTapEl === q && lastTouchTime - lastTap < DOUBLE_TAP_MS) {
          e.preventDefault();
          lastTap = 0;
          lastTapEl = null;
          apply(q);
          return;
        }
        lastTap = lastTouchTime;
        lastTapEl = q;
      },
      { passive: false, capture: true }
    );
  };

  // ===== NAVIGATION SHELL =====
  function installNavigationShell(onDocumentReady, onFrameBlocked, onEarlyWindow) {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return null;
    }
    if (window.top !== window.self || !document.body) {
      return null;
    }

    var FRAME_NAME = "__bm_shell__";
    var KEY = "__bmNavShell";
    var BLANK_RE = /^(_blank|_new)$/i;

    var prev = null;
    try {
      prev = window[KEY] || null;
    } catch (err) {
      prev = null;
    }
    if (prev && typeof prev.setCallbacks === "function") {
      prev.setCallbacks(onDocumentReady, onFrameBlocked, onEarlyWindow);
      return prev;
    }

    var cbReady = onDocumentReady;
    var cbBlocked = onFrameBlocked;
    var cbEarly = onEarlyWindow;
    var earlyTimer = null;
    var formIds = (config && config.shellForms) || ["participate-form-code"];
    var armed = false;
    var visible = false;
    var savedOverflow = null;
    var savedTargets = [];
    var lastUrl = "";
    var restoreHooks = null;
    var shell = {};

    var sameOrigin = function (href) {
      try {
        return new URL(String(href), location.href).origin === location.origin;
      } catch (err) {
        return false;
      }
    };

    var hookFrameDoc = function (doc, win) {
      if (!config || !config.classtimeShellJoin || !doc || !win || doc.__bmShellHook) {
        return;
      }
      try {
        doc.__bmShellHook = true;
        doc.addEventListener(
          "click",
          function (e) {
            var a = closestLink(e && e.target);
            if (a && BLANK_RE.test(a.getAttribute("target") || "") && sameOrigin(a.href)) {
              a.setAttribute("target", "_self");
            }
          },
          true
        );
        var openFn = win.open;
        win.open = function (url) {
          if (url && sameOrigin(url)) {
            win.location.href = String(url);
            return win;
          }
          return openFn.apply(win, arguments);
        };
      } catch (err) {
        return;
      }
    };

    var callReady = function (doc, win) {
      hookFrameDoc(doc, win);
      try {
        if (typeof cbReady === "function" && doc && win) {
          cbReady(doc, win);
        }
      } catch (err) {
        return;
      }
    };

    var frame = document.getElementById(FRAME_ID);
    if (!frame) {
      frame = document.createElement("iframe");
      frame.id = FRAME_ID;
      frame.name = FRAME_NAME;
      frame.setAttribute("allow", "fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.style.cssText =
        "position:fixed;inset:0;top:0;left:0;width:100vw;height:100vh;height:100dvh;border:0;z-index:2147483640;background:#fff;display:none;";
      document.body.appendChild(frame);
    }

    var inspectFrame = function () {
      var win;
      var doc;
      var href;
      if (!frame || !frame.isConnected) {
        return { ok: false, reason: "detached" };
      }
      try {
        win = frame.contentWindow;
        doc = frame.contentDocument;
        href = win && win.location ? String(win.location.href) : "";
        if (!doc || !doc.documentElement) {
          return { ok: false, reason: "inaccessible" };
        }
      } catch (err) {
        return { ok: false, reason: "inaccessible" };
      }
      if (!href || href === "about:blank") {
        return { ok: false, blank: true, reason: "blank", win: win, doc: doc };
      }
      return { ok: true, win: win, doc: doc, href: href };
    };

    var isEmptyBody = function (doc) {
      if (!doc || !doc.body) {
        return true;
      }
      if (
        doc.querySelector(
          "script, #tb-app, .tb-stagebox, form, [data-testid='student-auth-paper'], main, [role='main']"
        )
      ) {
        return false;
      }
      return (
        !doc.body.children.length &&
        !String(doc.body.textContent || "").replace(/\s+/g, "")
      );
    };

    var showFrame = function () {
      if (visible || !frame || !frame.isConnected) {
        return;
      }
      visible = true;
      if (!savedOverflow && document.documentElement && document.body) {
        savedOverflow = [
          document.documentElement.style.overflow || "",
          document.body.style.overflow || "",
        ];
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
      }
      frame.style.display = "block";
    };

    var hideFrame = function () {
      if (!visible) {
        return;
      }
      visible = false;
      if (savedOverflow && document.documentElement && document.body) {
        document.documentElement.style.overflow = savedOverflow[0];
        document.body.style.overflow = savedOverflow[1];
      }
      savedOverflow = null;
      if (frame && frame.style) {
        frame.style.display = "none";
      }
    };

    var navigateFrame = function (url, baseDoc) {
      var a;
      var raw = url === undefined || url === null ? "" : String(url);
      armed = true;
      showFrame();
      if (raw.replace(/\s+/g, "") !== "" && raw !== "about:blank" && frame) {
        a = (baseDoc || document).createElement("a");
        a.href = raw;
        frame.src = a.href;
      }
      return frame ? frame.contentWindow : null;
    };

    var closestLink = function (node) {
      while (node && node.nodeType === 1) {
        if (node.nodeName === "A" || node.nodeName === "AREA") {
          return node;
        }
        node = node.parentNode;
      }
      return null;
    };

    var routeToFrame = function (el) {
      if (!el || !el.getAttribute || !el.setAttribute) {
        return;
      }
      if (el.getAttribute("target") === FRAME_NAME) {
        return;
      }
      savedTargets.push({
        el: el,
        had: el.hasAttribute("target"),
        value: el.getAttribute("target"),
      });
      el.setAttribute("target", FRAME_NAME);
    };

    var deferShow = function (e) {
      setTimeout(function () {
        if (e && !e.defaultPrevented) {
          armed = true;
          showFrame();
        }
      }, 0);
    };

    var onParentSubmit = function (e) {
      var f = e && e.target;
      if (!f || f.nodeName !== "FORM") {
        return;
      }
      var isCtForm = !!(
        config &&
        config.classtimeShellJoin &&
        f.closest &&
        f.closest('[data-testid="student-auth-paper"]')
      );
      if (config && config.classtimeShellJoin) {
        if (!isCtForm) {
          return;
        }
        armed = true;
      } else if (f.id && formIds.indexOf(f.id) === -1) {
        return;
      }
      reloadArmedUntil = Date.now() + 5000;
      routeToFrame(f);
      deferShow(e);
    };

    var isClasstimeJoinTrigger = function (target) {
      if (!config || !config.classtimeShellJoin || !target || !target.closest) {
        return false;
      }
      if (target.closest("#" + FRAME_ID)) {
        return false;
      }
      var authPaper = target.closest('[data-testid="student-auth-paper"]');
      if (!authPaper) {
        return false;
      }
      var btn = target.closest("button");
      if (!btn || btn.disabled) {
        return false;
      }
      var testId = btn.getAttribute("data-testid") || "";
      if (
        testId.indexOf("sso-action") !== -1 ||
        testId === "student-join-button"
      ) {
        return true;
      }
      var txt = String(btn.textContent || "").trim().toLowerCase();
      return (
        txt.indexOf("приєднати") !== -1 ||
        txt.indexOf("присоедини") !== -1 ||
        txt.indexOf("google") !== -1 ||
        txt.indexOf("microsoft") !== -1 ||
        txt.indexOf("email") !== -1
      );
    };

    var onParentClick = function (e) {
      if (isClasstimeJoinTrigger(e && e.target)) {
        armed = true;
        return;
      }
      var a = closestLink(e && e.target);
      if (!a || !BLANK_RE.test(a.getAttribute("target") || "")) {
        return;
      }
      routeToFrame(a);
      deferShow(e);
    };

    var teardown = function () {
      var i;
      var rec;
      hideFrame();
      for (i = savedTargets.length - 1; i >= 0; i--) {
        rec = savedTargets[i];
        if (!rec || !rec.el) {
          continue;
        }
        if (rec.had) {
          rec.el.setAttribute("target", rec.value);
        } else {
          rec.el.removeAttribute("target");
        }
      }
      savedTargets = [];
      document.removeEventListener("submit", onParentSubmit, true);
      document.removeEventListener("click", onParentClick, true);
      if (restoreHooks) {
        restoreHooks();
        restoreHooks = null;
      }
      if (earlyTimer) {
        clearInterval(earlyTimer);
        earlyTimer = null;
      }
      if (frame) {
        frame.onload = null;
        if (frame.parentNode) {
          frame.parentNode.removeChild(frame);
        }
      }
      try {
        delete window[KEY];
      } catch (err) {
        try {
          window[KEY] = null;
        } catch (e2) {}
      }
    };

    var block = function (reason) {
      teardown();
      try {
        if (typeof cbBlocked === "function") {
          cbBlocked(reason);
        }
      } catch (err) {
        return;
      }
    };

    frame.onload = function () {
      var isCt = !!isClasstimeSite();
      var info = inspectFrame();
      if (info.blank && !armed) {
        return;
      }
      if (!info.ok) {
        if (isCt) {
          return;
        }
        block(info.reason);
        return;
      }
      if (!isCt && isEmptyBody(info.doc)) {
        block("empty");
        return;
      }
      armed = true;
      lastUrl = info.href;
      showFrame();
      callReady(info.doc, info.win);
    };

    document.addEventListener("submit", onParentSubmit, true);
    document.addEventListener("click", onParentClick, true);
    if (config && config.classtimeShellJoin) {
      var joinHref = location.href;
      var hist = window.history;
      var origPush = hist.pushState;
      var origReplace = hist.replaceState;
      var origOpen = window.open;
      var routeHistory = function (origFn, args) {
        var url = args && args[2];
        if (armed && url && frame) {
          try {
            var resolved = new URL(String(url), location.href).href;
            if (resolved !== joinHref && sameOrigin(resolved)) {
              var info = inspectFrame();
              if (!info.ok || info.href !== resolved) {
                frame.src = resolved;
              }
              showFrame();
              origReplace.call(hist, args[0], args[1], joinHref);
              return;
            }
          } catch (err) {}
        }
        return origFn.apply(hist, args);
      };
      var wrapPush = function () {
        return routeHistory(origPush, arguments);
      };
      var wrapReplace = function () {
        return routeHistory(origReplace, arguments);
      };
      var wrapOpen = function (url) {
        if (armed && url && sameOrigin(url)) {
          return navigateFrame(url, document);
        }
        return origOpen.apply(window, arguments);
      };
      hist.pushState = wrapPush;
      hist.replaceState = wrapReplace;
      window.open = wrapOpen;
      restoreHooks = function () {
        try {
          if (hist.pushState === wrapPush) {
            delete hist.pushState;
          }
          if (hist.replaceState === wrapReplace) {
            delete hist.replaceState;
          }
          if (window.open === wrapOpen) {
            window.open = origOpen;
          }
        } catch (err) {}
      };
    }

    for (var fi = 0; fi < formIds.length; fi++) {
      var mainForm = document.getElementById(formIds[fi]);
      if (mainForm) {
        routeToFrame(mainForm);
      }
    }

    earlyTimer = setInterval(function () {
      try {
        var w = frame.contentWindow;
        var d = frame.contentDocument;
        if (!w || !d || !w.Element || d.__bmEarlyFn === cbEarly) {
          return;
        }
        d.__bmEarlyFn = cbEarly;
        hookFrameDoc(d, w);
        if (typeof cbEarly === "function") {
          cbEarly(d, w);
        }
      } catch (err) {
        return;
      }
    }, 100);

    shell.frame = frame;
    shell.show = showFrame;
    shell.hide = hideFrame;
    shell.open = function (url) {
      return navigateFrame(url, document);
    };
    shell.isVisible = function () {
      return visible;
    };
    shell.getUrl = function () {
      var info = inspectFrame();
      return info.ok ? info.href : lastUrl;
    };
    shell.destroy = teardown;
    shell.setCallbacks = function (ready, blocked, early) {
      var info;
      cbReady = ready;
      cbBlocked = blocked;
      cbEarly = early;
      if (armed || visible) {
        info = inspectFrame();
        if (info.ok) {
          callReady(info.doc, info.win);
        }
      }
    };

    try {
      window[KEY] = shell;
    } catch (err) {}
    return shell;
  }

  // ===== PAGE LIFECYCLE HANDLERS =====
  var onBeforeUnload = function (e) {
    var text = currentNoteText();
    writeNote("");
    if (
      Date.now() < reloadArmedUntil ||
      ((config && config.classtimeShellJoin) || isClasstimeSite())
    ) {
      return;
    }
    if (text) {
      e.preventDefault();
      e.returnValue = MSG.textCleared;
      return MSG.textCleared;
    }
  };

  var onPageHide = function () {
    writeNote("");
  };

  // ===== INIT =====
  if (typeof window[CLEANUP_KEY] === "function") {
    try {
      window[CLEANUP_KEY]();
    } catch (e) {}
  }

  trackListener(document, "keydown", handlePcReloadKey, true);

  var config = findConfig();

  if (!config) {
    showToast(MSG.siteUnsupported);
    return;
  }

  disableFullscreen(window);

  openPanel();

  if (document.body.dataset.bmBound === "1") {
    return;
  }

  document.body.dataset.bmBound = "1";

  trackListener(
    document,
    "submit",
    function (e) {
      var f = e && e.target;
      var ids = config.quietSubmitForms;
      if (f && f.id && ids && ids.indexOf(f.id) !== -1) {
        reloadArmedUntil = Date.now() + 8000;
      }
    },
    true
  );

  trackListener(window, "beforeunload", onBeforeUnload);

  trackListener(window, "pagehide", onPageHide);

  window[CLEANUP_KEY] = function () {
    for (var i = 0; i < boundTargets.length; i++) {
      var item = boundTargets[i];
      try {
        item.target.removeEventListener(item.type, item.fn, item.opts);
      } catch (e) {}
    }
    boundTargets = [];

    stopReloadCountdown();

    clearAigtPairs(document);
    var frameEl = document.getElementById(FRAME_ID);
    try {
      if (frameEl && frameEl.contentDocument) {
        clearAigtPairs(frameEl.contentDocument);
      }
    } catch (e) {}

    var idsToRemove = [TOAST_ID, STYLE_ID, PANEL_ID, MODAL_ID];
    for (var j = 0; j < idsToRemove.length; j++) {
      var el = document.getElementById(idsToRemove[j]);
      if (el && el.remove) {
        el.remove();
      }
    }

    if (document.body && document.body.dataset) {
      delete document.body.dataset.bmBound;
    }
    resetDocBound(document);
  };

  bindToDocument(document, window);

  if (config.useShell !== false) installNavigationShell(
    function (doc, win) {
      resetDocBound(doc);
      bindToDocument(doc, win);
    },
    function () {
      showToast(MSG.shellBlocked);
    },
    function (doc, win) {
      disableFullscreen(win);
    }
  );

  showToast(MSG.markupActive);

})();
