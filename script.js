// QuimiQuadro Studio — Lógica Principal (Tabela Periódica Rica: Linus Pauling, Estado Físico e Eletronegatividade)
(function () {
  const state = {
    mode: 'off', // 'off' | 'theory' | 'lab'
    tool: 'none', // Trava de segurança ativa até selecionar ferramenta
    layer: 'notes', // 'notes' | 'base'
    color: '#1e293b',
    reagentColor: 'rgba(56, 189, 248, 0.45)',
    penSize: 4,
    penTip: 'round',
    zoom: 1,
    fontScale: 1,
    isDrawing: false,
    points: [],
    history: { notes: [], base: [] }
  };

  let canvasBase, ctxBase, canvasNotes, ctxNotes, objectsLayer, standbyScreen, sidebar, panelTheory, panelLab, stage;

  function init() {
    canvasBase = document.getElementById('canvas-base');
    ctxBase = canvasBase ? canvasBase.getContext('2d') : null;
    canvasNotes = document.getElementById('canvas-notes');
    ctxNotes = canvasNotes ? canvasNotes.getContext('2d') : null;
    objectsLayer = document.getElementById('objects-layer');
    standbyScreen = document.getElementById('standby-screen');
    sidebar = document.getElementById('sidebar');
    panelTheory = document.getElementById('panel-theory');
    panelLab = document.getElementById('panel-lab');
    stage = document.getElementById('canvas-stage');

    if (canvasBase && canvasNotes) {
      saveSnapshot('base');
      saveSnapshot('notes');
    }

    bindEvents();
    buildPeriodicTable();
  }

  function updateStatus(modeText, toolText, hintText) {
    const elMode = document.getElementById('status-mode');
    const elTool = document.getElementById('status-tool');
    const elHint = document.getElementById('status-hint');
    if (modeText && elMode) elMode.textContent = modeText;
    if (toolText && elTool) elTool.textContent = toolText;
    if (hintText && elHint) elHint.textContent = hintText;
  }

  function selectTool(toolName) {
    state.tool = toolName;
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tool === toolName);
    });

    if (!canvasBase || !canvasNotes) return;

    if (toolName === 'none') {
      canvasBase.style.pointerEvents = 'none';
      canvasNotes.style.pointerEvents = 'none';
      updateStatus(null, 'Ferramenta: Selecionar / Mover (Escrita travada)', 'Arraste objetos no quadro ou escolha uma caneta.');
    } else {
      canvasBase.style.pointerEvents = state.layer === 'base' ? 'auto' : 'none';
      canvasNotes.style.pointerEvents = state.layer === 'notes' ? 'auto' : 'none';
      updateStatus(null, `Ferramenta Ativa: ${toolName.toUpperCase()}`, 'Clique e arraste no quadro para desenhar.');
    }
  }

  function setMode(newMode) {
    state.mode = newMode;
    document.querySelectorAll('.mode-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.mode === newMode);
    });

    if (newMode === 'off') {
      if (standbyScreen) standbyScreen.classList.remove('hidden');
      if (sidebar) sidebar.classList.add('hidden');
      selectTool('none');
      updateStatus('Modo: Quadro Apagado', 'Ferramenta: Bloqueada', 'Selecione um modo para iniciar.');
      return;
    }

    if (standbyScreen) standbyScreen.classList.add('hidden');
    if (sidebar) sidebar.classList.remove('hidden');
    if (panelTheory) panelTheory.classList.toggle('hidden', newMode !== 'theory');
    if (panelLab) panelLab.classList.toggle('hidden', newMode !== 'lab');

    selectTool('none');
    const label = newMode === 'theory' ? 'Aula Teórica' : 'Aula de Laboratório';
    updateStatus(`Modo: ${label}`, 'Ferramenta: Nenhuma (Selecione à esquerda)', 'Quadro pronto. Escolha caneta, vidraria ou estrutura.');
  }

  window.setMode = setMode;
  window.selectTool = selectTool;

  function getActiveCanvas() {
    return state.layer === 'base' ? canvasBase : canvasNotes;
  }

  function getActiveCtx() {
    return state.layer === 'base' ? ctxBase : ctxNotes;
  }

  function getCoords(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
      pressure: e.pressure && e.pressure > 0 ? e.pressure : 0.5
    };
  }

  function configureStroke(ctx, pressure) {
    ctx.strokeStyle = state.color;
    ctx.fillStyle = state.color;
    ctx.lineCap = state.penTip === 'calligraphy' ? 'butt' : 'round';
    ctx.lineJoin = 'round';

    if (state.tool === 'marker') {
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = state.penSize * 4;
    } else {
      ctx.globalAlpha = 1;
      const pressureFactor = state.penTip === 'fine' ? 0.7 : (0.75 + pressure * 0.6);
      ctx.lineWidth = Math.max(1.5, state.penSize * pressureFactor);
    }
  }

  function startDraw(e) {
    if (state.mode === 'off' || state.tool === 'none') return;
    if (e.cancelable) e.preventDefault();

    const canvas = getActiveCanvas();
    const ctx = getActiveCtx();
    const pt = getCoords(e, canvas);

    if (state.tool === 'text') {
      const txt = prompt('Digite o texto ou fórmula (ex: H₂SO₄, ΔH = -285 kJ/mol):');
      if (txt) {
        createBoardItem(`<div style="font-size:24px; font-weight:700; color:${state.color}; padding:4px 8px;">${txt}</div>`, pt.x, pt.y);
      }
      return;
    }

    if (canvas.setPointerCapture && e.pointerId !== undefined) {
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }

    state.isDrawing = true;
    state.points = [pt];
    saveSnapshot(state.layer);

    if (state.tool === 'eraser') {
      eraseAt(ctx, pt);
      return;
    }

    ctx.save();
    configureStroke(ctx, pt.pressure);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function eraseAt(ctx, pt) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, state.penSize * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function moveDraw(e) {
    if (!state.isDrawing) return;
    if (e.cancelable) e.preventDefault();

    const canvas = getActiveCanvas();
    const ctx = getActiveCtx();
    const pt = getCoords(e, canvas);
    state.points.push(pt);

    if (state.tool === 'eraser') {
      const prev = state.points[state.points.length - 2] || pt;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = state.penSize * 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const len = state.points.length;
    ctx.save();
    configureStroke(ctx, pt.pressure);
    ctx.beginPath();

    if (len === 2) {
      const p0 = state.points[0];
      const p1 = state.points[1];
      const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(mid.x, mid.y);
    } else if (len >= 3) {
      const p1 = state.points[len - 3];
      const p2 = state.points[len - 2];
      const p3 = state.points[len - 1];
      const mid1 = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const mid2 = { x: (p2.x + p3.x) / 2, y: (p2.y + p3.y) / 2 };
      ctx.moveTo(mid1.x, mid1.y);
      ctx.quadraticCurveTo(p2.x, p2.y, mid2.x, mid2.y);
    }

    ctx.stroke();
    ctx.restore();
  }

  function endDraw(e) {
    if (!state.isDrawing) return;
    state.isDrawing = false;

    const canvas = getActiveCanvas();
    if (canvas && canvas.releasePointerCapture && e && e.pointerId !== undefined) {
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }

    if (state.tool !== 'eraser' && state.points.length >= 2) {
      const ctx = getActiveCtx();
      const len = state.points.length;
      const prev = state.points[len - 2];
      const last = state.points[len - 1];
      const mid = { x: (prev.x + last.x) / 2, y: (prev.y + last.y) / 2 };

      ctx.save();
      configureStroke(ctx, last.pressure);
      ctx.beginPath();
      ctx.moveTo(mid.x, mid.y);
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    }

    if (state.tool === 'smart-shape' && state.points.length > 5) {
      beautifyShape(state.points);
    }
    state.points = [];
  }

  function beautifyShape(pts) {
    const ctx = getActiveCtx();
    restoreLastSnapshot(state.layer, false);
    saveSnapshot(state.layer);

    const first = pts[0];
    const last = pts[pts.length - 1];
    const distEnds = Math.hypot(last.x - first.x, last.y - first.y);

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(p => {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    });

    const width = maxX - minX;
    const height = maxY - minY;
    const diag = Math.hypot(width, height);

    ctx.save();
    ctx.strokeStyle = state.color;
    ctx.lineWidth = state.penSize;
    ctx.lineCap = 'round';

    if (distEnds < diag * 0.25 && diag > 30) {
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const r = (width + height) / 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function saveSnapshot(layerName) {
    const canvas = layerName === 'base' ? canvasBase : canvasNotes;
    if (!canvas) return;
    state.history[layerName].push(canvas.toDataURL());
    if (state.history[layerName].length > 20) state.history[layerName].shift();
  }

  function restoreLastSnapshot(layerName, pop = true) {
    const stack = state.history[layerName];
    if (!stack || stack.length === 0) return;
    const dataUrl = pop ? stack.pop() : stack[stack.length - 1];
    const canvas = layerName === 'base' ? canvasBase : canvasNotes;
    const ctx = layerName === 'base' ? ctxBase : ctxNotes;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = dataUrl;
  }

  function getStampSVG(type) {
    const liq = state.reagentColor;
    const stroke = '#334155';
    const svgs = {
      'beaker': `<svg width="90" height="110" viewBox="0 0 90 110"><path d="M18 15 L18 95 Q18 102 25 102 L65 102 Q72 102 72 95 L72 15" fill="none" stroke="${stroke}" stroke-width="3"/><rect x="20" y="55" width="50" height="45" fill="${liq}"/><line x1="25" y1="40" x2="40" y2="40" stroke="${stroke}" stroke-width="2"/><line x1="25" y1="60" x2="40" y2="60" stroke="${stroke}" stroke-width="2"/><line x1="25" y1="80" x2="40" y2="80" stroke="${stroke}" stroke-width="2"/><text x="24" y="12" font-size="10" fill="${stroke}">Béquer</text></svg>`,
      'erlenmeyer': `<svg width="100" height="115" viewBox="0 0 100 115"><polygon points="38,15 62,15 62,38 85,100 15,100 38,38" fill="none" stroke="${stroke}" stroke-width="3"/><polygon points="27,70 73,70 83,98 17,98" fill="${liq}"/><text x="20" y="12" font-size="10" fill="${stroke}">Erlenmeyer</text></svg>`,
      'volumetric': `<svg width="95" height="125" viewBox="0 0 95 125"><circle cx="47" cy="85" r="30" fill="${liq}" stroke="${stroke}" stroke-width="3"/><rect x="41" y="15" width="12" height="42" fill="none" stroke="${stroke}" stroke-width="3"/><line x1="36" y1="35" x2="58" y2="35" stroke="#dc2626" stroke-width="2"/><text x="15" y="12" font-size="10" fill="${stroke}">Balão Vol.</text></svg>`,
      'round-flask': `<svg width="95" height="115" viewBox="0 0 95 115"><circle cx="47" cy="75" r="32" fill="${liq}" stroke="${stroke}" stroke-width="3"/><rect x="40" y="15" width="14" height="30" fill="none" stroke="${stroke}" stroke-width="3"/></svg>`,
      'burette': `<svg width="50" height="170" viewBox="0 0 50 170"><rect x="18" y="10" width="14" height="120" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/><line x1="10" y1="138" x2="40" y2="138" stroke="#dc2626" stroke-width="4"/><polygon points="21,130 29,130 25,162" fill="${stroke}"/></svg>`,
      'pipette': `<svg width="40" height="150" viewBox="0 0 40 150"><line x1="20" y1="10" x2="20" y2="140" stroke="${stroke}" stroke-width="3"/><ellipse cx="20" cy="75" rx="9" ry="22" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/></svg>`,
      'graduated-cyl': `<svg width="65" height="140" viewBox="0 0 65 140"><rect x="20" y="15" width="24" height="110" fill="none" stroke="${stroke}" stroke-width="2.5"/><rect x="21" y="55" width="22" height="69" fill="${liq}"/><rect x="10" y="125" width="44" height="6" fill="${stroke}"/></svg>`,
      'condenser': `<svg width="150" height="60" viewBox="0 0 150 60"><rect x="25" y="12" width="100" height="36" rx="6" fill="rgba(186,230,253,0.4)" stroke="${stroke}" stroke-width="2.5"/><line x1="5" y1="30" x2="145" y2="30" stroke="${stroke}" stroke-width="4"/><line x1="40" y1="2" x2="40" y2="12" stroke="#0284c7" stroke-width="3"/><line x1="110" y1="48" x2="110" y2="58" stroke="#0284c7" stroke-width="3"/></svg>`,
      'funnel': `<svg width="80" height="120" viewBox="0 0 80 120"><polygon points="15,15 65,15 44,65 44,110 36,110 36,65" fill="none" stroke="${stroke}" stroke-width="2.5"/><polygon points="22,30 58,30 44,62 36,62" fill="${liq}"/></svg>`,
      'test-tube': `<svg width="45" height="120" viewBox="0 0 45 120"><path d="M14 15 L14 95 A8 8 0 0 0 30 95 L30 15" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/></svg>`,
      'soxhlet': `<svg width="90" height="150" viewBox="0 0 90 150"><rect x="30" y="20" width="30" height="90" rx="4" fill="rgba(226,232,240,0.45)" stroke="${stroke}" stroke-width="2.5"/><rect x="35" y="45" width="20" height="45" fill="#fef08a" stroke="#ca8a04" stroke-dasharray="3 2"/><path d="M30 85 L18 85 L18 35 L30 35" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M60 95 L72 95 L72 45 L60 45" fill="none" stroke="#0284c7" stroke-width="2"/><rect x="38" y="110" width="14" height="30" fill="none" stroke="${stroke}" stroke-width="2.5"/><text x="24" y="14" font-size="10" fill="${stroke}">Soxhlet</text></svg>`,
      'bunsen': `<svg width="80" height="100" viewBox="0 0 80 100"><rect x="15" y="85" width="50" height="10" fill="${stroke}"/><rect x="34" y="45" width="12" height="40" fill="#64748b"/><path d="M40 8 Q54 28 40 44 Q26 28 40 8 Z" fill="#f97316"/><path d="M40 20 Q47 32 40 43 Q33 32 40 20 Z" fill="#38bdf8"/></svg>`,
      'hotplate': `<svg width="120" height="80" viewBox="0 0 120 80"><rect x="15" y="25" width="90" height="45" rx="6" fill="#475569"/><rect x="20" y="18" width="80" height="7" rx="2" fill="#e2e8f0" stroke="${stroke}"/><circle cx="38" cy="48" r="8" fill="#38bdf8"/><circle cx="82" cy="48" r="8" fill="#f97316"/><text x="26" y="13" font-size="9" fill="${stroke}">Agitador/Chapa</text></svg>`,
      'phmeter': `<svg width="110" height="130" viewBox="0 0 110 130"><rect x="10" y="30" width="55" height="75" rx="6" fill="#1e293b"/><rect x="17" y="40" width="41" height="22" fill="#a7f3d0"/><text x="20" y="55" font-size="11" font-family="monospace" fill="#064e3b">pH 7.00</text><path d="M65 55 Q90 55 90 80 L90 120" fill="none" stroke="#0284c7" stroke-width="3"/><rect x="86" y="95" width="8" height="30" fill="#94a3b8"/></svg>`,
      'hood': `<svg width="160" height="190" viewBox="0 0 160 190"><rect x="15" y="15" width="130" height="165" fill="rgba(226,232,240,0.25)" stroke="${stroke}" stroke-width="3"/><rect x="15" y="15" width="130" height="28" fill="#475569"/><rect x="15" y="125" width="130" height="55" fill="#64748b"/><line x1="18" y1="88" x2="142" y2="88" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/><text x="35" y="33" font-size="10" fill="#fff">Capela de Exaustão</text></svg>`,
      'mortar': `<svg width="100" height="90" viewBox="0 0 100 90"><path d="M20 42 Q20 78 50 78 Q80 78 80 42 Z" fill="#e2e8f0" stroke="${stroke}" stroke-width="2.5"/><rect x="30" y="76" width="40" height="6" fill="${stroke}"/><line x1="48" y1="55" x2="78" y2="14" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/></svg>`,
      'stand': `<svg width="110" height="180" viewBox="0 0 110 180"><rect x="10" y="165" width="90" height="10" fill="${stroke}"/><rect x="25" y="15" width="8" height="150" fill="#475569"/><line x1="25" y1="55" x2="85" y2="55" stroke="#475569" stroke-width="5"/></svg>`,
      'scale': `<svg width="110" height="80" viewBox="0 0 110 80"><rect x="25" y="15" width="60" height="6" fill="#94a3b8"/><rect x="15" y="25" width="80" height="45" rx="6" fill="#334155"/><rect x="30" y="38" width="50" height="18" fill="#a7f3d0"/><text x="34" y="51" font-size="11" font-family="monospace" fill="#064e3b">0.0000g</text></svg>`,
      'thermometer': `<svg width="35" height="140" viewBox="0 0 35 140"><rect x="14" y="10" width="7" height="105" rx="3" fill="#fff" stroke="${stroke}" stroke-width="2"/><circle cx="17.5" cy="120" r="9" fill="#dc2626"/><rect x="16" y="45" width="3" height="75" fill="#dc2626"/></svg>`,
      'benzene': `<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${state.color}" stroke-width="3"/><circle cx="50" cy="50" r="22" fill="none" stroke="${state.color}" stroke-width="2.5"/></svg>`,
      'cyclohexane': `<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${state.color}" stroke-width="3"/></svg>`,
      'arrow-rxn': `<svg width="110" height="40" viewBox="0 0 110 40"><line x1="10" y1="20" x2="95" y2="20" stroke="${state.color}" stroke-width="3"/><polygon points="95,13 108,20 95,27" fill="${state.color}"/></svg>`,
      'arrow-eq': `<svg width="110" height="45" viewBox="0 0 110 45"><line x1="10" y1="16" x2="98" y2="16" stroke="${state.color}" stroke-width="2.5"/><polygon points="92,10 104,16 92,16" fill="${state.color}"/><line x1="12" y1="28" x2="100" y2="28" stroke="${state.color}" stroke-width="2.5"/><polygon points="18,34 6,28 18,28" fill="${state.color}"/></svg>`,
      'delta': `<svg width="60" height="60" viewBox="0 0 60 60"><polygon points="30,10 52,50 8,50" fill="none" stroke="#dc2626" stroke-width="3"/></svg>`,
      'orbital': `<svg width="90" height="50" viewBox="0 0 90 50"><path d="M45 25 C20 5, 5 45, 45 25 C85 5, 70 45, 45 25 Z" fill="rgba(59,130,246,0.25)" stroke="#2563eb" stroke-width="2.5"/></svg>`
    };
    return svgs[type] || '';
  }

  function createBoardItem(innerHTML, x = 220, y = 180) {
    if (!objectsLayer) return;
    const el = document.createElement('div');
    el.className = 'board-item';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.innerHTML = `<button class="delete-item" title="Remover">✖</button>${innerHTML}`;

    el.querySelector('.delete-item').addEventListener('click', (e) => {
      e.stopPropagation();
      el.remove();
    });

    let dragging = false, startX, startY, origX, origY;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.classList.contains('delete-item')) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      origX = parseFloat(el.style.left);
      origY = parseFloat(el.style.top);
      if (el.setPointerCapture && e.pointerId !== undefined) {
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = (e.clientX - startX) / state.zoom;
      const dy = (e.clientY - startY) / state.zoom;
      el.style.left = `${origX + dx}px`;
      el.style.top = `${origY + dy}px`;
    });

    el.addEventListener('pointerup', () => dragging = false);
    objectsLayer.appendChild(el);
  }

  // Cálculo automático da Distribuição Eletrônica (Diagrama de Linus Pauling)
  function getElectronConfig(z) {
    const subshells = [
      ['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6],
      ['4s', 2], ['3d', 10], ['4p', 6], ['5s', 2], ['4d', 10],
      ['5p', 6], ['6s', 2], ['4f', 14], ['5d', 10], ['6p', 6],
      ['7s', 2], ['5f', 14], ['6d', 10], ['7p', 6]
    ];
    let remaining = z;
    const parts = [];
    for (const [orb, cap] of subshells) {
      if (remaining <= 0) break;
      const fill = Math.min(remaining, cap);
      parts.push(`${orb}<sup>${fill}</sup>`);
      remaining -= fill;
    }
    return parts.join(' ');
  }

  // Estado Físico a 25 °C (CNTP)
  function getPhysicalState(z) {
    if (z === 35 || z === 80) return 'Líquido';
    if ([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86, 118].includes(z)) return 'Gasoso';
    if (z >= 104) return 'Sintético';
    return 'Sólido';
  }

  // Eletronegatividade de Pauling
  const electronegativityMap = {
    1:2.20, 3:0.98, 4:1.57, 5:2.04, 6:2.55, 7:3.04, 8:3.44, 9:3.98,
    11:0.93, 12:1.31, 13:1.61, 14:1.90, 15:2.19, 16:2.58, 17:3.16,
    19:0.82, 20:1.00, 21:1.36, 22:1.54, 23:1.63, 24:1.66, 25:1.55, 26:1.83, 27:1.88, 28:1.91, 29:1.90, 30:1.65, 31:1.81, 32:2.01, 33:2.18, 34:2.55, 35:2.96, 36:3.00,
    37:0.82, 38:0.95, 39:1.22, 40:1.33, 41:1.60, 42:2.16, 43:1.90, 44:2.20, 45:2.28, 46:2.20, 47:1.93, 48:1.69, 49:1.78, 50:1.96, 51:2.05, 52:2.10, 53:2.66, 54:2.60,
    55:0.79, 56:0.89, 57:1.10, 58:1.12, 59:1.13, 60:1.14, 61:1.13, 62:1.17, 63:1.20, 64:1.20, 65:1.10, 66:1.22, 67:1.23, 68:1.24, 69:1.25, 70:1.10, 71:1.27,
    72:1.30, 73:1.50, 74:2.36, 75:1.90, 76:2.20, 77:2.20, 78:2.28, 79:2.54, 80:2.00, 81:1.62, 82:2.33, 83:2.02, 84:2.00, 85:2.20, 86:2.20,
    87:0.70, 88:0.90, 89:1.10, 90:1.30, 91:1.50, 92:1.38, 93:1.36, 94:1.28, 95:1.13, 96:1.28, 97:1.30, 98:1.30, 99:1.30, 100:1.30, 101:1.30, 102:1.30, 103:1.30
  };

  const elements118 = [
    [1,'H','Hidrogênio','1.008',1,1,'nonmetal'],[2,'He','Hélio','4.0026',18,1,'noble'],
    [3,'Li','Lítio','6.94',1,2,'alkali'],[4,'Be','Berílio','9.0122',2,2,'alkaline'],[5,'B','Boro','10.81',13,2,'metalloid'],[6,'C','Carbono','12.011',14,2,'nonmetal'],[7,'N','Nitrogênio','14.007',15,2,'nonmetal'],[8,'O','Oxigênio','15.999',16,2,'nonmetal'],[9,'F','Flúor','18.998',17,2,'halogen'],[10,'Ne','Neônio','20.180',18,2,'noble'],
    [11,'Na','Sódio','22.990',1,3,'alkali'],[12,'Mg','Magnésio','24.305',2,3,'alkaline'],[13,'Al','Alumínio','26.982',13,3,'post-transition'],[14,'Si','Silício','28.085',14,3,'metalloid'],[15,'P','Fósforo','30.974',15,3,'nonmetal'],[16,'S','Enxofre','32.06',16,3,'nonmetal'],[17,'Cl','Cloro','35.45',17,3,'halogen'],[18,'Ar','Argônio','39.948',18,3,'noble'],
    [19,'K','Potássio','39.098',1,4,'alkali'],[20,'Ca','Cálcio','40.078',2,4,'alkaline'],[21,'Sc','Escândio','44.956',3,4,'transition'],[22,'Ti','Titânio','47.867',4,4,'transition'],[23,'V','Vanádio','50.942',5,4,'transition'],[24,'Cr','Cromo','51.996',6,4,'transition'],[25,'Mn','Manganês','54.938',7,4,'transition'],[26,'Fe','Ferro','55.845',8,4,'transition'],[27,'Co','Cobalto','58.933',9,4,'transition'],[28,'Ni','Níquel','58.693',10,4,'transition'],[29,'Cu','Cobre','63.546',11,4,'transition'],[30,'Zn','Zinco','65.38',12,4,'transition'],[31,'Ga','Gálio','69.723',13,4,'post-transition'],[32,'Ge','Germânio','72.630',14,4,'metalloid'],[33,'As','Arsênio','74.922',15,4,'metalloid'],[34,'Se','Selênio','78.971',16,4,'nonmetal'],[35,'Br','Bromo','79.904',17,4,'halogen'],[36,'Kr','Criptônio','83.798',18,4,'noble'],
    [37,'Rb','Rubídio','85.468',1,5,'alkali'],[38,'Sr','Estrôncio','87.62',2,5,'alkaline'],[39,'Y','Ítrio','88.906',3,5,'transition'],[40,'Zr','Zircônio','91.224',4,5,'transition'],[41,'Nb','Nióbio','92.906',5,5,'transition'],[42,'Mo','Molibdênio','95.95',6,5,'transition'],[43,'Tc','Tecnécio','98',7,5,'transition'],[44,'Ru','Rutênio','101.07',8,5,'transition'],[45,'Rh','Ródio','102.91',9,5,'transition'],[46,'Pd','Paládio','106.42',10,5,'transition'],[47,'Ag','Prata','107.87',11,5,'transition'],[48,'Cd','Cádmio','112.41',12,5,'transition'],[49,'In','Índio','114.82',13,5,'post-transition'],[50,'Sn','Estanho','118.71',14,5,'post-transition'],[51,'Sb','Antimônio','121.76',15,5,'metalloid'],[52,'Te','Telúrio','127.60',16,5,'metalloid'],[53,'I','Iodo','126.90',17,5,'halogen'],[54,'Xe','Xenônio','131.29',18,5,'noble'],
    [55,'Cs','Césio','132.91',1,6,'alkali'],[56,'Ba','Bário','137.33',2,6,'alkaline'],
    [57,'La','Lantânio','138.91',3,9,'lanthanide'],[58,'Ce','Cério','140.12',4,9,'lanthanide'],[59,'Pr','Praseodímio','140.91',5,9,'lanthanide'],[60,'Nd','Neodímio','144.24',6,9,'lanthanide'],[61,'Pm','Promécio','145',7,9,'lanthanide'],[62,'Sm','Samário','150.36',8,9,'lanthanide'],[63,'Eu','Európio','151.96',9,9,'lanthanide'],[64,'Gd','Gadolínio','157.25',10,9,'lanthanide'],[65,'Tb','Térbio','158.93',11,9,'lanthanide'],[66,'Dy','Disprósio','162.50',12,9,'lanthanide'],[67,'Ho','Hólmio','164.93',13,9,'lanthanide'],[68,'Er','Érbio','167.26',14,9,'lanthanide'],[69,'Tm','Túlio','168.93',15,9,'lanthanide'],[70,'Yb','Itérbio','173.05',16,9,'lanthanide'],[71,'Lu','Lutécio','174.97',17,9,'lanthanide'],
    [72,'Hf','Háfnio','178.49',4,6,'transition'],[73,'Ta','Tântalo','180.95',5,6,'transition'],[74,'W','Tungstênio','183.84',6,6,'transition'],[75,'Re','Rênio','186.21',7,6,'transition'],[76,'Os','Ósmio','190.23',8,6,'transition'],[77,'Ir','Irídio','192.22',9,6,'transition'],[78,'Pt','Platina','195.08',10,6,'transition'],[79,'Au','Ouro','196.97',11,6,'transition'],[80,'Hg','Mercúrio','200.59',12,6,'transition'],[81,'Tl','Tálio','204.38',13,6,'post-transition'],[82,'Pb','Chumbo','207.2',14,6,'post-transition'],[83,'Bi','Bismuto','208.98',15,6,'post-transition'],[84,'Po','Polônio','209',16,6,'metalloid'],[85,'At','Astato','210',17,6,'halogen'],[86,'Rn','Radônio','222',18,6,'noble'],
    [87,'Fr','Frâncio','223',1,7,'alkali'],[88,'Ra','Rádio','226',2,7,'alkaline'],
    [89,'Ac','Actínio','227',3,10,'actinide'],[90,'Th','Tório','232.04',4,10,'actinide'],[91,'Pa','Protactínio','231.04',5,10,'actinide'],[92,'U','Urânio','238.03',6,10,'actinide'],[93,'Np','Netúnio','237',7,10,'actinide'],[94,'Pu','Plutônio','244',8,10,'actinide'],[95,'Am','Amerício','243',9,10,'actinide'],[96,'Cm','Cúrio','247',10,10,'actinide'],[97,'Bk','Berquélio','247',11,10,'actinide'],[98,'Cf','Califórnio','251',12,10,'actinide'],[99,'Es','Einstênio','252',13,10,'actinide'],[100,'Fm','Férmio','257',14,10,'actinide'],[101,'Md','Mendelévio','258',15,10,'actinide'],[102,'No','Nobélio','259',16,10,'actinide'],[103,'Lr','Laurêncio','266',17,10,'actinide'],
    [104,'Rf','Rutherfórdio','267',4,7,'transition'],[105,'Db','Dúbnio','268',5,7,'transition'],[106,'Sg','Seabórgio','269',6,7,'transition'],[107,'Bh','Bóhrio','270',7,7,'transition'],[108,'Hs','Hássio','277',8,7,'transition'],[109,'Mt','Meitnério','278',9,7,'transition'],[110,'Ds','Darmstádtio','281',10,7,'transition'],[111,'Rg','Roentgênio','282',11,7,'transition'],[112,'Cn','Copernício','285',12,7,'transition'],[113,'Nh','Nihônio','286',13,7,'post-transition'],[114,'Fl','Fleróvio','289',14,7,'post-transition'],[115,'Mc','Moscóvio','290',15,7,'post-transition'],[116,'Lv','Livermório','293',16,7,'post-transition'],[117,'Ts','Tenessino','294',17,7,'halogen'],[118,'Og','Oganessônio','294',18,7,'noble']
  ];

  const atomicMassMap = {};
  elements118.forEach(([, sym, , mass]) => {
    atomicMassMap[sym] = parseFloat(mass);
  });

  function buildPeriodicTable() {
    const ptableGrid = document.getElementById('ptable-grid');
    if (!ptableGrid) return;
    ptableGrid.innerHTML = '';

    elements118.forEach(([z, sym, name, mass, col, row, fam]) => {
      const cell = document.createElement('div');
      cell.className = `el-cell ${fam}`;
      cell.style.gridColumn = col;
      cell.style.gridRow = row;
      cell.innerHTML = `<span class="el-z">${z}</span><span class="el-sym">${sym}</span><span class="el-name">${name}</span>`;
      cell.addEventListener('click', () => {
        const config = getElectronConfig(z);
        const physState = getPhysicalState(z);
        const en = electronegativityMap[z] !== undefined ? electronegativityMap[z].toFixed(2) : 'N/D';
        const cardHTML = `
          <div class="ptable-card-item ${fam}" style="width:185px; height:auto; min-height:132px; padding:8px 10px; color:#0f172a; text-align:left; align-items:stretch;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.8rem; font-weight:800;">Z = ${z}</span>
              <span style="font-size:0.75rem; font-weight:700;">${mass} u</span>
            </div>
            <div style="text-align:center; margin:2px 0;">
              <div style="font-size:1.75rem; font-weight:900; line-height:1.1;">${sym}</div>
              <div style="font-size:0.78rem; font-weight:700;">${name}</div>
            </div>
            <div style="font-size:0.68rem; border-top:1px solid rgba(15,23,42,0.2); padding-top:4px; margin-top:4px; line-height:1.35;">
              <div><strong>Estado (25°C):</strong> ${physState}</div>
              <div><strong>Eletroneg.:</strong> ${en}</div>
              <div style="margin-top:2px;"><strong>Pauling:</strong> ${config}</div>
            </div>
          </div>`;
        createBoardItem(cardHTML, 280, 160);
        document.getElementById('modal-ptable').classList.add('hidden');
      });
      ptableGrid.appendChild(cell);
    });
  }

  function parseFormula(formula) {
    const counts = {};
    const regex = /([A-Z][a-z]*)(\d*)/g;
    let m;
    while ((m = regex.exec(formula)) !== null) {
      const el = m[1];
      const num = m[2] ? parseInt(m[2], 10) : 1;
      counts[el] = (counts[el] || 0) + num;
    }
    return counts;
  }

  function applyZoom() {
    if (stage) stage.style.transform = `scale(${state.zoom})`;
    const zLabel = document.getElementById('zoom-label');
    if (zLabel) zLabel.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function bindEvents() {
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('click', () => selectTool(btn.dataset.tool));
    });

    const layerSelect = document.getElementById('layer-select');
    if (layerSelect) {
      layerSelect.addEventListener('change', (e) => {
        state.layer = e.target.value;
        selectTool(state.tool);
      });
    }

    const penTip = document.getElementById('pen-tip');
    if (penTip) penTip.addEventListener('change', e => state.penTip = e.target.value);

    const penSize = document.getElementById('pen-size');
    if (penSize) penSize.addEventListener('input', e => state.penSize = Number(e.target.value));

    document.querySelectorAll('.color-swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        state.color = swatch.dataset.color;
      });
    });

    const customColor = document.getElementById('custom-color');
    if (customColor) {
      customColor.addEventListener('input', e => {
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        state.color = e.target.value;
      });
    }

    document.querySelectorAll('.reagent-swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        document.querySelectorAll('.reagent-swatch').forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        state.reagentColor = swatch.dataset.reagent;
      });
    });

    [canvasBase, canvasNotes].forEach(canvas => {
      if (!canvas) return;
      canvas.addEventListener('pointerdown', startDraw);
      canvas.addEventListener('pointermove', moveDraw);
      canvas.addEventListener('pointerup', endDraw);
      canvas.addEventListener('pointercancel', endDraw);
    });

    const btnUndo = document.getElementById('btn-undo');
    if (btnUndo) btnUndo.addEventListener('click', () => restoreLastSnapshot(state.layer, true));

    const btnClear = document.getElementById('btn-clear-layer');
    if (btnClear) {
      btnClear.addEventListener('click', () => {
        saveSnapshot(state.layer);
        const canvas = getActiveCanvas();
        const ctx = getActiveCtx();
        if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (state.layer === 'base' && objectsLayer) objectsLayer.innerHTML = '';
      });
    }

    document.querySelectorAll('.stamp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const offset = Math.floor(Math.random() * 80);
        createBoardItem(getStampSVG(btn.dataset.stamp), 260 + offset, 200 + offset);
      });
    });

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'distillation') {
          createBoardItem(getStampSVG('bunsen'), 180, 350);
          createBoardItem(getStampSVG('round-flask'), 172, 240);
          createBoardItem(getStampSVG('thermometer'), 202, 120);
          createBoardItem(getStampSVG('condenser'), 265, 220);
          createBoardItem(getStampSVG('erlenmeyer'), 410, 290);
        } else if (p === 'titration') {
          createBoardItem(getStampSVG('stand'), 200, 180);
          createBoardItem(getStampSVG('burette'), 260, 160);
          createBoardItem(getStampSVG('erlenmeyer'), 235, 340);
        } else if (p === 'solution') {
          createBoardItem(getStampSVG('scale'), 160, 320);
          createBoardItem(getStampSVG('beaker'), 310, 290);
          createBoardItem(getStampSVG('volumetric'), 440, 275);
          createBoardItem(getStampSVG('pipette'), 390, 240);
        } else if (p === 'soxhlet-setup') {
          createBoardItem(getStampSVG('hotplate'), 180, 390);
          createBoardItem(getStampSVG('round-flask'), 192, 285);
          createBoardItem(getStampSVG('soxhlet'), 195, 145);
        }
      });
    });

    const btnPtable = document.getElementById('btn-open-ptable');
    if (btnPtable) btnPtable.addEventListener('click', () => document.getElementById('modal-ptable').classList.remove('hidden'));

    const btnBalancer = document.getElementById('btn-open-balancer');
    if (btnBalancer) btnBalancer.addEventListener('click', () => document.getElementById('modal-balancer').classList.remove('hidden'));

    document.querySelectorAll('.close-modal').forEach(btn => {
      btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
    });

    let lastBalancedEq = '';
    const btnRunBalance = document.getElementById('btn-run-balance');
    if (btnRunBalance) {
      btnRunBalance.addEventListener('click', () => {
        const raw = document.getElementById('eq-input').value.trim();
        const resBox = document.getElementById('balance-result');
        const sendBtn = document.getElementById('btn-send-eq-board');

        const parts = raw.split(/->|=/);
        if (parts.length !== 2) {
          resBox.textContent = 'Formato inválido. Use "->" para separar reagentes e produtos.';
          return;
        }

        const reactants = parts[0].split('+').map(s => s.trim()).filter(Boolean);
        const products = parts[1].split('+').map(s => s.trim()).filter(Boolean);
        const all = [...reactants, ...products];

        const n = all.length;
        const parsed = all.map(parseFormula);
        const elements = [...new Set(parsed.flatMap(Object.keys))];

        function checkCoeffs(coeffs) {
          for (const el of elements) {
            let left = 0, right = 0;
            for (let i = 0; i < reactants.length; i++) left += (parsed[i][el] || 0) * coeffs[i];
            for (let j = 0; j < products.length; j++) right += (parsed[reactants.length + j][el] || 0) * coeffs[reactants.length + j];
            if (left !== right) return false;
          }
          return true;
        }

        let found = null;
        function search(idx, current) {
          if (found) return;
          if (idx === n) {
            if (checkCoeffs(current)) found = [...current];
            return;
          }
          for (let c = 1; c <= 12; c++) {
            current.push(c);
            search(idx + 1, current);
            current.pop();
          }
        }

        if (n <= 6) search(0, []);

        if (found) {
          const fmtSide = (arr, offset) => arr.map((f, i) => `${found[offset + i] > 1 ? found[offset + i] : ''}${f}`).join(' + ');
          lastBalancedEq = `${fmtSide(reactants, 0)} ⟶ ${fmtSide(products, reactants.length)}`;
          resBox.textContent = `Balanceada: ${lastBalancedEq}`;
          sendBtn.classList.remove('hidden');
        } else {
          resBox.textContent = 'Não foi possível balancear automaticamente com coeficientes até 12.';
          sendBtn.classList.add('hidden');
        }
      });
    }

    const btnSendEq = document.getElementById('btn-send-eq-board');
    if (btnSendEq) {
      btnSendEq.addEventListener('click', () => {
        if (!lastBalancedEq) return;
        createBoardItem(`<div style="font-size:26px; font-weight:800; color:${state.color}; background:rgba(2,132,199,0.1); padding:8px 14px; border-radius:8px;">${lastBalancedEq}</div>`, 240, 140);
        document.getElementById('modal-balancer').classList.add('hidden');
      });
    }

    const btnCalcMolar = document.getElementById('btn-calc-molar');
    if (btnCalcMolar) {
      btnCalcMolar.addEventListener('click', () => {
        const formula = document.getElementById('molar-input').value.trim();
        const counts = parseFormula(formula);
        let total = 0;
        for (const [el, qty] of Object.entries(counts)) {
          if (!atomicMassMap[el]) {
            document.getElementById('molar-result').textContent = `Elemento inválido: ${el}`;
            return;
          }
          total += atomicMassMap[el] * qty;
        }
        document.getElementById('molar-result').textContent = `Massa Molar (${formula}) = ${total.toFixed(3)} g/mol`;
      });
    }

    const zIn = document.getElementById('btn-zoom-in');
    if (zIn) zIn.addEventListener('click', () => { state.zoom = Math.min(2, state.zoom + 0.15); applyZoom(); });

    const zOut = document.getElementById('btn-zoom-out');
    if (zOut) zOut.addEventListener('click', () => { state.zoom = Math.max(0.5, state.zoom - 0.15); applyZoom(); });

    const zReset = document.getElementById('btn-zoom-reset');
    if (zReset) zReset.addEventListener('click', () => { state.zoom = 1; applyZoom(); });

    const btnTheme = document.getElementById('btn-theme');
    if (btnTheme) {
      btnTheme.addEventListener('click', (e) => {
        document.body.classList.toggle('theme-dark');
        e.target.textContent = document.body.classList.contains('theme-dark') ? '☀️' : '🌙';
      });
    }

    const btnContrast = document.getElementById('btn-contrast');
    if (btnContrast) {
      btnContrast.addEventListener('click', () => document.body.classList.toggle('high-contrast'));
    }

    const btnFont = document.getElementById('btn-font-scale');
    if (btnFont) {
      btnFont.addEventListener('click', () => {
        state.fontScale = state.fontScale >= 1.2 ? 1 : Number((state.fontScale + 0.1).toFixed(1));
        document.documentElement.style.setProperty('--font-scale', state.fontScale);
      });
    }

    const btnPng = document.getElementById('btn-export-png');
    if (btnPng) {
      btnPng.addEventListener('click', () => {
        const merged = document.createElement('canvas');
        merged.width = canvasBase.width;
        merged.height = canvasBase.height;
        const mCtx = merged.getContext('2d');

        mCtx.fillStyle = document.body.classList.contains('theme-dark') ? '#16202a' : '#ffffff';
        mCtx.fillRect(0, 0, merged.width, merged.height);
        mCtx.drawImage(canvasBase, 0, 0);
        mCtx.drawImage(canvasNotes, 0, 0);

        const link = document.createElement('a');
        link.download = `quimiquadro-studio-${Date.now()}.png`;
        link.href = merged.toDataURL('image/png');
        link.click();
      });
    }

    const btnPdf = document.getElementById('btn-export-pdf');
    if (btnPdf) btnPdf.addEventListener('click', () => window.print());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
