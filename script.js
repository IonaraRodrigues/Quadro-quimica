// Estado Global do Aplicativo
const estado = {
  modo: 'desligado', // 'desligado' | 'teoria' | 'laboratório'
  tool: 'none', // Começa o trabalho até o usuário selecionar
  camada: 'notas', // 'notas' | 'base'
  cor: '#1e293b',
  reagentColor: 'rgba(56, 189, 248, 0.45)',
  Tamanho da caneta: 4,
  Dica da caneta: 'redondo',
  zoom: 1,
  fontScale: 1,
  isDrawing: false,
  pontos: [],
  histórico: { notas: [], base: [] }
};

// Elementos do DOM
const canvasBase = document.getElementById('canvas-base');
const ctxBase = canvasBase.getContext('2d');
const canvasNotes = document.getElementById('canvas-notes');
const ctxNotes = canvasNotes.getContext('2d');
const objectsLayer = document.getElementById('objects-layer');
const standbyScreen = document.getElementById('standby-screen');
const sidebar = document.getElementById('sidebar');
const panelTheory = document.getElementById('panel-theory');
const panelLab = document.getElementById('panel-lab');
const stage = document.getElementById('canvas-stage');

saveSnapshot('base');
saveSnapshot('notes');

// 1. Controle de Modos (Quadro Apagado / Teoria / Laboratório)
função setMode(novoModo) {
  state.mode = newMode;
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === newMode);
  });

  se (novoModo === 'desligado') {
    standbyScreen.classList.remove('hidden');
    sidebar.classList.add('hidden');
    selectTool('nenhum');
    updateStatus('Modo: Quadro Apagado', 'Ferramenta: Bloqueada', 'Selecione um modo para iniciar.');
    retornar;
  }

  standbyScreen.classList.add('hidden');
  sidebar.classList.remove('hidden');
  panelTheory.classList.toggle('hidden', newMode !== 'theory');
  panelLab.classList.toggle('hidden', newMode !== 'lab');

  selectTool('nenhum');
  const label = newMode === 'teoria'? 'Aula Teórica': 'Aula de Laboratório';
  updateStatus(`Modo: ${label}`, 'Ferramenta: Nenhuma (seleção à esquerda)', 'Quadro pronto. Escolha caneta, vidraria ou estrutura.');
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

// 2. Seleção Explícita de Ferramentas (Trava de Segurança)
função selectTool(toolName) {
  state.tool = toolName;
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.toggle('ativo', btn.dataset.tool === toolName);
  });

  se (toolName === 'nenhum') {
    canvasBase.style.pointerEvents = 'none';
    canvasNotes.style.pointerEvents = 'none';
    updateStatus(null, 'Ferramenta: Selecionar / Mover (Escrita travada)', 'Arraste objetos no quadro ou escolha uma caneta.');
  } else {
    canvasBase.style.pointerEvents = state.layer === 'base' ? 'auto' : 'none';
    canvasNotes.style.pointerEvents = state.layer === 'notes' ? 'auto' : 'none';
    updateStatus(null, `Ferramenta Ativa: ${toolName.toUpperCase()}`, 'Clique e arraste no quadro para desenhar.');
  }
}

document.querySelectorAll('.tool-btn').forEach(btn => {
  btn.addEventListener('click', () => selectTool(btn.dataset.tool));
});

document.getElementById('layer-select').addEventListener('change', (e) => {
  state.layer = e.target.value;
  selectTool(state.tool);
});

função getActiveCanvas() {
  return state.layer === 'base' ? canvasBase : canvasNotes;
}

função getActiveCtx() {
  return state.layer === 'base' ? ctxBase : ctxNotes;
}

função atualizarStatus(textoModo, textoFerramenta, textoDica) {
  se (modeText) document.getElementById('status-mode').textContent = modeText;
  se (toolText) document.getElementById('status-tool').textContent = toolText;
  se (hintText) document.getElementById('status-hint').textContent = hintText;
}

// 3. Opções de Caneta, Cores e Borracha
document.getElementById('pen-tip').addEventListener('change', e => state.penTip = e.target.value);
document.getElementById('pen-size').addEventListener('input', e => state.penSize = Number(e.target.value));

document.querySelectorAll('.color-swatch').forEach(swatch => {
  swatch.addEventListener('click', () => {
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    state.color = swatch.dataset.color;
  });
});

document.getElementById('custom-color').addEventListener('input', e => {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  state.color = e.target.value;
});

document.querySelectorAll('.reagent-swatch').forEach(swatch => {
  swatch.addEventListener('click', () => {
    document.querySelectorAll('.reagent-swatch').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');
    state.reagentColor = swatch.dataset.reagent;
  });
});

