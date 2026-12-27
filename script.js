(function(){
  const S = {
    modo:'desligado', ferramenta:'nenhuma', camada:'notas', cor:'#1e293b',
    reagent:'rgba(56,189,248,0.45)', tamanho:4, ponta:'arredondada',
    zoom:1, fonte:1, desenhar:false, pts:[], hist:{notas:[],base:[]}
  };
  let cBase, xBase, cNotes, xNotes, objLayer, standby, sidebar, pTheory, pLab, stage, vp;

  função init(){
    cBase=document.getElementById('canvas-base'); xBase=cBase?.getContext('2d');
    cNotes=document.getElementById('canvas-notes'); xNotes=cNotes?.getContext('2d');
    objLayer=document.getElementById('objects-layer');
    standby=document.getElementById('standby-screen');
    sidebar=document.getElementById('sidebar');
    pTheory=document.getElementById('panel-theory');
    pLab=document.getElementById('panel-lab');
    stage=document.getElementById('canvas-stage');
    vp=document.getElementById('canvas-viewport');
    if(cBase&&cNotes){ snap('base'); snap('notes'); }
    bind(); buildPTable();
  }

  função status(m,t,h){
    if(m) document.getElementById('status-mode').textContent=m;
    if(t) document.getElementById('status-tool').textContent=t;
    if(h) document.getElementById('status-hint').textContent=h;
  }

  função selectTool(tool){
    S.tool=ferramenta;
    document.querySelectorAll('.tool-btn,.fs-tool-btn').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));
    if(!cBase||!cNotes) return;
    if(tool==='none'){
      cBase.style.pointerEvents='none'; cNotes.style.pointerEvents='none';
      status(null,'Ferramenta: Selecionar / Mover','Arraste cartões ou vitrines no quadro.');
    }else{
      cBase.style.pointerEvents=S.layer==='base'?'auto':'none';
      cNotes.style.pointerEvents=S.layer==='notes'?'auto':'none';
      status(null,`Ferramenta Ativa: ${tool.toUpperCase()}`,'Clique e arraste no quadro para desenhar.');
    }
  }

  função setMode(m){
    S.mode=m;
    document.querySelectorAll('.mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode===m));
    if(m==='off'){
      standby?.classList.remove('hidden'); sidebar?.classList.add('hidden'); selectTool('none');
      status('Modo: Quadro Apagado','Ferramenta: Bloqueada','Selecione um modo para iniciar.');
      retornar;
    }
    standby?.classList.add('hidden'); sidebar?.classList.remove('hidden');
    pTheory?.classList.toggle('hidden',m!=='theory');
    pLab?.classList.toggle('hidden',m!=='lab');
    selectTool('nenhum');
    status(`Modo: ${m==='theory'?'Aula Teórica':'Aula de Laboratório'}`,'Ferramenta: Nenhuma','Escolha caneta, vidraria ou estrutura.');
  }
  window.setMode=setMode; window.selectTool=selectTool;

  função center(){
    if(!vp||!stage) return {x:700,y:420};
    const vr=vp.getBoundingClientRect(), sr=stage.getBoundingClientRect();
    retornar {
      x:Math.round(Math.max(80,Math.min(1380,(vr.left+vr.width/2-sr.left)/S.zoom-90))),
      y:Math.round(Math.max(80,Math.min(820,(vr.top+vr.height/2-sr.top)/S.zoom-70)))
    };
  }

  const aC=()=>S.layer==='base'?cBase:cNotes;
  const aX=()=>S.layer==='base'?xBase:xNotes;
  const coords=(e,c)=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*(c.width/r.width),y:(e.clientY-r.top)*(c.height/r.height),p:e.pressure>0?e.pressure:0.5};};

  function style(ctx,p){
    ctx.strokeStyle=S.color; ctx.fillStyle=S.color;
    ctx.lineCap=S.tip==='calligraphy'?'butt':'round'; ctx.lineJoin='round';
    if(S.tool==='marker'){ctx.globalAlpha=0.28;ctx.lineWidth=S.size*4;}
    else{ctx.globalAlpha=1;ctx.lineWidth=Math.max(1.5,S.size*(S.tip==='fine'?0.7:0.75+p*0.6));}
  }

  função down(e){
    if(S.mode==='off'||S.tool==='none') return;
    if(e.cancelable) e.preventDefault();
    const c=aC(), ctx=aX(), pt=coords(e,c);
    if(S.tool==='text'){
      const t=prompt('Digite o texto ou fórmula (ex: H₂SO₄, ΔH = -285 kJ/mol):');
      if(t) addItem(`<div style="font-size:24px;font-weight:700;color:${S.color};padding:4px 8px;">${t}</div>`,pt.x,pt.y);
      retornar;
    }
    try{c.setPointerCapture(e.pointerId);}catch(_){}
    S.draw=true; S.pts=[pt]; snap(S.layer);
    if(S.tool==='eraser'){erase(ctx,pt);return;}
    ctx.save(); style(ctx,pt.p); ctx.beginPath(); ctx.arc(pt.x,pt.y,ctx.lineWidth/2,0,Math.PI*2); ctx.fill(); ctx.restore();
  }

  função apagar(ctx,pt){
    ctx.save(); ctx.globalCompositeOperation='destination-out';
    ctx.beginPath(); ctx.arc(pt.x,pt.y,S.size*3,0,Math.PI*2); ctx.fill(); ctx.restore();
  }

  função move(e){
    if(!S.draw) return;
    if(e.cancelable) e.preventDefault();
    const c=aC(), ctx=aX(), pt=coords(e,c); S.pts.push(pt);
    if(S.tool==='eraser'){
      const pr=S.pts[S.pts.length-2]||pt;
      ctx.save(); ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=S.size*6; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(pr.x,pr.y); ctx.lineTo(pt.x,pt.y); ctx.stroke(); ctx.restore(); return;
    }
    const l = S.pts.length; ctx.save(); style(ctx, pt.p); ctx.beginPath();
    if(l===2){const p0=S.pts[0],p1=S.pts[1];ctx.moveTo(p0.x,p0.y);ctx.lineTo((p0.x+p1.x)/2,(p0.y+p1.y)/2);}
    senão se (l>=3){
      const p1=S.pts[l-3],p2=S.pts[l-2],p3=S.pts[l-1];
      ctx.moveTo((p1.x+p2.x)/2,(p1.y+p2.y)/2);
      ctx.quadraticCurveTo(p2.x,p2.y,(p2.x+p3.x)/2,(p2.y+p3.y)/2);
    }
    ctx.stroke(); ctx.restore();
  }

  função up(e){
    if(!S.draw) return;
    S.draw=false;
    try{aC().releasePointerCapture(e.pointerId);}catch(_){}
    if(S.tool!=='eraser'&&S.pts.length>=2){
      const ctx=aX(), l=S.pts.length, pr=S.pts[l-2], la=S.pts[l-1];
      ctx.save(); style(ctx,la.p); ctx.beginPath(); ctx.moveTo((pr.x+la.x)/2,(pr.y+la.y)/2); ctx.lineTo(la.x,la.y); ctx.stroke(); ctx.restore();
    }
    if(S.tool==='smart-shape'&&S.pts.length>5) shape(S.pts);
    S.pts=[];
  }

  função forma(pts){
    const ctx=aX(); undo(S.layer,false); snap(S.layer);
    const f=pts[0], l=pts[pts.length-1], d=Math.hypot(lx-fx,ly-fy);
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    pts.forEach(p=>{x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);});
    const w=x1-x0, h=y1-y0, dg=Math.hypot(w,h);
    ctx.save(); ctx.strokeStyle=S.color; ctx.lineWidth=S.size; ctx.lineCap='round'; ctx.beginPath();
    if(d<dg*0.25&&dg>30) ctx.arc((x0+x1)/2,(y0+y1)/2,(w+h)/4,0,Math.PI*2);
    else{ctx.moveTo(fx,fy);ctx.lineTo(lx,ly);}
    ctx.stroke(); ctx.restore();
  }

  function snap(l){const c=l==='base'?cBase:cNotes;if(!c)return;S.hist[l].push(c.toDataURL());if(S.hist[l].length>20)S.hist[l].shift();}
  função undo(l,pop=true){
    const st=S.hist[l]; if(!st?.length) return;
    const u=pop?st.pop():st[st.length-1], c=l==='base'?cBase:cNotes, ctx=l==='base'?xBase:xNotes, img=new Image();
    img.onload=()=>{ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);}; img.src=u;
  }

  função svg(t){
    const q=S.reagent, s='#334155', c=S.color;
    const m={
      béquer:`<svg width="90" height="110" viewBox="0 0 90 110"><path d="M18 15V95Q18 102 25 102H65Q72 102 72 95V15" fill="none" stroke="${s}" stroke-width="3"/><rect x="20" y="55" width="50" height="45" fill="${q}"/><path d="M25 40H40M25 60H40M25 80H40" stroke="${s}" stroke-width="2"/><text x="24" y="12" font-size="10" fill="${s}">Béquer</text></svg>`,
      Erlenmeyer:`<svg width="100" height="115" viewBox="0 0 100 115"><polygon points="38,15 62,15 62,38 85,100 15,100 38,38" fill="none" stroke="${s}" stroke-width="3"/><polygon points="27,70 73,70 83,98 17,98" fill="${q}"/><text x="20" y="12" font-size="10" fill="${s}">Erlenmeyer</text></svg>`,
      volumetric:`<svg width="95" height="125" viewBox="0 0 95 125"><circle cx="47" cy="85" r="30" fill="${q}" stroke="${s}" stroke-width="3"/><rect x="41" y="15" width="12" height="42" fill="none" stroke="${s}" stroke-width="3"/><line x1="36" y1="35" x2="58" y2="35" stroke="#dc2626" stroke-width="2"/><text x="15" y="12" font-size="10" fill="${s}">Balão Vol.</text></svg>`,
      'frasco redondo':`<svg width="95" height="115" viewBox="0 0 95 115"><circle cx="47" cy="75" r="32" fill="${q}" stroke="${s}" stroke-width="3"/><rect x="40" y="15" width="14" height="30" fill="none" stroke="${s}" stroke-width="3"/></svg>`,
      bureta:`<svg width="50" height="170" viewBox="0 0 50 170"><rect x="18" y="10" width="14" height="120" fill="${q}" stroke="${s}" stroke-width="2.5"/><line x1="10" y1="138" x2="40" y2="138" stroke="#dc2626" stroke-width="4"/><polygon points="21,130 29,130 ​​25,162" fill="${s}"/></svg>`,
      pipeta:`<svg width="40" height="150" viewBox="0 0 40 150"><line x1="20" y1="10" x2="20" y2="140" stroke="${s}" stroke-width="3"/><ellipse cx="20" cy="75" rx="9" ry="22" fill="${q}" stroke="${s}" stroke-width="2.5"/></svg>`,
      'graduado-cil':`<svg width="65" height="140" viewBox="0 0 65 140"><rect x="20" y="15" width="24" height="110" fill="none" stroke="${s}" stroke-width="2.5"/><rect x="21" y="55" width="22" height="69" fill="${q}"/><rect x="10" y="125" width="44" height="6" fill="${s}"/></svg>`,
      condensador:`<svg width="150" height="60" viewBox="0 0 150 60"><rect x="25" y="12" width="100" height="36" rx="6" fill="rgba(186,230,253,0.4)" stroke="${s}" stroke-width="2.5"/><line x1="5" y1="30" x2="145" y2="30" stroke="${s}" stroke-width="4"/><path d="M40 2V12M110 48V58" stroke="#0284c7" stroke-width="3"/></svg>`,
      funil:`<svg width="80" height="120" viewBox="0 0 80 120"><polygon points="15,15 65,15 44,65 44,110 36,110 36,65" fill="none" stroke="${s}" stroke-width="2.5"/><polygon points="22,30 58,30 44,62 36,62" fill="${q}"/></svg>`,
      'tubo de ensaio':`<svg width="45" height="120" viewBox="0 0 45 120"><path d="M14 15V95A8 8 0 0 0 30 95V15" fill="${q}" stroke="${s}" stroke-width="2.5"/></svg>`,
      soxhlet:`<svg width="90" height="150" viewBox="0 0 90 150"><rect x="30" y="20" width="30" height="90" rx="4" fill="rgba(226,232,240,0.45)" stroke="${s}" stroke-width="2.5"/><rect x="35" y="45" width="20" height="45" fill="#fef08a" stroke="#ca8a04" stroke-dasharray="3 2"/><path d="M30 85H18V35H30" fill="none" stroke="${s}" stroke-width="2"/><path d="M60 95H72V45H60" fill="none" stroke="#0284c7" stroke-width="2"/><rect x="38" y="110" width="14" height="30" fill="none" stroke="${s}" stroke-width="2.5"/><text x="24" y="14" font-size="10" fill="${s}">Soxhlet</text></svg>`,
      bunsen:`<svg width="80" height="100" viewBox="0 0 80 100"><rect x="15" y="85" width="50" height="10" fill="${s}"/><rect x="34" y="45" width="12" height="40" fill="#64748b"/><path d="M40 8Q54 28 40 44Q26 28 40 8Z" fill="#f97316"/><path d="M40 20Q47 32 40 43Q33 32 40 20Z" fill="#38bdf8"/></svg>`,
      chapa quente:`<svg width="120" height="80" viewBox="0 0 120 80"><rect x="15" y="25" width="90" height="45" rx="6" fill="#475569"/><rect x="20" y="18" width="80" height="7" rx="2" fill="#e2e8f0" stroke="${s}"/><circle cx="38" cy="48" r="8" fill="#38bdf8"/><circle cx="82" cy="48" r="8" fill="#f97316"/><text x="26" y="13" font-size="9" fill="${s}">Agitador/Chapa</text></svg>`,
      pHmetro:`<svg width="110" height="130" viewBox="0 0 110 130"><rect x="10" y="30" width="55" height="75" rx="6" fill="#1e293b"/><rect x="17" y="40" width="41" height="22" fill="#a7f3d0"/><text x="20" y="55" font-size="11" font-family="monospace" fill="#064e3b">pH 7.00</text><path d="M65 55Q90 55 90 80V120" fill="none" stroke="#0284c7" stroke-width="3"/><rect x="86" y="95" width="8" height="30" fill="#94a3b8"/></svg>`,
      capô:`<svg width="160" height="190" viewBox="0 0 160 190"><rect x="15" y="15" width="130" height="165" fill="rgba(226,232,240,0.25)" stroke="${s}" stroke-width="3"/><rect x="15" y="15" width="130" height="28" fill="#475569"/><rect x="15" y="125" width="130" height="55" fill="#64748b"/><line x1="18" y1="88" x2="142" y2="88" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3"/><text x="35" y="33" font-size="10" fill="#fff">Capela Exaustão</text></svg>`,
      argamassa:`<svg width="100" height="90" viewBox="0 0 100 90"><path d="M20 42Q20 78 50 78Q80 78 80 42Z" fill="#e2e8f0" stroke="${s}" stroke-width="2.5"/><rect x="30" y="76" width="40" height="6" fill="${s}"/><line x1="48" y1="55" x2="78" y2="14" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/></svg>`,
      stand:`<svg width="110" height="180" viewBox="0 0 110 180"><rect x="10" y="165" width="90" height="10" fill="${s}"/><rect x="25" y="15" width="8" height="150" fill="#475569"/><line x1="25" y1="55" x2="85" y2="55" stroke="#475569" stroke-width="5"/></svg>`,
      escala:`<svg width="110" height="80" viewBox="0 0 110 80"><rect x="25" y="15" width="60" height="6" fill="#94a3b8"/><rect x="15" y="25" width="80" height="45" rx="6" fill="#334155"/><rect x="30" y="38" width="50" height="18" fill="#a7f3d0"/><text x="34" y="51" font-size="11" font-family="monospace" fill="#064e3b">0.0000g</text></svg>`,
      termômetro:`<svg width="35" height="140" viewBox="0 0 35 140"><rect x="14" y="10" width="7" height="105" rx="3" fill="#fff" stroke="${s}" stroke-width="2"/><circle cx="17.5" cy="120" r="9" fill="#dc2626"/><rect x="16" y="45" width="3" height="75" fill="#dc2626"/></svg>`,
      benzeno:`<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${c}" stroke-width="3"/><circle cx="50" cy="50" r="22" fill="none" stroke="${c}" stroke-width="2.5"/></svg>`,
      ciclohexano:`<svg width="100" height="100" viewBox="0 0 100 100"><polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="none" stroke="${c}" stroke-width="3"/></svg>`,
      'arrow-rxn':`<svg width="110" height="40" viewBox="0 0 110 40"><line x1="10" y1="20" x2="95" y2="20" stroke="${c}" stroke-width="3"/><polygon points="95,13 108,20 95,27" fill="${c}"/></svg>`,
      'arrow-eq':`<svg width="110" height="45" viewBox="0 0 110 45"><line x1="10" y1="16" x2="98" y2="16" stroke="${c}" stroke-width="2.5"/><polygon points="92,10 104,16 92,16" fill="${c}"/><line x1="12" y1="28" x2="100" y2="28" stroke="${c}" stroke-width="2.5"/><polygon points="18,34 6,28 18,28" fill="${c}"/></svg>`,
      delta:`<svg width="60" height="60" viewBox="0 0 60 60"><polygon points="30,10 52,50 8,50" fill="none" stroke="#dc2626" stroke-width="3"/></svg>`,
      orbital:`<svg width="90" height="50" viewBox="0 0 90 50"><path d="M45 25C20 5 5 45 45 25C85 5 70 45 45 25Z" fill="rgba(59,130,246,0.25)" stroke="#2563eb" stroke-width="2.5"/></svg>`
    };
    return m[t]||'';
  }

  função addItem(html,x,y){
    if(!objLayer) return;
    const c=center(), el=document.createElement('div');
    el.className='board-item';
    el.style.left=`${typeof x==='number'?x:cx}px`;
    el.style.top=`${typeof y==='number'?y:cy}px`;
    el.style.zIndex='10';
    el.innerHTML=`<button class="delete-item" title="Remover">✖</button>${html}`;
    el.querySelector('.delete-item').onclick=e=>{e.stopPropagation();el.remove();};
    let dr=false,sx,sy,ox,oy;
    el.onpointerdown=e=>{
      if(e.target.classList.contains('delete-item'))return;
      dr=true;sx=e.clientX;sy=e.clientY;ox=parseFloat(el.style.left);oy=parseFloat(el.style.top);
      try{el.setPointerCapture(e.pointerId);}catch(_){}
    };
    el.onpointermove=e=>{if(!dr)return;el.style.left=`${ox+(e.clientX-sx)/S.zoom}px`;el.style.top=`${oy+(e.clientY-sy)/S.zoom}px`;};
    el.onpointerup=()=>dr=false;
    objLayer.appendChild(el);
    selectTool('nenhum');
  }

  const EL=[
    [1,'H','Hidrogênio',1.008,1,1,0,2.2],[2,'He','Hélio',4.0026,18,1,7,0],
    [3,'Li','Lítio',6.94,1,2,1,0.98],[4,'Be','Berílio',9.0122,2,2,2,1.57],[5,'B','Boro',10.81,13,2,5,2.04],[6,'C','Carbono',12.011,14,2,0,2.55],[7,'N','Nitrogênio',14.007,15,2,0,3.04],[8,'O','Oxigênio',15.999,16,2,0,3.44],[9,'F','Flúor',18.998,17,2,6,3.98],[10,'Ne','Neônio',20.18,18,2,7,0],
    [11,'Na','Sódio',22.99,1,3,1,0.93],[12,'Mg','Magnésio',24.305,2,3,2,1.31],[13,'Al','Alumínio',26.982,13,3,4,1.61],[14,'Si','Silício',28.085,14,3,5,1 9],[15,'P','Fósforo',30.974,15,3,0,2.19],[16,'S','Enxofre',32.06,16,3,0,2.58],[17,'Cl','Cloro',35.45,17,3,6,3.16],[18,'Ar','Argônio',39.948,18,3,7,0],
    [19,'K','Potássio',39.098,1,4,1,0.82],[20,'Ca','Cálcio',40.078,2,4,2,1],[21,'Sc','Escândio',44.956,3,4,3,1.36],[22,'Ti','Titânio',47.867,4,4,3,1.54],[23,'V','Vanádio',5 0,942,5,4,3,1,63],[24,'Cr','Cromo',51,996,6,4,3,1,66],[25,'Mn','Manganês',54,938,7,4,3,1,55],[26,'Fe','Ferro',55,845,8,4,3,1,83],[27,'Co','Cobalto',58,933,9,4,3,1,88],[2 8,'Ni','Níquel',58.693,10,4,3,1.91],[29,'Cu','Cobre',63.546,11,4,3,1.9],[30,'Zn','Zinco',65.38,12,4,3,1.65],[31,'Ga','Gálio',69.723,13,4,4,1.81],[32,'Ge','Germânio',72. 63,14,4,5,2.01],[33,'As','Arsênio',74.922,15,4,5,2.18],[34,'Se','Selênio',78.971,16,4,0,2.55],[35,'Br','Bromo',79.904,17,4,6,2.96],[36,'Kr','Criptônio',83.798,18,4,7,3],
    [37,'Rb','Rubídio',85.468,1,5,1,0.82],[38,'Sr','Estrôncio',87.62,2,5,2,0.95],[39,'Y','Ítrio',88.906,3,5,3,1.22],[40,'Zr','Zircônio',91.224,4,5,3,1.33],[41,'Nb','Nióbio' ,92.906,5,5,3,1.6],[42,'Mo','Molibdênio',95.95,6,5,3,2.16],[43,'Tc','Tecnécio',98,7,5,3,1.9],[44,'Ru','Rutênio',101.07,8,5,3,2.2],[45,'Rh','Ródio',102.91,9,5,3,2.28],[4 6,'Pd','Paládio',106.42,10,5,3,2.2],[47,'Ag','Prata',107.87,11,5,3,1.93],[48,'Cd','Cádmio',112.41,12,5,3,1.69],[49,'In','Índio',114.82,13,5,4,1.78],[50,'Sn','Estanho',1 18.71,14,5,4,1.96],[51,'Sb','Antimônio',121.76,15,5,5,2.05],[52,'Te','Telúrio',127.6,16,5,5,2.1],[53,'I','Iodo',126.9,17,5,6,2.66],[54,'Xe','Xenônio',131.29,18,5,7,2.6],
    [55,'Cs','Césio',132.91,1,6,1,0.79],[56,'Ba','Bário',137.33,2,6,2,0.89],
    [57,'La','Lantânio',138.91,3,9,8,1.1],[58,'Ce','Cério',140.12,4,9,8,1.12],[59,'Pr','Praseodímio',140.91,5,9,8,1.13],[60,'Nd','Neodímio',144.24,6,9,8,1.14],[61,'Pm','Promécio',145,7,9,8,1.13],[62,'Sm','Samário',150.36,8,9,8,1.17],[63,'Eu','Európio',151.96,9,9,8,1.2],[64,'Gd','Gadolínio' ,157.25,10,9,8,1.2],[65,'Tb','Térbio',158.93,11,9,8,1.1],[66,'Dy','Disprósio',162.5,12,9,8,1.22],[67,'Ho','Hólmio',164.93,13,9,8,1.23],[68,'Er' ,'Érbio',167.26,14,9,8,1.24],[69,'Tm','Túlio',168.93,15,9,8,1.25],[70,'Yb','Itérbio',173.05,16,9,8,1.1],[71,'Lu','Lutécio',174.97,17,9,8,1.27],
    [72,'Hf','Háfnio',178.49,4,6,3,1.3],[73,'Ta','Tântalo',180.95,5,6,3,1.5],[74,'W','Tungstênio',183.84,6,6,3,2.36],[75,'Re','Rênio',186.21,7,6,3,1.9],[76,'Os','Ósmio',190.23,8,6,3,2.2],[77,'Ir','Irídio',192.22,9,6,3,2.2],[78,'Pt','Platina',195.08,10,6,3,2.28],[79,'Au','Ouro' ,196.97,11,6,3,2.54],[80,'Hg','Mercúrio',200.59,12,6,3,2],[81,'Tl','Tálio',204.38,13,6,4,1.62],[82,'Pb','Chumbo',207.2,14,6,4,2.33],[83,'Bi','Bismuto',208.98,15,6,4,2.02],[84,'Po','Polônio',209,16,6,5,2],[85,'At','Astato',210,17,6,6,2.2],[86,'Rn','Radônio',222,18,6,7,2.2],
    [87,'Fr','Frâncio',223,1,7,1,0.7],[88,'Ra','Rádio',226,2,7,2,0.9],
    [89,'Ac','Actínio',227,3,10,9,1.1],[90,'Th','Tório',232.04,4,10,9,1.3],[91,'Pa','Protactínio',231.04,5,10,9,1.5],[92,'U','Urânio',238.03,6,10,9,1.38],[93,'Np','Netúnio',237,7,10,9,1.36],[94,'Pu','Plutônio',244,8,10,9,1.28],[95,'Am','Amerício',243,9,10,9,1.13],[96,'Cm','Cúrio',247, 10,10,9,1.28],[97,'Bk','Berquélio',247,11,10,9,1.3],[98,'Cf','Califórnio',251,12,10,9,1.3],[99,'Es','Einstênio',252,13,10,9,1.3],[100,'Fm','Férmio',257,14,10,9,1.3],[101,'Md','Mendelévio',258,15,10,9,1.3],[102,'No','Nobélio',259,16,10,9,1.3],[103,'Lr','Laurêncio',266,17,10,9,1.3],
    [104,'Rf','Rutherfórdio',267,4,7,3,0],[105,'Db','Dúbnio',268,5,7,3,0],[106,'Sg','Seabórgio',269,6,7,3,0],[107,'Bh','Bóhrio',270,7,7,3,0],[108,'Hs','Hássio',277,8,7,3,0],[109,'Mt','Meitnério',278,9,7,3,0],[110,'Ds','Darmstádtio',281,10,7,3,0],[111,'Rg','Roentgênio', 282,11,7,3,0],[112,'Cn','Copernício',285,12,7,3,0],[113,'Nh','Nihônio',286,13,7,4,0],[114,'Fl','Fleróvio',289,14,7,4,0],[115,'Mc','Moscóvio',290,15,7,4,0],[116,'Lv','Livermório',293,16,7,4,0],[117,'Ts','Tenessino',294,17,7,6,0],[118,'Og','Oganessônio',294,18,7,7,0]
  ];
  const FAMS=['não metal','alcalino','alcalino','transição','pós-transição','metalóide','halógeno','nobre','lantanídeo','actinídeo'];
  const MASS={}; EL.forEach(e=>MASS[e[1]]=e[3]);

  função pauling(z){
    const sub=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6],['5s',2],['4d',10],['5p',6],['6s',2],['4f',14],['5d',10],['6p',6],['7s',2],['5f',14],['6d',10],['7p',6]];
    let r=z, o=[];
    for(const[k,v] of sub){if(r<=0)break;const f=Math.min(r,v);o.push(`${k}<sup>${f}</sup>`);r-=f;}
    return o.join(' ');
  }

  função construirTabela(){
    const g=document.getElementById('ptable-grid'); if(!g) return; g.innerHTML='';
    EL.forEach(([z,sym,name,mass,col,row,fi,en])=>{
      const fam=FAMS[fi], cell=document.createElement('div');
      cell.className=`el-cell ${fam}`; cell.style.gridColumn=col; cell.style.gridRow=row;
      cell.innerHTML=`<span class="el-z">${z}</span><span class="el-sym">${sym}</span><span class="el-name">${name}</span>`;
      cell.onclick=()=>{
        const st=z===35||z===80?'Líquido':[1,2,7,8,9,10,17,18,36,54,86,118].includes(z)?'Gasoso':z>=104?'Sintético':'Sólido';
        addItem(`<div class="ptable-card-item ${fam}" style="width:190px;height:auto;padding:8px 10px;text-align:left;align-items:stretch;">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;"><span>Z = ${z}</span><span>${mass} u</span></div>
          <div style="text-align:center;margin:2px 0;"><div style="font-size:1.7rem;font-weight:900;line-height:1.1;">${sym}</div><div style="font-size:0.8rem;font-weight:700;">${name}</div></div>
          <div style="font-size:0.68rem;border-top:1px solid rgba(15,23,42,0.2);padding-top:4px;margin-top:4px;line-height:1.35;">
            <div><b>Estado (25°C):</b> ${st}</div><div><b>Eletroneg.:</b> ${en?en.toFixed(2):'N/D'}</div><div style="margin-top:2px;"><b>Pauling:</b> ${pauling(z)}</div>
          </div></div>`);
        document.getElementById('modal-ptable').classList.add('hidden');
      };
      g.appendChild(cell);
    });
  }

  function parseF(f){const c={},rx=/([AZ][az]*)(\d*)/g;let m;while((m=rx.exec(f))!==null)c[m[1]]=(c[m[1]]||0)+(m[2]?+m[2]:1);return c;}

  função bind(){
    document.querySelectorAll('.mode-btn').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
    document.querySelectorAll('.tool-btn,.fs-tool-btn').forEach(b=>b.onclick=()=>selectTool(b.dataset.tool));
    document.getElementById('layer-select')?.addEventListener('change',e=>{S.layer=e.target.value;selectTool(S.tool);});
    document.getElementById('pen-tip')?.addEventListener('change',e=>S.tip=e.target.value);
    document.getElementById('pen-size')?.addEventListener('input',e=>S.size=+e.target.value);

    document.querySelectorAll('.color-swatch,.fs-color').forEach(s=>s.onclick=()=>{
      document.querySelectorAll('.color-swatch,.fs-color').forEach(x=>x.classList.remove('active'));
      s.classList.add('active'); S.color=s.dataset.color;
    });
    document.getElementById('custom-color')?.addEventListener('input',e=>{
      document.querySelectorAll('.color-swatch,.fs-color').forEach(x=>x.classList.remove('active')); S.color=e.target.value;
    });
    document.querySelectorAll('.reagent-swatch').forEach(s=>s.onclick=()=>{
      document.querySelectorAll('.reagent-swatch').forEach(x=>x.classList.remove('active'));
      s.classList.add('active'); S.reagent=s.dataset.reagent;
    });

    [cBase,cNotes].forEach(c=>{if(!c)return;c.onpointerdown=down;c.onpointermove=move;c.onpointerup=up;c.onpointercancel=up;});

    const clearCur=()=>{snap(S.layer);aX()?.clearRect(0,0,aC().width,aC().height);if(S.layer==='base'&&objLayer)objLayer.innerHTML='';};
    document.getElementById('btn-undo')?.addEventListener('click',()=>undo(S.layer,true));
    document.getElementById('fs-undo')?.addEventListener('click',()=>undo(S.layer,true));
    document.getElementById('btn-clear-layer')?.addEventListener('click',clearCur);
    document.getElementById('fs-clear')?.addEventListener('click',clearCur);

    document.querySelectorAll('.stamp-btn').forEach(b=>b.onclick=()=>{
      const c=center(), o=Math.floor(Math.random()*50)-25; addItem(svg(b.dataset.stamp),c.x+o,c.y+o);
    });

    document.querySelectorAll('.preset-btn').forEach(b=>b.onclick=()=>{
      const p=b.dataset.preset, c=center(), x=cx-140, y=cy-100;
      if(p==='distillation'){addItem(svg('bunsen'),x+20,y+230);addItem(svg('round-flask'),x+12,y+120);addItem(svg('thermometer'),x+42,y);addItem(svg('condenser'),x+105,y+100);addItem(svg('erlenmeyer'),x+250,y+170);}
      else if(p==='titration'){addItem(svg('stand'),x+40,y+20);addItem(svg('burette'),x+100,y);addItem(svg('erlenmeyer'),x+75,y+180);}
      else if(p==='solution'){addItem(svg('scale'),x,y+140);addItem(svg('beaker'),x+150,y+110);addItem(svg('volumetric'),x+280,y+95);addItem(svg('pipette'),x+230,y+60);}
      else if(p==='soxhlet-setup'){addItem(svg('hotplate'),x+20,y+245);addItem(svg('round-flask'),x+32,y+140);addItem(svg('soxhlet'),x+35,y);}
    });

    document.getElementById('btn-open-ptable')?.addEventListener('click',()=>document.getElementById('modal-ptable').classList.remove('hidden'));
    document.getElementById('btn-open-balancer')?.addEventListener('click',()=>document.getElementById('modal-balancer').classList.remove('hidden'));
    document.querySelectorAll('.close-modal').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).classList.add('hidden'));

    let lastEq='';
    document.getElementById('btn-run-balance')?.addEventListener('click',()=>{
      const raw=document.getElementById('eq-input').value.trim(), box=document.getElementById('balance-result'), sb=document.getElementById('btn-send-eq-board');
      const pts=raw.split(/->|=/); if(pts.length!==2){box.textContent='Use "->" entre reagentes e produtos.';return;}
      const r=pts[0].split('+').map(s=>s.trim()).filter(Boolean), p=pts[1].split('+').map(s=>s.trim()).filter(Boolean), all=[...r,...p];
      const n=all.length, pd=all.map(parseF), els=[...new Set(pd.flatMap(Object.keys))];
      let found=null;
      const ok=cf=>els.every(e=>r.reduce((a,_,i)=>a+(pd[i][e]||0)*cf[i],0)===p.reduce((a,_,j)=>a+(pd[r.length+j][e]||0)*cf[r.length+j],0));
      const go=(i,cur)=>{if(found)return;if(i===n){if(ok(cur))found=[...cur];return;}for(let k=1;k<=12;k++){cur.push(k);go(i+1,cur);cur.pop();}};
      if(n<=6) go(0,[]);
      if(found){
        const fmt=(a,o)=>a.map((f,i)=>`${found[o+i]>1?found[o+i]:''}${f}`).join(' + ');
        lastEq=`${fmt(r,0)} ⟶ ${fmt(p,r.length)}`; box.textContent=`Balanceada: ${lastEq}`; sb.classList.remove('hidden');
      }else{box.textContent='Não balanceado com coeficientes até 12.';sb.classList.add('hidden');}
    });

    document.getElementById('btn-send-eq-board')?.addEventListener('click',()=>{
      if(!lastEq)return;
      addItem(`<div style="font-size:26px;font-weight:800;color:${S.color};background:rgba(2,132,199,0.1);padding:8px 14px;border-radius:8px;">${lastEq}</div>`);
      document.getElementById('modal-balancer').classList.add('hidden');
    });

    document.getElementById('btn-calc-molar')?.addEventListener('click',()=>{
      const f=document.getElementById('molar-input').value.trim(), c=parseF(f); let tot=0;
      for(const[e,q] of Object.entries(c)){if(!MASS[e]){document.getElementById('molar-result').textContent=`Elemento inválido: ${e}`;return;}tot+=MASS[e]*q;}
      document.getElementById('resultado-molar').textContent=`Massa molar (${f}) = ${tot.toFixed(3)} g/mol`;
    });

    const zoom=()=>{if(stage)stage.style.transform=`scale(${S.zoom})`;document.getElementById('zoom-label').textContent=`${Math.round(S.zoom*100)}%`;};
    document.getElementById('btn-zoom-in')?.addEventListener('click',()=>{S.zoom=Math.min(2,S.zoom+0.15);zoom();});
    document.getElementById('btn-zoom-out')?.addEventListener('click',()=>{S.zoom=Math.max(0.5,S.zoom-0.15);zoom();});
    document.getElementById('btn-zoom-reset')?.addEventListener('click',()=>{S.zoom=1;zoom();});

    // Tela Cheia + Barra Inferior
    const dock=document.getElementById('fs-dock');
    const toggleFS=on=>{
      if(on&&S.mode==='off'){alert('Selecione Aula Teórica ou Aula de Laboratório primeiro.');return;}
      document.body.classList.toggle('board-fullscreen',on);
      dock?.classList.toggle('hidden',!on);
      if(on&&!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(()=>{});
      else if(!on&&document.fullscreenElement) document.exitFullscreen?.().catch(()=>{});
    };
    document.getElementById('btn-fullscreen')?.addEventListener('click',()=>toggleFS(true));
    document.getElementById('btn-exit-fullscreen')?.addEventListener('click',()=>toggleFS(false));
    document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.body.classList.contains('board-fullscreen'))toggleFS(false);});

    document.getElementById('btn-theme')?.addEventListener('click',e=>{document.body.classList.toggle('theme-dark');e.target.textContent=document.body.classList.contains('theme-dark')?'☀️':'🌙';});
    document.getElementById('btn-contrast')?.addEventListener('click',()=>document.body.classList.toggle('high-contrast'));
    document.getElementById('btn-font-scale')?.addEventListener('click',()=>{S.font=S.font>=1.2?1:+(S.font+0.1).toFixed(1);document.documentElement.style.setProperty('--font-scale',S.font);});

    document.getElementById('btn-export-png')?.addEventListener('click',()=>{
      const m=document.createElement('canvas');m.width=cBase.width;m.height=cBase.height;
      const x=m.getContext('2d');x.fillStyle=document.body.classList.contains('theme-dark')?'#16202a':'#fff';
      x.fillRect(0,0,m.width,m.height);x.drawImage(cBase,0,0);x.drawImage(cNotes,0,0);
      const a=document.createElement('a');a.download=`quimiquadro-studio-${Date.now()}.png`;a.href=m.toDataURL('image/png');a.click();
    });
    document.getElementById('btn-export-pdf')?.addEventListener('click',()=>window.print());
  }

  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
