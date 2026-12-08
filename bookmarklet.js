(function () {
  var SITES_CONFIG = [
    {
      domains: ["naurok.com.ua", "naurok.com", "naurok.ua"],
      container: ".tb-stagebox",
      question: ".tb-question-text",
      answers: ".tb-answer",
      theme: {
        background: "#ffffff",
        accentTop: "#f59e0b",
        badgeText: "ТЕМА ТЕСТА",
        badgeBg: "#232a34",
        badgeColor: "#ffffff",
        inputBg: "#f8fafc",
        inputBorder: "#cbd5e1",
        inputColor: "#1e293b",
        buttonBg: "#f1f5f9",
        buttonColor: "#334155",
      },
    },
  ];

  var GEMINI_API_KEY = "__GEMINI_API_KEY__";
  var GEMINI_MODEL = "gemini-3.5-flash-lite";
  var GEMINI_HOST = "generativelanguage" + ".googleapis.com";
  var GEMINI_URL =
    window.location.protocol +
    String.fromCharCode(47, 47) +
    GEMINI_HOST +
    "/v1beta/models/" +
    GEMINI_MODEL +
    ":generateContent";
  var ANSWER_CLASS = "bm-answer-outline";
  var LOADER_CLASS = "bm-spinner";

  var TOAST_ID = "__bm_toast__";
  var STYLE_ID = "__bm_style__";
  var PANEL_ID = "__bm_note__";
  var MODAL_ID = "__bm_err_modal__";
  var NOTE_KEY = "__bm_note_" + window.location.hostname;
  var TOAST_MS = 2000;
  var DOUBLE_TAP_MS = 300;
  var PANEL_MS = 250;

  var panel = null;
  var noteInput = null;

  var reloadArmedUntil = 0;
  var reloadCountdownTimer = null;

  var safeReloadFrame = function () {
    var f = document.getElementById('__bm_shell_frame__');
    if (f && f.style.display === 'block') {
      try {
        f.contentWindow.location.reload();
        showToast('Тест безопасно обновлён');
        return;
      } catch (e) {}
    }
    window.location.reload();
  };

  var showReloadModal = function () {
    var old = document.getElementById(MODAL_ID);
    if (old) {
      old.remove();
    }
    var theme = config.theme || {};

    var overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;';

    var box = document.createElement('div');
    box.style.cssText =
      'width:100%;max-width:440px;box-sizing:border-box;padding:12px 14px 14px;border-radius:16px;background:' +
      (theme.background || '#ffffff') +
      ';border-top:4px solid ' +
      (theme.accentTop || '#f59e0b') +
      ';box-shadow:0 16px 40px rgba(15,23,42,0.25);display:flex;flex-direction:column;gap:10px;';

    var header = document.createElement('div');
    header.style.cssText =
      'display:flex;justify-content:space-between;align-items:center;gap:8px;';

    var badge = document.createElement('span');
    badge.textContent = 'ОБНОВЛЕНИЕ СТРАНИЦЫ';
    badge.style.cssText =
      'all:unset;border-radius:999px;padding:5px 10px;font:700 11px/1 ' +
      FONT_FAMILY +
      ';background:' +
      (theme.badgeBg || '#232a34') +
      ';color:' +
      (theme.badgeColor || '#ffffff') +
      ';';

    var closeBtn = makeButton(
      '✕',
      'Закрыть',
      theme,
      'width:28px;height:28px;font:600 13px/28px ' + FONT_FAMILY + ';'
    );
    closeBtn.addEventListener('click', function () {
      overlay.remove();
    });

    var body = document.createElement('div');
    body.textContent =
      'Если обновить страницу обычно, скрипт выгрузится и вы можете потерять доступ к тесту.\n\nНажмите «Безопасно обновить», чтобы перезагрузить только тест и оставить скрипт рабочим.';
    body.style.cssText =
      'box-sizing:border-box;width:100%;padding:10px 12px;border-radius:12px;border:1px solid ' +
      (theme.inputBorder || '#cbd5e1') +
      ';background:' +
      (theme.inputBg || '#f8fafc') +
      ';color:' +
      (theme.inputColor || '#1e293b') +
      ';font:14px/1.45 ' +
      FONT_FAMILY +
      ';white-space:pre-wrap;';

    var footer = document.createElement('div');
    footer.style.cssText =
      'display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:8px;';

    var hardBtn = makeButton(
      'Обновить всё',
      'Обычное обновление',
      theme,
      'padding:7px 12px;font:600 13px/1.2 ' + FONT_FAMILY + ';'
    );
    hardBtn.addEventListener('click', function () {
      overlay.remove();
      reloadArmedUntil = Date.now() + 5000;
      window.location.reload();
    });

    var safeBtn = makeButton(
      'Безопасно обновить',
      'Безопасное обновление',
      theme,
      'padding:7px 14px;font:600 13px/1.2 ' +
        FONT_FAMILY +
        ';background:' +
        (theme.badgeBg || '#232a34') +
        ';color:' +
        (theme.badgeColor || '#ffffff') +
        ';'
    );
    safeBtn.addEventListener('click', function () {
      overlay.remove();
      safeReloadFrame();
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    footer.appendChild(hardBtn);
    footer.appendChild(safeBtn);
    box.appendChild(header);
    box.appendChild(body);
    box.appendChild(footer);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  };

  var triggerReloadGuard = function () {
    if (reloadCountdownTimer) {
      clearInterval(reloadCountdownTimer);
      reloadCountdownTimer = null;
    }
    var sec = 3;
    reloadArmedUntil = Date.now() + 3000;
    var makeText = function (s) {
      return 'Если обновить — не зайдёте на тест! Нажмите для безопасного обновления. Вы уверены? (' + s + 'с)';
    };
    showToast(makeText(sec), function () {
      reloadArmedUntil = 0;
      if (reloadCountdownTimer) {
        clearInterval(reloadCountdownTimer);
        reloadCountdownTimer = null;
      }
      showReloadModal();
    });
    reloadCountdownTimer = setInterval(function () {
      sec--;
      var toastEl = document.getElementById(TOAST_ID);
      if (sec <= 0 || !toastEl || Date.now() > reloadArmedUntil) {
        clearInterval(reloadCountdownTimer);
        reloadCountdownTimer = null;
        reloadArmedUntil = 0;
        if (toastEl) {
          toastEl.remove();
        }
        return;
      }
      toastEl.textContent = makeText(sec);
    }, 1000);
  };

  /* === ТОЛЬКО ДЛЯ ПК: перехват F5 и Ctrl+R (можно удалить после тестов) === */
  var handlePcReloadKey = function (e) {
    var isKey =
      e.key === 'F5' ||
      e.keyCode === 116 ||
      ((e.ctrlKey || e.metaKey) && (e.key === 'r' || e.key === 'R' || e.keyCode === 82));
    if (!isKey) {
      return;
    }
    if (Date.now() < reloadArmedUntil) {
      reloadArmedUntil = 0;
      if (reloadCountdownTimer) {
        clearInterval(reloadCountdownTimer);
        reloadCountdownTimer = null;
      }
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    triggerReloadGuard();
  };
  document.addEventListener('keydown', handlePcReloadKey, true);
  /* === КОНЕЦ БЛОКА ДЛЯ ПК === */

  var hideTabSwitch = function (doc, win) {
    if (!doc || !win || doc.__bmTabHidden) {
      return;
    }
    doc.__bmTabHidden = true;
    try {
      Object.defineProperty(doc, 'hidden', { get: function () { return false; }, configurable: true });
      Object.defineProperty(doc, 'visibilityState', { get: function () { return 'visible'; }, configurable: true });
      doc.hasFocus = function () { return true; };
    } catch (e) {}

    var stopLeave = function (e) {
      e.stopImmediatePropagation();
    };
    doc.addEventListener('visibilitychange', stopLeave, true);
    doc.addEventListener('webkitvisibilitychange', stopLeave, true);
    win.addEventListener('blur', stopLeave, true);
    win.addEventListener('pagehide', stopLeave, true);
  };
  window.addEventListener('pagehide', function () {
    writeNote('');
  }, true);
  hideTabSwitch(document, window);

  var keepTabAlive = function (doc, win) {
    if (!doc || !win || doc.__bmAliveBound) {
      return;
    }
    doc.__bmAliveBound = true;

    var blockEvent = function (e) {
      e.stopImmediatePropagation();
    };

    var events = ['visibilitychange', 'webkitvisibilitychange', 'pagehide', 'freeze'];
    for (var i = 0; i < events.length; i++) {
      doc.addEventListener(events[i], blockEvent, true);
      win.addEventListener(events[i], blockEvent, true);
    }
    win.addEventListener('blur', blockEvent, true);
    doc.addEventListener('blur', blockEvent, true);

    if (win.navigator && typeof win.navigator.sendBeacon === 'function') {
      var origBeacon = win.navigator.sendBeacon.bind(win.navigator);
      win.navigator.sendBeacon = function (url, data) {
        var str = String(url || '') + ' ' + String(data || '');
        if (/leave|blur|focus|hidden|away|cheat|exit/i.test(str)) {
          return true;
        }
        return origBeacon(url, data);
      };
    }
  };
  var disableFullscreen = function (win) {
    if (!win || !win.Element || !win.Element.prototype) {
      return;
    }
    var proto = win.Element.prototype;
    var fakeFs = function () {
      return win.Promise ? win.Promise.resolve() : undefined;
    };
    proto.requestFullscreen = fakeFs;
    if (proto.webkitRequestFullscreen) proto.webkitRequestFullscreen = fakeFs;
    if (proto.mozRequestFullScreen) proto.mozRequestFullScreen = fakeFs;
    if (proto.msRequestFullscreen) proto.msRequestFullscreen = fakeFs;
  };
  disableFullscreen(window);
  keepTabAlive(document, window);

  var showToast = function (text, onClick) {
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
    t.style.cssText =
      "position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:90vw;padding:12px 20px;border-radius:999px;background:rgba(0,0,0,0.78);color:#fff;font:600 15px/1.3 -apple-system,BlinkMacSystemFont,Arial,sans-serif;text-align:center;" +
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
    setTimeout(
      function () {
        if (t.parentNode) {
          t.remove();
        }
      },
      onClick ? 4500 : TOAST_MS,
    );
  };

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
    var frameEl = document.getElementById("__bm_shell_frame__");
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

  var FONT_FAMILY = "-apple-system,BlinkMacSystemFont,Arial,sans-serif";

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
    badge.textContent = theme.badgeText || "ТЕМА ТЕСТА";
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
      "Закрыть панель",
      theme,
      "width:28px;height:28px;font:600 13px/28px " + FONT_FAMILY + ";",
    );
    closeBtn.addEventListener("click", function () {
      setPanelOpen(false);
      noteInput.blur();
    });

    noteInput = document.createElement("textarea");
    noteInput.placeholder =
      "Укажите тему теста (например: Зарубежная литература, 11 класс, Чума)";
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

    var saveBtn = makeButton(
      "Сохранить",
      "Сохранить тему",
      theme,
      "padding:6px 14px;font:600 13px/1.2 " + FONT_FAMILY + ";",
    );
    saveBtn.addEventListener("click", function () {
      writeNote(noteInput.value);
      setPanelOpen(false);
      noteInput.blur();
      showToast("Тема сохранена");
    });

    var clearBtn = makeButton(
      "Очистить",
      "Очистить заметку",
      theme,
      "padding:6px 14px;font:600 13px/1.2 " + FONT_FAMILY + ";",
    );
    clearBtn.addEventListener("click", function () {
      noteInput.value = "";
      writeNote("");
      showToast("Текст очищен");
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    footer.appendChild(saveBtn);
    footer.appendChild(clearBtn);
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

  var config = findConfig();
  if (!config) {
    showToast("Этот сайт не поддерживается");
    return;
  }

  openPanel();

  if (document.body.dataset.bmBound === "1") {
    return;
  }
  document.body.dataset.bmBound = "1";

  var setAnswerMark = function (answerEl) {
    answerEl.classList.add(ANSWER_CLASS);
  };

  var clearMarks = function (scope) {
    var existing = scope.querySelectorAll("." + ANSWER_CLASS);
    Array.prototype.forEach.call(existing, function (el) {
      el.classList.remove(ANSWER_CLASS);
    });
  };

  var showErrorModal = function (errText) {
    var old = document.getElementById(MODAL_ID);
    if (old) {
      old.remove();
    }
    var theme = config.theme || {};

    var overlay = document.createElement("div");
    overlay.id = MODAL_ID;
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;";

    var box = document.createElement("div");
    box.style.cssText =
      "width:100%;max-width:440px;box-sizing:border-box;padding:12px 14px 14px;border-radius:16px;background:" +
      (theme.background || "#ffffff") +
      ";border-top:4px solid " +
      (theme.accentTop || "#f59e0b") +
      ";box-shadow:0 16px 40px rgba(15,23,42,0.25);display:flex;flex-direction:column;gap:10px;";

    var header = document.createElement("div");
    header.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;gap:8px;";

    var badge = document.createElement("span");
    badge.textContent = "ОШИБКА GEMINI API";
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
      "Закрыть окно ошибки",
      theme,
      "width:28px;height:28px;font:600 13px/28px " + FONT_FAMILY + ";",
    );
    closeBtn.addEventListener("click", function () {
      overlay.remove();
    });

    var body = document.createElement("div");
    body.textContent = errText || "Неизвестная ошибка";
    body.style.cssText =
      "box-sizing:border-box;width:100%;max-height:50vh;overflow:auto;padding:10px 12px;border-radius:12px;border:1px solid " +
      (theme.inputBorder || "#cbd5e1") +
      ";background:" +
      (theme.inputBg || "#f8fafc") +
      ";color:" +
      (theme.inputColor || "#1e293b") +
      ";font:14px/1.45 " +
      FONT_FAMILY +
      ";white-space:pre-wrap;word-break:break-word;-webkit-user-select:text;user-select:text;";

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    box.appendChild(header);
    box.appendChild(body);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  };

  var askGemini = function (
    topicText,
    questionText,
    answersList,
    isMulti,
    onSuccess,
    onError,
  ) {
    var lines = [];
    for (var i = 0; i < answersList.length; i++) {
      lines.push(i + ": " + answersList[i]);
    }
    var contextPart = topicText ? "Тема теста: " + topicText + "\n" : "";
    var rulePart = isMulti
      ? 'Здесь НЕСКОЛЬКО правильных вариантов. Верни JSON вида {"indexes": [N1, N2]}, где N1, N2 — номера всех правильных вариантов.'
      : 'Здесь ОДИН правильный вариант. Верни JSON вида {"indexes": [N]}, где N — номер правильного варианта.';
    var prompt =
      contextPart +
      "Вопрос: " +
      questionText +
      "\nВарианты:\n" +
      lines.join("\n") +
      "\n" +
      rulePart;

    fetch(GEMINI_URL + "?key=" + encodeURIComponent(GEMINI_API_KEY), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      }),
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
            throw new Error("HTTP " + res.status + ": " + details);
          });
        }
        return res.json();
      })
      .then(function (data) {
        var raw = data.candidates[0].content.parts[0].text;
        var parsed = JSON.parse(raw);
        var list = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed.indexes)
            ? parsed.indexes
            : typeof parsed.index === "number"
              ? [parsed.index]
              : [];
        onSuccess(list);
      })
      .catch(function (err) {
        var msg = err && err.message ? err.message : String(err);
        onError(msg);
      });
  };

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

  var bindToDocument = function(doc, win) {
    if (!doc || doc.__bmDocBound) {
      return;
    };
    doc.__bmDocBound = true;
    disableFullscreen(win);
    keepTabAlive(doc, win);
    hideTabSwitch(doc, win);

    var clearSelection = function () {
      var s = win.getSelection && win.getSelection();
      if (s && s.removeAllRanges) {
        s.removeAllRanges();
      }
    };

    var hideLoader = function (scope) {
      var existing = scope.querySelectorAll("." + LOADER_CLASS);
      Array.prototype.forEach.call(existing, function (el) {
        el.remove();
      });
    };

    var showLoader = function (scope, q) {
      hideLoader(scope);
      var qBox = q.closest(".tb-question") || q.parentNode;
      if (!qBox) {
        return;
      }
      var numEl = qBox.querySelector(".tb-question-num");
      var sp = doc.createElement("div");
      sp.className = LOADER_CLASS;
      sp.style.cssText =
        "width:20px;height:20px;border:3px solid var(--ink-3, #78909c);border-right-color:transparent;border-radius:50%;animation:bm-spin .7s linear infinite;cursor:pointer;flex:none;";
      sp.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        sp.remove();
      });
      if (numEl && numEl.parentNode === qBox) {
        qBox.insertBefore(sp, numEl);
        return;
      }
      qBox.insertBefore(sp, qBox.firstChild);
    };

    var lastToggle = 0;
    var lastTap = 0;
    var lastTapEl = null;

    var runGeminiSearch = function (
      scope,
      q,
      qText,
      answersText,
      answerEls,
      toastText,
    ) {
      var sig = getQuestionSig(qText, answersText);
      var isMulti = !!scope.querySelector(".tb-multi-hint");
      scope.dataset.bmLoading = "1";
      showLoader(scope, q);
      showToast(toastText);

      askGemini(
        currentNoteText().trim(),
        qText,
        answersText,
        isMulti,
        function (idxList) {
          delete scope.dataset.bmLoading;
          hideLoader(scope);
          clearMarks(scope);
          if (applyIndexes(answerEls, idxList)) {
            scope.dataset.bmQuestionSig = sig;
            scope.dataset.bmAnswerIdx = idxList.join(",");
            return;
          }
          showToast("Ответ не распознан");
        },
        function (errMsg) {
          delete scope.dataset.bmLoading;
          hideLoader(scope);
          showToast("Ошибка Gemini API", function () {
            showErrorModal(errMsg);
          });
        },
      );
    };

    var apply = function (q) {
      var now = Date.now();
      if (now - lastToggle < 400) {
        return;
      }
      lastToggle = now;
      clearSelection();

      if (!GEMINI_API_KEY || GEMINI_API_KEY === "__GEMINI_API" + "_KEY__") {
        showToast("Не задан Gemini API Key");
        return;
      }

      var scope = q.closest(config.container) || doc;
      if (scope.dataset.bmLoading === "1") {
        return;
      }

      var answerEls = scope.querySelectorAll(config.answers);
      if (!answerEls.length) {
        showToast("Варианты ответа не найдены");
        return;
      }

      var qText = q.textContent.trim();
      var answersText = [];
      for (var i = 0; i < answerEls.length; i++) {
        answersText.push(answerEls[i].textContent.trim());
      }
      var currentSig = getQuestionSig(qText, answersText);

      if (scope.dataset.bmQuestionSig !== currentSig) {
        delete scope.dataset.bmQuestionSig;
        delete scope.dataset.bmAnswerIdx;
        clearMarks(scope);
      }

      if (scope.querySelectorAll("." + ANSWER_CLASS).length > 0) {
        clearMarks(scope);
        return;
      }

      if (scope.dataset.bmAnswerIdx !== undefined) {
        var savedList = scope.dataset.bmAnswerIdx.split(",");
        if (applyIndexes(answerEls, savedList)) {
          showToast("Это уже продуманный ответ", function () {
            clearMarks(scope);
            runGeminiSearch(
              scope,
              q,
              qText,
              answersText,
              answerEls,
              "Снова думаю...",
            );
          });
          return;
        }
      }

      runGeminiSearch(scope, q, qText, answersText, answerEls, "Думаю...");
    };

    var oldStyle = doc.getElementById(STYLE_ID);
    if (oldStyle) {
      oldStyle.remove();
    }
    var style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "@keyframes bm-spin{to{transform:rotate(360deg);}}" +
      config.question +
      "{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;}" +
      "." +
      ANSWER_CLASS +
      "{transform:translateY(-2px);box-shadow:0 7px 0 var(--p-d, var(--line-2)) !important;border-color:var(--c, var(--sky)) !important;}";
    (doc.head || doc.documentElement).appendChild(style);

    var lastTouchTime = 0;

    /* Защита от обновления свайпом вниз на телефоне */
    doc.documentElement.style.overscrollBehaviorY = 'contain';
    if (doc.body) {
      doc.body.style.overscrollBehaviorY = 'contain';
    }
    var pullStartY = 0;
    var pullTriggered = false;
    doc.addEventListener('touchstart', function (e) {
      var scroller = doc.scrollingElement || doc.documentElement;
      if (scroller && scroller.scrollTop <= 0 && e.touches && e.touches.length === 1) {
        pullStartY = e.touches[0].clientY;
        pullTriggered = false;
      } else {
        pullStartY = 0;
      }
    }, { passive: true, capture: true });

    doc.addEventListener('touchmove', function (e) {
      if (!pullStartY || pullTriggered || !e.touches || !e.touches.length) {
        return;
      }
      if (e.touches[0].clientY - pullStartY > 95) {
        pullTriggered = true;
        pullStartY = 0;
        triggerReloadGuard();
      }
    }, { passive: true, capture: true });

    /* === ТОЛЬКО ДЛЯ ПК: перехват F5 / Ctrl+R внутри фрейма (можно удалить) === */
    if (typeof handlePcReloadKey === 'function') {
      doc.addEventListener('keydown', handlePcReloadKey, true);
    }
    /* === КОНЕЦ БЛОКА ДЛЯ ПК === */

    doc.addEventListener('dblclick', function(e) {
      if (Date.now() - lastTouchTime < 600) {
        return;
      };
      var q = findQuestion(e);
      if (!q) {
        return;
      };
      e.preventDefault();
      apply(q);
    }, true);

    doc.addEventListener('touchend', function(e) {
      lastTouchTime = Date.now();
      var q = findQuestion(e);
      if (!q) {
        return;
      };
      if (lastTapEl === q && lastTouchTime - lastTap < DOUBLE_TAP_MS) {
        e.preventDefault();
        lastTap = 0;
        lastTapEl = null;
        apply(q);
        return;
      };
      lastTap = lastTouchTime;
      lastTapEl = q;
    }, { passive: false, capture: true });
  };

  function installNavigationShell(onDocumentReady, onFrameBlocked) {
    if (window.top !== window.self || !document.body) {
      return null;
    }

    var FRAME_ID = "__bm_shell_frame__";
    var FRAME_NAME = "__bm_shell__";
    var KEY = "__bmNavShell";
    var BLANK_RE = /^(_blank|_new)$/i;
    var ESCAPE_RE = /^(_blank|_new|_top|_parent)$/i;

    var prev = window[KEY];
    if (prev) {
      prev.setCallbacks(onDocumentReady, onFrameBlocked);
      return prev;
    }

    var cbReady = onDocumentReady;
    var cbBlocked = onFrameBlocked;
    var armed = false;
    var visible = false;
    var savedOverflow = null;
    var savedTargets = [];
    var origOpen = window.open;
    var shell = {};

    var callReady = function (doc, win) {
      try {
        if (typeof cbReady === "function") {
          cbReady(doc, win);
        }
      } catch (err) {
        return;
      }
    };

    var inspectFrame = function () {
      var win;
      var doc;
      var href;
      try {
        win = frame.contentWindow;
        doc = frame.contentDocument;
        href = String(win.location.href);
        if (!doc || !doc.documentElement) {
          return { ok: false, reason: "inaccessible" };
        }
      } catch (err) {
        return { ok: false, reason: "inaccessible" };
      }
      if (href === "about:blank") {
        return { ok: false, blank: true, reason: "blank", win: win, doc: doc };
      }
      return { ok: true, win: win, doc: doc, href: href };
    };

    var isEmptyBody = function(doc) {
      if (!doc.body) {
        return true;
      };
      if (doc.querySelector('script, #tb-app, .tb-stagebox, form')) {
        return false;
      };
      return !doc.body.children.length && !String(doc.body.textContent || '').replace(/\s+/g, '');
    };

    var frame = document.createElement("iframe");
    frame.id = FRAME_ID;
    frame.name = FRAME_NAME;
    frame.setAttribute("allow", "fullscreen");
    frame.setAttribute("allowfullscreen", "");
    frame.style.cssText =
      "position:fixed;inset:0;top:0;left:0;width:100vw;height:100vh;height:100dvh;border:0;z-index:2147483640;background:#fff;display:none;";
    document.body.appendChild(frame);

    var showFrame = function () {
      if (visible) {
        return;
      }
      visible = true;
      savedOverflow = [
        document.documentElement.style.overflow,
        document.body.style.overflow,
      ];
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      frame.style.display = "block";
    };

    var hideFrame = function () {
      if (!visible) {
        return;
      }
      visible = false;
      document.documentElement.style.overflow = savedOverflow[0];
      document.body.style.overflow = savedOverflow[1];
      frame.style.display = "none";
    };

    var navigateFrame = function (url, baseDoc) {
      var a;
      var raw = url === undefined || url === null ? "" : String(url);
      armed = true;
      showFrame();
      if (raw.replace(/\s+/g, "") !== "" && raw !== "about:blank") {
        a = (baseDoc || document).createElement("a");
        a.href = raw;
        frame.src = a.href;
      }
      return frame.contentWindow;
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

    var fixTargets = function (doc) {
      var nodes = doc.querySelectorAll(
        "a[target],area[target],form[target],base[target]",
      );
      var fts = doc.querySelectorAll("[formtarget]");
      var i;
      for (i = 0; i < nodes.length; i++) {
        if (ESCAPE_RE.test(nodes[i].getAttribute("target") || "")) {
          nodes[i].setAttribute("target", "_self");
        }
      }
      for (i = 0; i < fts.length; i++) {
        if (ESCAPE_RE.test(fts[i].getAttribute("formtarget") || "")) {
          fts[i].setAttribute("formtarget", "_self");
        }
      }
    };

    var prepareDocument = function (win, doc) {
      if (doc.__bmShellReady) {
        return;
      }
      doc.__bmShellReady = true;
      try {
        win.open = function (url) {
          return navigateFrame(url, doc);
        };
      } catch (err) {
        return;
      }
      fixTargets(doc);
      doc.addEventListener(
        "click",
        function (e) {
          var a = closestLink(e.target);
          if (a && ESCAPE_RE.test(a.getAttribute("target") || "")) {
            a.setAttribute("target", "_self");
          }
        },
        true,
      );
      doc.addEventListener(
        "submit",
        function (e) {
          var f = e.target;
          if (
            f &&
            f.nodeName === "FORM" &&
            ESCAPE_RE.test(f.getAttribute("target") || "")
          ) {
            f.setAttribute("target", "_self");
          }
        },
        true,
      );
    };
    var routeToFrame = function (el) {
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
        if (!e.defaultPrevented) {
          armed = true;
          showFrame();
        }
      }, 0);
    };
    var onParentSubmit = function (e) {
      var f = e.target;
      if (!f || f.nodeName !== "FORM") {
        return;
      }
      routeToFrame(f);
      deferShow(e);
    };
    var onParentClick = function (e) {
      var a = closestLink(e.target);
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
        if (rec.had) {
          rec.el.setAttribute("target", rec.value);
        } else {
          rec.el.removeAttribute("target");
        }
      }
      savedTargets = [];
      document.removeEventListener("submit", onParentSubmit, true);
      document.removeEventListener("click", onParentClick, true);
      window.open = origOpen;
      frame.onload = null;
      if (frame.parentNode) {
        frame.parentNode.removeChild(frame);
      }
      try {
        delete window[KEY];
      } catch (err) {
        window[KEY] = null;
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
      var info = inspectFrame();
      if (info.blank && !armed) {
        return;
      }
      if (!info.ok) {
        block(info.reason);
        return;
      }
      if (isEmptyBody(info.doc)) {
        block("empty");
        return;
      }
      armed = true;
      showFrame();
      prepareDocument(info.win, info.doc);
      callReady(info.doc, info.win);
    };
    window.open = function (url) {
      return navigateFrame(url, document);
    };
    document.addEventListener("submit", onParentSubmit, true);
    document.addEventListener("click", onParentClick, true);
    var mainForm = document.getElementById("participate-form-code");
    var forms = mainForm ? [mainForm] : document.getElementsByTagName("form");
    var fi;
    for (fi = 0; fi < forms.length; fi++) {
      routeToFrame(forms[fi]);
    }
    shell.frame = frame;
    shell.show = showFrame;
    shell.hide = hideFrame;
    shell.open = function (url) {
      return navigateFrame(url, document);
    };
    shell.destroy = teardown;
    shell.setCallbacks = function (ready, blocked) {
      var info;
      cbReady = ready;
      cbBlocked = blocked;
      if (armed) {
        info = inspectFrame();
        if (info.ok) {
          callReady(info.doc, info.win);
        }
      }
    };
    window[KEY] = shell;
    return shell;
  }
  bindToDocument(document, window);
  installNavigationShell(
    function (doc, win) {
      bindToDocument(doc, win);
    },
    function () {
      showToast("Сайт заблокировал режим удержания вкладки");
    },
  );
  window.addEventListener("beforeunload", function (e) {
    var text = currentNoteText();
    writeNote("");
    if (Date.now() < reloadArmedUntil) {
      return;
    }
    if (text) {
      e.preventDefault();
      e.returnValue = "Текст очищен";
      return "Текст очищен";
    }
  });

  window.addEventListener("pagehide", function () {
    writeNote("");
  });

  showToast("Режим разметки активен");
})();
