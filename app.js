(() => {
  const TS_KEYWORDS = new Set([
    "async", "function", "await", "return", "if", "else", "const", "let",
    "var", "export", "import", "from", "throw", "new", "type", "interface",
    "true", "false", "null", "undefined", "never", "void"
  ]);

  const state = {
    renderMode: "cute",
    defaultAudio: "audio/kok-masih-rindu.mp4",
    glTitle: "Kok Masih Rindu",
    glSubtitle: "Koplo Code Edition",
    tabMain: "Kok_Masih_Rindu.js",
    tabSecond: "koplo.css",
    bcSymbol: "tanpaKu",
    bcPrefix: "koplo › src › Kok_Masih_Rindu.js",
    termPrompt: "~/koplo (main) $",
    termCmd: "node Kok_Masih_Rindu.js",
    termOut: "▶ running koplo.js ...",
    termErr: "♥ still missing you: while(true)",
    totalDuration: 30.5,
    zoomOutAt: 31.0,
    zoom: 2.2,
    tilt: 14,
    glow: 1.15,
    reflection: 0.44,
    vignette: 0.9,
    fontSize: 16,
    keyAnim: "glow-pop",
    keySound: true,
    aspect: "9:16",
    cues: []
  };

  let isPlaying = false;
  let currentTime = 0;
  let lastFrameTs = null;
  let lastTypedKeySignature = "";
  let lastLineKeys = "";
  let lastActiveLineIdx = -1;
  let lastCompletedCount = 0;
  let lastReflSig = "";
  let lastGlKey = "";
  let cuteScrollY = 0;
  let syncPointer = 0;

  let audioEl = null;
  let audioObjectUrl = null;
  let rawAudioBytes = null;
  let hasCustomAudio = false;
  let webAudioCtx = null;

  let mediaRecorder = null;
  let recordedChunks = [];
  let recordStream = null;
  const exporter = window.createCodeLyricExporter ? window.createCodeLyricExporter() : null;
  const cuteParticles = window.createCuteParticles ? window.createCuteParticles() : null;

  const cam = { x: 0, y: 0, scale: 1.0, rx: 6, ry: -10, rz: -3 };

  const els = {
    stageFrame: document.getElementById("stageFrame"),
    cameraRig: document.getElementById("cameraRig"),
    ideWindow: document.getElementById("ideWindow"),
    ideMacbar: document.getElementById("ideMacbar"),
    macTitle: document.getElementById("macTitle"),
    ideActivity: document.getElementById("ideActivity"),
    ideEditor: document.getElementById("ideEditor"),
    codeLines: document.getElementById("codeLines"),
    lineReflection: document.getElementById("lineReflection"),
    glowCursor: document.getElementById("glowCursor"),
    caretBurst: document.getElementById("caretBurst"),
    hoverTip: document.getElementById("hoverTip"),
    hoverTipTop: document.getElementById("hoverTipTop"),
    hoverTipSub: document.getElementById("hoverTipSub"),
    acPopup: document.getElementById("acPopup"),
    acList: document.getElementById("acList"),
    particleCanvas: document.getElementById("particleCanvas"),
    ideTerminal: document.getElementById("ideTerminal"),
    termPrompt: document.getElementById("termPrompt"),
    termCmd: document.getElementById("termCmd"),
    termOut: document.getElementById("termOut"),
    termErr: document.getElementById("termErr"),
    tabBadge1: document.getElementById("tabBadge1"),
    tabBadge2: document.getElementById("tabBadge2"),
    tabMainName: document.getElementById("tabMainName"),
    tabSecondName: document.getElementById("tabSecondName"),
    breadcrumbText: document.getElementById("breadcrumbText"),
    glCard: document.getElementById("glCard"),
    glTitle: document.getElementById("glTitle"),
    glSubtitle: document.getElementById("glSubtitle"),
    glLyricsWrap: document.getElementById("glLyricsWrap"),
    glPill: document.getElementById("glPill"),
    glLyrics: document.getElementById("glLyrics"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    playIcon: document.getElementById("playIcon"),
    playLabel: document.getElementById("playLabel"),
    restartBtn: document.getElementById("restartBtn"),
    timeReadout: document.getElementById("timeReadout"),
    timelineSlider: document.getElementById("timelineSlider"),
    stageOnlyBtn: document.getElementById("stageOnlyBtn"),
    exitCleanBtn: document.getElementById("exitCleanBtn"),
    toggleSidebarBtn: document.getElementById("toggleSidebarBtn"),
    sidebar: document.getElementById("sidebar"),
    downloadVideoBtn: document.getElementById("downloadVideoBtn"),
    recordBtn: document.getElementById("recordBtn"),
    exportModal: document.getElementById("exportModal"),
    exportPreviewCanvas: document.getElementById("exportPreviewCanvas"),
    exportProgressFill: document.getElementById("exportProgressFill"),
    exportStatusText: document.getElementById("exportStatusText"),
    exportTimeText: document.getElementById("exportTimeText"),
    exportFormatBadge: document.getElementById("exportFormatBadge"),
    cancelExportBtn: document.getElementById("cancelExportBtn"),
    presetSelect: document.getElementById("presetSelect"),
    loadPresetBtn: document.getElementById("loadPresetBtn"),
    rawLyricsInput: document.getElementById("rawLyricsInput"),
    fnNameInput: document.getElementById("fnNameInput"),
    convertLyricsBtn: document.getElementById("convertLyricsBtn"),
    cueList: document.getElementById("cueList"),
    addCueBtn: document.getElementById("addCueBtn"),
    optGlTitle: document.getElementById("optGlTitle"),
    optGlSubtitle: document.getElementById("optGlSubtitle"),
    optTabMain: document.getElementById("optTabMain"),
    optTabSecond: document.getElementById("optTabSecond"),
    optBcSymbol: document.getElementById("optBcSymbol"),
    optTermCmd: document.getElementById("optTermCmd"),
    optTermErr: document.getElementById("optTermErr"),
    optZoomOutAt: document.getElementById("optZoomOutAt"),
    optZoom: document.getElementById("optZoom"),
    optTilt: document.getElementById("optTilt"),
    optGlow: document.getElementById("optGlow"),
    optRefl: document.getElementById("optRefl"),
    optVig: document.getElementById("optVig"),
    optFont: document.getElementById("optFont"),
    optKeyAnim: document.getElementById("optKeyAnim"),
    optKeySound: document.getElementById("optKeySound"),
    valZoom: document.getElementById("valZoom"),
    valTilt: document.getElementById("valTilt"),
    valGlow: document.getElementById("valGlow"),
    valRefl: document.getElementById("valRefl"),
    valVig: document.getElementById("valVig"),
    valFont: document.getElementById("valFont"),
    audioUpload: document.getElementById("audioUpload"),
    audioStatus: document.getElementById("audioStatus"),
    clearAudioBtn: document.getElementById("clearAudioBtn"),
    syncNextLabel: document.getElementById("syncNextLabel"),
    tapSyncBtn: document.getElementById("tapSyncBtn"),
    resetSyncPointerBtn: document.getElementById("resetSyncPointerBtn"),
    optTotalDuration: document.getElementById("optTotalDuration"),
    jsonBox: document.getElementById("jsonBox"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    downloadJsonBtn: document.getElementById("downloadJsonBtn"),
    importJsonBtn: document.getElementById("importJsonBtn")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function findErrorMask(fullText, visibleLen, errorsCsv) {
    const mask = new Array(visibleLen).fill(false);
    if (!errorsCsv || !errorsCsv.trim()) return mask;
    const phrases = errorsCsv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    for (const phrase of phrases) {
      let searchFrom = 0;
      while (searchFrom < fullText.length) {
        const idx = fullText.indexOf(phrase, searchFrom);
        if (idx === -1) break;
        const end = idx + phrase.length;
        if (visibleLen > idx + 1) {
          const limit = Math.min(end, visibleLen);
          for (let k = idx; k < limit; k++) {
            mask[k] = true;
          }
        }
        searchFrom = idx + phrase.length;
      }
    }
    return mask;
  }

  function classifyTokens(text) {
    const tokens = [];
    let i = 0;
    let prevNonWs = "";

    while (i < text.length) {
      const ch = text[i];

      if (ch === "/" && text[i + 1] === "/") {
        tokens.push({ start: i, end: text.length, cls: "tok-comment" });
        break;
      }

      if (ch === '"' || ch === "'" || ch === "`") {
        const quote = ch;
        let j = i + 1;
        while (j < text.length) {
          if (text[j] === "\\" && j + 1 < text.length) {
            j += 2;
            continue;
          }
          if (text[j] === quote) {
            j++;
            break;
          }
          j++;
        }
        tokens.push({ start: i, end: j, cls: "tok-str" });
        prevNonWs = quote;
        i = j;
        continue;
      }

      if (/[A-Za-z_$]/.test(ch)) {
        let j = i + 1;
        while (j < text.length && /[A-Za-z0-9_$]/.test(text[j])) j++;
        const word = text.slice(i, j);
        const nextChar = text.slice(j).match(/^\s*(.)/)?.[1] || "";

        let cls = "tok-plain";
        if (TS_KEYWORDS.has(word)) {
          cls = "tok-kw";
        } else if (prevNonWs === ":" || /^[A-Z]/.test(word)) {
          cls = "tok-type";
        } else if (nextChar === "(") {
          cls = "tok-fn";
        } else if (prevNonWs === ".") {
          cls = "tok-prop";
        }

        tokens.push({ start: i, end: j, cls });
        prevNonWs = word;
        i = j;
        continue;
      }

      if (/[(){}[\].,:;+\-*/=&|<>!?]/.test(ch)) {
        tokens.push({ start: i, end: i + 1, cls: "tok-punc" });
        prevNonWs = ch;
        i++;
        continue;
      }

      let j = i + 1;
      while (j < text.length && /\s/.test(text[j])) j++;
      tokens.push({ start: i, end: j, cls: "tok-plain" });
      i = j;
    }

    return tokens;
  }

  function getCharClasses(visibleText, fullText, errorsCsv) {
    const len = visibleText.length;
    const classes = new Array(len).fill("tok-plain");
    if (len === 0) return { classes, caretOnError: false };
    const errMask = findErrorMask(fullText, len, errorsCsv);
    const tokens = classifyTokens(visibleText);

    for (const tok of tokens) {
      for (let idx = tok.start; idx < tok.end; idx++) {
        classes[idx] = errMask[idx] ? `${tok.cls} tok-err` : tok.cls;
      }
    }
    return { classes, caretOnError: errMask[len - 1] || false };
  }

  function getActiveWordRange(visibleText) {
    if (!visibleText) return null;
    const end = visibleText.length;
    let start = end;
    while (start > 0 && /[A-Za-z0-9_$"]/.test(visibleText[start - 1])) {
      start--;
    }
    return end > start ? { start, end } : null;
  }

  function syncActiveLineChars(contentEl, visibleText, fullText, errorsCsv, allowPop, wordRange = null) {
    const { classes, caretOnError } = getCharClasses(visibleText, fullText, errorsCsv);
    const oldLen = contentEl.children.length;
    const newLen = visibleText.length;

    while (contentEl.children.length > newLen) {
      contentEl.lastElementChild.remove();
    }

    const boxClassAt = (idx) => {
      if (!wordRange || idx < wordRange.start || idx >= wordRange.end) return "";
      let b = " ch-word-box";
      if (idx === wordRange.start) b += " ch-word-box-start";
      if (idx === wordRange.end - 1) b += " ch-word-box-end";
      return b;
    };

    const common = Math.min(oldLen, newLen);
    for (let i = 0; i < common; i++) {
      const span = contentEl.children[i];
      const hasPop = span.classList.contains("ch-pop");
      const targetCls = `ch ${classes[i]}${boxClassAt(i)}${hasPop ? " ch-pop" : ""}`;
      if (span.className !== targetCls) {
        span.className = targetCls;
      }
      if (span.textContent !== visibleText[i]) {
        span.textContent = visibleText[i];
      }
    }

    let added = false;
    for (let i = oldLen; i < newLen; i++) {
      const span = document.createElement("span");
      span.className = `ch ${classes[i]}${boxClassAt(i)}${allowPop ? " ch-pop" : ""}`;
      span.textContent = visibleText[i];
      contentEl.appendChild(span);
      added = true;
    }

    return { caretOnError, added: added && allowPop };
  }

  function renderHighlightedHtml(visibleText, fullText, errorsCsv) {
    if (!visibleText) return { html: "", caretOnError: false };
    const errMask = findErrorMask(fullText, visibleText.length, errorsCsv);
    const tokens = classifyTokens(visibleText);
    let html = "";

    for (const tok of tokens) {
      let runStart = tok.start;
      let runErr = errMask[runStart] || false;

      for (let idx = tok.start + 1; idx <= tok.end; idx++) {
        const curErr = idx < tok.end ? errMask[idx] : null;
        if (idx === tok.end || curErr !== runErr) {
          const slice = escapeHtml(visibleText.slice(runStart, idx));
          const cls = runErr ? `${tok.cls} tok-err` : tok.cls;
          html += `<span class="${cls}">${slice}</span>`;
          runStart = idx;
          runErr = curErr;
        }
      }
    }
    return { html, caretOnError: errMask[visibleText.length - 1] || false };
  }

  function playMechanicalTick(isError) {
    if (!state.keySound || audioEl) return;
    try {
      if (!webAudioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        webAudioCtx = new AudioCtx();
      }
      if (webAudioCtx.state === "suspended") webAudioCtx.resume();
      const now = webAudioCtx.currentTime;
      const osc = webAudioCtx.createOscillator();
      const gain = webAudioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(isError ? 340 : 520 + Math.random() * 140, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.025);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
      osc.connect(gain);
      gain.connect(webAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
    } catch (_) {
      // Ignore autoplay errors
    }
  }

  function computeEditorState(t) {
    const lines = [];
    let activeLineIdx = -1;
    let popupInfo = null;

    state.cues.forEach((cue, cueIndex) => {
      const start = Number(cue.start) || 0;
      const dur = Math.max(0.1, Number(cue.dur) || 1);
      const fullText = cue.text || "";

      if (t < start || !fullText) return;

      if (cue.mode === "erase") {
        if (t >= start + dur) return;
        const p = (t - start) / dur;
        let charCount = fullText.length;
        if (p < 0.55) {
          charCount = Math.floor((p / 0.55) * fullText.length);
        } else if (p < 0.72) {
          charCount = fullText.length;
        } else {
          charCount = Math.max(0, Math.ceil(((1 - p) / 0.28) * fullText.length));
        }
        lines.push({ cueIndex, fullText, visibleText: fullText.slice(0, charCount), errors: cue.errors });
        activeLineIdx = lines.length - 1;
        return;
      }

      if (t < start + dur) {
        const p = Math.min(1, (t - start) / dur);
        const charCount = Math.floor(p * fullText.length);

        if (cue.acTrigger && cue.acItems) {
          const trigIdx = fullText.indexOf(cue.acTrigger);
          if (trigIdx !== -1) {
            const trigEnd = trigIdx + cue.acTrigger.length;
            let wordEnd = trigEnd;
            while (wordEnd < fullText.length && /[A-Za-z0-9_-]/.test(fullText[wordEnd])) {
              wordEnd++;
            }
            if (charCount >= trigEnd && charCount < wordEnd) {
              popupInfo = {
                items: cue.acItems
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .map((item) => {
                    const [label, hint] = item.split("|");
                    return { label: (label || "").trim(), hint: (hint || "").trim() };
                  })
              };
            }
          }
        }

        lines.push({
          cueIndex,
          fullText,
          visibleText: fullText.slice(0, charCount),
          errors: cue.errors,
          completed: false,
          progress: p,
          badge: cue.badge || "",
          badgeTone: cue.badgeTone || "blue",
          tooltipTop: cue.tooltipTop || "",
          tooltipSub: cue.tooltipSub || ""
        });
        activeLineIdx = lines.length - 1;
      } else {
        lines.push({
          cueIndex,
          fullText,
          visibleText: fullText,
          errors: cue.errors,
          completed: true,
          progress: 1,
          badge: cue.badge || "",
          badgeTone: cue.badgeTone || "blue",
          tooltipTop: cue.tooltipTop || "",
          tooltipSub: cue.tooltipSub || ""
        });
        activeLineIdx = lines.length - 1;
      }
    });

    return { lines, activeLineIdx, popupInfo };
  }

  function renderGoogleLyrics(t, dt) {
    // Build grouped lines HTML only when cues change
    const cueSig = JSON.stringify(state.cues.map((c) => [c.text, c.breakAfter]));
    if (cueSig !== lastGlKey) {
      lastGlKey = cueSig;
      const lines = [];
      let curLine = [];

      state.cues.forEach((cue, idx) => {
        if (!cue.text) {
          if (curLine.length > 0) {
            lines.push(curLine);
            curLine = [];
          }
          lines.push(null); // spacer
          return;
        }
        curLine.push({ idx, text: cue.text });
        if (cue.breakAfter !== false) {
          lines.push(curLine);
          curLine = [];
        }
      });
      if (curLine.length > 0) lines.push(curLine);

      els.glLyrics.innerHTML = lines
        .map((grp) => {
          if (grp === null) return `<div class="gl-line gl-spacer"></div>`;
          const spans = grp
            .map((p) => `<span class="gl-phrase" data-cidx="${p.idx}">${escapeHtml(p.text)}</span>`)
            .join("");
          return `<div class="gl-line">${spans}</div>`;
        })
        .join("");
    }

    // Determine active cue at time t
    let activeCueIdx = -1;
    for (let i = 0; i < state.cues.length; i++) {
      const c = state.cues[i];
      if (!c.text) continue;
      const start = Number(c.start) || 0;
      if (t >= start) activeCueIdx = i;
    }

    const phraseEls = els.glLyrics.querySelectorAll(".gl-phrase");
    let activePhraseEl = null;
    phraseEls.forEach((el) => {
      const isAct = Number(el.dataset.cidx) === activeCueIdx;
      el.classList.toggle("is-active", isAct);
      if (isAct) activePhraseEl = el;
    });

    if (activePhraseEl) {
      els.glPill.style.left = `${activePhraseEl.offsetLeft - 4}px`;
      els.glPill.style.top = `${activePhraseEl.offsetTop - 1}px`;
      els.glPill.style.width = `${activePhraseEl.offsetWidth + 8}px`;
      els.glPill.style.height = `${activePhraseEl.offsetHeight + 2}px`;
      els.glPill.classList.add("visible");
    } else {
      els.glPill.classList.remove("visible");
    }

    document.querySelectorAll(".cue-card").forEach((card, ci) => {
      card.classList.toggle("is-now", ci === activeCueIdx);
    });

    // Frame tilted Google Lyrics card smoothly
    const cardW = els.glCard.offsetWidth || 560;
    const cardH = els.glCard.offsetHeight || 520;
    const stageW = els.stageFrame.clientWidth || 420;
    const stageH = els.stageFrame.clientHeight || 740;

    const fitScale = Math.min((stageW * 0.94) / cardW, (stageH * 0.86) / cardH);
    const targetScale = Math.max(0.55, Math.min(1.35, fitScale * (state.zoom / 1.95) * 1.08));
    const sway = Math.sin(t * 0.7) * 1.2;
    const targetRx = state.tilt * 0.48 + sway * 0.4;
    const targetRy = -state.tilt * 0.85 + sway;
    const targetRz = -state.tilt * 0.25;
    const targetY = activePhraseEl ? Math.max(-35, Math.min(35, (cardH * 0.42 - activePhraseEl.offsetTop) * 0.14)) : 0;

    const alpha = dt > 0 ? 1 - Math.exp(-6.5 * dt) : 1;
    cam.x += (0 - cam.x) * alpha;
    cam.y += (targetY - cam.y) * alpha;
    cam.scale += (targetScale - cam.scale) * alpha;
    cam.rx += (targetRx - cam.rx) * alpha;
    cam.ry += (targetRy - cam.ry) * alpha;
    cam.rz += (targetRz - cam.rz) * alpha;

    els.cameraRig.style.transform =
      `scale(${cam.scale.toFixed(4)}) ` +
      `rotateX(${cam.rx.toFixed(2)}deg) ` +
      `rotateY(${cam.ry.toFixed(2)}deg) ` +
      `rotateZ(${cam.rz.toFixed(2)}deg) ` +
      `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0px)`;
  }

  function renderVsCodeStage(t, dt) {
    const isCute = state.renderMode === "cute";
    let { lines, activeLineIdx, popupInfo } = computeEditorState(t);

    if (lines.length === 0) {
      lines = [{ cueIndex: -1, fullText: "", visibleText: "", errors: "", completed: false, progress: 0 }];
      activeLineIdx = 0;
    }

    const completedSig = lines.map((l) => (l.completed ? "1" : "0")).join("");
    const lineKeys = lines.map((l) => l.cueIndex).join(",") + "|" + completedSig;
    const structureChanged = lineKeys !== lastLineKeys || activeLineIdx !== lastActiveLineIdx;

    if (structureChanged) {
      let html = "";
      lines.forEach((line, idx) => {
        const isActive = idx === activeLineIdx;
        const numStr = isCute ? String(idx + 1) : String(idx + 1).padStart(2, "0");
        const cls = isActive ? "code-line active" : "code-line dimmed";
        const inner = isActive ? "" : renderHighlightedHtml(line.visibleText, line.fullText, line.errors).html;
        const badgeHtml =
          !isActive && line.completed && line.badge
            ? `<span class="inline-badge badge-${escapeHtml(line.badgeTone || "blue")}">${escapeHtml(line.badge)}</span>`
            : "";
        html += `<div class="${cls}" data-line="${idx}"><span class="line-num">${numStr}</span><span class="line-content">${inner}</span>${badgeHtml}</div>`;
      });
      els.codeLines.innerHTML = html;
      lastLineKeys = lineKeys;
      lastActiveLineIdx = activeLineIdx;
    }

    const completedCount = lines.filter((l) => l.completed).length;
    if (isPlaying && isCute && cuteParticles && completedCount > lastCompletedCount) {
      const stageW = els.stageFrame.clientWidth || 420;
      const stageH = els.stageFrame.clientHeight || 740;
      cuteParticles.spawnConfetti(stageW * 0.56, stageH * 0.52, 16);
    }
    lastCompletedCount = completedCount;

    const lineEls = els.codeLines.querySelectorAll(".code-line");
    const activeEl = lineEls[activeLineIdx] || lineEls[0];
    const activeLine = lines[activeLineIdx];
    let caretOnError = false;
    let caretX = 120;
    let caretY = 40;

    if (activeEl && activeLine) {
      const contentEl = activeEl.querySelector(".line-content");
      const oldLen = contentEl.children.length;
      const newLen = activeLine.visibleText.length;
      const allowPop = isPlaying && state.keyAnim !== "none" && !structureChanged && newLen > oldLen && newLen - oldLen <= 4;
      const wordRange = isCute && !activeLine.completed ? getActiveWordRange(activeLine.visibleText) : null;

      const syncRes = syncActiveLineChars(
        contentEl,
        activeLine.visibleText,
        activeLine.fullText,
        activeLine.errors,
        allowPop,
        wordRange
      );
      caretOnError = syncRes.caretOnError;

      // Active line badge when completed
      const existingBadge = activeEl.querySelector(".inline-badge");
      if (activeLine.completed && activeLine.badge) {
        if (!existingBadge) {
          const b = document.createElement("span");
          b.className = `inline-badge badge-${activeLine.badgeTone || "blue"}`;
          b.textContent = activeLine.badge;
          activeEl.appendChild(b);
        }
      } else if (existingBadge) {
        existingBadge.remove();
      }

      const sig = `${activeLineIdx}:${newLen}`;
      if (isPlaying && sig !== lastTypedKeySignature) {
        lastTypedKeySignature = sig;
        playMechanicalTick(caretOnError);
      }

      // Smooth vertical scroll inside ideEditor for Cute Light mode
      let targetScrollY = 0;
      const edH = els.ideEditor.clientHeight || 360;
      if (isCute && activeEl.offsetTop + activeEl.offsetHeight > edH - 76) {
        targetScrollY = activeEl.offsetTop + activeEl.offsetHeight - (edH - 76);
      }
      cuteScrollY += (targetScrollY - cuteScrollY) * (dt > 0 ? 1 - Math.exp(-10 * dt) : 1);
      els.codeLines.style.transform = isCute ? `translateY(${-cuteScrollY.toFixed(1)}px)` : "";

      const xLocal = contentEl.offsetLeft + contentEl.offsetWidth;
      const yLocal = activeEl.offsetTop - (isCute ? cuteScrollY : 0) + 3;
      caretX = xLocal;
      caretY = yLocal;

      els.glowCursor.style.left = `${xLocal + 2}px`;
      els.glowCursor.style.top = `${yLocal}px`;
      els.glowCursor.classList.toggle("is-error", !isCute && caretOnError);
      els.glowCursor.classList.toggle("idle-blink", !isPlaying);

      if (syncRes.added) {
        els.caretBurst.style.left = `${xLocal + 2}px`;
        els.caretBurst.style.top = `${yLocal}px`;
        els.caretBurst.classList.toggle("is-error", !isCute && caretOnError);
        els.caretBurst.classList.remove("boom");
        void els.caretBurst.offsetWidth;
        els.caretBurst.classList.add("boom");
      }

      if (!isCute && sig !== lastReflSig) {
        lastReflSig = sig;
        const { classes } = getCharClasses(activeLine.visibleText, activeLine.fullText, activeLine.errors);
        let reflHtml = "";
        for (let ri = 0; ri < activeLine.visibleText.length; ri++) {
          reflHtml += `<span class="ch ${classes[ri]}">${escapeHtml(activeLine.visibleText[ri])}</span>`;
        }
        els.lineReflection.innerHTML = reflHtml;
        els.lineReflection.style.left = `${contentEl.offsetLeft}px`;
        els.lineReflection.style.top = `${activeEl.offsetTop + activeEl.offsetHeight + 1}px`;
        els.lineReflection.style.display = reflHtml ? "block" : "none";
      } else if (isCute) {
        els.lineReflection.style.display = "none";
      }

      // Floating Hover Tooltip in Cute Light mode
      if (isCute && activeLine.tooltipTop && activeLine.progress >= 0.35) {
        els.hoverTipTop.textContent = activeLine.tooltipTop;
        els.hoverTipSub.textContent = activeLine.tooltipSub || "";
        els.hoverTipSub.hidden = !activeLine.tooltipSub;
        els.hoverTip.style.left = `${Math.min(Math.max(40, xLocal - 90), 420)}px`;
        els.hoverTip.style.top = `${Math.max(6, yLocal - 44)}px`;
        els.hoverTip.hidden = false;
      } else {
        els.hoverTip.hidden = true;
      }

      if (popupInfo && popupInfo.items.length > 0) {
        els.acList.innerHTML = popupInfo.items
          .map(
            (item, idx) =>
              `<li class="ac-item ${idx === 0 ? "selected" : ""}">
                <span class="ac-left"><span class="ac-icon">◆</span>${escapeHtml(item.label)}</span>
                <span class="ac-hint">${escapeHtml(item.hint)}</span>
              </li>`
          )
          .join("");
        els.acPopup.style.left = `${Math.min(xLocal, 440)}px`;
        els.acPopup.style.top = `${yLocal + activeEl.offsetHeight + 2}px`;
        els.acPopup.hidden = false;
      } else {
        els.acPopup.hidden = true;
      }

      const activeCueIdx = activeLine.cueIndex;
      document.querySelectorAll(".cue-card").forEach((card, ci) => {
        card.classList.toggle("is-now", ci === activeCueIdx);
      });
    }

    const inZoomOut = !isCute && t >= state.zoomOutAt;
    els.ideTerminal.classList.toggle("active", inZoomOut);

    if (inZoomOut) {
      const termElapsed = t - state.zoomOutAt;
      const cmdLen = Math.floor(Math.min(1, termElapsed / 0.85) * state.termCmd.length);
      els.termCmd.textContent = state.termCmd.slice(0, cmdLen);
      els.termOut.textContent = termElapsed > 1.0 ? state.termOut : "";
      els.termErr.textContent = termElapsed > 1.45 ? state.termErr : "";
    } else {
      els.termCmd.textContent = "";
      els.termOut.textContent = "";
      els.termErr.textContent = "";
    }

    updateVsCodeCamera(t, dt, caretX, caretY, inZoomOut, isCute);
  }

  function updateVsCodeCamera(t, dt, caretX, caretY, inZoomOut, isCute) {
    const winW = els.ideWindow.offsetWidth || 680;
    const winH = els.ideWindow.offsetHeight || 480;
    const stageW = els.stageFrame.clientWidth || 420;
    const stageH = els.stageFrame.clientHeight || 740;

    let targetScale, targetX, targetY, targetRx, targetRy, targetRz;

    if (isCute) {
      const refW = stageH > stageW ? stageW : Math.min(stageW * 0.72, stageH * 1.15);
      targetScale = (refW / 375) * (state.zoom / 2.2);
      const focusX = Math.min(480, Math.max(190, caretX - 45));
      const focusY = Math.max(145, Math.min(315, 89 + caretY + 18));
      targetX = winW / 2 - focusX;
      targetY = winH / 2 - focusY;
      const sway = Math.sin(t * 0.9) * 0.55;
      targetRx = state.tilt * 0.36 + sway * 0.3;
      targetRy = state.tilt * 0.22 + sway * 0.7;
      targetRz = -state.tilt * 0.32;
    } else if (inZoomOut) {
      const fitScale = Math.min((stageW * 0.88) / winW, (stageH * 0.84) / winH);
      targetScale = Math.max(0.45, Math.min(1.15, fitScale));
      targetX = 0;
      targetY = 0;
      targetRx = state.tilt * 0.25;
      targetRy = state.tilt * 0.22;
      targetRz = -state.tilt * 0.35;
    } else {
      const refW = stageH > stageW ? stageW : Math.min(stageW * 0.8, stageH * 1.25);
      targetScale = (refW / 420) * state.zoom;
      const editorTopOffset = 68;
      const cx = caretX - 18;
      const cy = editorTopOffset + caretY;
      targetX = (winW / 2 - cx) * 0.94;
      targetY = (winH / 2 - cy) * 0.94;

      const sway = Math.sin(t * 0.85) * 1.1;
      targetRx = state.tilt * 0.78 + sway * 0.4;
      targetRy = state.tilt * 0.48 + sway;
      targetRz = -state.tilt * 0.48;
    }

    const alpha = dt > 0 ? 1 - Math.exp(-7.5 * dt) : 1;
    cam.x += (targetX - cam.x) * alpha;
    cam.y += (targetY - cam.y) * alpha;
    cam.scale += (targetScale - cam.scale) * alpha;
    cam.rx += (targetRx - cam.rx) * alpha;
    cam.ry += (targetRy - cam.ry) * alpha;
    cam.rz += (targetRz - cam.rz) * alpha;

    els.cameraRig.style.transform =
      `scale(${cam.scale.toFixed(4)}) ` +
      `rotateX(${cam.rx.toFixed(2)}deg) ` +
      `rotateY(${cam.ry.toFixed(2)}deg) ` +
      `rotateZ(${cam.rz.toFixed(2)}deg) ` +
      `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0px)`;
  }

  function renderStage(t, dt) {
    if (state.renderMode === "google") {
      renderGoogleLyrics(t, dt);
    } else {
      renderVsCodeStage(t, dt);
    }
  }

  function updateTimeReadout() {
    els.timeReadout.textContent = `${currentTime.toFixed(2)}s / ${state.totalDuration.toFixed(2)}s`;
    els.timelineSlider.max = state.totalDuration;
    els.timelineSlider.value = currentTime;
  }

  function tick(ts) {
    if (lastFrameTs === null) lastFrameTs = ts;
    const dt = Math.min(0.05, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    if (isPlaying) {
      if (audioEl && !audioEl.paused) {
        currentTime = audioEl.currentTime;
      } else {
        currentTime += dt;
      }

      if (currentTime >= state.totalDuration) {
        currentTime = state.totalDuration;
        setPlaying(false);
      }
    }

    renderStage(currentTime, dt);
    if (cuteParticles && els.particleCanvas) {
      const pW = els.stageFrame.clientWidth || 420;
      const pH = els.stageFrame.clientHeight || 740;
      if (els.particleCanvas.width !== pW || els.particleCanvas.height !== pH) {
        els.particleCanvas.width = pW;
        els.particleCanvas.height = pH;
      }
      const pCtx = els.particleCanvas.getContext("2d");
      cuteParticles.updateAndDraw(pCtx, pW, pH, dt, state.renderMode === "cute");
    }
    updateTimeReadout();
    requestAnimationFrame(tick);
  }

  function setPlaying(play) {
    isPlaying = play;
    els.playIcon.textContent = play ? "❚❚" : "▶";
    els.playLabel.textContent = play ? "Pause" : "Play";

    if (audioEl) {
      if (play) {
        audioEl.currentTime = currentTime;
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    }
  }

  function seekTo(sec) {
    currentTime = Math.max(0, Math.min(state.totalDuration, sec));
    lastLineKeys = "";
    lastActiveLineIdx = -1;
    lastCompletedCount = 0;
    lastReflSig = "";
    cuteScrollY = 0;
    if (cuteParticles) cuteParticles.reset();
    if (audioEl) audioEl.currentTime = currentTime;
    renderStage(currentTime, 0);
    updateTimeReadout();
  }

  function applyRenderMode(mode) {
    state.renderMode = mode;
    const isGoogle = mode === "google";
    const isCute = mode === "cute";
    els.glCard.hidden = !isGoogle;
    els.ideWindow.hidden = isGoogle;
    els.stageFrame.classList.toggle("theme-cute-light", isCute);
    els.ideMacbar.hidden = !isCute;
    els.ideActivity.hidden = !isCute;
    els.ideTerminal.hidden = isCute;
    if (!isCute) els.codeLines.style.transform = "";
    lastLineKeys = "";
    cuteScrollY = 0;
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
    applyVisualVars();
    renderStage(currentTime, 0);
  }

  function applyVisualVars() {
    document.documentElement.style.setProperty("--editor-font-size", `${state.fontSize}px`);
    document.documentElement.style.setProperty("--glow-strength", state.glow);
    document.documentElement.style.setProperty("--refl-opacity", state.reflection);
    document.documentElement.style.setProperty("--vig-opacity", state.vignette);
    els.ideEditor.dataset.keyAnim = state.keyAnim;

    els.glTitle.textContent = state.glTitle;
    els.glSubtitle.textContent = state.glSubtitle;
    els.macTitle.textContent = state.tabMain;
    els.tabMainName.textContent = state.tabMain;
    els.tabSecondName.textContent = state.tabSecond;
    els.tabBadge1.textContent = (state.tabMain || "").endsWith(".js") ? "JS" : "TS";
    els.tabBadge2.textContent = (state.tabSecond || "").endsWith(".css") ? "#" : "TS";
    const bcRoot = escapeHtml(state.bcPrefix || `src › ${state.tabMain}`);
    els.breadcrumbText.innerHTML = `${bcRoot} &rsaquo; <span class="bc-fn">fn</span> <span>${escapeHtml(state.bcSymbol)}</span>`;
    els.termPrompt.textContent = state.termPrompt;

    els.valZoom.textContent = `${state.zoom.toFixed(2)}x`;
    els.valTilt.textContent = `${state.tilt}°`;
    els.valGlow.textContent = state.glow.toFixed(1);
    els.valRefl.textContent = state.reflection.toFixed(2);
    els.valVig.textContent = state.vignette.toFixed(2);
    els.valFont.textContent = `${state.fontSize}px`;
  }

  function syncInputsFromState() {
    els.optGlTitle.value = state.glTitle;
    els.optGlSubtitle.value = state.glSubtitle;
    els.optTabMain.value = state.tabMain;
    els.optTabSecond.value = state.tabSecond;
    els.optBcSymbol.value = state.bcSymbol;
    els.optTermCmd.value = state.termCmd;
    els.optTermErr.value = state.termErr;
    els.optZoomOutAt.value = state.zoomOutAt;
    els.optTotalDuration.value = state.totalDuration;
    els.optZoom.value = state.zoom;
    els.optTilt.value = state.tilt;
    els.optGlow.value = state.glow;
    els.optRefl.value = state.reflection;
    els.optVig.value = state.vignette;
    els.optFont.value = state.fontSize;
    els.optKeyAnim.value = state.keyAnim;
    els.optKeySound.checked = state.keySound;
    applyVisualVars();
    applyRenderMode(state.renderMode);
    refreshJsonBox();
  }

  function base64ToUint8Array(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  function loadAudioSource(src, label, isCustom = false, bytes = null) {
    if (audioEl) {
      audioEl.pause();
      audioEl = null;
    }
    if (audioObjectUrl) {
      URL.revokeObjectURL(audioObjectUrl);
      audioObjectUrl = null;
    }
    if (!src) {
      hasCustomAudio = false;
      rawAudioBytes = null;
      els.audioStatus.textContent = "Belum ada audio (menggunakan timer internal).";
      els.clearAudioBtn.hidden = true;
      return;
    }

    let finalSrc = src;
    if (!isCustom && window.BUILTIN_AUDIO_B64 && window.BUILTIN_AUDIO_B64[src]) {
      rawAudioBytes = base64ToUint8Array(window.BUILTIN_AUDIO_B64[src]);
      const blob = new Blob([rawAudioBytes], { type: "video/mp4" });
      audioObjectUrl = URL.createObjectURL(blob);
      finalSrc = audioObjectUrl;
    } else if (bytes) {
      rawAudioBytes = bytes;
    }

    hasCustomAudio = isCustom;
    audioEl = new Audio(finalSrc);
    audioEl.preload = "auto";
    audioEl.addEventListener("loadedmetadata", () => {
      if (isCustom && isFinite(audioEl.duration) && audioEl.duration > 1) {
        state.totalDuration = Number(audioEl.duration.toFixed(1));
        els.optTotalDuration.value = state.totalDuration;
        updateTimeReadout();
      }
      els.audioStatus.textContent = `Aktif: ${label}`;
      els.clearAudioBtn.hidden = false;
    });
    audioEl.addEventListener("error", () => {
      els.audioStatus.textContent = "Audio bawaan tidak ditemukan (pakai upload manual).";
    });
    els.audioStatus.textContent = `Memuat: ${label}`;
    els.clearAudioBtn.hidden = false;
  }

  function renderCueList() {
    els.cueList.innerHTML = "";
    state.cues.forEach((cue, idx) => {
      const card = document.createElement("div");
      card.className = "cue-card";
      card.innerHTML = `
        <div class="cue-top">
          <span class="cue-idx">Line #${idx + 1}</span>
          <button class="cue-del-btn" data-del="${idx}" title="Hapus baris">✕</button>
        </div>
        <input type="text" class="cue-text-input" data-field="text" data-idx="${idx}" value="${escapeHtml(cue.text)}" placeholder="(baris kosong / jeda)" />
        <div class="cue-times">
          <label class="cue-mini-label">Mulai (s)
            <input type="number" step="0.1" min="0" data-field="start" data-idx="${idx}" value="${cue.start}" />
          </label>
          <label class="cue-mini-label">Durasi (s)
            <input type="number" step="0.1" min="0.1" data-field="dur" data-idx="${idx}" value="${cue.dur}" />
          </label>
          <label class="cue-mini-label">Aksi / Baris
            <select data-field="mode" data-idx="${idx}">
              <option value="type" ${cue.mode === "type" ? "selected" : ""}>Ketik / Highlight</option>
              <option value="erase" ${cue.mode === "erase" ? "selected" : ""}>Ketik & Hapus</option>
            </select>
          </label>
        </div>
        <div class="cue-times">
          <label class="cue-mini-label">Error Squiggle
            <input type="text" placeholder="mis. poison" data-field="errors" data-idx="${idx}" value="${escapeHtml(cue.errors || "")}" />
          </label>
          <label class="cue-mini-label">Popup Trigger
            <input type="text" placeholder="mis. medica" data-field="acTrigger" data-idx="${idx}" value="${escapeHtml(cue.acTrigger || "")}" />
          </label>
          <label class="cue-mini-label">Google Baris Baru
            <select data-field="breakAfter" data-idx="${idx}">
              <option value="true" ${cue.breakAfter !== false ? "selected" : ""}>Enter (Baris baru)</option>
              <option value="false" ${cue.breakAfter === false ? "selected" : ""}>Sebaris (Inline)</option>
            </select>
          </label>
        </div>
      `;
      els.cueList.appendChild(card);
    });

    updateSyncPointerLabel();
    refreshJsonBox();
  }

  function updateSyncPointerLabel() {
    if (syncPointer >= state.cues.length) {
      els.syncNextLabel.textContent = "Semua baris selesai di-stamp!";
    } else {
      const preview = (state.cues[syncPointer]?.text || "(spasi)").trim().slice(0, 28);
      els.syncNextLabel.textContent = `Baris #${syncPointer + 1}: ${preview}`;
    }
  }

  function refreshJsonBox() {
    const payload = {
      renderMode: state.renderMode,
      glTitle: state.glTitle,
      glSubtitle: state.glSubtitle,
      tabMain: state.tabMain,
      tabSecond: state.tabSecond,
      bcSymbol: state.bcSymbol,
      termPrompt: state.termPrompt,
      termCmd: state.termCmd,
      termOut: state.termOut,
      termErr: state.termErr,
      totalDuration: state.totalDuration,
      zoomOutAt: state.zoomOutAt,
      cues: state.cues
    };
    els.jsonBox.value = JSON.stringify(payload, null, 2);
  }

  function loadPreset(key, forceDefaultAudio = true) {
    const preset = window.CODE_LYRIC_PRESETS[key];
    if (!preset) return;
    if (els.presetSelect && Array.from(els.presetSelect.options).some((o) => o.value === key)) {
      els.presetSelect.value = key;
    }
    state.renderMode = preset.renderMode || "vscode";
    state.defaultAudio = preset.defaultAudio || "";
    state.glTitle = preset.glTitle || "Song Title";
    state.glSubtitle = preset.glSubtitle || "Artist";
    state.tabMain = preset.tabMain;
    state.tabSecond = preset.tabSecond;
    state.bcSymbol = preset.bcSymbol;
    state.bcPrefix = preset.bcPrefix || `src › ${preset.tabMain}`;
    state.termPrompt = preset.termPrompt;
    state.termCmd = preset.termCmd;
    state.termOut = preset.termOut;
    state.termErr = preset.termErr;
    state.totalDuration = preset.totalDuration;
    state.zoomOutAt = preset.zoomOutAt;
    state.cues = preset.cues.map((c) => ({ ...c }));
    syncPointer = 0;

    if (forceDefaultAudio && !hasCustomAudio) {
      if (state.defaultAudio) {
        loadAudioSource(state.defaultAudio, preset.audioLabel || "Audio Bawaan", false);
      } else {
        loadAudioSource("", "", false);
      }
    }

    syncInputsFromState();
    renderCueList();
    seekTo(0);
  }

  function convertRawLyricsToCues() {
    const rawLines = els.rawLyricsInput.value
      .split(/\r?\n/)
      .map((l) => l.trim());
    if (rawLines.every((l) => !l)) return;

    if (state.renderMode === "google") {
      const nonEmpty = rawLines.filter(Boolean);
      const total = Math.max(nonEmpty.length * 2.5 + 2, state.totalDuration);
      state.totalDuration = Number(total.toFixed(1));
      const step = Math.max(1.2, (state.totalDuration - 2) / Math.max(1, rawLines.length));
      state.cues = rawLines.map((line, idx) => ({
        start: Number((0.5 + idx * step).toFixed(2)),
        dur: Number((step * 0.9).toFixed(2)),
        mode: "type",
        breakAfter: true,
        text: line
      }));
      syncPointer = 0;
      syncInputsFromState();
      renderCueList();
      seekTo(0);
      return;
    }

    const filtered = rawLines.filter(Boolean);
    const fnName = (els.fnNameInput.value || "my_song").replace(/[^A-Za-z0-9_]/g, "_") || "my_song";
    const templates = [
      (s) => `  i.felt("${s}");`,
      (s) => `  and(my.mind.is("${s}"));`,
      (s) => `  await heart.keep("${s}");`,
      (s) => `  but.neverForget("${s}");`,
      (s) => `  return memory.of("${s}");`
    ];

    const total = Math.max(filtered.length * 3.0 + 4, state.totalDuration);
    state.totalDuration = Number(total.toFixed(1));
    state.zoomOutAt = Number((state.totalDuration - 3.0).toFixed(1));
    state.tabMain = `${fnName}.ts`;
    state.bcSymbol = fnName;
    state.termCmd = `npx tsc --noEmit ${fnName}.ts`;

    const cues = [
      {
        start: 0.0,
        dur: 0.8,
        mode: "type",
        text: `async function ${fnName}(feelings: Heart) {`,
        errors: "",
        acTrigger: "",
        acItems: ""
      }
    ];

    const usableSpan = Math.max(4, state.zoomOutAt - 1.5);
    const step = usableSpan / filtered.length;

    filtered.forEach((lyric, idx) => {
      const safe = lyric.replace(/"/g, '\\"');
      const start = Number((1.0 + idx * step).toFixed(2));
      const dur = Number(Math.max(1.2, step * 0.82).toFixed(2));
      cues.push({
        start,
        dur,
        mode: "type",
        text: templates[idx % templates.length](safe),
        errors: idx === filtered.length - 1 ? `"${safe}"` : "",
        acTrigger: "",
        acItems: ""
      });
    });

    cues.push({
      start: Number((state.zoomOutAt - 0.5).toFixed(2)),
      dur: 0.4,
      mode: "type",
      text: "}",
      errors: "",
      acTrigger: "",
      acItems: ""
    });

    state.cues = cues;
    syncPointer = 0;
    syncInputsFromState();
    renderCueList();
    seekTo(0);
  }

  async function toggleRecording() {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      alert("Browser Anda tidak mendukung tab recording. Gunakan OBS Studio atau Win+G.");
      return;
    }

    try {
      recordStream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 60 },
        audio: true,
        preferCurrentTab: true
      });
      recordedChunks = [];
      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : "video/webm";
      mediaRecorder = new MediaRecorder(recordStream, { mimeType });

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${state.bcSymbol || "code-lyric"}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);

        if (recordStream) {
          recordStream.getTracks().forEach((tr) => tr.stop());
          recordStream = null;
        }
        els.recordBtn.classList.remove("recording");
        els.recordBtn.textContent = "● Record";
      };

      mediaRecorder.start();
      els.recordBtn.classList.add("recording");
      els.recordBtn.textContent = "■ Stop Rec";
      document.body.classList.add("clean-stage");
      seekTo(0);
      setPlaying(true);
    } catch (_) {
      // User cancelled
    }
  }

  function bindEvents() {
    els.playPauseBtn.addEventListener("click", () => {
      if (currentTime >= state.totalDuration) seekTo(0);
      setPlaying(!isPlaying);
    });

    els.restartBtn.addEventListener("click", () => {
      seekTo(0);
      setPlaying(true);
    });

    els.timelineSlider.addEventListener("input", (e) => {
      seekTo(parseFloat(e.target.value));
    });

    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        const cur = els.presetSelect.value;
        if (mode === "google" && cur === "the_cure") {
          els.presetSelect.value = "the_cure_google";
          loadPreset("the_cure_google", false);
          return;
        }
        if (mode === "vscode" && cur === "the_cure_google") {
          els.presetSelect.value = "the_cure";
          loadPreset("the_cure", false);
          return;
        }
        if (mode === "google" && (cur === "ade_su_nikah" || cur === "ade_su_nikah_dark")) {
          els.presetSelect.value = "ade_su_nikah_google";
          loadPreset("ade_su_nikah_google", false);
          return;
        }
        if (mode === "vscode" && (cur === "ade_su_nikah" || cur === "ade_su_nikah_google")) {
          els.presetSelect.value = "ade_su_nikah_dark";
          loadPreset("ade_su_nikah_dark", false);
          return;
        }
        if (mode === "cute" && (cur === "ade_su_nikah_dark" || cur === "ade_su_nikah_google")) {
          els.presetSelect.value = "ade_su_nikah";
          loadPreset("ade_su_nikah", false);
          return;
        }
        applyRenderMode(mode);
      });
    });

    document.querySelectorAll(".aspect-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".aspect-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const val = btn.dataset.aspect;
        state.aspect = val;
        els.stageFrame.classList.remove("aspect-9-16", "aspect-16-9", "aspect-1-1");
        els.stageFrame.classList.add(`aspect-${val.replace(":", "-")}`);
      });
    });

    els.stageOnlyBtn.addEventListener("click", () => {
      document.body.classList.toggle("clean-stage");
    });
    els.exitCleanBtn.addEventListener("click", () => {
      document.body.classList.remove("clean-stage");
    });

    els.toggleSidebarBtn.addEventListener("click", () => {
      els.sidebar.classList.toggle("hidden");
    });

    els.downloadVideoBtn.addEventListener("click", async () => {
      if (!exporter) return;
      setPlaying(false);
      await exporter.exportVideo({
        state,
        rawAudioBytes,
        helpers: { computeEditorState, getCharClasses, getActiveWordRange },
        ui: {
          modal: els.exportModal,
          previewCanvas: els.exportPreviewCanvas,
          progressFill: els.exportProgressFill,
          statusText: els.exportStatusText,
          timeText: els.exportTimeText,
          badge: els.exportFormatBadge
        }
      });
    });

    els.cancelExportBtn.addEventListener("click", () => {
      if (exporter) exporter.cancel();
      els.exportModal.hidden = true;
    });

    els.recordBtn.addEventListener("click", toggleRecording);

    document.querySelectorAll(".stab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".stab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".stab-panel").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
      });
    });

    els.loadPresetBtn.addEventListener("click", () => {
      hasCustomAudio = false;
      loadPreset(els.presetSelect.value, true);
    });

    els.convertLyricsBtn.addEventListener("click", convertRawLyricsToCues);

    els.addCueBtn.addEventListener("click", () => {
      const last = state.cues[state.cues.length - 1];
      const nextStart = last ? Number((Number(last.start) + Number(last.dur) + 0.2).toFixed(1)) : 0;
      state.cues.push({
        start: nextStart,
        dur: 2.5,
        mode: "type",
        breakAfter: true,
        text: state.renderMode === "google" ? "New lyric phrase" : '  console.log("new line");',
        errors: "",
        acTrigger: "",
        acItems: ""
      });
      renderCueList();
    });

    els.cueList.addEventListener("input", (e) => {
      const idx = e.target.dataset.idx;
      const field = e.target.dataset.field;
      if (idx === undefined || !field) return;
      let val = e.target.type === "number" ? parseFloat(e.target.value) || 0 : e.target.value;
      if (field === "breakAfter") val = val === "true";
      state.cues[Number(idx)][field] = val;
      lastGlKey = "";
      refreshJsonBox();
    });

    els.cueList.addEventListener("click", (e) => {
      const del = e.target.dataset.del;
      if (del !== undefined) {
        state.cues.splice(Number(del), 1);
        lastGlKey = "";
        renderCueList();
      }
    });

    const mapTextField = (el, key) => {
      el.addEventListener("input", () => {
        state[key] = el.value;
        applyVisualVars();
        refreshJsonBox();
      });
    };
    mapTextField(els.optGlTitle, "glTitle");
    mapTextField(els.optGlSubtitle, "glSubtitle");
    mapTextField(els.optTabMain, "tabMain");
    mapTextField(els.optTabSecond, "tabSecond");
    mapTextField(els.optBcSymbol, "bcSymbol");
    mapTextField(els.optTermCmd, "termCmd");
    mapTextField(els.optTermErr, "termErr");

    els.optZoomOutAt.addEventListener("input", () => {
      state.zoomOutAt = parseFloat(els.optZoomOutAt.value) || 1;
      refreshJsonBox();
    });

    els.optTotalDuration.addEventListener("input", () => {
      state.totalDuration = Math.max(5, parseFloat(els.optTotalDuration.value) || 15);
      updateTimeReadout();
      refreshJsonBox();
    });

    const bindSlider = (el, key) => {
      el.addEventListener("input", () => {
        state[key] = parseFloat(el.value);
        applyVisualVars();
      });
    };
    bindSlider(els.optZoom, "zoom");
    bindSlider(els.optTilt, "tilt");
    bindSlider(els.optGlow, "glow");
    bindSlider(els.optRefl, "reflection");
    bindSlider(els.optVig, "vignette");
    bindSlider(els.optFont, "fontSize");

    els.optKeyAnim.addEventListener("change", () => {
      state.keyAnim = els.optKeyAnim.value;
      applyVisualVars();
    });

    els.optKeySound.addEventListener("change", () => {
      state.keySound = els.optKeySound.checked;
    });

    els.audioUpload.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      const url = URL.createObjectURL(file);
      loadAudioSource(url, file.name, true, bytes);
      audioObjectUrl = url;
    });

    els.clearAudioBtn.addEventListener("click", () => {
      els.audioUpload.value = "";
      loadAudioSource("", "", false);
    });

    const stampCurrentCue = () => {
      if (syncPointer >= state.cues.length) return;
      state.cues[syncPointer].start = Number(currentTime.toFixed(2));
      if (syncPointer > 0) {
        const prev = state.cues[syncPointer - 1];
        const gap = Math.max(0.3, state.cues[syncPointer].start - prev.start);
        prev.dur = Number(Math.min(prev.dur, gap).toFixed(2));
      }
      syncPointer++;
      renderCueList();
    };

    els.tapSyncBtn.addEventListener("click", stampCurrentCue);
    els.resetSyncPointerBtn.addEventListener("click", () => {
      syncPointer = 0;
      updateSyncPointerLabel();
    });

    els.exportJsonBtn.addEventListener("click", () => {
      refreshJsonBox();
      navigator.clipboard?.writeText(els.jsonBox.value);
      els.exportJsonBtn.textContent = "Copied!";
      setTimeout(() => (els.exportJsonBtn.textContent = "Copy JSON"), 1400);
    });

    els.downloadJsonBtn.addEventListener("click", () => {
      refreshJsonBox();
      const blob = new Blob([els.jsonBox.value], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${state.bcSymbol || "project"}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    });

    els.importJsonBtn.addEventListener("click", () => {
      try {
        const data = JSON.parse(els.jsonBox.value);
        Object.assign(state, data);
        lastGlKey = "";
        syncInputsFromState();
        renderCueList();
        seekTo(0);
      } catch (err) {
        alert("Format JSON tidak valid: " + err.message);
      }
    });

    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (currentTime >= state.totalDuration) seekTo(0);
        setPlaying(!isPlaying);
      } else if (e.key === "r" || e.key === "R") {
        seekTo(0);
        setPlaying(true);
      } else if (e.key === "f" || e.key === "F") {
        document.body.classList.toggle("clean-stage");
      } else if (e.key === "Escape") {
        document.body.classList.remove("clean-stage");
      } else if (e.key === "h" || e.key === "H") {
        els.sidebar.classList.toggle("hidden");
      } else if (e.key === "t" || e.key === "T") {
        stampCurrentCue();
      }
    });
  }

  bindEvents();
  loadPreset("ade_su_nikah", true);
  requestAnimationFrame(tick);
})();
