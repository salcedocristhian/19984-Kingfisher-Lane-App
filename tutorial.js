/* King Fisher • recorridos de la vista eléctrica */
(()=>{
 const $=s=>document.querySelector(s), el=!!$('#v3d');
 const topics=[
 ['vista','Vistas','Pasar de 3D a planta','3D view · Plan view'],
 ['simbolos','Vistas','Entender los símbolos','Legend · GFCI'],
 ['cuarto','Instalación','Encontrar las cajas','Kitchen · North'],
 ['plano','Instalación','Ver el plano con cotas','E1 plan with dimensions'],
 ['circuito','Instalación','Seguir un circuito','Panels & circuits · Show'],
 ['material','Seguimiento','Consultar materiales','Material takeoff'],
 ['avance','Seguimiento','Revisar las etapas','Plan & tracking']
 ];
 document.body.insertAdjacentHTML('beforeend',`
 <style>
 #ktHelp{display:grid;place-items:center;border:0;border-radius:50%;background:#16365e;color:white;font:bold 22px system-ui;padding:0;width:40px;height:40px;flex:none;cursor:pointer;box-shadow:0 2px 10px #0e29472b;margin-left:auto}
 #ktHelp+#bMenu{margin-left:0}
 #ktHelp.ktHome{position:fixed;left:16px;top:calc(env(safe-area-inset-top,0px) + 85px);z-index:25}
 body:not([data-view="inicio"]) #ktHelp.ktHome,body.playing #ktHelp.ktHome{display:none}
 #ktMenu,#ktPlay{color:#152e50;background:#f4f7fb;border:0;font:15px/1.35 system-ui;box-sizing:border-box}
 #ktMenu{margin:auto;width:min(420px,95vw);max-height:90dvh;padding:20px;border-radius:24px;box-shadow:0 18px 64px #081c4040;overflow:auto}
 #ktMenu::backdrop{background:#0a1e38a6;backdrop-filter:blur(4px)}
 #ktMenu button,#ktPlay button{font:inherit;cursor:pointer;color:inherit;border:0;padding:0;background:transparent;box-shadow:none;height:auto;width:auto;display:block}
 #ktMenu #ktClose,#ktPlay #ktStop{float:right;border-radius:50%;background:#dfebf5;color:#16365e;font-size:22px;width:36px;height:36px;line-height:32px}
 #ktMenu strong{font-size:22px;display:block;letter-spacing:-.6px}
 #ktMenu small{display:block;color:#566a82;font-size:13px;font-weight:400}
 #ktFilter{display:flex;gap:5px;flex-wrap:wrap;margin:18px 0 12px}
 #ktFilter button{border-radius:30px;font-size:12px;background:#e4ebf4;padding:8px 9px}
 #ktFilter button[aria-pressed=true]{background:#16365e;color:white}
 #ktList button{display:flex;text-align:left;align-items:center;width:100%;background:white;padding:11px;border-radius:14px;gap:12px;margin-top:6px;font-weight:650}
 #ktList button:hover{background:#e1f4f2}
 #ktList b{font-size:12px;margin-left:auto;white-space:nowrap;color:#426180}
 #ktList i{background:#def3ee;color:#006b60;border-radius:50%;font:14px/36px system-ui;text-align:center;width:36px}
 #ktPlay[open]{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;background:transparent;overflow:hidden;touch-action:none}
 #ktPlay::backdrop{background:transparent}
 #ktCaption{position:absolute;top:calc(5px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);width:min(96%,490px);padding:8px 10px 10px 15px;background:#0b294bf7;color:white;border-radius:15px;overflow:hidden;box-shadow:0 6px 22px #0b294b33;font:600 15px/1.25 system-ui}
 #ktCaption.low{top:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px))}
 #ktStep{display:block;color:#8ae6d5;font:600 11px system-ui;letter-spacing:1px}
 #ktLine{position:absolute;bottom:0;left:0;width:100%;height:3px;background:#67dfcb;transform-origin:left}
 #ktRing{position:absolute;pointer-events:none;border:3px solid #ff701b;border-radius:14px;box-shadow:0 0 0 2px white,0 2px 12px #09213b44;transition:all .32s ease}
 #ktRing:after{content:'';position:absolute;right:-3px;bottom:-4px;background:#ff701b;width:12px;height:12px;border:2px solid white;border-radius:50%;animation:ktPulse 1s infinite}
 @keyframes ktPulse{50%{box-shadow:0 0 0 9px #ff702052}}
 @media(prefers-reduced-motion:reduce){#ktRing{transition:none}#ktRing:after{animation:none}}
 @media print{#ktHelp,#ktPlay,#ktMenu{display:none!important}}
 </style>
 <dialog id="ktMenu" lang="es" aria-labelledby="ktTitle">
 <button id="ktClose" aria-label="Cerrar">×</button><strong id="ktTitle">Tutoriales eléctricos</strong>
 <small>Elige un tema. La app te guía en 9 segundos.</small>
 <div id="ktFilter"></div><div id="ktList"></div></dialog>
 <dialog id="ktPlay" lang="es" aria-label="Tutorial eléctrico">
 <div id="ktRing"></div><div id="ktCaption"><button id="ktStop" aria-label="Terminar tutorial">×</button><div aria-live="polite"><span id="ktStep"></span><span id="ktText"></span></div><div id="ktLine"></div></div></dialog>`);
 const menu=$('#ktMenu'),play=$('#ktPlay'),ring=$('#ktRing'),cap=$('#ktCaption');
 const help=document.createElement('button');
 help.id='ktHelp';help.type='button';help.textContent='?';help.title='Tutoriales eléctricos';help.setAttribute('aria-label',help.title);help.setAttribute('aria-haspopup','dialog');
 if(el) $('#bMenu').before(help);else{help.className='ktHome';document.body.append(help)}
 help.onclick=()=>{if(el)$('#pop').hidden=true;menu.showModal()};
 $('#ktClose').onclick=()=>menu.close();
 menu.onclick=e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close()}};
 function filter(group){
  for(const b of $('#ktFilter').children)b.setAttribute('aria-pressed',b.textContent===group);
  $('#ktList').replaceChildren();
  for(const [id,g,title,sub] of topics){
   if(group!=='Todos'&&g!==group)continue;
   const b=document.createElement('button');b.dataset.tour=id;
   b.innerHTML='<i aria-hidden="true">▶</i><div>'+title+'<small>'+sub+'</small></div><b>9 s</b>';
   b.onclick=()=>{menu.close();if(el) start(id);else location.href='./electrical.html#tutorial='+id};
   $('#ktList').append(b);
  }
 }
 for(const name of new Set(['Todos',...topics.map(t=>t[1])])){
  const btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>filter(name);$('#ktFilter').append(btn)
 }
 filter('Todos');if(!el)return;
 const tabs=[...$('#bar').children],sc=$('#sheetBody'),pop=$('#pop'),leg=$('#leg');
 const kitchen=[...document.querySelectorAll('.room')].find(r=>r.querySelector('h2')?.textContent==='Kitchen');
 const tab=name=>tabs.find(b=>b.textContent.startsWith(name));
 function reveal(b){const r=b.getBoundingClientRect(),p=b.parentElement,pr=p.getBoundingClientRect();p.scrollLeft+=r.left-pr.left+(r.width-pr.width)/2;return b}
 function choose(name){const b=reveal(tab(name));b.click();return b}
 function scrollToNode(node){
  const det=node.closest('details');if(det)det.open=true;
  sc.scrollTop+=node.getBoundingClientRect().top-sc.getBoundingClientRect().top-$('#lay').offsetHeight-6;
  return node;
 }
 function enlarge(){if($('#sheet').dataset.s==='half')$('#grab').dispatchEvent(new Event('kf-expand'))}
 function room(){choose('Kitchen');return tab('Kitchen')}
 function table(id){const t=$(id);scrollToNode(t);return t.querySelector('tr')}
 function info(id){const h=$(id+' h3')||$(id+' summary');return scrollToNode(h)}
 function views(){choose('All');pop.hidden=false;leg.classList.remove('on');return $('#bMenu')}
 const tours={
  vista:[
   ['Abre las capas en la esquina superior.',views],
   ['Plan view muestra la casa desde arriba.',()=>{$('#bTop').click();return $('#bTop')}],
   ['3D view vuelve a la perspectiva.',()=>{$('#bIso').click();return $('#bIso')}]],
  simbolos:[
   ['Abre el menú de capas.',views],
   ['Legend identifica cada tipo de dispositivo.',()=>{$('#bLeg').click();return $('#bLeg')}],
   ['Verde indica GFCI. Amarillo pide verificar en obra.',()=>leg.lastElementChild]],
  cuarto:[
   ['Desliza la barra y elige Kitchen.',room],
   ['Sube el panel para ver el detalle.',()=>{enlarge();return $('#grab')}],
   ['North muestra las cajas de la pared norte.',()=>{const w=kitchen.querySelector('.wtabs');reveal(w.querySelector('[data-w=N]')).click();scrollToNode(w);return w.querySelector('[data-w=N]')}]],
  plano:[
   ['Elige la cocina en la barra inferior.',room],
   ['Busca E1 plan with dimensions.',()=>{enlarge();const b=kitchen.querySelector('[data-flip]');if(!kitchen.querySelector('.kpw').hidden)b.click();return scrollToNode(b)}],
   ['E1 muestra la planta con las medidas.',()=>{const b=kitchen.querySelector('[data-flip]');if(kitchen.querySelector('.kpw').hidden)b.click();return scrollToNode(kitchen.querySelector('.kp'))}]],
  circuito:[
   ['Abre Panels & circuits.',()=>choose('Panels & circuits')],
   ['Busca Show en la fila del circuito.',()=>{const b=$('#sec_panel [data-ckt]');scrollToNode(b.closest('tr'));const tw=b.closest('.tw');tw.scrollLeft=tw.scrollWidth;return b}],
   ['Show aísla la ruta. La longitud es estimada.',()=>{$('#sec_panel [data-ckt]').click();return null}]],
  material:[
   ['Abre Material takeoff.',()=>choose('Material takeoff')],
   ['Qty indica cantidad y Height, altura.',()=>{info('#sec_take');return $('#sec_take tr')}],
   ['Más abajo están las cajas y las placas.',()=>scrollToNode([...document.querySelectorAll('#sec_take h3,#sec_take summary')].find(h=>h.textContent.includes('Boxes and plates')))]],
  avance:[
   ['Abre Plan & tracking. El avance se guarda en este dispositivo.',()=>choose('Plan & tracking')],
   ['Rooms agrupa las etapas por habitación.',()=>table('#tRooms')],
   ['Materials muestra las cantidades previstas.',()=>table('#tMat')]]
 };
 let timers=[],progress,target;
 function stop(){
  timers.forEach(clearTimeout);timers=[];progress?.cancel();target=null;
  if(play.open)play.close()
 }
 function locate(){
  if(!target){ring.hidden=true;return}
  const r=target.getBoundingClientRect();
  ring.hidden=false;
  Object.assign(ring.style,{left:Math.max(4,r.left-3)+'px',top:(r.top-3)+'px',width:Math.min(innerWidth-8,r.width+6)+'px',height:Math.min(innerHeight-r.top-4,r.height+6)+'px'});
 }
 function start(id){
  if(!Object.hasOwn(tours,id))return;
  if(!window._v||!kitchen){$('#ktMenu small').textContent='El modelo 3D no está listo. Recarga con conexión.';menu.showModal();return}
  stop();pop.hidden=true;cap.classList.toggle('low',['vista','simbolos'].includes(id));ring.hidden=true;
  play.showModal();
  progress=$('#ktLine').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:9000,fill:'forwards'});
  timers.push(setTimeout(stop,9000));
  tours[id].forEach(([text,fn],i)=>timers.push(setTimeout(()=>{
   $('#ktStep').textContent='GUÍA ELÉCTRICA  ·  '+(i+1)+' / 3';$('#ktText').textContent=text;
   try{target=fn();locate();for(const ms of [350,800])timers.push(setTimeout(locate,ms))}
   catch(err){console.error(err);stop();menu.showModal()}
  },i*3000)));
 }
 $('#ktStop').onclick=stop;play.oncancel=stop;
 addEventListener('resize',()=>{if(play.open)locate()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 const hash=location.hash.slice(1);
 if(hash.startsWith('tutorial=')){
  history.replaceState(null,'',location.pathname+location.search);
  setTimeout(()=>start(hash.slice(9)),650)
 }
})();
