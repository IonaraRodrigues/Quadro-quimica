/* QuimiQuadro Studio — Lógica Completa (Camadas, Tabela Periódica 118, Estequiometria, Vidrarias e Tela Cheia) */
document.addEventListener('DOMContentLoaded', () => {
  // =========================================
  // 1. DADOS CIENTÍFICOS (118 ELEMENTOS)
  // =========================================
  const ELEMENTOS = [
    [1,"H","Hidrogênio",1.008,"não metal",1,1],[2,"He","Hélio",4.0026,"nobre",18,1],
    [3,"Li","Lítio",6.94,"alcalino",1,2],[4,"Be","Berílio",9.0122,"alcalino",2,2],
    [5,"B","Boro",10.81,"metalóide",13,2],[6,"C","Carbono",12.011,"não metal",14,2],
    [7,"N","Nitrogênio",14.007,"não metal",15,2],[8,"O","Oxigênio",15.999,"não metal",16,2],
    [9,"F","Flúor",18.998,"halogênio",17,2],[10,"Ne","Neônio",20.180,"nobre",18,2],
    [11,"Na","Sódio",22.990,"alcalino",1,3],[12,"Mg","Magnésio",24.305,"alcalino",2,3],
    [13,"Al","Alumínio",26.982,"pós-transição",13,3],[14,"Si","Silício",28.085,"metalóide",14,3],
    [15,"P","Fósforo",30.974,"não metal",15,3],[16,"S","Enxofre",32.06,"não metal",16,3],
    [17,"Cl","Cloro",35,45,"halogênio",17,3],[18,"Ar","Argônio",39,948,"nobre",18,3],
    [19,"K","Potássio",39.098,"álcali",1,4],[20,"Ca","Cálcio",40.078,"alcalino",2,4],
    [21,"Sc","Escândio",44.956,"transição",3,4],[22,"Ti","Titânio",47.867,"transição",4,4],
    [23,"V","Vanádio",50.942,"transição",5,4],[24,"Cr","Cromo",51.996,"transição",6,4],
    [25,"Mn","Manganês",54.938,"transição",7,4],[26,"Fe","Ferro",55.845,"transição",8,4],
    [27,"Co","Cobalto",58.933,"transição",9,4],[28,"Ni","Níquel",58.693,"transição",10,4],
    [29,"Cu","Cobre",63.546,"transição",11,4],[30,"Zn","Zinco",65.38,"transição",12,4],
    [31,"Ga","Gálio",69.723,"pós-transição",13,4],[32,"Ge","Germânio",72.630,"metalóide",14,4],
    [33,"As","Arsênio",74.922,"metalóide",15,4],[34,"Se","Selênio",78.971,"não metal",16,4],
    [35,"Br","Bromo",79.904,"halogênio",17,4],[36,"Kr","Criptônio",83.798,"nobre",18,4],
    [37,"Rb","Rubídio",85.468,"alcalino",1,5],[38,"Sr","Estrôncio",87.62,"alcalino",2,5],
    [39,"Y","Ítrio",88.906,"transição",3,5],[40,"Zr","Zircônio",91.224,"transição",4,5],
    [41,"Nb","Nióbio",92.906,"transição",5,5],[42,"Mo","Molibdênio",95.95,"transição",6,5],
    [43,"Tc","Tecnécio",98,"transição",7,5],[44,"Ru","Rutênio",101.07,"transição",8,5],
    [45,"Rh","Ródio",102.91,"transição",9,5],[46,"Pd","Paládio",106.42,"transição",10,5],
    [47,"Ag","Prata",107.87,"transição",11,5],[48,"Cd","Cádmio",112.41,"transição",12,5],
    [49,"In","Índio",114.82,"pós-transição",13,5],[50,"Sn","Estanho",118.71,"pós-transição",14,5],
    [51,"Sb","Antimônio",121.76,"metalóide",15,5],[52,"Te","Telúrio",127.60,"metalóide",16,5],
    [53,"I","Iodo",126.90,"halogênio",17,5],[54,"Xe","Xenônio",131.29,"nobre",18,5],
    [55,"Cs","Césio",132.91,"alcalino",1,6],[56,"Ba","Bário",137.33,"alcalino",2,6],
    [57,"La","Lantânio",138.91,"lantanídeo",4,9],[58,"Ce","Cério",140.12,"lantanídeo",5,9],
    [59,"Pr","Praseodímio",140.91,"lantanídeo",6,9],[60,"Nd","Neodímio",144.24,"lantanídeo",7,9],
    [61,"Pm","Promécio",145,"lantanídeo",8,9],[62,"Sm","Samário",150.36,"lantanídeo",9,9],
    [63,"Eu","Európio",151.96,"lantanídeo",10,9],[64,"Gd","Gadolínio",157.25,"lantanídeo",11,9],
    [65,"Tb","Térbio",158.93,"lantanídeo",12,9],[66,"Dy","Disprosio",162.50,"lantanídeo",13,9],
    [67,"Ho","Hólmio",164.93,"lantanídeo",14,9],[68,"Er","Érbio",167.26,"lantanídeo",15,9],
    [69,"Tm","Túlio",168.93,"lantanídeo",16,9],[70,"Yb","Itérbio",173.05,"lantanídeo",17,9],
    [71,"Lu","Lutécio",174.97,"lantanídeo",18,9],
    [72,"Hf","Háfnio",178.49,"transição",4,6],[73,"Ta","Tântalo",180.95,"transição",5,6],
    [74,"W","Tungstênio",183.84,"transição",6,6],[75,"Re","Rênio",186.21,"transição",7,6],
    [76,"Os","Ósmio",190.23,"transição",8,6],[77,"Ir","Irídio",192.22,"transição",9,6],
    [78,"Pt","Platina",195.08,"transição",10,6],[79,"Au","Ouro",196.97,"transição",11,6],
    [80,"Hg","Mercúrio",200.59,"transição",12,6],[81,"Tl","Tálio",204.38,"pós-transição",13,6],
    [82,"Pb","Chumbo",207.2,"pós-transição",14,6],[83,"Bi","Bismuto",208.98,"pós-transição",15,6],
    [84,"Po","Polônio",209,"metalóide",16,6],[85,"At","Astato",210,"halogênio",17,6],
    [86,"Rn","Radônio",222,"noble",18,6],[87,"Fr","Frâncio",223,"alkali",1,7],
    [88,"Ra","Rádio",226,"alcalino",2,7],
    [89,"Ac","Actínio",227,"actinídeo",4,10],[90,"Th","Tório",232.04,"actinídeo",5,10],
    [91,"Pa","Protactínio",231.04,"actinídeo",6,10],[92,"U","Urânio",238.03,"actinídeo",7,10],
    [93,"Np","Netúnio",237,"actinídeo",8,10],[94,"Pu","Plutônio",244,"actinídeo",9,10],
    [95,"Am","Amerício",243,"actinídeo",10,10],[96,"Cm","Cúrio",247,"actinídeo",11,10],
    [97,"Bk","Berquélio",247,"actinídeo",12,10],[98,"Cf","Califórnio",251,"actinídeo",13,10],
    [99,"Es","Einstênio",252,"actinídeo",14,10],[100,"Fm","Férmio",257,"actinídeo",15,10],
    [101,"Md","Mendelévio",258,"actinídeo",16,10],[102,"No","Nobélio",259,"actinídeo",17,10],
    [103,"Lr","Laurêncio",266,"actinídeo",18,10],
    [104,"Rf","Rutherfórdio",267,"transição",4,7],[105,"Db","Dúbnio",268,"transição",5,7],
    [106,"Sg","Seabórgio",269,"transição",6,7],[107,"Bh","Bóhrio",270,"transição",7,7],
    [108,"Hs","Hássio",277,"transição",8,7],[109,"Mt","Meitnério",278,"transição",9,7],
    [110,"Ds","Darmstádtio",281,"transição",10,7],[111,"Rg","Roentgênio",282,"transição",11,7],
    [112,"Cn","Copernício",285,"transição",12,7],[113,"Nh","Nihônio",286,"pós-transição",13,7],
    [114,"Fl","Fleróvio",289,"pós-transição",14,7],[115,"Mc","Moscóvio",290,"pós-transição",15,7],
    [116,"Lv","Livermório",293,"pós-transição",16,7],[117,"Ts","Tenessino",294,"halogênio",17,7],
    [118,"Og","Oganessônio",294,"noble",18,7]
  ];

  const MASS_MAP = Object.fromEntries(ELEMENTS.map(e => [e[1], e[3]]));

  // =========================================
  // 2. ESTADO GLOBAL DA LOUSA
  // =========================================
  const estado = {
    modo: 'desligado', // 'desligado' | 'teoria' | 'laboratório'
    camada: 'notas', // 'notas' (#canvas-notas) | 'base' (#canvas-base)
    ferramenta: nula, // 'selecionar' | 'caneta' | 'marcador' | 'forma' | 'texto' | 'borracha'
    ponta: 'redonda', // 'redonda' | 'caligrafia' | 'fina'
    tamanho: 4,
    cor: '#0ea5e9',
    reagentColor: '#38bdf8',
    zoom: 1,
    fontScale: 1,
    desenho: falso,
    startX: 0,
    startY: 0,
    snapshot: null,
    histórico: { notas: [], base: [] },
    spawnOffset: 0
  };

  // =========================================
  // 3. REFERÊNCIAS DO DOM
  // =========================================
  const stage = document.querySelector('.canvas-stage');
  const canvasBase = document.getElementById('canvas-base');
  const canvasNotes = document.getElementById('canvas-notes');
  const objectsLayer = document.querySelector('.objects-layer');
  const standbyOverlay = document.querySelector('.standby-overlay');
  const sidebar = document.querySelector('.sidebar');
  const fsDock = document.querySelector('.fs-dock');
  const statusbar = document.querySelector('.statusbar');

  const ctxBase = canvasBase.getContext('2d');
  const ctxNotes = canvasNotes.getContext('2d');

  // Inicializa resolução interna do canvas (1600x1000 conforme style.css)
  [canvasBase, canvasNotes].forEach(c => {
    c.width = 1600;
    c.height = 1000;
  });

  const getActiveCanvas = () => (state.layer === 'base' ? canvasBase : canvasNotes);
  const getActiveCtx = () => (state.layer === 'base' ? ctxBase : ctxNotes);

  // =========================================
  // 4. CONTROLE DE MODOS E TRAVA DE SEGURANÇA
  // =========================================
  função setMode(novoModo) {
    state.mode = newMode;

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.classList.toggle('ativo', btn.dataset.mode === newMode);
    });

    se (novoModo === 'desligado') {
      standbyOverlay?.classList.remove('hidden');
      state.tool = null;
      document.querySelectorAll('.tool-btn, .fs-tool-btn').forEach(b => b.classList.remove('active'));
    } else {
      standbyOverlay?.classList.add('hidden');
      sidebar?.classList.remove('hidden');

      document.querySelectorAll('.tool-section').forEach(sec => {
        const txt = sec.textContent;
        if (txt.includes('Química Teórica')) {
          sec.classList.toggle('hidden', newMode !== 'theory');
        } else if (txt.includes('Laboratório de Química')) {
          sec.classList.toggle('hidden', newMode !== 'lab');
        }
      });

      if (!state.tool) selectTool('pen');
    }
    updateStatus();
  }

  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  document.querySelectorAll('.start-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setMode(btn.classList.contains('lab') ? 'lab' : 'theory');
    });
  });

  // =========================================
  // 5. FERRAMENTAS, CAMADAS E STATUS
  // =========================================
  função inferirFerramentaDoElemento(el) {
    se (el.dataset.tool) retorne el.dataset.tool;
    const t = (el.textContent + ' ' + (el.title || '')).toLowerCase();
    if (t.includes('selecionar') || t.includes('👆')) return 'select';
    if (t.includes('marcador') || t.includes('🖍')) return 'marcador';
    if (t.includes('forma') || t.includes('✨')) return 'shape';
    if (t.includes('texto') || t.includes('🔤')) return 'texto';
    if (t.includes('borracha') || t.includes('🧽')) return 'eraser';
    if (t.includes('caneta') || t.includes('✒')) return 'pen';
    retornar nulo;
  }

  função selectTool(toolName) {
    Se (!toolName || state.mode === 'off') retorne;
    state.tool = toolName;

    document.querySelectorAll('.tool-btn, .fs-tool-btn').forEach(btn => {
      const t = inferToolFromElement(btn);
      se (t) btn.classList.toggle('ativo', t === toolName);
    });

    if (objectsLayer) {
      objectsLayer.style.pointerEvents = toolName === 'select' ? 'auto' : 'none';
    }
    canvasNotes.style.pointerEvents = toolName === 'select' ? 'none' : 'auto';
    updateStatus();
  }

  document.querySelectorAll('.tool-btn, .fs-tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = inferToolFromElement(btn);
      if (t) {
        selectTool(t);
        retornar;
      }
      const txt = btn.textContent;
      if (txt.includes('↩')) undoLayer();
      if (txt.includes('🗑')) clearLayer();
    });
  });

  document.querySelectorAll('button').forEach(btn => {
    const txt = btn.textContent;
    if (txt.includes('Anotações')) {
      btn.addEventListener('click', () => {
        state.layer = 'notes';
        btn.classList.add('btn-accent');
        document.querySelectorAll('button').forEach(b => {
          if (b.textContent.includes('Bancada')) b.classList.remove('btn-accent');
        });
        updateStatus();
      });
    }
    if (txt.includes('Bancada')) {
      btn.addEventListener('click', () => {
        state.layer = 'base';
        btn.classList.add('btn-accent');
        document.querySelectorAll('button').forEach(b => {
          if (b.textContent.includes('Anotações')) b.classList.remove('btn-accent');
        });
        updateStatus();
      });
    }
  });

  const selectNib = document.querySelector('.pen-options select');
  if (selectNib) {
    selectNib.addEventListener('change', e => {
      const v = e.target.value.toLowerCase();
      se (v.includes('caligr')) state.nib = 'caligrafia';
      senão se (v.includes('fina')) state.nib = 'fine';
      senão state.nib = 'round';
    });
  }

  const rangeSize = document.querySelector('.pen-options input[type="range"]');
  if (rangeSize) {
    rangeSize.addEventListener('input', e => {
      state.size = Number(e.target.value);
      const span = rangeSize.parentElement?.querySelector('span, output');
      se (span) span.textContent = state.size;
    });
  }

  const colorInput = document.querySelector('.pen-options input[type="color"], .color-palette input[type="color"]');
  if (colorInput) {
    colorInput.addEventListener('input', e => {
      state.color = e.target.value;
    });
  }

  document.querySelectorAll('.color-swatch, .fs-color').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.color-swatch, .fs-color').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      state.color = sw.dataset.color || getComputedStyle(sw).backgroundColor;
    });
  });

  document.querySelectorAll('.reagent-swatch').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.reagent-swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      state.reagentColor = sw.dataset.color || getComputedStyle(sw).backgroundColor;
      document.querySelectorAll('.board-item.selected .liquid-fill').forEach(liq => {
        liq.setAttribute('fill', state.reagentColor);
      });
    });
  });

  função updateStatus() {
    Se (!statusbar) retornar;
    const modeNames = { off: 'Desligado', teoria: 'Aula Teórica', lab: 'Aula de Laboratório' };
    const toolNames = {
      selecionar: 'Selecionar / Mover',
      caneta: 'Caneta',
      marcador: 'Marcador',
      forma: 'Forma Perfeita',
      texto: 'Texto',
      apagador: 'Borracha'
    };
    const layerNames = { notas: 'Anotações', base: 'Bancada / Esquema' };
    const firstSpan = statusbar.querySelector('span') || barra de status;
    firstSpan.textContent = `Modo: ${modeNames[state.mode]} | Camada: ${layerNames[state.layer]} | Ferramenta: ${
      estado.ferramenta? toolNames[state.tool] : 'Nenhuma (Trava de segurança ativa)'
    }`;
  }

  // =========================================
  // 6. MOTOR DE DESENHO NO CANVAS
  // =========================================
  função salvarSnapshot() {
    const c = getActiveCanvas();
    const ctx = getActiveCtx();
    const stack = state.history[state.layer];
    se (stack.length >= 25) stack.shift();
    stack.push(ctx.getImageData(0, 0, c.width, c.height));
  }

  função undoLayer() {
    const stack = state.history[state.layer];
    Se (!stack.length) retornar;
    const img = pilha.pop();
    getActiveCtx().putImageData(img, 0, 0);
  }

  função clearLayer() {
    salvarInstantâneo();
    const c = getActiveCanvas();
    getActiveCtx().clearRect(0, 0, c.width, c.height);
    se (state.layer === 'base' && objectsLayer) {
      objectsLayer.innerHTML = '';
    }
  }

  document.querySelectorAll('.action-row button').forEach(btn => {
    if (btn.textContent.includes('Desfazer')) btn.addEventListener('click', undoLayer);
    if (btn.textContent.includes('Limpar')) btn.addEventListener('click', clearLayer);
  });

  função getCoords(e) {
    const rect = canvasNotes.getBoundingClientRect();
    retornar {
      x: ((e.clientX - rect.left) / rect.width) * canvasNotes.width,
      y: ((e.clientY - rect.top) / rect.height) * canvasNotes.height
    };
  }

  função configureStroke(ctx) {
    ctx.globalCompositeOperation = state.tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = state.color;
    ctx.fillStyle = state.color;
    ctx.lineJoin = 'round';
    ctx.lineCap = state.nib === 'caligrafia' ? 'ponta' : 'redondo';
    ctx.globalAlpha = state.tool === 'marker' ? 0.35 : 1;

    if (state.tool === 'eraser') ctx.lineWidth = state.size * 5;
    senão se (estado.ferramenta === 'marcador') ctx.larguraDaLinha = estado.tamanho * 4;
    senão se (state.nib === 'fine') ctx.lineWidth = 1.5;
    senão ctx.lineWidth = state.size;
  }

  canvasNotes.addEventListener('pointerdown', e => {
    se (state.mode === 'off' || !state.tool || state.tool === 'select') retorne;
    const { x, y } = getCoords(e);
    const ctx = getActiveCtx();

    se (state.tool === 'texto') {
      const txt = prompt('Digite o texto ou fórmula (ex: H₂SO₄, ΔH = -285 kJ):');
      if (txt) {
        salvarInstantâneo();
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        ctx.fillStyle = state.color;
        ctx.font = `600 ${Math.max(20, state.size * 5)}px "Segoe UI", system-ui, sans-serif`;
        ctx.fillText(txt, x, y);
        ctx.restore();
      }
      retornar;
    }

    salvarInstantâneo();
    state.drawing = true;
    state.startX = x;
    state.startY = y;
    state.snapshot = ctx.getImageData(0, 0, canvasNotes.width, canvasNotes.height);

    configureStroke(ctx);
    ctx.beginPath();
    ctx.moveTo(x, y);
    canvasNotes.setPointerCapture(e.pointerId);
  });

  canvasNotes.addEventListener('pointermove', e => {
    Se (!estado.desenho) retornar;
    const { x, y } = getCoords(e);
    const ctx = getActiveCtx();

    se (estado.ferramenta === 'forma') {
      ctx.putImageData(state.snapshot, 0, 0);
      configureStroke(ctx);
      const dx = x - state.startX;
      const dy = y - state.startY;
      const dist = Math.hypot(dx, dy);

      ctx.beginPath();
      se (Math.abs(dy) < 18) {
        ctx.moveTo(state.startX, state.startY);
        ctx.lineTo(x, y);
        const ângulo = Math.atan2(dy, dx);
        ctx.lineTo(x - 14 * Math.cos(ângulo - 0.4), y - 14 * Math.sin(ângulo - 0.4));
        ctx.moveTo(x, y);
        ctx.lineTo(x - 14 * Math.cos(ângulo + 0.4), y - 14 * Math.sin(ângulo + 0.4));
      } senão se (Math.abs(dx - dy) < 35) {
        ctx.arc(state.startX, state.startY, dist, 0, Math.PI * 2);
      } else {
        ctx.strokeRect(state.startX, state.startY, dx, dy);
      }
      ctx.stroke();
      retornar;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  });

  função stopDrawing(e) {
    Se (!estado.desenho) retornar;
    state.drawing = false;
    const ctx = getActiveCtx();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    se (e.pointerId && canvasNotes.hasPointerCapture(e.pointerId)) {
      canvasNotes.releasePointerCapture(e.pointerId);
    }
  }

  canvasNotes.addEventListener('pointerup', stopDrawing);
  canvasNotes.addEventListener('pointercancel', stopDrawing);

  // =========================================
  // 7. OBJETOS ARRASTÁVEIS NO QUADRO
  // =========================================
  função spawnBoardItem(htmlContent, x = null, y = null) {
    if (!objectsLayer) return;
    se (state.mode === 'off') setMode('theory');

    state.spawnOffset = (state.spawnOffset + 28) % 240;
    const item = document.createElement('div');
    item.className = 'item do quadro selecionado';
    item.style.left = `${x ?? 320 + state.spawnOffset}px`;
    item.style.top = `${y ?? 180 + state.spawnOffset}px`;
    item.innerHTML = `<button class="delete-item" title="Remover">✕</button>${htmlContent}`;

    document.querySelectorAll('.board-item').forEach(el => el.classList.remove('selected'));

    item.querySelector('.delete-item').addEventListener('click', ev => {
      ev.stopPropagation();
      item.remove();
    });

    definir arrastar = falso;
    seja offsetX = 0;
    seja offsetY = 0;

    item.addEventListener('pointerdown', ev => {
      if (ev.target.classList.contains('delete-item')) return;
      ev.stopPropagation();
      document.querySelectorAll('.board-item').forEach(el => el.classList.remove('selected'));
      item.classList.add('selected');
      arrastando = verdadeiro;
      offsetX = ev.clientX / state.zoom - item.offsetLeft;
      offsetY = ev.clientY / state.zoom - item.offsetTop;
      item.setPointerCapture(ev.pointerId);
    });

    item.addEventListener('pointermove', ev => {
      Se (!arrastando) retornar;
      item.style.left = `${ev.clientX / state.zoom - offsetX}px`;
      item.style.top = `${ev.clientY / state.zoom - offsetY}px`;
    });

    item.addEventListener('pointerup', ev => {
      arrastar = falso;
      if (item.hasPointerCapture(ev.pointerId)) item.releasePointerCapture(ev.pointerId);
    });

    objectsLayer.appendChild(item);
    selectTool('selecionar');
  }

  // =========================================
  // 8. ESTRUTURAS ORGÂNICAS, VIDRARIAS E MONTAGENS
  // =========================================
  função obterSVG de Química(rótulo, cor) {
    const stroke = '#0284c7';
    const vidro = '#64748b';
    const t = label.toLowerCase();

    if (t.includes('benzênico')) {
      retornar `<svg width="110" height="110" viewBox="0 0 100 100">
        <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" fill="none" stroke="${stroke}" stroke-width="3.5"/>
        <circle cx="50" cy="50" r="22" fill="none" stroke="${stroke}" stroke-width="3"/>
      </svg>`;
    }
    if (t.includes('ciclo-hexano')) {
      retornar `<svg width="110" height="110" viewBox="0 0 100 100">
        <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" fill="none" stroke="${stroke}" stroke-width="3.5"/>
      </svg>`;
    }
    if (t.includes('reação')) {
      retornar `<div style="font-size:42px;font-weight:700;color:${stroke};padding:4px 12px;">⟶</div>`;
    }
    if (t.includes('equilíbrio')) {
      retornar `<div style="font-size:42px;font-weight:700;color:${stroke};padding:4px 12px;">⇌</div>`;
    }
    if (t.includes('calor')) {
      retornar `<div style="font-size:36px;font-weight:700;color:#dc2626;padding:4px 12px;">Δ</div>`;
    }
    if (t.includes('orbital')) {
      retornar `<svg width="110" height="70" viewBox="0 0 120 70">
        <path d="M60,35 C30,5 10,15 10,35 C10,55 30,65 60,35 C90,5 110,15 110,35 C110,55 90,65 60,35 Z"
              fill="rgba(56,189,248,0.2)" stroke="${stroke}" stroke-width="2.5"/>
      </svg>`;
    }
    if (t.includes('béquer')) {
      retornar `<svg width="95" height="115" viewBox="0 0 100 120">
        <rect x="22" y="55" width="56" height="48" rx="4" class="liquid-fill" fill="${color}" opacity="0.7"/>
        <path d="M16,18 L22,24 L22,102 Q22,106 26,106 L74,106 Q78,106 78,102 L78,20" fill="none" stroke="${glass}" stroke-width="3.5"/>
        <line x1="28" y1="45" x2="40" y2="45" stroke="${glass}" stroke-width="2"/>
        <line x1="28" y1="65" x2="44" y2="65" stroke="${glass}" stroke-width="2"/>
        <line x1="28" y1="85" x2="40" y2="85" stroke="${glass}" stroke-width="2"/>
      </svg>`;
    }
    if (t.includes('erlenmeyer')) {
      retornar `<svg width="100" height="120" viewBox="0 0 100 120">
        <polygon points="24,80 76,80 84,106 16,106" class="liquid-fill" fill="${color}" opacity="0.7"/>
        <path d="M40,14 L40,38 L16,104 Q15,108 20,108 L80,108 Q85,108 84,104 L60,38 L60,14" fill="none" stroke="${glass}" stroke-width="3.5"/>
      </svg>`;
    }
    if (t.includes('balão volumétrico')) {
      retornar `<svg width="95" height="130" viewBox="0 0 100 130">
        <circle cx="50" cy="92" r="28" class="liquid-fill" fill="${color}" opacity="0.7"/>
        <circle cx="50" cy="92" r="28" fill="none" stroke="${glass}" stroke-width="3.5"/>
        <rect x="44" y="14" width="12" height="52" fill="none" stroke="${glass}" stroke-width="3.5"/>
        <line x1="40" y1="38" x2="60" y2="38" stroke="#dc2626" stroke-width="2"/>
      </svg>`;
    }
    if (t.includes('bureta')) {
      retornar `<svg width="65" height="160" viewBox="0 0 60 160">
        <rect x="24" y="30" width="12" height="90" class="liquid-fill" fill="${color}" opacity="0.75"/>
        <rect x="24" y="12" width="12" height="112" fill="none" stroke="${glass}" stroke-width="3"/>
        <line x1="16" y1="128" x2="44" y2="128" stroke="#0284c7" stroke-width="4"/>
        <path d="M27,124 L30,148 L33,124" fill="none" stroke="${glass}" stroke-width="2.5"/>
      </svg>`;
    }
    if (t.includes('proveta')) {
      retornar `<svg width="75" height="145" viewBox="0 0 80 150">
        <rect x="30" y="55" width="20" height="75" class="liquid-fill" fill="${color}" opacity="0.75"/>
        <rect x="30" y="16" width="20" height="114" fill="none" stroke="${glass}" stroke-width="3"/>
        <line x1="18" y1="132" x2="62" y2="132" stroke="${glass}" stroke-width="4"/>
      </svg>`;
    }
    const parts = label.split(' ');
    const icon = parts[0] || '⚗';
    const nome = partes.slice(1).join(' ') || rótulo;
    return `<div style="padding:10px 14px;border:2px solid ${glass};border-radius:10px;background:rgba(255,255,255,0.9);color:#0f172a;font-weight:700;text-align:center;">
      <div style="font-size:28px;">${icon}</div>
      <div style="font-size:12px;">${name}</div>
    </div>`;
  }

  document.querySelectorAll('.stamp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      rótulo const = btn.textContent.trim();
      spawnBoardItem(getChemistrySVG(label, state.reagentColor));
    });
  });

  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.textContent.trim();
      let html = '';
      if (title.includes('Destilação')) {
        html = `<div style="padding:12px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.92);color:#0f172a;">
          <strong>🔥 Montagem: Destilação Simples</strong>
          <svg width="340" height="150" viewBox="0 0 340 150">
            <circle cx="65" cy="95" r="32" fill="${state.reagentColor}" opacity="0.65" stroke="#475569" stroke-width="3"/>
            <rect x="59" y="25" width="12" height="40" fill="none" stroke="#475569" stroke-width="3"/>
            <line x1="65" y1="132" x2="65" y2="146" stroke="#ef4444" stroke-width="5"/>
            <line x1="71" y1="35" x2="235" y2="95" stroke="#0284c7" stroke-width="12" opacity="0.35"/>
            <line x1="71" y1="35" x2="235" y2="95" stroke="#475569" stroke-width="3"/>
            <polygon points="245,105 275,105 282,135 238,135" fill="none" stroke="#475569" stroke-width="3"/>
          </svg>
        </div>`;
      } else if (title.includes('Titulação')) {
        html = `<div style="padding:12px;border:2px solid #0284c7;border-radius:12px;background:rgba(255,255,255,0.92);color:#0f172a;">
          <strong>💧 Montagem: Titulação Ácido-Base</strong>
          <div style="display:flex;flex-direction:column;align-items:center;">
            ${getChemistrySVG('bureta', state.reagentColor)}
            ${getChemistrySVG('erlenmeyer', '#f472b6')}
          </div>
        </div>`;
      } else if (title.includes('Solução')) {
        html = `<div style="padding:12px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.92);color:#0f172a;">
          <strong>🧪 Preparação de Solução (Pesagem → Dissolução → Aferição)</strong>
          <div style="display:flex;gap:14px;align-items:flex-end;margin-top:6px;">
            ${getChemistrySVG('béquer', state.reagentColor)}
            <span style="font-size:26px;">⟶</span>
            ${getChemistrySVG('balão volumétrico', state.reagentColor)}
          </div>
        </div>`;
      } else {
        html = `<div style="padding:14px;border:2px solid #059669;border-radius:12px;background:rgba(255,255,255,0.92);color:#0f172a;">
          <strong>🌿 Sistema: ${title}</strong><br><small>Balão + Extrator + Condensador de Refluxo</small>
        </div>`;
      }
      spawnBoardItem(html, 260, 160);
    });
  });

  // =========================================
  // 9. MODAIS: TABELA PERIÓDICA (118) & BALANCEADOR
  // =========================================
  const modais = document.querySelectorAll('.modal');
  const ptableModal = modals[0] || null;
  const balancerModal = modais[1] || null;
  const ptableGrid = document.querySelector('.ptable-grid');

  if (ptableGrid) {
    ptableGrid.innerHTML = '';
    ELEMENTOS.forEach(([z, sym, name, mass, family, col, row]) => {
      const cell = document.createElement('div');
      cell.className = `el-cell ${family}`;
      cell.style.gridColumn = col;
      cell.style.gridRow = linha;
      cell.title = `${name} (${sym}) — Massa: ${mass} u`;
      cell.innerHTML = `<span class="el-z">${z}</span><span class="el-sym">${sym}</span><span class="el-name">${name}</span>`;

      cell.addEventListener('click', () => {
        spawnBoardItem(`<div class="ptable-card-item ${family}">
          <small style="font-size:11px;font-weight:700;">${z}</small>
          <strong style="font-size:24px;line-height:1.1;">${sym}</strong>
          <span style="font-size:10px;">${name}</span>
          <small style="font-size:10px;">${mass}</small>
        </div>`);
        ptableModal?.classList.add('hidden');
      });
      ptableGrid.appendChild(cell);
    });
  }

  document.querySelectorAll('.feature-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.textContent.includes('Tabela')) ptableModal?.classList.remove('hidden');
      if (btn.textContent.includes('Balanceador')) balancerModal?.classList.remove('hidden');
    });
  });

  document.querySelectorAll('.modal-header button').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal')?.classList.add('hidden');
    });
  });

  função calcularMassaMolar(fórmula) {
    const clean = formula.replace(/\s+/g, '');
    const regex = /([AZ][az]?)(\d*)/g;
    seja total = 0;
    let match;
    let matchedAny = false;
    enquanto ((match = regex.exec(clean)) !== null) {
      const [, sym, countStr] = match;
      se (!MASS_MAP[sym]) retorne nulo;
      matchedAny = true;
      total += MASS_MAP[sym] * (countStr ? parseInt(countStr, 10) : 1);
    }
    retornar matchedAny ? total : null;
  }

  função parseSide(sideStr) {
    return sideStr.split('+').map(s => s.trim()).filter(Boolean).map(species => {
      const contagens = {};
      const regex = /([AZ][az]?)(\d*)/g;
      let m;
      enquanto ((m = regex.exec(species)) !== null) {
        contagens[m[1]] = (contagens[m[1]] || 0) + (m[2] ? parseInt(m[2], 10) : 1);
      }
      retornar { raw: espécies, contagens };
    });
  }

  função formatSubscripts(eq) {
    retornar eq.replace(/([A-Za-z)])(\d+)/g, (_, a, b) => a + b.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]));
  }

  função balanceEquation(rawEq) {
    const parts = rawEq.split(/->|⟶|=/);
    se (partes.comprimento !== 2) retorne nulo;
    const reagentes = parseSide(partes[0]);
    const produtos = parseSide(partes[1]);
    const totalSpecies = reagentes.comprimento + produtos.comprimento;
    se (totalSpecies > 5) retorne nulo;

    const elementos = [...novo Set([...reagentes, ...produtos].flatMap(s => Object.keys(s.counts)))];
    const coeffs = new Array(totalSpecies).fill(1);

    função verificar() {
      retornar elementos.todo(el => {
        const left = reagentes.reduce((acc, s, i) => acc + (s.counts[el] || 0) * coeffs[i], 0);
        const right = products.reduce((acc, s, i) => acc + (s.counts[el] || 0) * coeffs[reactants.length + i], 0);
        retornar esquerda === direita;
      });
    }

    função search(idx) {
      se (idx === totalSpecies) retorne check();
      para (seja c = 1; c <= 12; c++) {
        coeffs[idx] = c;
        se (pesquisar(idx + 1)) retornar verdadeiro;
      }
      retornar falso;
    }

    se (!search(0)) retorne nulo;
    const leftStr = reactants.map((s, i) => `${coeffs[i] > 1 ? coeffs[i] + ' ' : ''}${formatSubscripts(s.raw)}`).join(' + ');
    const rightStr = produtos
      .map((s, i) => {
        const c = coeffs[reactants.length + i];
        retornar `${c > 1 ? c + ' ' : ''}${formatSubscripts(s.raw)}`;
      })
      .join(' + ');
    retornar `${leftStr} ⟶ ${rightStr}`;
  }

  if (balancerModal) {
    const inputs = balancerModal.querySelectorAll('input');
    const resultBoxes = balancerModal.querySelectorAll('.result-box');
    seja lastBalanced = '';

    balancerModal.querySelectorAll('button').forEach(btn => {
      const txt = btn.textContent;
      se (txt.trim() === 'Balancear') {
        btn.addEventListener('click', () => {
          const balanceado = balanceEquation(inputs[0]?.value || '');
          últimoBalanceado = balanceado || '';
          if (resultBoxes[0]) {
            resultBoxes[0].textContent = balanceado || 'Não foi possível equilibrar. Verifique os símbolos químicos.';
          }
        });
      }
      if (txt.includes('Enviar Equação')) {
        btn.addEventListener('click', () => {
          const textToSend = lastBalanced || formatSubscripts(inputs[0]?.value || '');
          Se (!textToSend) retornar;
          spawnBoardItem(
            `<div style="font-size:26px;font-weight:700;padding:8px 14px;background:var(--bg-panel);border:2px solid var(--accent);border-radius:8px;">${textToSend}</div>`
          );
          balancerModal.classList.add('hidden');
        });
      }
      se (txt.trim() === 'Calcular') {
        btn.addEventListener('click', () => {
          const formula = inputs[1]?.value || '';
          const massa = calcularMassaMolar(fórmula);
          if (resultBoxes[1]) {
            resultBoxes[1].textContent = massa
              ? `Massa Molar (${formatSubscripts(formula)}): ${mass.toFixed(3)} g/mol`
              : 'Fórmula inválida. Use símbolos exatos (ex: H2SO4, CaCO3).';
          }
        });
      }
    });
  }

  // =========================================
  // 10. ZOOM, TEMAS, ACESSIBILIDADE, TELA CHEIA E EXPORTAÇÃO
  // =========================================
  função aplicarZoom(novoZoom) {
    estado.zoom = Math.min(2, Math.max(0.4, Number(newZoom.toFixed(2))));
    se (stage) stage.style.transform = `scale(${state.zoom})`;
    document.querySelectorAll('.control-group span').forEach(sp => {
      if (sp.textContent.includes('%')) sp.textContent = `${Math.round(state.zoom * 100)}%`;
    });
  }

  document.querySelectorAll('.global-controls button').forEach(btn => {
    const txt = btn.textContent;
    if (txt.includes('➖')) btn.addEventListener('click', () => applyZoom(state.zoom - 0.1));
    if (txt.includes('➕')) btn.addEventListener('click', () => applyZoom(state.zoom + 0.1));
    if (txt.includes('🎯')) btn.addEventListener('click', () => applyZoom(1));
    if (txt.includes('🌙')) btn.addEventListener('click', () => document.body.classList.toggle('theme-dark'));
    if (txt.includes('👁')) btn.addEventListener('click', () => document.body.classList.toggle('high-contrast'));
    if (txt.includes('A+')) {
      btn.addEventListener('click', () => {
        state.fontScale = state.fontScale >= 1.2 ? 1 : Number((state.fontScale + 0.1).toFixed(1));
        document.documentElement.style.setProperty('--font-scale', state.fontScale);
      });
    }
    if (txt.includes('⛶')) {
      btn.addEventListener('click', () => {
        document.body.classList.add('board-fullscreen');
        fsDock?.classList.remove('hidden');
      });
    }
    if (txt.includes('PNG')) {
      btn.addEventListener('click', exportBoardPNG);
    }
    if (txt.includes('PDF')) {
      btn.addEventListener('click', () => window.print());
    }
  });

  document.querySelector('.fs-exit')?.addEventListener('click', () => {
    document.body.classList.remove('board-fullscreen');
    fsDock?.classList.add('hidden');
  });

  função exportBoardPNG() {
    const out = document.createElement('canvas');
    out.width = canvasNotes.width;
    out.height = canvasNotes.height;
    const octx = out.getContext('2d');

    octx.fillStyle = getComputedStyle(stage).backgroundColor || '#ffffff';
    octx.fillRect(0, 0, out.width, out.height);
    octx.drawImage(canvasBase, 0, 0);
    octx.drawImage(canvasNotes, 0, 0);

    const link = document.createElement('a');
    link.download = `QuimiQuadro-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
  }

  setMode('off');
});