// 4. Desenho com Suavização Caligráfica e Formas Perfeitas
[canvasBase, canvasNotes].forEach(canvas => {
  canvas.addEventListener('pointerdown', startDraw);
  canvas.addEventListener('pointermove', moveDraw);
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointerleave', endDraw);
});

função obterCoords(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  retornar {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height),
    pressão: e.pressão || 0,5
  };
}

função startDraw(e) {
  se (state.mode === 'off' || state.tool === 'none') retorne;

  const canvas = getActiveCanvas();
  const pt = getCoords(e, canvas);

  se (state.tool === 'texto') {
    const txt = prompt('Digite o texto ou fórmula (ex: H₂SO₄, ΔH = -285 kJ/mol):');
    if (txt) {
      createBoardItem(`<div style="font-size:24px; font-weight:700; color:${state.color}; padding:4px 8px;">${txt}</div>`, pt.x, pt.y);
    }
    retornar;
  }

  state.isDrawing = true;
  state.points = [pt];
  saveSnapshot(state.layer);
}

função moveDraw(e) {
  Se (!state.isDrawing) retornar;
  const canvas = getActiveCanvas();
  const ctx = getActiveCtx();
  const pt = getCoords(e, canvas);
  state.points.push(pt);

  se (state.tool === 'eraser') {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, state.penSize * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    retornar;
  }

  se (o comprimento de pontos do estado for menor que 3) retorne;
  const len ​​= state.points.length;
  const p1 = state.points[len - 3];
  const p2 = state.points[len - 2];
  const p3 = state.points[len - 1];

  const mid1 = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const mid2 = { x: (p2.x + p3.x) / 2, y: (p2.y + p3.y) / 2 };

  ctx.save();
  ctx.strokeStyle = state.color;
  ctx.lineCap = state.penTip === 'caligrafia' ? 'bumbum' : 'redondo';
  ctx.lineJoin = 'round';

  se (state.tool === 'marcador') {
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = state.penSize * 4;
  } else {
    const pressureFactor = state.penTip === 'fine' ? 0.7 : (0.7 + pt.pressure * 0.8);
    ctx.lineWidth = state.penSize * pressureFactor;
  }

  ctx.beginPath();
  ctx.moveTo(mid1.x, mid1.y);
  ctx.quadraticCurveTo(p2.x, p2.y, mid2.x, mid2.y);
  ctx.stroke();
  ctx.restore();
}

função endDraw() {
  Se (!state.isDrawing) retornar;
  state.isDrawing = false;

  se (state.tool === 'smart-shape' && state.points.length > 5) {
    embelezarForma(estado.pontos);
  }
  state.points = [];
}

função embelezarForma(pts) {
  const ctx = getActiveCtx();
  restoreLastSnapshot(state.layer, false);
  saveSnapshot(state.layer);

  const first = pts[0];
  const último = pts[pts.length - 1];
  const distEnds = Math.hypot(last.x - first.x, last.y - first.y);

  seja minX = Infinito, maxX = -Infinito, minY = Infinito, maxY = -Infinito;
  pts.forEach(p => {
    se (px < minX) minX = px;
    se (px > maxX) maxX = px;
    se (py < minY) minY = py;
    se (py > maxY) maxY = py;
  });

  const largura = maxX - minX;
  const altura = maxY - minY;
  const diag = Math.hypot(largura, altura);

  ctx.save();
  ctx.strokeStyle = state.color;
  ctx.lineWidth = state.penSize;
  ctx.lineCap = 'round';

  se (distEnds < diag * 0.25 && diag > 30) {
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const r = (largura + altura) / 4;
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

// Histórico (Desfazer e Limpar)
função salvarSnapshot(layerName) {
  const canvas =layerName === 'base'? canvasBase : canvasNotas;
  state.history[layerName].push(canvas.toDataURL());
  if (state.history[layerName].length > 20) state.history[layerName].shift();
}

função restoreLastSnapshot(layerName, pop = true) {
  const stack = state.history[layerName];
  se (stack.length === 0) retorne;
  const dataUrl = pop ? stack.pop() : stack[stack.length - 1];
  const canvas =layerName === 'base'? canvasBase : canvasNotas;
  const ctx = layerName === 'base' ? ctxBase : ctxNotes;
  const img = new Image();
  img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);
  };
  img.src = dataUrl;
}

document.getElementById('btn-undo').addEventListener('click', () => restoreLastSnapshot(state.layer, true));

document.getElementById('btn-clear-layer').addEventListener('click', () => {
  saveSnapshot(state.layer);
  const canvas = getActiveCanvas();
  const ctx = getActiveCtx();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (state.layer === 'base') objectsLayer.innerHTML = '';
});

