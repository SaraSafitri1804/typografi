(() => {
  const DARK_COLORS = {
    "tok-kw": "#c792ea",
    "tok-fn": "#82aaff",
    "tok-prop": "#7dd3fc",
    "tok-str": "#7ee7c6",
    "tok-type": "#ffcb6b",
    "tok-comment": "#546175",
    "tok-punc": "#94a3b8",
    "tok-plain": "#e2e8f0",
    "tok-err": "#ff5c7c"
  };

  const CUTE_COLORS = {
    "tok-kw": "#a855f7",
    "tok-fn": "#2563eb",
    "tok-prop": "#db2777",
    "tok-str": "#e11d48",
    "tok-type": "#ea580c",
    "tok-comment": "#94a3b8",
    "tok-punc": "#64748b",
    "tok-plain": "#1e293b",
    "tok-err": "#e11d48"
  };

  const BADGE_STYLES = {
    blue: { bg: "rgba(59, 130, 246, 0.13)", fg: "#2563eb", bd: "rgba(59, 130, 246, 0.28)" },
    green: { bg: "rgba(16, 185, 129, 0.14)", fg: "#059669", bd: "rgba(16, 185, 129, 0.30)" },
    red: { bg: "rgba(244, 63, 94, 0.12)", fg: "#e11d48", bd: "rgba(244, 63, 94, 0.28)" },
    amber: { bg: "rgba(245, 158, 11, 0.14)", fg: "#b45309", bd: "rgba(245, 158, 11, 0.30)" },
    pink: { bg: "rgba(236, 72, 153, 0.13)", fg: "#db2777", bd: "rgba(236, 72, 153, 0.28)" }
  };

  function getBaseColor(cls, isCute) {
    const pal = isCute ? CUTE_COLORS : DARK_COLORS;
    if (cls.includes("tok-err")) return pal["tok-err"];
    for (const k of Object.keys(pal)) {
      if (cls.includes(k)) return pal[k];
    }
    return pal["tok-plain"];
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawSquiggle(ctx, x, y, w, color = "#ff3b5c") {
    if (w <= 2) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    const step = 3.2;
    let cx = x;
    let up = true;
    ctx.moveTo(cx, y);
    while (cx < x + w) {
      const nx = Math.min(x + w, cx + step);
      const ny = up ? y - 1.6 : y + 1.6;
      ctx.lineTo(nx, ny);
      cx = nx;
      up = !up;
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawVignette(ctx, W, H, strength, isCute) {
    if (strength <= 0) return;
    ctx.save();
    const rad = Math.max(W, H) * 0.72;
    const grad = ctx.createRadialGradient(W / 2, H / 2, rad * 0.36, W / 2, H / 2, rad);
    if (isCute) {
      grad.addColorStop(0, "rgba(255,255,255,0)");
      grad.addColorStop(0.7, `rgba(244,114,182,${(0.08 * strength).toFixed(2)})`);
      grad.addColorStop(1, `rgba(203,213,225,${(0.42 * strength).toFixed(2)})`);
    } else {
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.65, `rgba(0,0,0,${(0.58 * strength).toFixed(2)})`);
      grad.addColorStop(1, `rgba(0,0,0,${(0.95 * strength).toFixed(2)})`);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function createCuteParticles() {
    const CONFETTI_PALETTE = ["#f472b6", "#a855f7", "#38bdf8", "#facc15", "#34d399", "#fb7185"];
    const petals = [];
    const confetti = [];
    let seeded = false;

    function ensureSeed(W, H) {
      if (seeded) return;
      seeded = true;
      for (let i = 0; i < 18; i++) {
        petals.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: -14 - Math.random() * 18,
          vy: 14 + Math.random() * 20,
          size: 5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 2.2,
          kind: i % 3 === 0 ? "heart" : "petal",
          alpha: 0.35 + Math.random() * 0.4
        });
      }
    }

    function spawnConfetti(x, y, count = 16) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 70 + Math.random() * 180;
        confetti.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          w: 4 + Math.random() * 5,
          h: 3 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          color: CONFETTI_PALETTE[i % CONFETTI_PALETTE.length],
          life: 0,
          maxLife: 0.75 + Math.random() * 0.55
        });
      }
    }

    function drawHeart(ctx, size) {
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.5, -s * 1.15, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.5, -s * 1.15, s, -s * 0.35, 0, s * 0.35);
      ctx.fill();
    }

    function updateAndDraw(ctx, W, H, dt, enabled) {
      ctx.clearRect(0, 0, W, H);
      if (!enabled) return;
      ensureSeed(W, H);

      const stepDt = Math.max(0.001, dt || 0.016);

      // Ambient petals & hearts
      petals.forEach((p) => {
        p.x += p.vx * stepDt;
        p.y += p.vy * stepDt;
        p.rot += p.vrot * stepDt;
        if (p.x < -20) p.x = W + 15;
        if (p.y > H + 20) {
          p.y = -15;
          p.x = Math.random() * W;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.kind === "heart" ? "#f472b6" : "#f9a8d4";
        if (p.kind === "heart") {
          drawHeart(ctx, p.size * 1.5);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Confetti bursts
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.life += stepDt;
        if (c.life >= c.maxLife) {
          confetti.splice(i, 1);
          continue;
        }
        c.vy += 260 * stepDt;
        c.x += c.vx * stepDt;
        c.y += c.vy * stepDt;
        c.rot += c.vrot * stepDt;

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = Math.max(0, 1 - c.life / c.maxLife);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
    }

    function reset() {
      confetti.length = 0;
    }

    return { spawnConfetti, updateAndDraw, reset };
  }

  window.createCuteParticles = createCuteParticles;

  function createExporter() {
    let cancelled = false;
    let activeRecorder = null;
    let activeAudioCtx = null;

    const edCanvas = document.createElement("canvas");
    edCanvas.width = 680 * 2;
    edCanvas.height = 560 * 2;
    const edCtx = edCanvas.getContext("2d");

    const reflCanvas = document.createElement("canvas");
    reflCanvas.width = 640 * 2;
    reflCanvas.height = 42 * 2;
    const reflCtx = reflCanvas.getContext("2d");

    const glCanvas = document.createElement("canvas");
    glCanvas.width = 560 * 2;
    glCanvas.height = 540 * 2;
    const glCtx = glCanvas.getContext("2d");

    function drawVsCodeSurface(t, state, helpers, scrollState) {
      const isCute = state.renderMode === "cute";
      const W = 680;
      const H = isCute ? 470 : 560;
      const ctx = edCtx;

      ctx.save();
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 680, 560);

      if (isCute) {
        ctx.fillStyle = "#ffffff";
        roundRectPath(ctx, 0, 0, W, H, 14);
        ctx.fill();
        ctx.strokeStyle = "rgba(15, 23, 42, 0.09)";
        ctx.stroke();
      } else {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, W, H);
      }

      let topOffset = 0;

      // macOS Title Bar in Cute Light mode
      if (isCute) {
        ctx.fillStyle = "#f8fafc";
        roundRectPath(ctx, 0, 0, W, 32, 14);
        ctx.fill();
        ctx.fillRect(0, 16, W, 16);
        const dots = ["#ff5f57", "#febc2e", "#28c840"];
        dots.forEach((col, di) => {
          ctx.beginPath();
          ctx.arc(18 + di * 16, 16, 5, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
        });
        ctx.font = '600 11px "Inter", sans-serif';
        ctx.fillStyle = "#475569";
        ctx.textAlign = "center";
        ctx.fillText(state.tabMain || "Kok_Masih_Rindu.js", W / 2, 20);
        ctx.textAlign = "left";
        ctx.strokeStyle = "rgba(15, 23, 42, 0.06)";
        ctx.beginPath();
        ctx.moveTo(0, 32);
        ctx.lineTo(W, 32);
        ctx.stroke();
        topOffset = 32;
      }

      // Tabs
      ctx.fillStyle = isCute ? "#f8fafc" : "#000000";
      ctx.fillRect(0, topOffset, W, 32);
      ctx.strokeStyle = isCute ? "rgba(15, 23, 42, 0.07)" : "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, topOffset + 32);
      ctx.lineTo(W, topOffset + 32);
      ctx.stroke();

      // Active Tab
      ctx.fillStyle = isCute ? "#ffffff" : "#07090f";
      ctx.fillRect(0, topOffset, 162, 32);
      ctx.fillStyle = isCute ? "#ec4899" : "#f59e0b";
      ctx.fillRect(0, topOffset, 162, 2);

      const isJs = (state.tabMain || "").endsWith(".js");
      ctx.font = '700 9px "JetBrains Mono", Consolas, monospace';
      if (isCute) {
        ctx.fillStyle = isJs ? "#fef08a" : "#e0f2fe";
        ctx.fillRect(10, topOffset + 10, 16, 13);
        ctx.fillStyle = isJs ? "#b45309" : "#0284c7";
        ctx.fillText(isJs ? "JS" : "TS", 12, topOffset + 20);
      } else {
        ctx.fillStyle = "#38bdf8";
        ctx.fillText("TS", 12, topOffset + 19);
      }
      ctx.font = '500 11px "JetBrains Mono", Consolas, monospace';
      ctx.fillStyle = isCute ? "#0f172a" : "#e6edf7";
      ctx.fillText(state.tabMain || "the_cure.ts", 32, topOffset + 20);
      ctx.beginPath();
      ctx.arc(146, topOffset + 16, 3, 0, Math.PI * 2);
      ctx.fillStyle = isCute ? "#ec4899" : "#f59e0b";
      ctx.fill();

      // Second Tab
      ctx.fillStyle = isCute ? "#64748b" : "#5a6478";
      ctx.fillText((state.tabSecond || "").endsWith(".css") ? "#" : "TS", 174, topOffset + 20);
      ctx.fillText(state.tabSecond || "antidote.d.ts", 190, topOffset + 20);

      // Breadcrumb
      const bcY = topOffset + 50;
      ctx.fillStyle = isCute ? "#ffffff" : "#000000";
      ctx.fillRect(0, topOffset + 33, W, 24);
      ctx.font = '400 11px "JetBrains Mono", Consolas, monospace';
      ctx.fillStyle = isCute ? "#94a3b8" : "#5b6577";
      const bcRoot = state.bcPrefix || `src  ›  ${state.tabMain}`;
      const bcPrefix = `${bcRoot}  ›  `;
      ctx.fillText(bcPrefix, isCute ? 46 : 16, bcY);
      const prefW = ctx.measureText(bcPrefix).width;
      ctx.fillStyle = isCute ? "#ec4899" : "#a78bfa";
      ctx.fillText("fn", (isCute ? 46 : 16) + prefW, bcY);
      ctx.fillStyle = isCute ? "#475569" : "#94a3b8";
      ctx.fillText(` ${state.bcSymbol}`, (isCute ? 46 : 16) + prefW + ctx.measureText("fn").width, bcY);

      const headerBottom = topOffset + 58;

      // Left Activity Bar in Cute Light mode
      if (isCute) {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, headerBottom, 34, H - headerBottom);
        ctx.strokeStyle = "rgba(15,23,42,0.06)";
        ctx.beginPath();
        ctx.moveTo(34, headerBottom);
        ctx.lineTo(34, H);
        ctx.stroke();
        const icons = ["❏", "⌕", "⎇", "▷", "⊞"];
        ctx.font = '400 13px "Inter", sans-serif';
        ctx.fillStyle = "#94a3b8";
        icons.forEach((ic, ii) => ctx.fillText(ic, 11, headerBottom + 24 + ii * 28));
      }

      // Compute lines
      let { lines, activeLineIdx, popupInfo } = helpers.computeEditorState(t);
      if (lines.length === 0) {
        lines = [{ cueIndex: -1, fullText: "", visibleText: "", errors: "", completed: false }];
        activeLineIdx = 0;
      }

      const fontSize = state.fontSize || 16;
      const lineHeight = fontSize * 1.72;
      const codeX = isCute ? 78 : 58;
      const numX = isCute ? 64 : 42;
      const baseStartY = headerBottom + 26;

      // Smooth vertical auto-scroll in Cute Light mode
      let targetScrollY = 0;
      const rawActiveY = baseStartY + activeLineIdx * lineHeight;
      if (isCute && rawActiveY > H - 95) {
        targetScrollY = rawActiveY - (H - 95);
      }
      scrollState.y += (targetScrollY - scrollState.y) * 0.22;

      // Clip editor body
      ctx.save();
      ctx.beginPath();
      ctx.rect(isCute ? 35 : 0, headerBottom, W - (isCute ? 35 : 0), H - headerBottom);
      ctx.clip();

      ctx.font = `400 ${fontSize}px "JetBrains Mono", Consolas, monospace`;

      let caretX = codeX;
      let caretY = baseStartY - scrollState.y;
      let caretOnError = false;
      let activeLineRef = null;

      lines.forEach((line, idx) => {
        const isActive = idx === activeLineIdx;
        const y = baseStartY + idx * lineHeight - scrollState.y;
        const numStr = isCute ? String(idx + 1) : String(idx + 1).padStart(2, "0");

        if (isActive) {
          activeLineRef = { line, y };
          ctx.fillStyle = isCute ? "rgba(244, 114, 182, 0.08)" : "rgba(255,255,255,0.04)";
          roundRectPath(ctx, isCute ? 40 : 14, y - fontSize * 1.05, W - (isCute ? 52 : 28), lineHeight, 4);
          ctx.fill();
        }

        // Line number
        ctx.save();
        ctx.font = `400 ${fontSize * 0.72}px "JetBrains Mono", Consolas, monospace`;
        ctx.fillStyle = isCute
          ? isActive ? "#f472b6" : "#cbd5e1"
          : isActive ? "#6b7892" : "#3b4354";
        ctx.textAlign = "right";
        ctx.fillText(numStr, numX, y);
        ctx.restore();

        const { classes, caretOnError: lineErr } = helpers.getCharClasses(
          line.visibleText,
          line.fullText,
          line.errors
        );

        const activeWordRange = isCute && isActive && !line.completed
          ? helpers.getActiveWordRange(line.visibleText)
          : null;

        const cue = line.cueIndex >= 0 ? state.cues[line.cueIndex] : null;
        const charDur = cue && line.fullText.length > 0 ? cue.dur / line.fullText.length : 0.08;

        ctx.save();
        if (!isActive && !isCute) {
          ctx.globalAlpha = 0.36;
          ctx.filter = "blur(0.9px)";
        }

        // Measure chars first so we can draw pink word box behind active word
        const widths = [];
        for (let ci = 0; ci < line.visibleText.length; ci++) {
          widths.push(ctx.measureText(line.visibleText[ci]).width);
        }

        if (activeWordRange && activeWordRange.end > activeWordRange.start) {
          let bx = codeX;
          for (let k = 0; k < activeWordRange.start; k++) bx += widths[k];
          let bw = 0;
          for (let k = activeWordRange.start; k < activeWordRange.end; k++) bw += widths[k];
          ctx.save();
          ctx.fillStyle = "rgba(244, 114, 182, 0.16)";
          ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
          ctx.lineWidth = 1;
          roundRectPath(ctx, bx - 2, y - fontSize * 0.96, bw + 4, fontSize * 1.24, 5);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        let xCursor = codeX;
        for (let ci = 0; ci < line.visibleText.length; ci++) {
          const ch = line.visibleText[ci];
          const cw = widths[ci];
          const cls = classes[ci];
          const color = getBaseColor(cls, isCute);

          let scale = 1;
          let yOff = 0;
          let alphaMul = 1;

          if (isActive && cue && cue.mode !== "erase" && state.keyAnim !== "none") {
            const appearT = cue.start + ci * charDur;
            const age = t - appearT;
            if (age >= 0 && age < 0.22) {
              const p = age / 0.22;
              const ease = 1 - Math.pow(1 - p, 3);
              if (state.keyAnim === "slide-up") {
                yOff = (1 - ease) * 6;
                alphaMul = ease;
              } else if (state.keyAnim === "impact") {
                scale = 1 + (1 - ease) * 0.36;
                yOff = (1 - ease) * -3;
                alphaMul = Math.min(1, p * 2.5);
              } else {
                scale = 1 + (1 - ease) * 0.28;
                yOff = (1 - ease) * 2.5;
                alphaMul = Math.min(1, p * 2.5);
              }
            }
          }

          ctx.save();
          if (alphaMul < 1) ctx.globalAlpha *= alphaMul;
          ctx.fillStyle = color;
          if (!isCute && state.glow > 0) {
            ctx.shadowColor = color;
            ctx.shadowBlur = (isActive ? 10 : 5) * state.glow;
          }
          ctx.translate(xCursor + cw / 2, y + yOff);
          if (scale !== 1) ctx.scale(scale, scale);
          ctx.fillText(ch, -cw / 2, 0);
          ctx.restore();

          if (cls.includes("tok-err")) {
            drawSquiggle(ctx, xCursor, y + 4, cw, isCute ? "#f43f5e" : "#ff3b5c");
          }

          xCursor += cw;
        }

        // Inline Result Badge in Cute Light mode
        if (line.completed && line.badge) {
          const st = BADGE_STYLES[line.badgeTone] || BADGE_STYLES.blue;
          ctx.save();
          ctx.font = `600 ${fontSize * 0.68}px "Inter", sans-serif`;
          const bw = ctx.measureText(line.badge).width + 16;
          const bx = xCursor + 10;
          ctx.fillStyle = st.bg;
          ctx.strokeStyle = st.bd;
          roundRectPath(ctx, bx, y - fontSize * 0.78, bw, fontSize * 1.05, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = st.fg;
          ctx.fillText(line.badge, bx + 8, y - 1);
          ctx.restore();
        }

        ctx.restore();

        if (isActive) {
          caretX = xCursor;
          caretY = y;
          caretOnError = lineErr;

          // Mirror reflection (Dark OLED mode only)
          if (!isCute && line.visibleText.length > 0 && state.reflection > 0) {
            reflCtx.save();
            reflCtx.setTransform(2, 0, 0, 2, 0, 0);
            reflCtx.clearRect(0, 0, 640, 42);
            reflCtx.font = `400 ${fontSize}px "JetBrains Mono", Consolas, monospace`;
            let rx = 0;
            for (let ri = 0; ri < line.visibleText.length; ri++) {
              const rch = line.visibleText[ri];
              const rcw = reflCtx.measureText(rch).width;
              reflCtx.fillStyle = getBaseColor(classes[ri], false);
              reflCtx.fillText(rch, rx, fontSize * 1.05);
              rx += rcw;
            }
            reflCtx.globalCompositeOperation = "destination-in";
            const g = reflCtx.createLinearGradient(0, 0, 0, fontSize * 1.4);
            g.addColorStop(0, "rgba(0,0,0,0)");
            g.addColorStop(0.25, "rgba(0,0,0,0.4)");
            g.addColorStop(1, "rgba(0,0,0,0.95)");
            reflCtx.fillStyle = g;
            reflCtx.fillRect(0, 0, 640, 42);
            reflCtx.restore();

            ctx.save();
            ctx.globalAlpha = state.reflection;
            ctx.filter = "blur(0.75px)";
            ctx.translate(codeX, y + 6);
            ctx.scale(1, -0.92);
            ctx.drawImage(reflCanvas, 0, 0, 640 * 2, 42 * 2, 0, -fontSize * 1.05, 640, 42);
            ctx.restore();
          }
        }
      });

      // Glowing Cursor
      ctx.save();
      ctx.fillStyle = isCute ? "#ec4899" : caretOnError ? "#ff6b8b" : "#ffffff";
      ctx.shadowColor = isCute ? "#f472b6" : caretOnError ? "#ff3b5c" : "#38bdf8";
      ctx.shadowBlur = (isCute ? 12 : 18) * state.glow;
      roundRectPath(ctx, caretX + 2, caretY - fontSize * 0.98, 3.5, fontSize * 1.32, 2);
      ctx.fill();
      ctx.restore();

      // Floating Hover Tooltip in Cute Light mode
      if (isCute && activeLineRef && activeLineRef.line.tooltipTop && activeLineRef.line.progress >= 0.35) {
        const tx = Math.min(Math.max(70, caretX - 95), 420);
        const ty = Math.max(headerBottom + 6, caretY - fontSize * 3.1);
        ctx.save();
        ctx.font = '600 10.5px "Inter", sans-serif';
        const w1 = ctx.measureText(activeLineRef.line.tooltipTop).width;
        const w2 = ctx.measureText(activeLineRef.line.tooltipSub || "").width;
        const tw = Math.max(w1, w2) + 22;
        const th = activeLineRef.line.tooltipSub ? 38 : 22;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "rgba(15, 23, 42, 0.12)";
        ctx.shadowColor = "rgba(15, 23, 42, 0.15)";
        ctx.shadowBlur = 16;
        roundRectPath(ctx, tx, ty, tw, th, 8);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.fillStyle = "#64748b";
        ctx.fillText(activeLineRef.line.tooltipTop, tx + 10, ty + 14);
        if (activeLineRef.line.tooltipSub) {
          ctx.fillStyle = "#0f172a";
          ctx.fillText(activeLineRef.line.tooltipSub, tx + 10, ty + 30);
        }
        ctx.restore();
      }

      // Autocomplete popup
      if (popupInfo && popupInfo.items.length > 0) {
        const px = Math.min(caretX, 430);
        const py = caretY + 12;
        const pw = 215;
        const ph = popupInfo.items.length * 24 + 8;
        ctx.save();
        ctx.fillStyle = isCute ? "#ffffff" : "rgba(18, 22, 32, 0.97)";
        ctx.strokeStyle = isCute ? "rgba(15, 23, 42, 0.12)" : "rgba(148, 163, 184, 0.28)";
        ctx.shadowColor = isCute ? "rgba(15, 23, 42, 0.14)" : "rgba(0,0,0,0.7)";
        ctx.shadowBlur = 18;
        roundRectPath(ctx, px, py, pw, ph, 6);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.stroke();

        popupInfo.items.forEach((item, ii) => {
          const iy = py + 4 + ii * 24;
          if (ii === 0) {
            ctx.fillStyle = isCute ? "rgba(244, 114, 182, 0.16)" : "#0f4c81";
            ctx.fillRect(px + 1, iy, pw - 2, 22);
          }
          ctx.font = `${ii === 0 ? 600 : 500} 11.5px "JetBrains Mono", Consolas, monospace`;
          ctx.fillStyle = isCute
            ? ii === 0 ? "#9d174d" : "#334155"
            : ii === 0 ? "#ffffff" : "#cbd5e1";
          ctx.fillText(`◆ ${item.label}`, px + 10, iy + 15);
          ctx.font = '400 10px "JetBrains Mono", Consolas, monospace';
          ctx.fillStyle = isCute
            ? ii === 0 ? "#be185d" : "#94a3b8"
            : ii === 0 ? "#bfdbfe" : "#64748b";
          ctx.textAlign = "right";
          ctx.fillText(item.hint, px + pw - 10, iy + 15);
          ctx.textAlign = "left";
        });
        ctx.restore();
      }

      ctx.restore(); // end clip

      // Terminal Panel (Dark OLED zoom-out only)
      const inZoomOut = !isCute && t >= state.zoomOutAt;
      if (inZoomOut) {
        const termY = 420;
        ctx.save();
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, termY, W, H - termY);
        ctx.strokeStyle = "rgba(255,255,255,0.09)";
        ctx.beginPath();
        ctx.moveTo(0, termY);
        ctx.lineTo(W, termY);
        ctx.stroke();

        ctx.font = '600 9.5px "JetBrains Mono", Consolas, monospace';
        ctx.fillStyle = "#525d73";
        ctx.fillText("PROBLEMS     OUTPUT", 16, termY + 18);
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText("TERMINAL", 146, termY + 18);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(146, termY + 22, 50, 1.5);
        ctx.fillStyle = "#525d73";
        ctx.fillText("PORTS", 214, termY + 18);

        const termElapsed = t - state.zoomOutAt;
        const cmdLen = Math.floor(Math.min(1, termElapsed / 0.85) * state.termCmd.length);
        ctx.font = '400 11px "JetBrains Mono", Consolas, monospace';
        ctx.fillStyle = "#34d399";
        ctx.fillText(state.termPrompt, 16, termY + 46);
        const pw = ctx.measureText(state.termPrompt + " ").width;
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(state.termCmd.slice(0, cmdLen), 16 + pw, termY + 46);

        if (termElapsed > 1.0) {
          ctx.fillStyle = "#64748b";
          ctx.fillText(state.termOut, 16, termY + 66);
        }
        if (termElapsed > 1.45) {
          ctx.fillStyle = "#ff5c7c";
          ctx.shadowColor = "#ff4d6d";
          ctx.shadowBlur = 8 * state.glow;
          ctx.fillText(state.termErr, 16, termY + 86);
        }
        ctx.restore();
      }

      ctx.restore();
      return { caretX, caretY, inZoomOut, edW: W, edH: H, completedCount: lines.filter((l) => l.completed).length };
    }

    function drawGoogleLyricsSurface(t, state, pillCam, dt) {
      const W = 560;
      const H = 540;
      const ctx = glCtx;
      ctx.save();
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const grad = ctx.createRadialGradient(W * 0.22, H * 0.18, 20, W * 0.5, H * 0.5, W * 0.8);
      grad.addColorStop(0, "rgba(45, 62, 88, 0.94)");
      grad.addColorStop(0.55, "rgba(20, 28, 42, 0.96)");
      grad.addColorStop(1, "rgba(12, 17, 27, 0.98)");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(148,163,184,0.18)";
      roundRectPath(ctx, 0, 0, W, H, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = '700 26px "Inter", system-ui, sans-serif';
      ctx.fillText(state.glTitle || "The Cure", 30, 50);
      ctx.fillStyle = "#94a3b8";
      ctx.font = '400 13px "Inter", system-ui, sans-serif';
      ctx.fillText(state.glSubtitle || "Song by Olivia Rodrigo", 30, 72);

      const chips = ["Overview", "Lyrics", "Other Recordings", "Lyrion"];
      let cx = 30;
      chips.forEach((label, i) => {
        ctx.font = '500 12.5px "Inter", system-ui, sans-serif';
        const tw = ctx.measureText(label).width;
        const cw = tw + 26;
        ctx.save();
        if (i === 3) ctx.globalAlpha = 0.45;
        ctx.fillStyle = i === 1 ? "rgba(56, 139, 253, 0.22)" : "rgba(255,255,255,0.08)";
        ctx.strokeStyle = i === 1 ? "rgba(96,165,250,0.75)" : "transparent";
        roundRectPath(ctx, cx, 88, cw, 28, 14);
        ctx.fill();
        if (i === 1) ctx.stroke();
        ctx.fillStyle = i === 1 ? "#e0f2fe" : "#cbd5e1";
        ctx.fillText(label, cx + 13, 106);
        ctx.restore();
        cx += cw + 8;
      });

      ctx.strokeStyle = "rgba(148,163,184,0.16)";
      ctx.beginPath();
      ctx.moveTo(30, 128);
      ctx.lineTo(W - 30, 128);
      ctx.stroke();

      let activeCueIdx = -1;
      for (let i = 0; i < state.cues.length; i++) {
        if (!state.cues[i].text) continue;
        if (t >= (Number(state.cues[i].start) || 0)) activeCueIdx = i;
      }

      const fontSize = Math.round((state.fontSize || 16) * 1.02);
      const lineH = fontSize * 1.56;
      ctx.font = `400 ${fontSize}px "Inter", system-ui, sans-serif`;

      let ly = 160;
      let lx = 30;
      const items = [];
      let activeRect = null;

      state.cues.forEach((cue, idx) => {
        if (!cue.text) {
          ly += lineH * 0.65;
          lx = 30;
          return;
        }
        const pw = ctx.measureText(cue.text).width;
        if (lx + pw > W - 30) {
          ly += lineH;
          lx = 30;
        }
        const rect = { x: lx - 5, y: ly - fontSize * 0.94, w: pw + 10, h: fontSize * 1.28, text: cue.text, tx: lx, ty: ly, isActive: idx === activeCueIdx };
        items.push(rect);
        if (rect.isActive) activeRect = rect;

        if (cue.breakAfter !== false) {
          ly += lineH;
          lx = 30;
        } else {
          lx += pw + 6;
        }
      });

      if (activeRect) {
        const a = dt > 0 ? 1 - Math.exp(-12 * dt) : 1;
        if (!pillCam.init) {
          pillCam.x = activeRect.x;
          pillCam.y = activeRect.y;
          pillCam.w = activeRect.w;
          pillCam.h = activeRect.h;
          pillCam.init = true;
        } else {
          pillCam.x += (activeRect.x - pillCam.x) * a;
          pillCam.y += (activeRect.y - pillCam.y) * a;
          pillCam.w += (activeRect.w - pillCam.w) * a;
          pillCam.h += (activeRect.h - pillCam.h) * a;
        }

        ctx.save();
        const pg = ctx.createLinearGradient(pillCam.x, pillCam.y, pillCam.x + pillCam.w, pillCam.y + pillCam.h);
        pg.addColorStop(0, "rgba(255,255,255,0.23)");
        pg.addColorStop(1, "rgba(186,214,255,0.13)");
        ctx.fillStyle = pg;
        ctx.strokeStyle = "rgba(255,255,255,0.3)";
        ctx.shadowColor = "rgba(186,214,255,0.35)";
        ctx.shadowBlur = 18 * state.glow;
        roundRectPath(ctx, pillCam.x, pillCam.y, pillCam.w, pillCam.h, 9);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      items.forEach((it) => {
        ctx.save();
        ctx.font = `${it.isActive ? 500 : 400} ${fontSize}px "Inter", system-ui, sans-serif`;
        ctx.fillStyle = it.isActive ? "#ffffff" : "#b8c4d6";
        if (it.isActive && state.glow > 0) {
          ctx.shadowColor = "rgba(255,255,255,0.72)";
          ctx.shadowBlur = 12 * state.glow;
        }
        ctx.fillText(it.text, it.tx, it.ty);
        ctx.restore();
      });

      ctx.restore();
      return { cardW: W, cardH: H };
    }

    async function exportVideo({ state, rawAudioBytes, helpers, ui }) {
      cancelled = false;
      const dims =
        state.aspect === "16:9"
          ? { w: 1280, h: 720 }
          : state.aspect === "1:1"
          ? { w: 1080, h: 1080 }
          : { w: 720, h: 1280 };

      const canvas = ui.previewCanvas;
      canvas.width = dims.w;
      canvas.height = dims.h;
      const ctx = canvas.getContext("2d");

      const pCanvas = document.createElement("canvas");
      pCanvas.width = dims.w;
      pCanvas.height = dims.h;
      const pCtx = pCanvas.getContext("2d");
      const particles = createCuteParticles();

      ui.modal.hidden = false;
      ui.statusText.textContent = "Menyiapkan audio & encoder...";
      ui.progressFill.style.width = "0%";
      ui.timeText.textContent = `0.0s / ${state.totalDuration.toFixed(1)}s`;

      let audioStreamTrack = null;
      let audioSource = null;
      let audioMonitorGain = null;
      if (rawAudioBytes && rawAudioBytes.byteLength > 0) {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          activeAudioCtx = new AudioCtx();
          if (activeAudioCtx.state === "suspended") await activeAudioCtx.resume();
          const audioBuf = rawAudioBytes.buffer.slice(
            rawAudioBytes.byteOffset,
            rawAudioBytes.byteOffset + rawAudioBytes.byteLength
          );
          const decoded = await activeAudioCtx.decodeAudioData(audioBuf);
          const dest = activeAudioCtx.createMediaStreamDestination();
          audioSource = activeAudioCtx.createBufferSource();
          audioSource.buffer = decoded;
          audioSource.connect(dest);

          // Keep WebAudio clock pumping cleanly in Chromium without blasting speaker
          audioMonitorGain = activeAudioCtx.createGain();
          audioMonitorGain.gain.value = 0.001;
          audioSource.connect(audioMonitorGain);
          audioMonitorGain.connect(activeAudioCtx.destination);

          audioStreamTrack = dest.stream.getAudioTracks()[0];
        } catch (err) {
          console.warn("Audio decode fallback:", err);
        }
      }

      if (cancelled) return;

      const videoStream = canvas.captureStream(60);
      const tracks = [...videoStream.getVideoTracks()];
      if (audioStreamTrack) tracks.push(audioStreamTrack);
      const combinedStream = new MediaStream(tracks);

      const candidates = audioStreamTrack
        ? [
            { mime: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
            { mime: "video/mp4;codecs=avc1.42E01E,opus", ext: "mp4" },
            { mime: "video/webm;codecs=vp9,opus", ext: "webm" },
            { mime: "video/webm;codecs=vp8,opus", ext: "webm" },
            { mime: "video/webm", ext: "webm" }
          ]
        : [
            { mime: "video/mp4;codecs=avc1.42E01E", ext: "mp4" },
            { mime: "video/mp4", ext: "mp4" },
            { mime: "video/webm;codecs=vp9", ext: "webm" },
            { mime: "video/webm", ext: "webm" }
          ];
      const chosen = candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) || { mime: "video/webm", ext: "webm" };
      ui.badge.textContent = `${dims.w}×${dims.h} · ${chosen.ext.toUpperCase()}${audioStreamTrack ? " + AUDIO" : ""}`;

      const chunks = [];
      activeRecorder = new MediaRecorder(combinedStream, {
        mimeType: chosen.mime,
        videoBitsPerSecond: 6_500_000
      });

      activeRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      const finishPromise = new Promise((resolve) => {
        activeRecorder.onstop = () => {
          if (!cancelled && chunks.length > 0) {
            const blob = new Blob(chunks, { type: chosen.mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${state.bcSymbol || "code-lyric"}.${chosen.ext}`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 6000);
          }
          combinedStream.getTracks().forEach((tr) => tr.stop());
          if (activeAudioCtx) {
            activeAudioCtx.close().catch(() => {});
            activeAudioCtx = null;
          }
          resolve();
        };
      });

      const isCute = state.renderMode === "cute";
      const initRefW = dims.h > dims.w ? dims.w : Math.min(dims.w * 0.72, dims.h * 1.15);
      const expCam = {
        x: 0,
        y: 0,
        scale: isCute ? (initRefW / 375) * (state.zoom / 2.2) : (initRefW / 420) * state.zoom,
        rz: (-state.tilt * 0.34) * (Math.PI / 180)
      };
      const pillCam = { init: false, x: 0, y: 0, w: 0, h: 0 };
      const scrollState = { y: 0 };
      let lastCompleted = 0;

      activeRecorder.start(250);
      let audioStartTime = 0;
      if (audioSource && activeAudioCtx) {
        audioStartTime = activeAudioCtx.currentTime;
        audioSource.start(audioStartTime, 0);
      }

      ui.statusText.textContent = audioStreamTrack
        ? "Merender video + audio..."
        : "Merender video (tanpa audio)...";

      const startPerf = performance.now();
      let lastPerf = startPerf;

      function step(now) {
        if (cancelled) {
          if (activeRecorder && activeRecorder.state === "recording") activeRecorder.stop();
          return;
        }
        const t = audioSource && activeAudioCtx
          ? Math.max(0, activeAudioCtx.currentTime - audioStartTime)
          : (now - startPerf) / 1000;
        const dt = Math.min(0.05, (now - lastPerf) / 1000);
        lastPerf = now;

        ctx.fillStyle = isCute ? "#f6f7fb" : "#000000";
        ctx.fillRect(0, 0, dims.w, dims.h);

        if (state.renderMode === "google") {
          const { cardW, cardH } = drawGoogleLyricsSurface(t, state, pillCam, dt);
          const fitScale = Math.min((dims.w * 0.9) / cardW, (dims.h * 0.84) / cardH);
          const targetScale = fitScale * (state.zoom / 2.2) * 1.05;
          const sway = Math.sin(t * 0.7) * 0.8;
          const targetRz = (-state.tilt * 0.3 + sway) * (Math.PI / 180);

          const a = dt > 0 ? 1 - Math.exp(-6.5 * dt) : 1;
          expCam.scale += (targetScale - expCam.scale) * a;
          expCam.rz += (targetRz - expCam.rz) * a;

          ctx.save();
          ctx.translate(dims.w / 2, dims.h / 2);
          ctx.rotate(expCam.rz);
          ctx.scale(expCam.scale, expCam.scale);
          ctx.transform(1, 0.04, -0.05, 0.96, 0, 0);
          ctx.drawImage(glCanvas, 0, 0, cardW * 2, cardH * 2, -cardW / 2, -cardH / 2, cardW, cardH);
          ctx.restore();
        } else {
          const { caretX, caretY, inZoomOut, edW, edH, completedCount } = drawVsCodeSurface(t, state, helpers, scrollState);
          if (isCute && completedCount > lastCompleted) {
            lastCompleted = completedCount;
            particles.spawnConfetti(dims.w * 0.56, dims.h * 0.52, 16);
          }

          let targetScale, targetX, targetY, targetRz;
          if (isCute) {
            const refW = dims.h > dims.w ? dims.w : Math.min(dims.w * 0.72, dims.h * 1.15);
            targetScale = (refW / 375) * (state.zoom / 2.2);
            const focusX = Math.min(480, Math.max(190, caretX - 45));
            const focusY = Math.max(145, Math.min(315, caretY + 18));
            targetX = edW / 2 - focusX;
            targetY = edH / 2 - focusY;
            const sway = Math.sin(t * 0.9) * 0.5;
            targetRz = (-state.tilt * 0.32 + sway) * (Math.PI / 180);
          } else if (inZoomOut) {
            targetScale = Math.min((dims.w * 0.9) / edW, (dims.h * 0.84) / edH);
            targetX = 0;
            targetY = 0;
            targetRz = (-state.tilt * 0.35) * (Math.PI / 180);
          } else {
            const refW = dims.h > dims.w ? dims.w : Math.min(dims.w * 0.8, dims.h * 1.25);
            targetScale = (refW / 420) * state.zoom;
            targetX = edW / 2 - (caretX - 18);
            targetY = edH / 2 - caretY;
            const sway = Math.sin(t * 0.85) * 0.6;
            targetRz = (-state.tilt * 0.48 + sway) * (Math.PI / 180);
          }

          const a = dt > 0 ? 1 - Math.exp(-7.5 * dt) : 1;
          expCam.x += (targetX - expCam.x) * a;
          expCam.y += (targetY - expCam.y) * a;
          expCam.scale += (targetScale - expCam.scale) * a;
          expCam.rz += (targetRz - expCam.rz) * a;

          ctx.save();
          ctx.translate(dims.w / 2, dims.h / 2);
          ctx.scale(expCam.scale, expCam.scale);
          ctx.rotate(expCam.rz);
          ctx.transform(1, isCute ? -0.025 : -0.04, isCute ? 0.035 : 0.06, 0.96, 0, 0);
          ctx.translate(expCam.x, expCam.y);
          ctx.drawImage(edCanvas, 0, 0, edW * 2, edH * 2, -edW / 2, -edH / 2, edW, edH);
          ctx.restore();

          if (isCute) {
            particles.updateAndDraw(pCtx, dims.w, dims.h, dt, true);
            ctx.drawImage(pCanvas, 0, 0);
          }
        }

        drawVignette(ctx, dims.w, dims.h, state.vignette, isCute);

        const pct = Math.min(100, (t / state.totalDuration) * 100);
        ui.progressFill.style.width = `${pct.toFixed(1)}%`;
        ui.timeText.textContent = `${Math.min(t, state.totalDuration).toFixed(1)}s / ${state.totalDuration.toFixed(1)}s`;

        if (t >= state.totalDuration) {
          ui.statusText.textContent = "Menyimpan file video...";
          if (audioSource) {
            try { audioSource.stop(); } catch (_) {}
          }
          if (activeRecorder && activeRecorder.state === "recording") {
            activeRecorder.stop();
          }
          return;
        }
        requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
      await finishPromise;
      ui.modal.hidden = true;
    }

    function cancel() {
      cancelled = true;
      if (activeRecorder && activeRecorder.state === "recording") {
        activeRecorder.stop();
      }
      if (activeAudioCtx) {
        activeAudioCtx.close().catch(() => {});
        activeAudioCtx = null;
      }
    }

    return { exportVideo, cancel };
  }

  window.createCodeLyricExporter = createExporter;
})();
