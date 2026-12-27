(function(){
  const S = {
    mode:'off', tool:'none', layer:'notes', color:'#1e293b',
    reagent:'rgba(56,189,248,0.45)', size:4, tip:'round',
    zoom:1, font:1, draw:false, pts:[], hist:{notes:[],base:[]}
  };
  let cBase, xBase, cNotes, xNotes, objLayer, standby, sidebar, pTheory, pLab, stage, vp;

  function init(){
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

  function status(m,t,h){
    if(m) document.getElementById('status-mode').textContent=m;
    if(t) document.getElementById('status-tool').textContent=t;
    if(h) document.getElementById('status-hint').textContent=h;
  }

  function selectTool(tool){
    S.tool=tool;
    document.querySelectorAll('.tool-btn,.fs-tool-btn').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));
    if(!cBase||!cNotes) return;
    if(tool==='none'){
      cBase.style.pointerEvents='none'; cNotes.style.pointerEvents='none';
      status(null,'Ferramenta: Selecionar / Mover','Arraste cartões ou vidrarias no quadro.');
    }else{
      cBase.style.pointerEvents=S.layer==='base'?'auto':'none';
      cNotes.style.pointerEvents=S.layer==='notes'?'auto':'none';
      status(null,`Ferramenta Ativa: ${tool.toUpperCase()}`,'Clique e arraste no quadro para desenhar.');
    }
  }

  function setMode(m){
    S.mode=m;
    document.querySelectorAll('.mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode===m));
    if(m==='off'){
      standby?.classList.remove('hidden'); sidebar?.classList.add('hidden'); selectTool('none');
      status('Modo: Quadro Apagado','Ferramenta: Bloqueada','Selecione um modo para iniciar.');
      return;
    }
    standby?.classList.add('hidden'); sidebar?.classList.remove('hidden');
    pTheory?.classList.toggle('hidden',m!=='theory');
    pLab?.classList.toggle('hidden',m!=='lab');
    selectTool('none');
    status(`Modo: ${m==='theory'?'Aula Teórica':'Aula de Laboratório'}`,'Ferramenta: Nenhuma','Escolha caneta, vidraria ou estrutura.');
  }
  window.setMode=setMode; window.selectTool=selectTool;

  function center(){
    if(!vp||!stage) return {x:700,y:420};
    const vr=vp.getBoundingClientRect(), sr=stage.getBoundingClientRect();
    return {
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

  function down(e){
    if(S.mode==='off'||S.tool==='none') return;
    if(e.cancelable) e.preventDefault();
    const c=aC(), ctx=aX(), pt=coords(e,c);
    if(S.tool==='text'){
      const t=prompt('Digite o texto ou fórmula (ex: H₂SO₄, ΔH = -285 kJ/mol):');
      if(t) addItem(`<div style="font-size:24px;font-weight:700;color:${S.color};padding:4px 8px;">${t}</div>`,pt.x,pt.y);
      return;
    }
    try{c.setPointerCapture(e.pointerId);}catch(_){}
    S.draw=true; S.pts=[pt]; snap(S.layer);
    if(S.tool==='eraser'){erase(ctx,pt);return;}
    ctx.save(); style(ctx,pt.p); ctx.beginPath(); ctx.arc(pt.x,pt.y,ctx.lineWidth/2,0,Math.PI*2); ctx.fill(); ctx.restore();
  }

  function erase(ctx,pt){
    ctx.save(); ctx.globalCompositeOperation='destination-out';
    ctx.beginPath(); ctx.arc(pt.x,pt.y,S.size*3,0,Math.PI*2); ctx.fill(); ctx.restore();
  }

  function move(e){
    if(!S.draw) return;
    if(e.cancelable) e.preventDefault();
    const c=aC(), ctx=aX(), pt=coords(e,c); S.pts.push(pt);
    if(S.tool==='eraser'){
      const pr=S.pts[S.pts.length-2]||pt;
      ctx.save(); ctx.globalCompositeOperation='destination-out'; ctx.lineWidth=S.size*6; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(pr.x,pr.y); ctx.lineTo(pt.x,pt.y); ctx.stroke(); ctx.restore(); return;
    }
    const l=S.pts.length; ctx.save(); style(ctx,pt.p); ctx.beginPath();
    if(l===2){const p0=S.pts[0],p1=S.pts[1];ctx.moveTo(p0.x,p0.y);ctx.lineTo((p0.x+p1.x)/2,(p0.y+p1.y)/2);}
    else if(l>=3){
      const p1=S.pts[l-3],p2=S.pts[l-2],p3=S.pts[l-1];
      ctx.moveTo((p1.x+p2.x)/2,(p1.y+p2.y)/2);
      ctx.quadraticCurveTo(p2.x,p2.y,(p2.x+p3.x)/2,(p2.y+p3.y)/2);
    }
    ctx.stroke(); ctx.restore();
  }

  function up(e){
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

  function shape(pts){
    const ctx=aX(); undo(S.layer,false); snap(S.layer);
    const f=pts[0], l=pts[pts.length-1], d=Math.hypot(l.x-f.x,l.y-f.y);
    let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
    pts.forEach(p=>{x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y);});
    const w=x1-x0, h=y1-y0, dg=Math.hypot(w,h);
    ctx.save(); ctx.strokeStyle=S.color; ctx.lineWidth=S.size; ctx.lineCap='round'; ctx.beginPath();
    if(d<dg*0.25&&dg>30) ctx.arc((x0+x1)/2,(y0+y1)/2,(w+h)/4,0,Math.PI*2);
    else{ctx.moveTo(f.x,f.y);ctx.lineTo(l.x,l.y);}
    ctx.stroke(); ctx.restore();
  }

  function snap(l){const c=l==='base'?cBase:cNotes;if(!c)return;S.hist[l].push(c.toDataURL());if(S.hist[l].length>20)S.hist[l].shift();}
  function undo(l,pop=true){
    const st=S.hist[l]; if(!st?.length) return;
    const u=pop?st.pop():st[st.length-1], c=l==='base'?cBase:cNotes, ctx=l==='base'?xBase:xNotes, img=new Image();
    img.onload=()=>{ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);}; img.src=u;
  }

  function svg(t){
    const q=S.reagent, s='#334155', c=S.color;
    const m={
      beaker:`<svg width="90" height="110" viewBox="0 0 90 110"><path d="M18 15V95Q18 102 25 102H65Q72 102 72 95V15" fill="none" stroke="${s}" stroke-width="3"/><rect x="20" y="55" width="50" height="45" fill="${q}"/><path d="M25 40H40M25 60H40M25 80H40" stroke="${s}" stroke-width="2"/><text x="24" y="12" font-size="10" fill="${s}">Béquer</text></svg>`,
      erlenmeyer:`<svg width="100" height="115" viewBox="0 0 100 115"><polygon points="38,15 62,15 62,38 85,100 15,100 38,38" fill="none" stroke="${s}" stroke-width="3"/><polygon points="27,70 73,70 83,98 17,98" fill="${q}"/><text x="20" y="12" font-size="10" fill="${s}">Erlenmeyer</text></svg>`,
      volumetric:`<svg width="95" height="125" viewBox="0 0 95 125"><circle cx="47" cy="85" r="30" fill="${q}" stroke="${s}" stroke-width="3"/><rect x="41" y="15" width="12" height="42" fill="none" stroke="${s}" stroke-width="3"/><line x1="36" y1="35" x2="58" y2="35" stroke="#dc2626" stroke-width="2"/><text x="15" y="12" font-size="10" fill="${s}">Balão Vol.</text></svg>`,
      'round-flask':`<svg width="95" height="115" viewBox="0 0 95 115"><circle cx="47" cy="75" r="32" fill="${q}" stroke="${s}" stroke-width="3"/><rect x="40" y="15" width="14" height="30" fill="none" stroke="${s}" stroke-width="3"/></svg>`,
      burette:`<svg width="50" height="170" viewBox="0 0 50 170"><rect x="18" y="10" width="14" height="120" fill="${q}" stroke="${s}" stroke-width="2.5"/><line x1="10" y1="138" x2="40" y2="138" stroke="#dc2626" stroke-width="4"/><polygon points="21,130 29,130 25,162" fill="${s}"/></svg>`,
      pipette:`<svg width="40" height="150" viewBox="0 0 40 150"><line x1="20" y1="10" x2="20" y2="140" stroke="${s}" stroke-width="3"/><ellipse cx="20" cy="75" rx="9" ry="22" fill="${q}" stroke="${s}" stroke-width="2.5"/></svg>`,
      'graduated-cyl':`<svg width="65" height="140" viewBox="0 0 65 140"><rect x="20" y="15" width="24" height="110" fill="none" stroke="${s}" stroke-width="2.5"/><rect x="21" y="55" width="22" height="69" fill="${q}"/><rect x="10" y="125" width="44" height="6" fill="${s}"/></svg>`,
      condenser:`<svg width="150" height="60" viewBox="0 0 150 60"><rect x="25" y="12" width="100" height="36" rx="6" fill="rgba(186,230,253,0.4)" stroke="${s}" stroke-width="2.5"/><line x1="5" y1="30" x2="145" y2="30" stroke="${s}" stroke-width="4"/><path d="M40 2V12M110 48V58" stroke="#0284c7" stroke-width="3"/></svg>`,
      funnel:`<svg width="80" height="120" viewBox="0 0 80 120"><polygon points="15,15 65,15 44,65 44,110 36,110 36,65" fill="none" stroke="${s}" stroke-width="2.5"/><polygon points="22,30 58,30 44,62 36,62" fill="${q}"/></svg>`,
      'test-tube':`<svg width="45" height="120" viewBox="0 0 45 120"><path d="M14 15V95A8 8 0 0 0 30 95V15" fill="${q}" stroke="${s}" stroke-width="2.5"/></svg>`,