// 5. Vidrarias, Equipamentos Avançados e Estruturas SVG
função getStampSVG(tipo) {
  const liq = estado.reagentColor;
  const stroke = '#334155';
  const svgs = {
    'beaker': `<svg width="90" height="110" viewBox="0 0 90 110"><path d="M18 15 L18 95 Q18 102 25 102 L65 102 Q72 102 72 95 L72 15" fill="none" stroke="${stroke}" stroke-width="3"/><rect x="20" y="55" width="50" height="45" fill="${liq}"/><line x1="25" y1="40" x2="40" y2="40" stroke="${stroke}" stroke-width="2"/><line x1="25" y1="60" x2="40" y2="60" stroke="${stroke}" stroke-width="2"/><line x1="25" y1="80" x2="40" y2="80" stroke="${stroke}" stroke-width="2"/><text x="24" y="12" font-size="10" fill="${stroke}">Béquer</text></svg>`,
    'erlenmeyer': `<svg width="100" height="115" viewBox="0 0 100 115"><polygon points="38,15 62,15 62,38 85,100 15,100 38,38" fill="none" stroke="${stroke}" stroke-width="3"/><polygon points="27,70 73,70 83,98 17,98" fill="${liq}"/><text x="20" y="12" font-size="10" fill="${stroke}">Erlenmeyer</text></svg>`,
    'volumétrico': `<svg width="95" height="125" viewBox="0 0 95 125"><circle cx="47" cy="85" r="30" fill="${liq}" stroke="${stroke}" stroke-width="3"/><rect x="41" y="15" width="12" height="42" fill="none" stroke="${stroke}" stroke-width="3"/><line x1="36" y1="35" x2="58" y2="35" stroke="#dc2626" stroke-width="2"/><text x="15" y="12" font-size="10" fill="${stroke}">Balão Vol.</text></svg>`,
    'frasco redondo': `<svg width="95" height="115" viewBox="0 0 95 115"><circle cx="47" cy="75" r="32" fill="${liq}" stroke="${stroke}" stroke-width="3"/><rect x="40" y="15" width="14" height="30" fill="none" stroke="${stroke}" stroke-width="3"/></svg>`,
    'bureta': `<svg width="50" height="170" viewBox="0 0 50 170"><rect x="18" y="10" width="14" height="120" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/><line x1="10" y1="138" x2="40" y2="138" stroke="#dc2626" stroke-width="4"/><polygon points="21,130 29,130 ​​25,162" fill="${stroke}"/></svg>`,
    'pipeta': `<svg width="40" height="150" viewBox="0 0 40 150"><line x1="20" y1="10" x2="20" y2="140" stroke="${stroke}" stroke-width="3"/><ellipse cx="20" cy="75" rx="9" ry="22" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/></svg>`,
    'graduado-cil': `<svg width="65" height="140" viewBox="0 0 65 140"><rect x="20" y="15" width="24" height="110" fill="none" stroke="${stroke}" stroke-width="2.5"/><rect x="21" y="55" width="22" height="69" fill="${liq}"/><rect x="10" y="125" width="44" height="6" fill="${stroke}"/></svg>`,
    'condensador': `<svg width="150" height="60" viewBox="0 0 150 60"><rect x="25" y="12" width="100" height="36" rx="6" fill="rgba(186,230,253,0.4)" stroke="${stroke}" stroke-width="2.5"/><line x1="5" y1="30" x2="145" y2="30" stroke="${stroke}" stroke-width="4"/><line x1="40" y1="2" x2="40" y2="12" stroke="#0284c7" stroke-width="3"/><line x1="110" y1="48" x2="110" y2="58" stroke="#0284c7" stroke-width="3"/></svg>`,
    'funil': `<svg width="80" height="120" viewBox="0 0 80 120"><polygon points="15,15 65,15 44,65 44,110 36,110 36,65" fill="none" stroke="${stroke}" stroke-width="2.5"/><polygon points="22,30 58,30 44,62 36,62" fill="${liq}"/></svg>`,
    'tubo de ensaio': `<svg width="45" height="120" viewBox="0 0 45 120"><path d="M14 15 L14 95 A8 8 0 0 0 30 95 L30 15" fill="${liq}" stroke="${stroke}" stroke-width="2.5"/></svg>`,
    'soxhlet': `<svg width="95" height="145" viewBox="0 0 95 145"><rect x="30" y="15" width="26" height="90" rx="4" fill="rgba(226,232,240,0.4)" stroke="${stroke}" stroke-width="2.5"/><rect x="34" y="40" width="18" height="45" fill="${liq}" stroke-dasharray="3,2" stroke="${stroke}"/><path d="M56 30 L74 30 L74 115 L43 115 L43 135" fill="none" stroke="${stroke}" stroke-width="2.5"/><path d="M30 85 L16 85 L16 35 L30 35" fill="none" stroke="#0284c7" stroke-width="2"/><text x="14" y="11" font-size="10" fill="${stroke}">Extrator Soxhlet</text></svg>`,
    'bunsen': `<svg width="80" height="100" viewBox="0 0 80 100"><rect x="15" y="85" width="50" height="10" fill="${stroke}"/><rect x="34" y="45" width="12" height="40" fill="#64748b"/><path d="M40 8 Q54 28 40 44 Q26 28 40 8 Z" fill="#f97316"/><path d="M40 20 Q47 32 40 43 Q33 32 40 20 Z" fill="#38bdf8"/></svg>`,
    'chapa quente': `<svg width="115" height="80" viewBox="0 0 115 80"><rect x="15" y="18" width="85" height="10" rx="3" fill="#e2e8f0" stroke="${stroke}" stroke-width="2"/><rect x="10" y="28" width="95" height="42" rx="6" fill="#334155"/><circle cx="32" cy="50" r="8" fill="#ef4444"/><circle cx="58" cy="50" r="8" fill="#38bdf8"/><rect x="75" y="42" width="22" height="14" fill="#a7f3d0"/><text x="77" y="52" font-size="9" fill="#064e3b">85°C</text><text x="16" y="13" font-size="10" fill="${stroke}">Agitador c/ Aquec.</text></svg>`,
    'phmeter': `<svg width="105" height="115" viewBox="0 0 105 115"><rect x="10" y="20" width="55" height="75" rx="6" fill="#1e293b"/><rect x="18" y="30" width="39" height="22" fill="#bae6fd"/><text x="21" y="45" font-size="11" font-family="monospace" font-weight="bold" fill="#0f172a">pH 7.00</text><path d="M65 35 Q88 35 88 60 L88 105" fill="none" stroke="${stroke}" stroke-width="3"/><rect x="84" y="85" width="8" height="24" rx="2" preenchimento="#0284c7"/><texto x="12" y="14" tamanho da fonte="10" preenchimento="${stroke}">pHmetro Digital</texto></svg>`,
    'hood': `<svg width="150" height="165" viewBox="0 0 150 165"><rect x="15" y="15" width="120" height="140" rx="4" fill="rgba(203,213,225,0.25)" stroke="${stroke}" stroke-width="3"/><line x1="15" y1="105" x2="135" y2="105" stroke="${stroke}" stroke-width="3"/><rect x="20" y="45" width="110" height="45" fill="rgba(186,230,253,0.3)" stroke="#0284c7" stroke-dasharray="4,3"/><path d="M55 35 L55 22 M75 35 L75 22 M95 35 L95 22" Stroke="#0284c7" Stroke-width="2"/><text x="28" y="12" font-size="10" fill="${stroke}">Capela de Exaustão</text></svg>`,
    'mortar': `<svg width="95" height="80" viewBox="0 0 95 80"><path d="M18 35 Q18 70 47 70 Q76 70 76 35 Z" fill="#e2e8f0" stroke="${stroke}" stroke-width="2.5"/><line x1="42" y1="48" x2="72" y2="14" stroke="#64748b" stroke-width="7" stroke-linecap="round"/><text x="12" y="12" font-size="10" fill="${stroke}">Almofariz/Pistilo</text></svg>`,
    'stand': `<svg width="110" height="180" viewBox="0 0 110 180"><rect x="10" y="165" width="90" height="10" fill="${stroke}"/><rect x="25" y="15" width="8" height="150" fill="#475569"/><line x1="25" y1="55" x2="85" y2="55" stroke="#475569" stroke-width="5"/></svg>`,
    'scale': `<svg width="110" height="80" viewBox="0 0 110 80"><rect x="25" y="15" width="60" height="6" fill="#94a3b8"/><rect x="15" y="25" width="80" height="45" rx="6" fill="#334155"/><rect x="30" y="38" width="50" height="18" fill="#a7f3d0"/><text x="34" y="51" font-size="11" font-family="monospace" fill="#064e3b">0.0000g</text></svg>`,
    'termômetro': `<svg width="35" height="140" viewBox="0 0 35 140"><rect x="14" y="10" width="7" height="105" rx="3" fill="#fff" stroke="${stroke}" stroke-width="2"/><circle cx="17.5" cy="120" r="9" fill="#dc2626"/><rect x="16" y="45" width="3" height="75" fill="#dc2626"/></svg>`,
    'benzeno': `<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${state.color}" stroke-width="3"/><circle cx="50" cy="50" r="22" fill="none" stroke="${state.color}" stroke-width="2.5"/></svg>`,
    'ciclohexano': `<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${state.color}" stroke-width="3"/></svg>`,
    'arrow-rxn': `<svg width="110" height="40" viewBox="0 0 110 40"><line x1="10" y1="20" x2="95" y2="20" stroke="${state.color}" stroke-width="3"/><polygon points="95,13 108,20 95,27" fill="${state.color}"/></svg>`,
    'arrow-eq': `<svg width="110" height="45" viewBox="0 0 110 45"><line x1="10" y1="16" x2="98" y2="16" stroke="${state.color}" stroke-width="2.5"/><polygon points="92,10 104,16 92,16" fill="${state.color}"/><line x1="12" y1="28" x2="100" y2="28" stroke="${state.color}" stroke-width="2.5"/><polygon points="18,34 6,28 18,28" fill="${state.color}"/></svg>`,
    'delta': `<svg width="60" height="60" viewBox="0 0 60 60"><polygon points="30,10 52,50 8,50" fill="none" stroke="#dc2626" stroke-width="3"/></svg>`,
    'orbital': `<svg width="90" height="50" viewBox="0 0 90 50"><path d="M45 25 C20 5, 5 45, 45 25 C85 5, 70 45, 45 25 Z" fill="rgba(59,130,246,0.25)" stroke="#2563eb" stroke-width="2.5"/></svg>`
  };
  retornar svgs[tipo] || '';
}

