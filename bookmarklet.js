(function() {
  var SITES_CONFIG = [
    {
      domains: ['naurok.com.ua', 'naurok.com', 'naurok.ua'],
      container: '.tb-stagebox',
      question: '.tb-question-text',
      answers: '.tb-answer',
      theme: {
        background: '#ffffff',
        accentTop: '#f59e0b',
        badgeText: 'ТЕМА ТЕСТА',
        badgeBg: '#232a34',
        badgeColor: '#ffffff',
        inputBg: '#f8fafc',
        inputBorder: '#cbd5e1',
        inputColor: '#1e293b',
        buttonBg: '#f1f5f9',
        buttonColor: '#334155'
      }
    }
  ];

  var GEMINI_API_KEY = '__GEMINI_API_KEY__';
  var GEMINI_MODEL = 'gemini-3.5-flash-lite';
  var GEMINI_HOST = 'generativelanguage' + '.googleapis.com';
  var GEMINI_URL = window.location.protocol + String.fromCharCode(47, 47) + GEMINI_HOST + '/v1beta/models/' + GEMINI_MODEL + ':generateContent';
  var ANSWER_CLASS = 'bm-answer-outline';
  var LOADER_CLASS = 'bm-spinner';

  var TOAST_ID = '__bm_toast__';
  var STYLE_ID = '__bm_style__';
  var PANEL_ID = '__bm_note__';
  var MODAL_ID = '__bm_err_modal__';
  var NOTE_KEY = '__bm_note_' + window.location.hostname;
  var TOAST_MS = 2000;
  var DOUBLE_TAP_MS = 300;
  var PANEL_MS = 250;

  var panel = null;
  var noteInput = null;

  var showToast = function(text, onClick) {
    var old = document.getElementById(TOAST_ID);
    if (old) {
      old.remove();
    };
    var t = document.createElement('div');
    t.id = TOAST_ID;
    t.textContent = text;
    var pointerCss = onClick ? 'pointer-events:auto;cursor:pointer;' : 'pointer-events:none;';
    t.style.cssText = 'position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:90vw;padding:12px 20px;border-radius:999px;background:rgba(0,0,0,0.78);color:#fff;font:600 15px/1.3 -apple-system,BlinkMacSystemFont,Arial,sans-serif;text-align:center;' + pointerCss;
    var shown = document.getElementById(PANEL_ID);
    if (shown && shown.style.visibility === 'visible') {
      t.style.top = (shown.getBoundingClientRect().bottom + 8) + 'px';
    };
    if (onClick) {
      t.addEventListener('click', function() {
        t.remove();
        onClick();
      });
    };
    document.body.appendChild(t);
    setTimeout(function() {
      if (t.parentNode) {
        t.remove();
      };
    }, onClick ? 4500 : TOAST_MS);
  };

  var readNote = function() {
    try {
      return window.sessionStorage.getItem(NOTE_KEY) || '';
    } catch (err) {
      return '';
    };
  };

  var writeNote = function(text) {
    try {
      if (text) {
        window.sessionStorage.setItem(NOTE_KEY, text);
      } else {
        window.sessionStorage.removeItem(NOTE_KEY);
      };
    } catch (err) {
      return;
    };
  };

  var currentNoteText = function() {
    var stored = readNote();
    if (stored) {
      return stored;
    };
    return noteInput ? noteInput.value : '';
  };

  var setPanelOpen = function(open) {
    if (open) {
      panel.style.transition = 'transform ' + PANEL_MS + 'ms ease, opacity ' + PANEL_MS + 'ms ease, visibility 0s';
      panel.style.transform = 'translateY(0)';
      panel.style.opacity = '1';
      panel.style.visibility = 'visible';
      return;
    };
    panel.style.transition = 'transform ' + PANEL_MS + 'ms ease, opacity ' + PANEL_MS + 'ms ease, visibility 0s linear ' + PANEL_MS + 'ms';
    panel.style.transform = 'translateY(-130%)';
    panel.style.opacity = '0';
    panel.style.visibility = 'hidden';
  };

  var FONT_FAMILY = '-apple-system,BlinkMacSystemFont,Arial,sans-serif';

  var makeButton = function(label, aria, theme, extraCss) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.setAttribute('aria-label', aria);
    b.style.cssText = 'all:unset;box-sizing:border-box;cursor:pointer;border-radius:999px;text-align:center;-webkit-tap-highlight-color:transparent;background:' + (theme.buttonBg || '#f1f5f9') + ';color:' + (theme.buttonColor || '#334155') + ';' + extraCss;
    return b;
  };

  var buildPanel = function() {
    var theme = config.theme || {};

    panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.style.cssText = 'position:fixed;left:8px;right:8px;top:calc(env(safe-area-inset-top, 0px) + 8px);margin:0 auto;max-width:560px;box-sizing:border-box;z-index:2147483647;padding:10px 12px 12px;border-radius:16px;background:' + (theme.background || '#ffffff') + ';border-top:4px solid ' + (theme.accentTop || '#f59e0b') + ';box-shadow:0 10px 28px rgba(15, 23, 42, 0.12);display:flex;flex-direction:column;gap:8px;transform:translateY(-130%);opacity:0;visibility:hidden;';

    var header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';

    var badge = document.createElement('span');
    badge.textContent = theme.badgeText || 'ТЕМА ТЕСТА';
    badge.style.cssText = 'all:unset;border-radius:999px;padding:5px 10px;font:700 11px/1 ' + FONT_FAMILY + ';background:' + (theme.badgeBg || '#232a34') + ';color:' + (theme.badgeColor || '#ffffff') + ';';

    var closeBtn = makeButton('✕', 'Закрыть панель', theme, 'width:28px;height:28px;font:600 13px/28px ' + FONT_FAMILY + ';');
    closeBtn.addEventListener('click', function() {
      setPanelOpen(false);
      noteInput.blur();
    });

    noteInput = document.createElement('textarea');
    noteInput.placeholder = 'Укажите тему теста (например: Зарубежная литература, 11 класс, Чума)';
    noteInput.rows = 2;
    noteInput.style.cssText = 'all:unset;box-sizing:border-box;display:block;width:100%;min-height:56px;max-height:40vh;overflow:auto;padding:8px 12px;border-radius:12px;border:1px solid ' + (theme.inputBorder || '#cbd5e1') + ';background:' + (theme.inputBg || '#f8fafc') + ';color:' + (theme.inputColor || '#1e293b') + ';font:16px/1.4 ' + FONT_FAMILY + ';white-space:pre-wrap;-webkit-user-select:text;user-select:text;';
    noteInput.addEventListener('input', function() {
      writeNote(noteInput.value);
    });

    var footer = document.createElement('div');
    footer.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;gap:8px;';

    var saveBtn = makeButton('Сохранить', 'Сохранить тему', theme, 'padding:6px 14px;font:600 13px/1.2 ' + FONT_FAMILY + ';');
    saveBtn.addEventListener('click', function() {
      writeNote(noteInput.value);
      setPanelOpen(false);
      noteInput.blur();
      showToast('Тема сохранена');
    });

    var clearBtn = makeButton('Очистить', 'Очистить заметку', theme, 'padding:6px 14px;font:600 13px/1.2 ' + FONT_FAMILY + ';');
    clearBtn.addEventListener('click', function() {
      noteInput.value = '';
      writeNote('');
      showToast('Текст очищен');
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

  var openPanel = function() {
    panel = document.getElementById(PANEL_ID);
    if (!panel) {
      buildPanel();
    };
    noteInput = panel.querySelector('textarea');
    var saved = readNote();
    if (saved) {
      noteInput.value = saved;
    } else if (noteInput.value) {
      writeNote(noteInput.value);
    };
    void panel.offsetHeight;
    setPanelOpen(true);
    try {
      noteInput.focus({ preventScroll: true });
    } catch (err) {
      noteInput.focus();
    };
  };

  var findConfig = function() {
    var host = window.location.hostname.toLowerCase();
    for (var i = 0; i < SITES_CONFIG.length; i++) {
      var domains = SITES_CONFIG[i].domains;
      for (var j = 0; j < domains.length; j++) {
        if (host === domains[j] || host.endsWith('.' + domains[j])) {
          return SITES_CONFIG[i];
        };
      };
    };
    return null;
  };

  var config = findConfig();
  if (!config) {
    showToast('Этот сайт не поддерживается');
    return;
  };

  openPanel();

  if (document.body.dataset.bmBound === '1') {
    return;
  };
  document.body.dataset.bmBound = '1';

  var setAnswerMark = function(answerEl) {
    answerEl.classList.add(ANSWER_CLASS);
  };

  var clearMarks = function(scope) {
    var existing = scope.querySelectorAll('.' + ANSWER_CLASS);
    Array.prototype.forEach.call(existing, function(el) {
      el.classList.remove(ANSWER_CLASS);
    });
  };

  var showErrorModal = function(errText) {
    var old = document.getElementById(MODAL_ID);
    if (old) {
      old.remove();
    };
    var theme = config.theme || {};

    var overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;';

    var box = document.createElement('div');
    box.style.cssText = 'width:100%;max-width:440px;box-sizing:border-box;padding:12px 14px 14px;border-radius:16px;background:' + (theme.background || '#ffffff') + ';border-top:4px solid ' + (theme.accentTop || '#f59e0b') + ';box-shadow:0 16px 40px rgba(15,23,42,0.25);display:flex;flex-direction:column;gap:10px;';

    var header = document.createElement('div');
    header.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;';

    var badge = document.createElement('span');
    badge.textContent = 'ОШИБКА GEMINI API';
    badge.style.cssText = 'all:unset;border-radius:999px;padding:5px 10px;font:700 11px/1 ' + FONT_FAMILY + ';background:' + (theme.badgeBg || '#232a34') + ';color:' + (theme.badgeColor || '#ffffff') + ';';

    var closeBtn = makeButton('✕', 'Закрыть окно ошибки', theme, 'width:28px;height:28px;font:600 13px/28px ' + FONT_FAMILY + ';');
    closeBtn.addEventListener('click', function() {
      overlay.remove();
    });

    var body = document.createElement('div');
    body.textContent = errText || 'Неизвестная ошибка';
    body.style.cssText = 'box-sizing:border-box;width:100%;max-height:50vh;overflow:auto;padding:10px 12px;border-radius:12px;border:1px solid ' + (theme.inputBorder || '#cbd5e1') + ';background:' + (theme.inputBg || '#f8fafc') + ';color:' + (theme.inputColor || '#1e293b') + ';font:14px/1.45 ' + FONT_FAMILY + ';white-space:pre-wrap;word-break:break-word;-webkit-user-select:text;user-select:text;';

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.remove();
      };
    });

    header.appendChild(badge);
    header.appendChild(closeBtn);
    box.appendChild(header);
    box.appendChild(body);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  };

  var askGemini = function(topicText, questionText, answersList, onSuccess, onError) {
    var lines = [];
    for (var i = 0; i < answersList.length; i++) {
      lines.push(i + ': ' + answersList[i]);
    };
    var contextPart = topicText ? ('Тема теста: ' + topicText + '\n') : '';
    var prompt = contextPart + 'Вопрос: ' + questionText + '\nВарианты:\n' + lines.join('\n') + '\nВерни JSON вида {"index": N}, где N — номер правильного варианта.';

    fetch(GEMINI_URL + '?key=' + encodeURIComponent(GEMINI_API_KEY), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json'
        }
      })
    }).then(function(res) {
      if (!res.ok) {
        return res.text().then(function(txt) {
          var details = txt;
          try {
            var j = JSON.parse(txt);
            if (j && j.error && j.error.message) {
              details = j.error.message;
            };
          } catch (e) {
            details = txt;
          };
          throw new Error('HTTP ' + res.status + ': ' + details);
        });
      };
      return res.json();
    }).then(function(data) {
      var raw = data.candidates[0].content.parts[0].text;
      var parsed = JSON.parse(raw);
      onSuccess(parsed.index);
    }).catch(function(err) {
      var msg = (err && err.message) ? err.message : String(err);
      onError(msg);
    });
  };

  var clearSelection = function() {
    var s = window.getSelection && window.getSelection();
    if (s && s.removeAllRanges) {
      s.removeAllRanges();
    };
  };

  var findQuestion = function(e) {
    var t = e.target;
    if (!t || !t.closest) {
      return null;
    };
    return t.closest(config.question);
  };

  var lastToggle = 0;
  var lastTap = 0;
  var lastTapEl = null;

  var hideLoader = function(scope) {
    var existing = scope.querySelectorAll('.' + LOADER_CLASS);
    Array.prototype.forEach.call(existing, function(el) {
      el.remove();
    });
  };

  var showLoader = function(scope, q) {
    hideLoader(scope);
    var qBox = q.closest('.tb-question') || q.parentNode;
    if (!qBox) {
      return;
    };
    var numEl = qBox.querySelector('.tb-question-num');
    var sp = document.createElement('div');
    sp.className = LOADER_CLASS;
    sp.style.cssText = 'width:20px;height:20px;border:3px solid var(--ink-3, #78909c);border-right-color:transparent;border-radius:50%;animation:bm-spin .7s linear infinite;cursor:pointer;flex:none;';
    sp.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      sp.remove();
    });
    if (numEl && numEl.parentNode === qBox) {
      qBox.insertBefore(sp, numEl);
      return;
    };
    qBox.insertBefore(sp, qBox.firstChild);
  };

  var getQuestionSig = function(qText, answersText) {
    return qText + '|' + answersText.join('|');
  };

  var runGeminiSearch = function(scope, q, qText, answersText, answerEls, toastText) {
    var sig = getQuestionSig(qText, answersText);
    scope.dataset.bmLoading = '1';
    showLoader(scope, q);
    showToast(toastText);

    askGemini(currentNoteText().trim(), qText, answersText, function(idx) {
      delete scope.dataset.bmLoading;
      hideLoader(scope);
      clearMarks(scope);
      if (typeof idx === 'number' && answerEls[idx]) {
        scope.dataset.bmQuestionSig = sig;
        scope.dataset.bmAnswerIdx = String(idx);
        setAnswerMark(answerEls[idx]);
        return;
      };
      showToast('Ответ не распознан');
    }, function(errMsg) {
      delete scope.dataset.bmLoading;
      hideLoader(scope);
      showToast('Ошибка Gemini API', function() {
        showErrorModal(errMsg);
      });
    });
  };

  var apply = function(q) {
    var now = Date.now();
    if (now - lastToggle < 400) {
      return;
    };
    lastToggle = now;
    clearSelection();

    if (!GEMINI_API_KEY || GEMINI_API_KEY === '__GEMINI_API' + '_KEY__') {
      showToast('Не задан Gemini API Key');
      return;
    };

    var scope = q.closest(config.container) || document;
    if (scope.dataset.bmLoading === '1') {
      return;
    };

    var answerEls = scope.querySelectorAll(config.answers);
    if (!answerEls.length) {
      showToast('Варианты ответа не найдены');
      return;
    };

    var qText = q.textContent.trim();
    var answersText = [];
    for (var i = 0; i < answerEls.length; i++) {
      answersText.push(answerEls[i].textContent.trim());
    };
    var currentSig = getQuestionSig(qText, answersText);

    if (scope.dataset.bmQuestionSig !== currentSig) {
      delete scope.dataset.bmQuestionSig;
      delete scope.dataset.bmAnswerIdx;
      clearMarks(scope);
    };

    if (scope.querySelectorAll('.' + ANSWER_CLASS).length > 0) {
      clearMarks(scope);
      return;
    };

    if (scope.dataset.bmAnswerIdx !== undefined) {
      var savedIdx = parseInt(scope.dataset.bmAnswerIdx, 10);
      if (answerEls[savedIdx]) {
        setAnswerMark(answerEls[savedIdx]);
        showToast('Это уже продуманный ответ', function() {
          clearMarks(scope);
          runGeminiSearch(scope, q, qText, answersText, answerEls, 'Снова думаю...');
        });
        return;
      };
    };

    runGeminiSearch(scope, q, qText, answersText, answerEls, 'Думаю...');
  };

  var oldStyle = document.getElementById(STYLE_ID);
  if (oldStyle) {
    oldStyle.remove();
  };
  var style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = '@keyframes bm-spin{to{transform:rotate(360deg);}}' +
    config.question + '{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;}' +
    '.' + ANSWER_CLASS + '{transform:translateY(-2px);box-shadow:0 7px 0 var(--p-d, var(--line-2)) !important;border-color:var(--c, var(--sky)) !important;}';
  document.head.appendChild(style);

  document.body.addEventListener('dblclick', function(e) {
    var q = findQuestion(e);
    if (!q) {
      return;
    };
    e.preventDefault();
    apply(q);
  });

  document.body.addEventListener('touchend', function(e) {
    var q = findQuestion(e);
    if (!q) {
      return;
    };
    var now = Date.now();
    if (lastTapEl === q && now - lastTap < DOUBLE_TAP_MS) {
      e.preventDefault();
      lastTap = 0;
      lastTapEl = null;
      apply(q);
      return;
    };
    lastTap = now;
    lastTapEl = q;
  }, { passive: false });

  window.addEventListener('beforeunload', function(e) {
    var text = currentNoteText();
    writeNote('');
    if (text) {
      e.preventDefault();
      e.returnValue = 'Текст очищен';
      return 'Текст очищен';
    };
  });

  window.addEventListener('pagehide', function() {
    writeNote('');
  });

  showToast('Режим разметки активен');
})();
