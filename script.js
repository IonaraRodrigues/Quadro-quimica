/* QuimiQuadro Studio — Script Completo, Corrigido e Funcional */
document.addEventListener('DOMContentLoaded', () => {
  // =========================================
  // 1. DADOS CIENTÍFICOS (118 ELEMENTOS)
  // =========================================
  const ELEMENTS = [
    [1,"H","Hidrogênio",1.008,"nonmetal",1,1],[2,"He","Hélio",4.0026,"noble",18,1],
    [3,"Li","Lítio",6.94,"alkali",1,2],[4,"Be","Berílio",9.0122,"alkaline",2,2],
    [5,"B","Boro",10.81,"metalloid",13,2],[6,"C","Carbono",12.011,"nonmetal",14,2],
    [7,"N","Nitrogênio",14.007,"nonmetal",15,2],[8,"O","Oxigênio",15.999,"nonmetal",16,2],
    [9,"F","Flúor",18.998,"halogen",17,2],[10,"Ne","Neônio",20.180,"noble",18,2],
    [11,"Na","Sódio",22.990,"alkali",1,3],[12,"Mg","Magnésio",24.305,"alkaline",2,3],
    [13,"Al","Alumínio",26.982,"post",13,3],[14,"Si","Silício",28.085,"metalloid",14,3],
    [15,"P","Fósforo",30.974,"nonmetal",15,3],[16,"S","Enxofre",32.06,"nonmetal",16,3],
    [17,"Cl","Cloro",35.45,"halogen",17,3],[18,"Ar","Argônio",39.948,"noble",18,3],
    [19,"K","Potássio",39.098,"alkali",1,4],[20,"Ca","Cálcio",40.078,"alkaline",2,4],
    [21,"Sc","Escândio",44.956,"transition",3,4],[22,"Ti","Titânio",47.867,"transition",4,4],
    [23,"V","Vanádio",50.942,"transition",5,4],[24,"Cr","Cromo",51.996,"transition",6,4],
    [25,"Mn","Manganês",54.938,"transition",7,4],[26,"Fe","Ferro",55.845,"transition",8,4],
    [27,"Co","Cobalto",58.933,"transition",9,4],[28,"Ni","Níquel",58.693,"transition",10,4],
    [29,"Cu","Cobre",63.546,"transition",11,4],[30,"Zn","Zinco",65.38,"transition",12,4],
    [31,"Ga","Gálio",69.723,"post",13,4],[32,"Ge","Germânio",72.630,"metalloid",14,4],
    [33,"As","Arsênio",74.922,"metalloid",15,4],[34,"Se","Selênio",78.971,"nonmetal",16,4],
    [35,"Br","Bromo",79.904,"halogen",17,4],[36,"Kr","Criptônio",83.798,"noble",18,4],
    [37,"Rb","Rubídio",85.468,"alkali",1,5],[38,"Sr","Estrôncio",87.62,"alkaline",2,5],
    [39,"Y","Ítrio",88.906,"transition",3,5],[40,"Zr","Zircônio",91.224,"transition",4,5],
    [41,"Nb","Nióbio",92.906,"transition",5,5],[42,"Mo","Molibdênio",95.95,"transition",6,5],
    [43,"Tc","Tecnécio",98,"transition",7,5],[44,"Ru","Rutênio",101.07,"transition",8,5],
    [45,"Rh","Ródio",102.91,"transition",9,5],[46,"Pd","Paládio",106.42,"transition",10,5],
    [47,"Ag","Prata",107.87,"transition",11,5],[48,"Cd","Cádmio",112.41,"transition",12,5],
    [49,"In","Índio",114.82,"post",13,5],[50,"Sn","Estanho",118.71,"post",14,5],
    [51,"Sb","Antimônio",121.76,"metalloid",15,5],[52,"Te","Telúrio",127.60,"metalloid",16,5],
    [53,"I","Iodo",126.90,"halogen",17,5],[54,"Xe","Xenônio",131.29,"noble",18,5],
    [55,"Cs","Césio",132.91,"alkali",1,6],[56,"Ba","Bário",137.33,"alkaline",2,6],
    [57,"La","Lantânio",138.91,"lanthanide",4,9],[58,"Ce","Cério",140.12,"lanthanide",5,9],
    [59,"Pr","Praseodímio",140.91,"lanthanide",6,9],[60,"Nd","Neodímio",144.24,"lanthanide",7,9],
    [61,"Pm","Promécio",145,"lanthanide",8,9],[62,"Sm","Samário",150.36,"lanthanide",9,9],
    [63,"Eu","Európio",151.96,"lanthanide",10,9],[64,"Gd","Gadolínio",157.25,"lanthanide",11,9],
    [65,"Tb","Térbio",158.93,"lanthanide",12,9],[66,"Dy","Disprósio",162.50,"lanthanide",13,9],
    [67,"Ho","Hólmio",164.93,"lanthanide",14,9],[68,"Er","Érbio",167.26,"lanthanide",15,9],
    [69,"Tm","Túlio",168.93,"lanthanide",16,9],[70,"Yb","Itérbio",173.05,"lanthanide",17,9],
    [71,"Lu","Lutécio",174.97,"lanthanide",18,9],
    [72,"Hf","Háfnio",178.49,"transition",4,6],[73,"Ta","Tântalo",180.95,"transition",5,6],
    [74,"W","Tungstênio",183.84,"transition",6,6],[75,"Re","Rênio",186.21,"transition",7,6],
    [76,"Os","Ósmio",190.23,"transition",8,6],[77,"Ir","Irídio",192.22,"transition",9,6],
    [78,"Pt","Platina",195.08,"transition",10,6],[79,"Au","Ouro",196.97,"transition",11,6],
    [80,"Hg","Mercúrio",200.59,"transition",12,6],[81,"Tl","Tálio",204.38,"post",13,6],
    [82,"Pb","Chumbo",207.2,"post",14,6],[83,"Bi","Bismuto",208.98,"post",15,6],
    [84,"Po","Polônio",209,"metalloid",16,6],[85,"At","Astato",210,"halogen",17,6],
    [86,"Rn","Radônio",222,"noble",18,6],[87,"Fr","Frâncio",223,"alkali",1,7],
    [88,"Ra","Rádio",226,"alkaline",2,7],
    [89,"Ac","Actínio",227,"actinide",4,10],[90,"Th","Tório",232.04,"actinide",5,10],
    [91,"Pa","Protactínio",231.04,"actinide",6,10],[92,"U","Urânio",238.03,"actinide",7,10],
    [93,"Np","Netúnio",237,"actinide",8,10],[94,"Pu","Plutônio",244,"actinide",9,10],
    [95,"Am","Amerício",243,"actinide",10,10],[96,"Cm","Cúrio",247,"actinide",11,10],
    [97,"Bk","Berquélio",247,"actinide",12,10],[98,"Cf","Califórnio",251,"actinide",13,10],
    [99,"Es","Einstênio",252,"actinide",14,10],[100,"Fm","Férmio",257,"actinide",15,10],
    [101,"Md","Mendelévio",258,"actinide",16,10],[102,"No","Nobélio",259,"actinide",17,10],
    [103,"Lr","Laurêncio",266,"actinide",18,10],
    [104,"Rf","Rutherfórdio",267,"transition",4,7],[105,"Db","Dúbnio",268,"transition",5,7],
    [106,"Sg","Seabórgio",269,"transition",6,7],[107,"Bh","Bóhrio",270,"transition",7,7],
    [108,"Hs","Hássio",277,"transition",8,7],[109,"Mt","Meitnério",278,"transition",9,7],
    [110,"Ds","Darmstádtio",281,"transition",10,7],[111,"Rg","Roentgênio",282,"transition",11,7],
    [112,"Cn","Copernício",285,"transition",12,7],[113,"Nh","Nihônio",286,"post",13,7],
    [114,"Fl","Fleróvio",289,"post",14,7],[115,"Mc","Moscóvio",290,"post",15,7],
    [116,"Lv","Livermório",293,"post",16,7],[117,"Ts","Tenessino",294,"halogen",17,7],
    [118,"Og","Oganessônio",294,"noble",18,7]
  ];
  const MASS_MAP = Object.fromEntries(ELEMENTS.map(e => [e[1], e[3]]));

  // =========================================
  // 2. ESTADO GLOBAL
  // =========================================
  const state = {
    mode: 'off',
    layer: 'notes',
    tool: 'none',
    nib: 'round',
    size: 4,
    color: '#1e293b',
    reagentColor: 'rgba(56, 189, 248, 0.45)',
    zoom: 1,
    fontScale: 1,
    isDrawing: false,
    startX: 0,
    startY: 0,
    points: [],
    snapshot: null,
    history: { notes: [], base: [] },
    spawnOffset: 0,
    lastBalanced: ''
  };

  // =========================================
  // 3. REFERÊNCIAS DO DOM
  // =========================================
  const stage = document.getElementById('canvas-stage');
  const canvasBase = document.getElementById('canvas-base');
  const canvasNotes = document.getElementById('canvas-notes');
  const objectsLayer = document.getElementById('objects-layer');
  const standbyOverlay = document.getElementById('standby-screen');
  const sidebar = document.getElementById('sidebar');
  const fsDock = document.getElementById('fs-dock');
  const layerSelect = document.getElementById('layer-select');

  if (!canvasBase || !canvasNotes) return;
  const ctxBase = canvasBase.getContext('2d');
  const ctxNotes = canvasNotes.getContext('2d');

  const getActiveCanvas = () => (state.layer === 'base' ? canvasBase : canvasNotes);
  const getActiveCtx = () => (state.layer === 'base' ? ctxBase : ctxNotes);

  // =========================================
  // 4. MODOS, FERRAMENTAS E CAMADAS
  // =========================================
  function setMode(newMode) {
    state.mode = newMode;
    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === newMode);
    });

    if (newMode === 'off') {
      standbyOverlay?.classList.remove('hidden');
      sidebar?.classList.add('hidden');
      selectTool('none');
    } else {
      standbyOverlay?.classList.add('hidden');
      sidebar?.classList.remove('hidden');
      document.getElementById('panel-theory')?.classList.toggle('hidden', newMode !== 'theory');
      document.getElementById('panel-lab')?.classList.toggle('hidden', newMode !== 'lab');
      selectTool(state.tool === 'none' ? 'pen' : state.tool);
    }
    updateStatus();
  }
  window.setMode = setMode;

  function selectTool(tool) {
    state.tool = tool;
    document.querySelectorAll('.tool-btn, .fs-tool-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tool === tool);
    });

    const isSelectOrLock = tool === 'none';
    if (objectsLayer) {
      objectsLayer.style.pointerEvents = isSelectOrLock ? 'auto' : 'none';
      objectsLayer.style.zIndex = isSelectOrLock ? '4' : '2';
    }

    canvasBase.style.pointerEvents = !isSelectOrLock && state.layer === 'base' ? 'auto' : 'none';
    canvasNotes.style.pointerEvents = !isSelectOrLock && state.layer === 'notes' ? 'auto' : 'none';

    const cursorMap = {
      none: 'default',
      pen: 'crosshair',
      marker: 'crosshair',
      'smart-shape': 'crosshair',
      text: 'text',
      eraser: 'cell'
    };
    canvasBase.style.cursor = cursorMap[tool] || 'default';
    canvasNotes.style.cursor = cursorMap[tool] || 'default';

    updateStatus();
  }

  function setLayer(layerName) {
    state.layer = layerName;
    if (layerSelect) layerSelect.value = layerName;
    selectTool(state.tool);
    updateStatus();
  }

  function updateStatus() {
    const modeNames = { off: 'Desligado', theory: 'Aula Teórica', lab: 'Aula de Laboratório' };
    const toolNames = {
      none: 'Selecionar / Trava de escrita',
      pen: 'Caneta',
      marker: 'Marcador',
      'smart-shape': 'Forma Perfeita',
      text: 'Texto',
      eraser: 'Borracha'
    };
    const layerNames = { notes: 'Anotações', base: 'Bancada / Esquema' };

    const elMode = document.getElementById('status-mode');
    const elTool = document.getElementById('status-tool');
    const elHint = document.getElementById('status-hint');

    if (elMode) elMode.textContent = `Modo: ${modeNames[state.mode] || 'Desligado'}`;
    if (elTool) elTool.textContent = `Ferramenta: ${toolNames[state.tool] || 'Nenhuma'} (${layerNames[state.layer]})`;
    if (elHint) {
      elHint.textContent = state.tool === 'none'
        ? 'Arraste objetos no quadro ou escolha uma ferramenta de desenho.'
        : 'Clique e arraste no quadro para desenhar na camada ativa.';
    }
  }

  function saveSnapshot() {
    const c = getActiveCanvas();
    const stack = state.history[state.layer];
    if (stack.length >= 25) stack.shift();
    stack.push(getActiveCtx().getImageData(0, 0, c.width, c.height));
  }

  function undoLayer() {
    const stack = state.history[state.layer];
    if (stack.length) {
      getActiveCtx().putImageData(stack.pop(), 0, 0);
    }
  }

  function clearLayer() {
    saveSnapshot();
    const c = getActiveCanvas();
    getActiveCtx().clearRect(0, 0, c.width, c.height);
    if (state.layer === 'base' && objectsLayer) {
      objectsLayer.innerHTML = '';
    }
  }

  // =========================================
  // 5. MOTOR DE DESENHO NO CANVAS
  // =========================================
  function getCanvasCoords(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function configureBrush(ctx) {
    ctx.lineJoin = 'round';
    ctx.lineCap = state.nib === 'calligraphy' ? 'butt' : 'round';
    ctx.globalCompositeOperation = state.tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.globalAlpha = state.tool === 'marker' ? 0.35 : 1;
    ctx.strokeStyle = state.color;
    ctx.fillStyle = state.color;

    let width = state.size;
    if (state.tool === 'marker') width = state.size * 3.5;
    if (state.tool === 'eraser') width = state.size * 4;
    if (state.nib === 'fine' && state.tool === 'pen') width = Math.max(1.5, state.size * 0.5);
    ctx.lineWidth = width;
  }

  function handlePointerDown(e) {
    if (state.mode === 'off' || state.tool === 'none') return;
    const canvas = getActiveCanvas();
    const ctx = getActiveCtx();
    const { x, y } = getCanvasCoords(e, canvas);

    if (state.tool === 'text') {
      const text = prompt('Digite o texto ou fórmula química (ex: H2O, ΔH = -285 kJ):');
      if (text && text.trim()) {
        saveSnapshot();
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = state.color;
        ctx.font = `bold ${Math.max(18, state.size * 5)}px sans-serif`;
        ctx.fillText(formatSubscripts(text.trim()), x, y);
        ctx.restore();
      }
      return;
    }

    saveSnapshot();
    state.isDrawing = true;
    state.startX = x;
    state.startY = y;
    state.points = [{ x, y }];
    state.snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);

    configureBrush(ctx);
    ctx.beginPath();
    ctx.moveTo(x, y);
    canvas.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e) {
    if (!state.isDrawing) return;
    const canvas = getActiveCanvas();
    const ctx = getActiveCtx();
    const { x, y } = getCanvasCoords(e, canvas);

    state.points.push({ x, y });

    if (state.nib === 'calligraphy' && state.tool === 'pen') {
      const prev = state.points[state.points.length - 2] || { x, y };
      const angle = Math.abs(Math.atan2(y - prev.y, x - prev.x));
      ctx.lineWidth = state.size * (0.6 + Math.sin(angle) * 1.4);
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function handlePointerUp(e) {
    if (!state.isDrawing) return;
    state.isDrawing = false;
    const canvas = getActiveCanvas();
    const ctx = getActiveCtx();

    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }

    if (state.tool === 'smart-shape' && state.points.length > 5 && state.snapshot) {
      ctx.putImageData(state.snapshot, 0, 0);
      configureBrush(ctx);
      const first = state.points[0];
      const last = state.points[state.points.length - 1];
      const distStartEnd = Math.hypot(last.x - first.x, last.y - first.y);

      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      state.points.forEach(p => {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.y > maxY) maxY = p.y;
      });
      const diag = Math.hypot(maxX - minX, maxY - minY);

      ctx.beginPath();
      if (distStartEnd < diag * 0.25 && diag > 30) {
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        const r = Math.max(maxX - minX, maxY - minY) / 2;
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
      } else {
        ctx.moveTo(first.x, first.y);
        ctx.lineTo(last.x, last.y);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  [canvasBase, canvasNotes].forEach(c => {
    c.addEventListener('pointerdown', handlePointerDown);
    c.addEventListener('pointermove', handlePointerMove);
    c.addEventListener('pointerup', handlePointerUp);
    c.addEventListener('pointercancel', handlePointerUp);
  });

  // =========================================
  // 6. ZOOM, TELA CHEIA E EXPORTAÇÃO
  // =========================================
  function applyZoom(z) {
    state.zoom = Math.min(2, Math.max(0.4, Number(z.toFixed(2))));
    if (stage) stage.style.transform = `scale(${state.zoom})`;
    const label = document.getElementById('zoom-label');
    if (label) label.textContent = `${Math.round(state.zoom * 100)}%`;
  }

  function enterFullscreen() {
    document.body.classList.add('board-fullscreen');
    fsDock?.classList.remove('hidden');
    const el = document.documentElement;
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    }
  }

  function exitFullscreen() {
    document.body.classList.remove('board-fullscreen');
    fsDock?.classList.add('hidden');
    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove('board-fullscreen');
      fsDock?.classList.add('hidden');
    }
  });

  function exportBoardPNG() {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvasBase.width;
    tempCanvas.height = canvasBase.height;
    const tCtx = tempCanvas.getContext('2d');

    tCtx.fillStyle = document.body.classList.contains('theme-dark') ? '#0f172a' : '#ffffff';
    tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

    tCtx.drawImage(canvasBase, 0, 0);
    tCtx.drawImage(canvasNotes, 0, 0);

    const link = document.createElement('a');
    link.download = `QuimiQuadro-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = tempCanvas.toDataURL('image/png');
    link.click();
  }

  // =========================================
  // 7. OBJETOS ARRASTÁVEIS E CARIMBOS QUÍMICOS
  // =========================================
  function spawnBoardItem(htmlContent, x = null, y = null) {
    if (!objectsLayer) return;
    if (state.mode === 'off') setMode('theory');

    state.spawnOffset = (state.spawnOffset + 28) % 240;
    const item = document.createElement('div');
    item.className = 'board-item selected';
    item.style.position = 'absolute';
    item.style.left = `${x ?? 320 + state.spawnOffset}px`;
    item.style.top = `${y ?? 180 + state.spawnOffset}px`;
    item.style.cursor = 'grab';
    item.innerHTML = `<button type="button" class="delete-item" title="Remover">✕</button>${htmlContent}`;

    document.querySelectorAll('.board-item').forEach(el => el.classList.remove('selected'));

    let dragging = false, offsetX = 0, offsetY = 0;
    item.addEventListener('pointerdown', ev => {
      if (ev.target.closest('.delete-item')) {
        item.remove();
        return;
      }
      ev.stopPropagation();
      document.querySelectorAll('.board-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
      dragging = true;
      item.style.cursor = 'grabbing';
      offsetX = ev.clientX / state.zoom - item.offsetLeft;
      offsetY = ev.clientY / state.zoom - item.offsetTop;
      item.setPointerCapture(ev.pointerId);
    });

    item.addEventListener('pointermove', ev => {
      if (!dragging) return;
      item.style.left = `${ev.clientX / state.zoom - offsetX}px`;
      item.style.top = `${ev.clientY / state.zoom - offsetY}px`;
    });

    item.addEventListener('pointerup', ev => {
      dragging = false;
      item.style.cursor = 'grab';
      if (item.hasPointerCapture(ev.pointerId)) item.releasePointerCapture(ev.pointerId);
    });

    objectsLayer.appendChild(item);
    selectTool('none');
  }

  function getChemistrySVG(type, label, color) {
    const stroke = '#0284c7';
    const glass = '#64748b';

    switch (type) {
      case 'benzene':
        return `<svg width="110" height="110" viewBox="0 0 100 100"><polygon points="50,8 88,30 88,70 50,92 12,70 12,30" fill="none" stroke="${stroke}" stroke-width="3.5"/><circle cx="50" cy="50" r="22" fill="none" stroke="${stroke}" stroke-width="3"/></svg>`;
      case 'cyclohexane':
        return `<svg width="110" height="110" viewBox="0 0 100 100"><polygon points="50,8 88,30 88,70 50,92 12,70 12,30" fill="none" stroke="${stroke}" stroke-width="3.5"/></svg>`;
      case 'arrow-rxn':
        return `<div style="font-size:42px;font-weight:700;color:${stroke};padding:4px 12px;">⟶</div>`;
      case 'arrow-eq':
        return `<div style="font-size:42px;font-weight:700;color:${stroke};padding:4px 12px;">⇌</div>`;
      case 'delta':
        return `<div style="font-size:36px;font-weight:700;color:#dc2626;padding:4px 12px;">Δ</div>`;
      case 'orbital':
        return `<svg width="110" height="70" viewBox="0 0 120 70"><path d="M60,35 C30,5 10,15 10,35 C10,55 30,65 60,35 C90,5 110,15 110,35 C110,55 90,65 60,35 Z" fill="rgba(56,189,248,0.2)" stroke="${stroke}" stroke-width="2.5"/></svg>`;
      case 'beaker':
        return `<svg width="95" height="115" viewBox="0 0 100 120"><rect x="22" y="55" width="56" height="48" rx="4" class="liquid-fill" fill="${color}"/><path d="M16,18 L22,24 L22,102 Q22,106 26,106 L74,106 Q78,106 78,102 L78,20" fill="none" stroke="${glass}" stroke-width="3.5"/></svg>`;
      case 'erlenmeyer':
        return `<svg width="100" height="120" viewBox="0 0 100 120"><polygon points="24,80 76,80 84,106 16,106" class="liquid-fill" fill="${color}"/><path d="M40,14 L40,38 L16,104 Q15,108 20,108 L80,108 Q85,108 84,104 L60,38 L60,14" fill="none" stroke="${glass}" stroke-width="3.5"/></svg>`;
      case 'volumetric':
        return `<svg width="95" height="130" viewBox="0 0 100 130"><circle cx="50" cy="92" r="28" class="liquid-fill" fill="${color}"/><circle cx="50" cy="92" r="28" fill="none" stroke="${glass}" stroke-width="3.5"/><rect x="44" y="14" width="12" height="52" fill="none" stroke="${glass}" stroke-width="3.5"/><line x1="40" y1="38" x2="60" y2="38" stroke="#dc2626" stroke-width="2"/></svg>`;
      case 'round-flask':
        return `<svg width="95" height="120" viewBox="0 0 100 120"><circle cx="50" cy="82" r="30" class="liquid-fill" fill="${color}"/><circle cx="50" cy="82" r="30" fill="none" stroke="${glass}" stroke-width="3.5"/><rect x="43" y="16" width="14" height="38" fill="none" stroke="${glass}" stroke-width="3.5"/></svg>`;
      case 'burette':
        return `<svg width="65" height="160" viewBox="0 0 60 160"><rect x="24" y="30" width="12" height="90" class="liquid-fill" fill="${color}"/><rect x="24" y="12" width="12" height="112" fill="none" stroke="${glass}" stroke-width="3"/><line x1="16" y1="128" x2="44" y2="128" stroke="#0284c7" stroke-width="4"/></svg>`;
      case 'pipette':
        return `<svg width="50" height="150" viewBox="0 0 50 150"><rect x="21" y="45" width="8" height="60" class="liquid-fill" fill="${color}"/><path d="M21,15 L29,15 L29,115 L25,138 L21,115 Z" fill="none" stroke="${glass}" stroke-width="2.5"/></svg>`;
      case 'graduated-cyl':
        return `<svg width="75" height="145" viewBox="0 0 80 150"><rect x="30" y="55" width="20" height="75" class="liquid-fill" fill="${color}"/><rect x="30" y="16" width="20" height="114" fill="none" stroke="${glass}" stroke-width="3"/><line x1="18" y1="132" x2="62" y2="132" stroke="${glass}" stroke-width="4"/></svg>`;
      case 'test-tube':
        return `<svg width="55" height="130" viewBox="0 0 55 130"><path d="M20,60 L35,60 L35,105 A7.5,7.5 0 0,1 20,105 Z" class="liquid-fill" fill="${color}"/><path d="M18,18 L37,18 M20,18 L20,105 A7.5,7.5 0 0,0 35,105 L35,18" fill="none" stroke="${glass}" stroke-width="3"/></svg>`;
      case 'bunsen':
        return `<svg width="80" height="120" viewBox="0 0 80 120"><path d="M40,12 Q52,32 40,48 Q28,32 40,12 Z" fill="#f97316"/><rect x="34" y="50" width="12" height="52" fill="#64748b"/><rect x="18" y="102" width="44" height="10" rx="3" fill="#334155"/></svg>`;
      default:
        return `<div style="padding:10px 14px;border:2px solid ${glass};border-radius:10px;background:rgba(255,255,255,0.95);color:#0f172a;font-weight:700;text-align:center;">${label}</div>`;
    }
  }

  function getPresetHTML(preset) {
    if (preset === 'distillation') {
      return `<div style="padding:12px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.95);color:#0f172a;">
        <strong>🔥 Montagem: Destilação Simples</strong>
        <svg width="340" height="150" viewBox="0 0 340 150">
          <circle cx="65" cy="95" r="32" class="liquid-fill" fill="${state.reagentColor}" stroke="#475569" stroke-width="3"/>
          <rect x="59" y="25" width="12" height="40" fill="none" stroke="#475569" stroke-width="3"/>
          <line x1="65" y1="132" x2="65" y2="146" stroke="#ef4444" stroke-width="5"/>
          <line x1="71" y1="35" x2="235" y2="95" stroke="#0284c7" stroke-width="12" opacity="0.35"/>
          <line x1="71" y1="35" x2="235" y2="95" stroke="#475569" stroke-width="3"/>
          <polygon points="245,105 275,105 282,135 238,135" fill="none" stroke="#475569" stroke-width="3"/>
        </svg>
      </div>`;
    }
    if (preset === 'titration') {
      return `<div style="padding:12px;border:2px solid #0284c7;border-radius:12px;background:rgba(255,255,255,0.95);color:#0f172a;">
        <strong>💧 Montagem: Titulação Ácido-Base</strong>
        <div style="display:flex;flex-direction:column;align-items:center;">
          ${getChemistrySVG('burette', 'Bureta', state.reagentColor)}
          ${getChemistrySVG('erlenmeyer', 'Erlenmeyer', 'rgba(244, 63, 94, 0.55)')}
        </div>
      </div>`;
    }
    if (preset === 'solution') {
      return `<div style="padding:12px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.95);color:#0f172a;">
        <strong>🧪 Preparo de Solução</strong>
        <div style="display:flex;gap:14px;align-items:flex-end;margin-top:6px;">
          ${getChemistrySVG('beaker', 'Béquer', state.reagentColor)}
          <span style="font-size:26px;">⟶</span>
          ${getChemistrySVG('volumetric', 'Balão Volumétrico', state.reagentColor)}
        </div>
      </div>`;
    }
    return `<div style="padding:12px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.95);color:#0f172a;font-weight:700;">🌿 Montagem: Extração Soxhlet</div>`;
  }

  // =========================================
  // 8. TABELA PERIÓDICA (118 ELEMENTOS)
  // =========================================
  function buildPeriodicTable() {
    const grid = document.getElementById('ptable-grid');
    if (!grid) return;
    grid.innerHTML = '';

    ELEMENTS.forEach(([num, sym, name, mass, family, col, row]) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = `pt-cell fam-${family}`;
      cell.style.gridColumn = col;
      cell.style.gridRow = row;
      cell.title = `${num} - ${name} (${mass} u)`;
      cell.innerHTML = `<span class="pt-num">${num}</span><strong class="pt-sym">${sym}</strong><span class="pt-name">${name}</span><span class="pt-mass">${mass}</span>`;
      cell.addEventListener('click', () => {
        spawnBoardItem(`<div style="padding:10px 14px;border:2px solid #0284c7;border-radius:10px;background:#ffffff;color:#0f172a;text-align:center;min-width:85px;box-shadow:0 4px 10px rgba(0,0,0,0.1);">
          <div style="font-size:12px;text-align:left;color:#64748b;">${num}</div>
          <div style="font-size:28px;font-weight:800;line-height:1.1;">${sym}</div>
          <div style="font-size:12px;font-weight:600;">${name}</div>
          <div style="font-size:11px;color:#475569;">${mass} u</div>
        </div>`);
        document.getElementById('modal-ptable')?.classList.add('hidden');
      });
      grid.appendChild(cell);
    });
  }
  buildPeriodicTable();

  // =========================================
  // 9. BALANCEADOR E MASSA MOLAR
  // =========================================
  function formatSubscripts(eq) {
    return eq.replace(/([A-Za-z)])(\d+)/g, (_, a, b) => a + b.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]));
  }

  function calculateMolarMass(formula) {
    const clean = formula.replace(/\s+/g, '');
    if (!clean) return null;
    const regex = /([A-Z][a-z]?)(\d*)/g;
    let total = 0, match, matchedLen = 0;

    while ((match = regex.exec(clean)) !== null) {
      const [full, sym, countStr] = match;
      if (!MASS_MAP[sym]) return null;
      matchedLen += full.length;
      total += MASS_MAP[sym] * (countStr ? parseInt(countStr, 10) : 1);
    }
    return matchedLen === clean.length ? total : null;
  }

  function parseSide(sideStr) {
    return sideStr.split('+').map(s => s.trim()).filter(Boolean).map(species => {
      const counts = {};
      const regex = /([A-Z][a-z]?)(\d*)/g;
      let m;
      while ((m = regex.exec(species)) !== null) {
        counts[m[1]] = (counts[m[1]] || 0) + (m[2] ? parseInt(m[2], 10) : 1);
      }
      return { raw: species, counts };
    });
  }

  function balanceEquation(rawEq) {
    const parts = rawEq.split(/->|⟶|=/);
    if (parts.length !== 2) return null;
    const reactants = parseSide(parts[0]);
    const products = parseSide(parts[1]);
    if (!reactants.length || !products.length) return null;

    const totalSpecies = reactants.length + products.length;
    if (totalSpecies > 6) return null;

    const elements = [...new Set([...reactants, ...products].flatMap(s => Object.keys(s.counts)))];
    const coeffs = new Array(totalSpecies).fill(1);

    function check() {
      return elements.every(el => {
        const left = reactants.reduce((acc, s, i) => acc + (s.counts[el] || 0) * coeffs[i], 0);
        const right = products.reduce((acc, s, i) => acc + (s.counts[el] || 0) * coeffs[reactants.length + i], 0);
        return left === right;
      });
    }

    function search(idx) {
      if (idx === totalSpecies) return check();
      for (let c = 1; c <= 12; c++) {
        coeffs[idx] = c;
        if (search(idx + 1)) return true;
      }
      return false;
    }

    if (!search(0)) return null;
    const leftStr = reactants.map((s, i) => `${coeffs[i] > 1 ? coeffs[i] + ' ' : ''}${formatSubscripts(s.raw)}`).join(' + ');
    const rightStr = products.map((s, i) => {
      const c = coeffs[reactants.length + i];
      return `${c > 1 ? c + ' ' : ''}${formatSubscripts(s.raw)}`;
    }).join(' + ');
    return `${leftStr} ⟶ ${rightStr}`;
  }

  // =========================================
  // 10. EVENTOS DE INTERFACE E CLIQUES
  // =========================================
  layerSelect?.addEventListener('change', e => setLayer(e.target.value));
  document.getElementById('pen-tip')?.addEventListener('change', e => { state.nib = e.target.value; });
  document.getElementById('pen-size')?.addEventListener('input', e => { state.size = Number(e.target.value); });
  document.getElementById('custom-color')?.addEventListener('input', e => { state.color = e.target.value; });

  document.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;

    if (btn.classList.contains('mode-btn')) {
      setMode(btn.dataset.mode);
      return;
    }

    if (btn.dataset.tool) {
      selectTool(btn.dataset.tool);
      return;
    }

    if (btn.dataset.color) {
      state.color = btn.dataset.color;
      document.querySelectorAll('.color-swatch, .fs-color').forEach(sw => {
        sw.classList.toggle('active', sw.dataset.color === state.color);
      });
      return;
    }

    if (btn.dataset.reagent) {
      state.reagentColor = btn.dataset.reagent;
      document.querySelectorAll('.reagent-swatch').forEach(sw => sw.classList.remove('active'));
      btn.classList.add('active');
      const selectedLiquid = document.querySelector('.board-item.selected .liquid-fill');
      if (selectedLiquid) selectedLiquid.setAttribute('fill', state.reagentColor);
      return;
    }

    if (btn.dataset.stamp) {
      spawnBoardItem(getChemistrySVG(btn.dataset.stamp, btn.textContent.trim(), state.reagentColor));
      return;
    }

    if (btn.dataset.preset) {
      spawnBoardItem(getPresetHTML(btn.dataset.preset));
      return;
    }

    if (btn.dataset.close) {
      document.getElementById(btn.dataset.close)?.classList.add('hidden');
      return;
    }

    switch (btn.id) {
      case 'btn-undo':
      case 'fs-undo':
        undoLayer();
        break;
      case 'btn-clear-layer':
      case 'fs-clear':
        clearLayer();
        break;
      case 'btn-zoom-in':
        applyZoom(state.zoom + 0.15);
        break;
      case 'btn-zoom-out':
        applyZoom(state.zoom - 0.15);
        break;
      case 'btn-zoom-reset':
        applyZoom(1);
        break;
      case 'btn-fullscreen':
        enterFullscreen();
        break;
      case 'btn-exit-fullscreen':
        exitFullscreen();
        break;
      case 'btn-theme':
        document.body.classList.toggle('theme-dark');
        document.body.classList.toggle('theme-light');
        btn.textContent = document.body.classList.contains('theme-dark') ? '☀️' : '🌙';
        break;
      case 'btn-contrast':
        document.body.classList.toggle('high-contrast');
        break;
      case 'btn-font-scale':
        state.fontScale = state.fontScale >= 1.2 ? 1 : Number((state.fontScale + 0.1).toFixed(1));
        document.documentElement.style.fontSize = `${state.fontScale * 16}px`;
        break;
      case 'btn-export-png':
        exportBoardPNG();
        break;
      case 'btn-export-pdf':
        window.print();
        break;
      case 'btn-open-ptable':
        document.getElementById('modal-ptable')?.classList.remove('hidden');
        break;
      case 'btn-open-balancer':
        document.getElementById('modal-balancer')?.classList.remove('hidden');
        break;
      case 'btn-run-balance': {
        const input = document.getElementById('eq-input')?.value || '';
        const resBox = document.getElementById('balance-result');
        const sendBtn = document.getElementById('btn-send-eq-board');
        const balanced = balanceEquation(input);
        if (balanced) {
          state.lastBalanced = balanced;
          if (resBox) resBox.innerHTML = `<strong>Equação Balanceada:</strong><br><span style="font-size:1.25rem;">${balanced}</span>`;
          sendBtn?.classList.remove('hidden');
        } else {
          if (resBox) resBox.innerHTML = `<span style="color:#dc2626;">Não foi possível balancear. Verifique as fórmulas (ex: C3H8 + O2 -> CO2 + H2O).</span>`;
          sendBtn?.classList.add('hidden');
        }
        break;
      }
      case 'btn-send-eq-board':
        if (state.lastBalanced) {
          spawnBoardItem(`<div style="padding:12px 18px;border:2px solid #2563eb;border-radius:10px;background:#ffffff;color:#0f172a;font-size:24px;font-weight:700;">${state.lastBalanced}</div>`);
          document.getElementById('modal-balancer')?.classList.add('hidden');
        }
        break;
      case 'btn-calc-molar': {
        const formula = document.getElementById('molar-input')?.value || '';
        const molarBox = document.getElementById('molar-result');
        const mass = calculateMolarMass(formula);
        if (molarBox) {
          molarBox.innerHTML = mass !== null
            ? `Massa molar de <strong>${formatSubscripts(formula)}</strong>: <strong>${mass.toFixed(3)} g/mol</strong>`
            : `<span style="color:#dc2626;">Fórmula inválida. Use símbolos corretos (ex: H2SO4, NaCl).</span>`;
        }
        break;
      }
    }
  });

  updateStatus();
    // =========================================
  // EXTENSÃO: TELÃO DE VÍDEO E INSPETOR DA TABELA PERIÓDICA
  // =========================================
  const EXTRA_DATA = {
    1:["1s¹","Gás","2,20","-259,1 °C","-252,9 °C"], 2:["1s²","Gás","—","-272,2 °C","-268,9 °C"],
    3:["[He] 2s¹","Sólido","0,98","180,5 °C","1342 °C"], 4:["[He] 2s²","Sólido","1,57","1287 °C","2469 °C"],
    5:["[He] 2s² 2p¹","Sólido","2,04","2076 °C","3927 °C"], 6:["[He] 2s² 2p²","Sólido","2,55","3550 °C","4827 °C"],
    7:["[He] 2s² 2p³","Gás","3,04","-210,0 °C","-195,8 °C"], 8:["[He] 2s² 2p⁴","Gás","3,44","-218,8 °C","-183,0 °C"],
    9:["[He] 2s² 2p⁵","Gás","3,98","-219,7 °C","-188,1 °C"], 10:["[He] 2s² 2p⁶","Gás","—","-248,6 °C","-246,1 °C"],
    11:["[Ne] 3s¹","Sólido","0,93","97,8 °C","883 °C"], 12:["[Ne] 3s²","Sólido","1,31","650 °C","1091 °C"],
    13:["[Ne] 3s² 3p¹","Sólido","1,61","660,3 °C","2519 °C"], 14:["[Ne] 3s² 3p²","Sólido","1,90","1414 °C","3265 °C"],
    15:["[Ne] 3s² 3p³","Sólido","2,19","44,2 °C","280,5 °C"], 16:["[Ne] 3s² 3p⁴","Sólido","2,58","115,2 °C","444,6 °C"],
    17:["[Ne] 3s² 3p⁵","Gás","3,16","-101,5 °C","-34,0 °C"], 18:["[Ne] 3s² 3p⁶","Gás","—","-189,3 °C","-185,8 °C"],
    19:["[Ar] 4s¹","Sólido","0,82","63,5 °C","759 °C"], 20:["[Ar] 4s²","Sólido","1,00","842 °C","1484 °C"],
    26:["[Ar] 3d⁶ 4s²","Sólido","1,83","1538 °C","2862 °C"], 29:["[Ar] 3d¹⁰ 4s¹","Sólido","1,90","1084,6 °C","2562 °C"],
    30:["[Ar] 3d¹⁰ 4s²","Sólido","1,65","419,5 °C","907 °C"], 35:["[Ar] 3d¹⁰ 4s² 4p⁵","Líquido","2,96","-7,2 °C","58,8 °C"],
    47:["[Kr] 4d¹⁰ 5s¹","Sólido","1,93","961,8 °C","2162 °C"], 53:["[Kr] 4d¹⁰ 5s² 5p⁵","Sólido","2,66","113,7 °C","184,3 °C"],
    79:["[Xe] 4f¹⁴ 5d¹⁰ 6s¹","Sólido","2,54","1064,2 °C","2856 °C"], 80:["[Xe] 4f¹⁴ 5d¹⁰ 6s²","Líquido","2,00","-38,8 °C","356,7 °C"],
    82:["[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²","Sólido","2,33","327,5 °C","1749 °C"], 92:["[Rn] 5f³ 6d¹ 7s²","Sólido","1,38","1132,2 °C","4131 °C"]
  };

  function getElementExtra(num, family, row) {
    if (EXTRA_DATA[num]) {
      const [config, statePhys, en, mp, bp] = EXTRA_DATA[num];
      return { config, statePhys, en, mp, bp };
    }
    const period = row <= 7 ? row : (row === 9 ? 6 : 7);
    const statePhys = num >= 100 ? "Sintético" : "Sólido";
    const enMap = { alkali: "0,7–0,9", alkaline: "0,9–1,3", transition: "1,3–2,2", post: "1,6–2,0", metalloid: "1,9–2,2", nonmetal: "2,2–3,5", halogen: "2,2–3,9", noble: "—", lanthanide: "1,1–1,3", actinide: "1,1–1,5" };
    return {
      config: `Período ${period}`,
      statePhys,
      en: enMap[family] || "—",
      mp: num >= 104 ? "Desconhecido" : "> 800 °C",
      bp: num >= 104 ? "Desconhecido" : "> 1500 °C"
    };
  }

  // Ativa o inspetor ao passar o mouse sobre os botões da Tabela Periódica
  const ptInspector = document.getElementById('ptable-inspector');
  document.querySelectorAll('#ptable-grid .pt-cell').forEach((cell, idx) => {
    const elData = ELEMENTS[idx];
    if (!elData) return;
    const [num, sym, name, mass, family, , row] = elData;
    const info = getElementExtra(num, family, row);
    cell.addEventListener('mouseenter', () => {
      if (!ptInspector) return;
      ptInspector.innerHTML = `
        <span><strong>${num} - ${name} (${sym})</strong></span>
        <span>⚛️ <strong>Massa:</strong> ${mass} u</span>
        <span>🌀 <strong>Distribuição:</strong> ${info.config}</span>
        <span>🌡️ <strong>Estado:</strong> ${info.statePhys}</span>
        <span>⚡ <strong>Eletroneg.:</strong> ${info.en}</span>
        <span>🔥 <strong>Fusão:</strong> ${info.mp} | <strong>Ebulição:</strong> ${info.bp}</span>
      `;
    });
  });

  // Funções do Telão de Vídeo
  function spawnVideoScreen(sourceUrl, isLocalFile) {
    let mediaHTML = '';
    if (isLocalFile) {
      mediaHTML = `<video src="${sourceUrl}" controls autoplay></video>`;
    } else {
      const match = sourceUrl.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
      mediaHTML = match
        ? `<iframe src="https://youtube.com{match[1]}?rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
        : `<video src="${sourceUrl}" controls></video>`;
    }
    spawnBoardItem(`
      <div class="video-screen-box">
        <div class="video-screen-header">
          <span>🎬 Telão de Experimento (Arraste aqui ou redimensione no canto)</span>
        </div>
        <div class="video-screen-body">${mediaHTML}</div>
      </div>
    `, 420, 140);
  }

  document.getElementById('btn-open-video')?.addEventListener('click', () => {
    document.getElementById('modal-video')?.classList.remove('hidden');
  });

  document.getElementById('btn-insert-yt')?.addEventListener('click', () => {
    const urlInput = document.getElementById('video-url-input');
    const url = urlInput?.value.trim();
    if (url) {
      spawnVideoScreen(url, false);
      document.getElementById('modal-video')?.classList.add('hidden');
      urlInput.value = '';
    }
  });

  document.getElementById('video-file-input')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    spawnVideoScreen(URL.createObjectURL(file), true);
    document.getElementById('modal-video')?.classList.add('hidden');
    e.target.value = '';
  });

});