função criarItemDoQuadro(HTMLInner, x = 220, y = 180) {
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
    arrastando = verdadeiro;
    startX = e.clientX;
    startY = e.clientY;
    origX = parseFloat(el.style.left);
    origY = parseFloat(el.style.top);
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    Se (!arrastando) retornar;
    const dx = (e.clientX - startX) / state.zoom;
    const dy = (e.clientY - startY) / state.zoom;
    el.style.left = `${origX + dx}px`;
    el.style.top = `${origY + dy}px`;
  });

  el.addEventListener('pointerup', () => arrastando = false);
  objectsLayer.appendChild(el);
}

document.querySelectorAll('.stamp-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const offset = Math.floor(Math.random() * 80);
    criarItemDoQuadro(obterStampSVG(btn.dataset.stamp), 260 + deslocamento, 200 + deslocamento);
  });
});

// Montagens Prontas de Laboratório (1 Clique)
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = btn.dataset.preset;
    se (p === 'destilação') {
      createBoardItem(getStampSVG('bunsen'), 180, 350);
      createBoardItem(getStampSVG('round-flask'), 172, 240);
      createBoardItem(getStampSVG('termômetro'), 202, 120);
      createBoardItem(getStampSVG('condenser'), 265, 220);
      createBoardItem(getStampSVG('erlenmeyer'), 410, 290);
    } senão se (p === 'titulação') {
      createBoardItem(getStampSVG('stand'), 200, 180);
      createBoardItem(getStampSVG('burette'), 260, 160);
      createBoardItem(getStampSVG('erlenmeyer'), 235, 340);
    } senão se (p === 'solução') {
      createBoardItem(getStampSVG('scale'), 160, 320);
      createBoardItem(getStampSVG('beaker'), 310, 290);
      createBoardItem(getStampSVG('volumetric'), 440, 275);
      createBoardItem(getStampSVG('pipette'), 390, 240);
    } senão se (p === 'soxhlet-setup') {
      createBoardItem(getStampSVG('hotplate'), 180, 380);
      createBoardItem(getStampSVG('round-flask'), 190, 270);
      createBoardItem(getStampSVG('soxhlet'), 190, 130);
    }
  });
});

// 6. Tabela Periódica Completa (118 Elementos com Famílias Químicas)
const elementos118 = [
  [1,'H','Hidrogênio','1.008',1,1,'não metal'],[2,'He','Hélio','4.0026',18,1,'nobre'],
  [3,'Li','Lítio','6,94',1,2,'alcalino'],[4,'Be','Berílio','9,0122',2,2,'alcalino'],[5,'B','Boro','10,81',13,2,'metalóide'],[6,'C','Carbono','12,011',14,2,'não metal'],[7,' N','Nitrogênio','14.007',15,2,'não metal'],[8,'O','Oxigênio','15.999',16,2,'não metal'],[9,'F','Flúor','18.998',17,2,'halogênio'],[10,'Ne','Neônio','20.180',18,2,'nobre'],
  [11,'Na','Sódio','22.990',1,3,'alcalino'],[12,'Mg','Magnésio','24.305',2,3,'alcalino'],[13,'Al','Alumínio','26.982',13,3,'pós-transição'],[14,'Si','Silício','28.085',14,3,'metal [15,'P','Fósforo','30.974',15,3,'não metal'],[16,'S','Enxofre','32.06',16,3,'não metal'],[17,'Cl','Cloro','35.45',17,3,'halogênio'],[18,'Ar','Argônio','39.948',18,3,'nobre'],
  [19,'K','Potássio','39.098',1,4,'alcalino'],[20,'Ca','Cálcio','40.078',2,4,'alcalino'],[21,'Sc','Escândio','44.956',3,4,'transição'],[22,'Ti','Titânio','47.867',4,4,'transição'],[23,'V','Vanádio','50.942 [24,'Cr','Cromo','51,996',6,4,'transição'],[25,'Mn','Manganês','54,938',7,4,'transição'],[26,'Fe','Ferro','55,845',8,4,'transição'],[27,'Co','Cobalto','58,933',9,4,'transição'],[2 8,'Ni','Níquel','58.693',10,4,'transição'],[29,'Cu','Cobre','63.546',11,4,'transição'],[30,'Zn','Zinco','65.38',12,4,'transição'],[31,'Ga','Gálio','69.723',13,4,'pós-transição'],[32,'Ge','Germânio', [33,'As','Arsênio','74.922',15,4,'metalóide'],[34,'Se','Selênio','78.971',16,4,'não metal'],[35,'Br','Bromo','79.904',17,4,'halogênio'],[36,'Kr','Criptônio','83.798',18,4,'nobre'],
  [37,'Rb','Rubídio','85.468',1,5,'alcalino'],[38,'Sr','Estrôncio','87.62',2,5,'alcalino'],[39,'Y','Ítrio','88.906',3,5,'transição'],[40,'Zr','Zircônio','91.224',4,5,'transição'],[41,'Nb','Nióbio','92.906',5 ,5,'transição'],[42,'Mo','Molibdênio','95.95',6,5,'transição'],[43,'Tc','Tecnécio','(98)',7,5,'transição'],[44,'Ru','Rutênio','101.07',8,5,'transição'],[45,'Rh','Ródio','102.91',9,5,'transição'],[46,' Pd','Paládio','106.42',10,5,'transição'],[47,'Ag','Prata','107.87',11,5,'transição'],[48,'Cd','Cádmio','112.41',12,5,'transição'],[49,'In','Índio','114.82',13,5,'pós-transição'],[50,'Sn','Estanho','11 8.71',14,5,'pós-transição'],[51,'Sb','Antimônio','121.76',15,5,'metalóide'],[52,'Te','Telúrio','127.60',16,5,'metalóide'],[53,'I','Iodo','126.90',17,5,'halogênio'],[54,'Xe','Xenônio','131.29',18,5,'nobre'],
  [55,'Cs','Césio','132.91',1,6,'alcalino'],[56,'Ba','Bário','137.33',2,6,'alcalino'],
  [57,'La','Lantânio','138.91',4,9,'lantanídeo'],[58,'Ce','Cério','140.12',5,9,'lantanídeo'],[59,'Pr','Praseodímio','140.91',6,9,'lantanídeo'],[60,'Nd','Neodímio','144.24',7,9,' lantanídeo'],[61,'Pm','Promécio','(145)',8,9,'lantanídeo'],[62,'Sm','Samário','150.36',9,9,'lantanídeo'],[63,'Eu','Európio','151.96',10,9,'lantanídeo'],[64,'Gd','Gadolínio','1 57,25',11,9,'lantanídeo'],[65,'Tb','Térbio','158,93',12,9,'lantanídeo'],[66,'Dy','Disprósio','162,50',13,9,'lantanídeo'],[67,'Ho','Hólmio','164,93',14,9,'lantanídeo'],[68,'Er' ,'Érbio','167.26',15,9,'lantanídeo'],[69,'Tm','Túlio','168.93',16,9,'lantanídeo'],[70,'Yb','Itérbio','173.05',17,9,'lantanídeo'],[71,'Lu','Lutécio','174.97',18,9,'lantanídeo'],
  [72,'Hf','Háfnio','178.49',4,6,'transição'],[73,'Ta','Tântalo','180.95',5,6,'transição'],[74,'W','Tungstênio','183.84',6,6,'transição'],[75,'Re','Rênio','186.21',7,6,'tr [76,'Os','Ósmio','190.23',8,6,'transição'],[77,'Ir','Irídio','192.22',9,6,'transição'],[78,'Pt','Platina','195.08',10,6,'transição'],[79,'Au','Ouro','196.97',1 1,6,'transição'],[80,'Hg','Mercúrio','200.59',12,6,'transição'],[81,'Tl','Tálio','204.38',13,6,'pós-transição'],[82,'Pb','Chumbo','207.2',14,6,'pós-transição'],[83,'Bi [84,'Po','Polônio','(209)',16,6,'metalóide'],[85,'At','Astato','(210)',17,6,'halogênio'],[86,'Rn','Radônio','(222)',18,6,'nobre'],
  [87,'Fr','Frâncio','(223)',1,7,'alcalino'],[88,'Ra','Rádio','(226)',2,7,'alcalino'],
  [89,'Ac','Actínio','(227)',4,10,'actinídeo'],[90,'Th','Tório','232.04',5,10,'actinídeo'],[91,'Pa','Protactínio','231.04',6,10,'actinídeo'],[92,'U','Urânio','238.03',7,10,'act inide'],[93,'Np','Netúnio','(237)',8,10,'actinídeo'],[94,'Pu','Plutônio','(244)',9,10,'actinídeo'],[95,'Am','Amerício','(243)',10,10,'actinídeo'],[96,'Cm','Cúrio','(247)',11,1 0,'actinídeo'],[97,'Bk','Berquélio','(247)',12,10,'actinídeo'],[98,'Cf','Califórnio','(251)',13,10,'actinídeo'],[99,'Es','Einstênio','(252)',14,10,'actinídeo'],[100,'Fm','Férmi o','(257)',15,10,'actinídeo'],[101,'Md','Mendelévio','(258)',16,10,'actinídeo'],[102,'No','Nobélio','(259)',17,10,'actinídeo'],[103,'Lr','Laurêncio','(266)',18,10,'actinídeo'],
  [104,'Rf','Rutherfórdio','(267)',4,7,'transição'],[105,'Db','Dúbnio','(268)',5,7,'transição'],[106,'Sg','Seabórgio','(269)',6,7,'transição'],[107,'Bh','Bóhrio','(270)',7,7,'transição [108,'Hs','Hássio','(277)',8,7,'transição'],[109,'Mt','Meitnério','(278)',9,7,'transição'],[110,'Ds','Darmstádtio','(281)',10,7,'transição'],[111,'Rg','Roentgênio','(282)',11,7 ,'transição'],[112,'Cn','Copernício','(285)',12,7,'transição'],[113,'Nh','Nihônio','(286)',13,7,'pós-transição'],[114,'Fl','Fleróvio','(289)',14,7,'pós-transição'],[115,'Mc','Mos cóvio','(290)',15,7,'pós-transição'],[116,'Lv','Livermório','(293)',16,7,'pós-transição'],[117,'Ts','Tenessino','(294)',17,7,'halogênio'],[118,'Og','Oganessônio','(294)',18,7,'nobre']
];

const ptableGrid = document.getElementById('ptable-grid');
elements118.forEach(([z, sym, name, mass, col, row, family]) => {
  const cell = document.createElement('div');
  cell.className = `el-cell ${family}`;
  cell.style.gridColumn = col;
  cell.style.gridRow = linha;
  cell.title = `${z} - ${name} (${mass})`;
  cell.innerHTML = `<span class="el-z">${z}</span><span class="el-sym">${sym}</span><span class="el-name">${name}</span>`;
  cell.addEventListener('click', () => {
    createBoardItem(
      `<div class="ptable-card-item ${family}" style="color:#0f172a;">
        <span class="num">${z}</span>
        <span class="sym">${sym}</span>
        <span class="el-title">${name}</span>
        <span class="mass">${mass}</span>
      </div>`,
      300,
      180
    );
    document.getElementById('modal-ptable').classList.add('hidden');
  });
  ptableGrid.appendChild(cell);
});

document.getElementById('btn-open-ptable').addEventListener('click', () => {
  document.getElementById('modal-ptable').classList.remove('hidden');
});

// 7. Balanceador de Equações & Massa Molar (Todos os 118 Elementos)
document.getElementById('btn-open-balancer').addEventListener('click', () => {
  document.getElementById('modal-balancer').classList.remove('hidden');
});

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
});

seja lastBalancedEq = '';

função parseFormula(formula) {
  const contagens = {};
  const regex = /([AZ][az]*)(\d*)/g;
  let m;
  enquanto ((m = regex.exec(fórmula)) !== nulo) {
    const el = m[1];
    const num = m[2] ? parseInt(m[2], 10) : 1;
    contagens[el] = (contagens[el] || 0) + num;
  }
  contagens de retorno;
}

document.getElementById('btn-run-balance').addEventListener('click', () => {
  const raw = document.getElementById('eq-input').value.trim();
  const resBox = document.getElementById('balance-result');
  const sendBtn = document.getElementById('btn-send-eq-board');

  const parts = raw.split(/->|=/);
  se (partes.comprimento !== 2) {
    resBox.textContent = 'Formato inválido. Utilize "->" para separar reagentes e produtos.';
    retornar;
  }

  const reagentes = partes[0].split('+').map(s => s.trim()).filter(Boolean);
  const produtos = partes[1].split('+').map(s => s.trim()).filter(Boolean);
  const all = [...reagentes, ...produtos];

  const n = all.length;
  const parsed = all.map(parseFormula);
  const elementos = [...novo Set(parsed.flatMap(Object.keys))];

  função verificarCoeficientes(coeficientes) {
    para (const el de elementos) {
      seja esquerda = 0, direita = 0;
      para (let i = 0; i < reagentes.comprimento; i++) esquerda += (analisado[i][el] || 0) * coeficientes[i];
      para (let j = 0; j < produtos.comprimento; j++) direita += (analisado[reagentes.comprimento + j][el] || 0) * coeficientes[reagentes.comprimento + j];
      se (esquerda !== direita) retorne falso;
    }
    retornar verdadeiro;
  }

  seja encontrado = nulo;
  função pesquisar(idx, atual) {
    Se (encontrado) retornar;
    se (idx === n) {
      se (checkCoeffs(atual)) encontrado = [...atual];
      retornar;
    }
    para (seja c = 1; c <= 12; c++) {
      current.push(c);
      pesquisar(idx + 1, atual);
      current.pop();
    }
  }

  se (n <= 6) pesquisar(0, []);

  if (found) {
    const fmtSide = (arr, offset) => arr.map((f, i) => `${found[offset + i] > 1 ? found[offset + i] : ''}${f}`).join(' + ');
    lastBalancedEq = `${fmtSide(reactants, 0)} ⟶ ${fmtSide(products, reactants.length)}`;
    resBox.textContent = `Balanceada: ${lastBalancedEq}`;
    sendBtn.classList.remove('hidden');
  } else {
    resBox.textContent = 'Não foi possível equilibrar automaticamente com coeficientes até 12.';
    sendBtn.classList.add('hidden');
  }
});

document.getElementById('btn-send-eq-board').addEventListener('click', () => {
  Se (!lastBalancedEq) retornar;
  createBoardItem(`<div style="font-size:26px; font-weight:800; color:${state.color}; background:rgba(2,132,199,0.1); padding:8px 14px; border-radius:8px;">${lastBalancedEq}</div>`, 240, 140);
  document.getElementById('modal-balancer').classList.add('hidden');
});

const atomicMassMap = {};
elementos118.forEach(([, sym, , mass]) => {
  atomicMassMap[sym] = parseFloat(mass.replace(/[()]/g, ''));
});

document.getElementById('btn-calc-molar').addEventListener('click', () => {
  const formula = document.getElementById('molar-input').value.trim();
  const counts = parseFormula(formula);
  seja total = 0;
  para (const [el, qty] de Object.entries(counts)) {
    if (!atomicMassMap[el]) {
      document.getElementById('molar-result').textContent = `Elemento inválido: ${el}`;
      retornar;
    }
    total += mapaMassaAtômica[el] * qtd;
  }
  document.getElementById('molar-result').textContent = `Massa Molar (${fórmula}) = ${total.toFixed(3)} g/mol`;
});

// 8. Zoom, Tema Diurno/Noturno, Acessibilidade e Exportação PNG / PDF
função aplicarZoom() {
  stage.style.transform = `scale(${state.zoom})`;
  document.getElementById('zoom-label').textContent = `${Math.round(state.zoom * 100)}%`;
}

document.getElementById('btn-zoom-in').addEventListener('click', () => { state.zoom = Math.min(2, state.zoom + 0.15); applyZoom(); });
document.getElementById('btn-zoom-out').addEventListener('click', () => { state.zoom = Math.max(0.5, state.zoom - 0.15); applyZoom(); });
document.getElementById('btn-zoom-reset').addEventListener('click', () => { state.zoom = 1; applyZoom(); });

document.getElementById('btn-theme').addEventListener('click', (e) => {
  document.body.classList.toggle('theme-dark');
  e.target.textContent = document.body.classList.contains('theme-dark') ? '☀️' : '🌙';
});

document.getElementById('btn-contrast').addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});

document.getElementById('btn-font-scale').addEventListener('click', () => {
  state.fontScale = state.fontScale >= 1.2 ? 1 : Number((state.fontScale + 0.1).toFixed(1));
  document.documentElement.style.setProperty('--font-scale', state.fontScale);
});

document.getElementById('btn-export-png').addEventListener('click', () => {
  const merged = document.createElement('canvas');
  largura.mesclada = canvasBase.largura;
  merged.height = canvasBase.height;
  const mCtx = merged.getContext('2d');

  mCtx.fillStyle = document.body.classList.contains('theme-dark') ? '#16202a' : '#ffffff';
  mCtx.fillRect(0, 0, merged.width, merged.height);
  mCtx.drawImage(canvasBase, 0, 0);
  mCtx.drawImage(canvasNotes, 0, 0);

  const link = document.createElement('a');
  link.download = `aula-química-${Date.now()}.png`;
  link.href = merged.toDataURL('image/png');
  link.click();
});

document.getElementById('btn-export-pdf').addEventListener('click', () => {
  window.print();
});
