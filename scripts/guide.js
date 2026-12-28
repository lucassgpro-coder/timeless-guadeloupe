import {photographs} from './field.js'
import {panorama} from './panorama.js'
import {visitStops,planLinks} from './stops.js'
import {plan} from './plans.js'
import {narrator} from './voice.js'
const $=q=>document.querySelector(q)
const paths={sound:'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z',labels:'M4 20v-3L16 5m-6 0h6v6M4 8V4h4m12 12v4h-4M7 17h.1',map:'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5m6-13V21',close:'M6 6l12 12M6 18 18 6',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',pause:'M8 5v14m8-14v14',play:'M7 4l12 8-12 8z',center:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M9 12h6m-3-3v6',settings:'M4 8h7m4 0h5M4 16h3m4 0h9M11 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0',expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5'}
const ico=n=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const num=n=>String(n+1).padStart(2,'0')
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const small=matchMedia('(max-width:850px)')
const tour=$('#tour'),layers=$('#layers'),tools=$('#guideTools'),story=$('#story'),labels=$('#labels'),listen=$('#listen'),floor=$('#floor'),box=$('#planbox'),walkAudio=$('#speakStep')

export function createGuide({state,focus,reset,walk,jump,next}){
 let key='',items=[],selected=-1,ready=false,showLabels=true,showPlan=false,large=false,planId='',links=[],rolling=false,stepStory='',timer,noticeTimer,hot=[],lastStep=-1
 const player=narrator(renderVoice,advance,message=>{
  rolling=false
  const n=$('#voiceNotice');n.textContent=message;n.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,6700)
  if(selected>=0){$('#script').open=true;story.scrollTop=story.scrollHeight}
 })
 function stop(){rolling=false;clearTimeout(timer);player.stop();$('#voiceNotice').hidden=true}
 function pause(){rolling=false;clearTimeout(timer);player.pause()}
 function renderVoice(mode,part,total,line,speed){
  const on=mode==='playing', paused=mode==='paused'
  const word=on?'Pause':paused?'Reprendre':'Audioguide'
  listen.innerHTML=ico(on?'pause':paused?'play':'sound')+'<span>'+word+'</span>'
  listen.title=on?'Mettre en pause':paused?'Reprendre l’audioguide':'Écouter l’audioguide'
  listen.setAttribute('aria-label',listen.title)
  listen.dataset.playing=on
  walkAudio.innerHTML=ico(on?'pause':'sound')+(on?'Pause':paused?'Reprendre':'Écouter')
  if(!$('#playCue'))return
  $('#playCue').innerHTML=ico(on?'pause':'play')+(on?'Pause':paused?'Reprendre':'Écouter')
  const s=$('#spoken')
  s.hidden=!line||mode==='off'
  s.textContent=line||''
  $('#caption3').hidden=!s.hidden
  $('#guideFill').style.width=(mode==='off'?0:100*(part+1)/total)+'%'
  $('#soundSettings').title='Voix et débit · '+speed.toLocaleString('fr')+' ×'
  story.dataset.sound=mode
 }
 function advance(){
   if(!rolling)return
   const c=state()
   if(c.circuit){
    if($('#nextstep').textContent==='Terminer'){rolling=false;return}
    timer=setTimeout(()=>{if(rolling)next()},620)
   }else if(selected>=0&&selected<items.length-1){
    timer=setTimeout(()=>{if(rolling)choose(selected+1,true)},700)
   }else rolling=false
 }
 function play(){
   if(player.mode==='playing'){pause();return}
   if(state().circuit){if(stepStory){rolling=true;player.play(stepStory)}return}
   if(selected<0){choose(0,true);return}
   rolling=true;player.play(items[selected].story)
 }
 function settings(){
   const list=$('#voiceChoice')
   if(!list)return
   list.replaceChildren(new Option('Français · automatique',''))
   player.voices().forEach(v=>list.add(new Option(v.name+' · '+v.lang,v.voiceURI)))
   list.value=player.selected
   $('#rate').value=String(player.speed)
 }
 window.speechSynthesis?.addEventListener?.('voiceschanged',settings)
 labels.innerHTML=ico('labels')+'<span>Légendes</span>'
 floor.innerHTML=ico('map')+'<span>Plan</span>'
 labels.onclick=()=>{showLabels=!showLabels;if(!showLabels)clear(false);sync()}
 floor.onclick=()=>setPlan(!showPlan)
 listen.onclick=walkAudio.onclick=play
 // One name per period across scene, caption, floor plan and walking route.
 function labelFor(i){
   const {era,both}=state()
   const names=both?{}:era?{p:{3:'Le pignon'}}:{m:{2:'Le sommet',3:'Les ailes disparues'},b:{3:'La lisière'}}
   return names[key]?.[i]||items[i].name
 }
 function placeStory(){
  const {current,era,both}=state(),p=items[selected]
  const sources=p.refs.map(i=>current.refs[i]).filter(Boolean)
  story.innerHTML=`
   <div class="cueTop"><span>${p.life?'SCÈNE INTERPRÉTÉE':'REPÈRE'} ${num(selected)} / ${String(items.length).padStart(2,'0')}</span><div>
    <button id="spotFocus" aria-label="Recentrer sur ce repère" title="Recentrer">${ico('center')}</button>
    <button id="cueClose" aria-label="Fermer la légende">${ico('close')}</button></div></div>
   <h3 id="cueName">${labelFor(selected)}</h3>
   <p id="caption3">${both?p.now+' '+p.then:era?p.then:p.now}</p>
   <p id="spoken" hidden></p>
   ${key==='f'&&!p.life?`<div class="fieldBtns"><button id="seeField" type="button">${selected===0?'Gravure de 1762':'Photos du fort'} ↗</button></div>`:''}
   ${key==='z'&&selected===5&&!state().flat?'<div class="fieldBtns"><button id="domainView" type="button">Vue du domaine</button><button id="stackTop" type="button">Sommet</button></div>':''}
   <div id="guideLine"><span id="guideFill"></span></div>
   <div id="cueActions">
    <button id="prevCue" aria-label="Repère précédent">${ico('prev')}</button>
    <button id="playCue">${ico('play')}Écouter</button>
    <button id="nextCue" aria-label="Repère suivant">${ico('next')}</button>
    <button id="soundSettings" aria-expanded="false" aria-label="Voix et débit">${ico('settings')}</button>
   </div>
   <div id="prefs" hidden><label>Voix<select id="voiceChoice"></select></label>
    <label>Débit<select id="rate">${[.8,.96,1.1,1.25].map(x=>`<option value="${x}">${x.toLocaleString('fr')} ×</option>`).join('')}</select></label></div>
   <div class="moreCue"><button id="goWalk">Voir à pied ↗</button><button id="showScript" aria-expanded="false">Récit et sources</button></div>
   <details id="script"><summary>Récit et sources</summary><p>${p.story}</p>
   ${key==='f'&&!p.life&&selected>=5?'<p>Capture REV · Sommet partiellement reconstitué. Écart entre les œuvres d’après OpenStreetMap. Relief et orientation des œuvres d’après le LiDAR HD de l’IGN.</p>'+(selected===6?'<p><button id="see360" type="button">Panorama 360° photographié par REV ↗</button></p>':''):''}
   <div class="creditlinks">${sources.map(([name,url])=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${name} ↗</a>`).join('')}</div></details>`
   story.hidden=false;story.scrollTop=0;settings()
   if($('#seeField'))$('#seeField').onclick=()=>{pause();photographs([5,4,4,4,2,1,0][selected])}
   if($('#see360'))$('#see360').onclick=()=>{pause();panorama()}
   if($('#domainView'))$('#domainView').onclick=()=>{
    focus({from:[144,102,7],at:[-11,4,-68]})
   }
   if($('#stackTop'))$('#stackTop').onclick=()=>focus({from:[-14.05,23.8,-144.9],at:[-19,17,-149.5]})
   if(state().flat&&key==='z'){
    if(selected===5)$('#fallback').src='assets/cheminee.webp'
    else $('#fallback').src='assets/z'+era+(selected===4||selected===2?'-detail':'')+'.webp'
   }
   if(state().flat&&key==='f'&&!era)$('#fallback').src=selected===6?'assets/fort-poing.webp':selected===5?'assets/f0-detail.webp':'films/fort-vue-0.jpg'
   $('#cueClose').onclick=()=>clear(true)
   $('#spotFocus').onclick=()=>focus(p)
   $('#prevCue').onclick=()=>choose((selected+items.length-1)%items.length,rolling)
   $('#nextCue').onclick=()=>choose((selected+1)%items.length,rolling)
   $('#playCue').onclick=play
   $('#goWalk').onclick=()=>{if(!ready||state().flat)return;walk(p.walk)}
   $('#goWalk').hidden=state().flat
   $('#spotFocus').hidden=state().flat
   $('#showScript').onclick=()=>{$('#script').open=!$('#script').open}
   $('#script').ontoggle=()=>{
     const d=$('#script')
     if(!d)return
     $('#showScript').setAttribute('aria-expanded',d.open)
     if(d.open)story.scrollTop=story.scrollHeight
   }
   $('#soundSettings').onclick=()=>{
    $('#prefs').hidden=!$('#prefs').hidden
    $('#soundSettings').setAttribute('aria-expanded',!$('#prefs').hidden)
    if(!$('#prefs').hidden){settings();$('#voiceChoice').focus()}
   }
   $('#rate').onchange=$('#voiceChoice').onchange=()=>player.change($('#voiceChoice').value,Number($('#rate').value))
   player.refresh()
 }
 function choose(i,speak=false){
   const {circuit,flat}=state()
   if(!ready||i<0||i>=items.length)return
   if(circuit==='walk'){jump(items[i].walk);if(small.matches)setPlan(false);return}
   stop();selected=i;showLabels=true
   if(items[i].life||small.matches||key==='f'&&i>=5)setPlan(false)
   if(large){large=false;$('#bigPlan')?.setAttribute('aria-pressed','false')}
   placeStory()
   sync()
   if(!flat)focus(items[i])
   if(speak){rolling=true;player.play(items[i].story)}
 }
 function clear(restore=false){
   const had=selected>=0
   stop();selected=-1;story.hidden=true;story.replaceChildren()
   if(restore&&had&&!state().flat&&state().engine)reset()
   if(restore&&had&&state().flat&&key==='z')$('#fallback').src='assets/z'+state().era+'.webp'
   sync()
 }
 function exit(){
   ready=false;stop();selected=-1;stepStory='';lastStep=-1
   key='';items=[];planId='';showPlan=false;large=false;hot=[];links=[]
   layers.replaceChildren();story.replaceChildren();box.replaceChildren()
   story.hidden=layers.hidden=box.hidden=tools.hidden=true
   tour.removeAttribute('data-point');tour.removeAttribute('data-plan')
 }
 function walkStep(i,war,item){
   let keep=rolling
   stop();lastStep=i
   sync()
   stepStory=war?item[0]+'. '+item[1]+'. '+item[4]:$('#subject').textContent+'. '+item[3]
   if(keep){rolling=true;player.play(stepStory)}
 }
 function endWalk(){stop();lastStep=-1;stepStory=''}
 function buildPins(){
   layers.replaceChildren()
   hot=items.map((p,i)=>{
    const el=document.createElement('div')
    el.className='spot';el.innerHTML=`<i class="stem"></i><b></b><button aria-label="Repère ${i+1} · ${p.name}" title="${p.name}"><em>${num(i)}</em><span>${p.name}</span></button>`
    layers.append(el)
    const b=el.querySelector('button')
    b.onclick=()=>{if(selected===i)focus(p);else choose(i,rolling)}
    return {el,b,stem:el.querySelector('i'),w:0,h:0}
   })
 }
 function setPlan(on){
   showPlan=on;large=false
   if(on&&small.matches&&selected>=0)clear(false)
   sync()
 }
 function buildPlan(){
   const {era,both}=state()
   const drawing=key+era+(both?'split':'')
   if(!planLinks[key]||planId===drawing)return
   planId=drawing
   const {w,h,doc}=plan(key,era||key==='f'&&both)
   const [owner,title,url]=planLinks[key]
   box.innerHTML=`
    <div class="planTop"><h3>Plan de la maquette</h3><button id="bigPlan" aria-label="Agrandir ou réduire le plan" aria-pressed="false">${ico('expand')}</button><button id="hidePlan" aria-label="Fermer le plan">${ico('close')}</button></div>
    <div id="plot" style="aspect-ratio:${w}/${h}">${doc}<div id="pointer"><i></i></div></div>
    <div class="planKeys"></div>
    <div class="mapFoot"><span id="direction"></span> · ${key==='f'?'Tracé LiDAR HD, IGN':'Tracé indicatif'}${key==="f"&&!era&&!both?"<br>6 → 7 · Environ 132 m vers l’est":""}</div>
    ${key==='f'&&!era&&!both?'<button id="surveyView" type="button">Positions et photos GPS ↗</button>':''}
    <a target="_blank" rel="noopener noreferrer" href="${url}">${title} ↗<small>${owner}</small></a>`
   if($('#surveyView'))$('#surveyView').onclick=()=>{pause();photographs(0,true)}
   $('#bigPlan').onclick=()=>{
    large=!large
    $('#bigPlan').setAttribute('aria-pressed',large)
    sync()
   }
   $('#hidePlan').onclick=()=>setPlan(false)
   links=items.map((p,i)=>{
     const [x,,z]=era&&p.oldAt?p.oldAt:p.at
     const pair=[document.createElement('button'),document.createElement('button')]
     pair[0].className='mapNumber';pair[0].style.left=50+x/w*100+'%';pair[0].style.top=50+z/h*100+'%'
     const title=labelFor(i)
     if(key==='f'&&!p.life&&i>=5){pair[0].classList.add('estimated');pair[0].title=title+' · Point OpenStreetMap'}
     pair[0].textContent=String(i+1);if(!pair[0].title)pair[0].title=title;pair[0].setAttribute('aria-label','Plan · '+title)
     pair[1].innerHTML='<em>'+(i+1)+'</em>'+title+(key==='f'&&!p.life&&i>=5?' ≈':'')
     pair.forEach(el=>el.onclick=()=>{
       if(state().circuit==='walk'&&large){large=false;sync()}
       choose(i,rolling)
     })
     $('#plot').append(pair[0]);$('.planKeys').append(pair[1])
     return pair
   })
   box.dataset.site=key
   box.dataset.w=w;box.dataset.h=h
 }
 function sync(){
   const {current,engine,circuit,visiting,flat,both,solo,era}=state()
   const isTour=!!circuit,avail=!!planLinks[key]&&!flat&&circuit!=='siege'
   tools.hidden=!visiting||!items.length||isTour&&!avail
   labels.hidden=isTour||flat
   labels.setAttribute('aria-pressed',String(showLabels))
   listen.hidden=isTour;floor.hidden=!avail
   floor.setAttribute('aria-expanded',avail&&showPlan)
   floor.setAttribute('aria-label',showPlan?'Fermer le plan du site':'Plan du site')
   box.hidden=!avail||!showPlan
   box.classList.toggle('large',large)
   tour.dataset.plan=box.hidden?'off':large?'large':'on'
   tour.dataset.point=selected<0?'off':'on'
   tour.dataset.split=both?'yes':'no'
   if(!box.hidden){
    buildPlan()
    $('#bigPlan').setAttribute('aria-pressed',String(large))
    $('#direction').textContent=isTour?'Votre position et votre regard':'Centre et sens de la vue'
    links.forEach((ls,i)=>ls.forEach(l=>l.setAttribute('aria-pressed',String(isTour?items[i].walk===lastStep:i===selected))))
   }
   layers.hidden=!ready||!visiting||flat||!showLabels||circuit==='siege'||solo
   if(circuit==='walk'&&avail&&lastStep>=0){
    const active=items.findIndex(p=>p.walk===lastStep)
    if(active>=0){
     const title=labelFor(active)
     if($('#subject').textContent!==title)$('#subject').textContent=title
     stepStory=title+'. '+$('#comment').textContent
    }
   }
   for(const [i,p] of hot.entries()){
    const label=labelFor(i)
    p.b.querySelector('span').textContent=label
    p.b.title=label;p.b.setAttribute('aria-label','Repère '+(i+1)+' · '+label)
    p.el.classList.toggle('active',i===selected)
    p.b.setAttribute('aria-pressed',String(i===selected))
    p.w=0
   }
   if(!flat)engine?.mark()
 }
 function load(){
   const {current,flat,visiting,circuit,era,both}=state()
   if(!visiting)return
   const incoming=visitStops(current.k,era,both)
   const fresh=current.k!==key
   if(fresh||items.length!==incoming.length){
     key=current.k;items=incoming;planId='';buildPins()
     if(selected>=items.length)clear(false)
     if(fresh)showPlan=!!planLinks[key]&&innerWidth>=1270&&innerHeight>=700
   }
   ready=true;tools.inert=false
   sync()
   if(selected>=0&&!circuit)placeStory()
   if(!flat)state().engine?.mark()
 }
 function busy(){ready=false;layers.hidden=true;tools.inert=true}
 function escape(){
  if(!box.hidden&&large){large=false;sync();return true}
  if(selected>=0){clear(true);return true}
  if(!box.hidden){setPlan(false);return true}
  return false
 }
 // Reproject on each rendered frame. Try non-overlapping callouts before falling back to a compact number.
 const fixed=['.tourTitle','#modes','#battle','#guideTools','#back','.tourTools','#story','#planbox','#narrator','#pad','#feature button','#views','#handle','#leftLabel','#rightLabel','#cineprop']
 function project(to2D,W,H,pos,dir,target,manual,masque){
  if(!ready||!items.length)return
  const {era,circuit,both}=state()
  if(!box.hidden){
   const pointer=$('#pointer'),pt=manual?pos:target
   const x=50+100*pt.x/(+box.dataset.w),y=50+100*pt.z/(+box.dataset.h)
   pointer.hidden=x<0||x>100||y<0||y>100
   pointer.style.left=x+'%';pointer.style.top=y+'%'
   pointer.style.transform='translate(-50%,-50%) rotate('+Math.atan2(dir.x,-dir.z)+'rad)'
  }
  const overview=key==='z'&&!manual&&pos.y>53&&Math.abs(target.z+63)<22
  if(layers.hidden)return
  const bounds=tour.getBoundingClientRect()
  let keep=fixed.map(q=>tour.querySelector(q)).filter(x=>x&&x.getClientRects().length).map(el=>{
   const r=el.getBoundingClientRect()
   return [r.left-bounds.left-5,r.top-bounds.top-5,r.right-bounds.left+5,r.bottom-bounds.top+5]
  })
  const edge=small.matches?7:13
  const bottom=H-(small.matches?(circuit?85:148):108)
  const mobile=W<640
  const intersects=(x,y,w,h)=>keep.some(([l,t,r,b])=>x<r&&x+w>l&&y<b&&y+h>t)
  const entries=items.map((p,i)=>{
   let loc=to2D(era&&p.oldAt?p.oldAt:p.at)
   if(both&&p.oldAt){
    const border=parseFloat($('#divider').style.getPropertyValue('--edge'))*.01*W
    const a=to2D(p.at),b=to2D(p.oldAt)
    loc=a&&a[0]<border?a:b&&b[0]>=border?b:null
   }
   return {i,p,loc}
  })
  // Un repère caché par un mur ou un toit passe en retrait. Une seule vérification par image.
  if(masque){const e=entries.filter(e=>e.loc).sort((a,b)=>(hot[a.i].su||0)-(hot[b.i].su||0))[0],t=performance.now()
   if(e&&t-(hot[e.i].su||0)>280){const q=hot[e.i];q.su=t;const m=masque(era&&e.p.oldAt?e.p.oldAt:e.p.at);if(m===q.cru)q.el.classList.toggle('retrait',m);q.cru=m}}
  for(const {i,p,loc} of entries){
    const {el,b,stem}=hot[i]
    if(key==='z'&&(i===0||i===5)){
     const label=overview?(i===0?'Maison':'Cheminée'):labelFor(i)
     if(b.title!==label){
      b.title=label;b.querySelector('span').textContent=label;b.setAttribute('aria-label','Repère '+(i+1)+' · '+label)
      hot[i].w=0
     }
    }
    if(!loc||(overview?i!==0&&i!==5:((key==='z'&&i===5&&(selected===5||circuit==='walk'&&lastStep===5))||(p.life&&(i===selected||circuit))||(selected>=0&&i!==selected)||(key==='f'&&i>=5&&(selected===i||circuit==='walk'&&lastStep===i))))){el.hidden=true;continue}
    const [x,y]=loc
    if(!hot[i].w){
     el.hidden=false;el.classList.remove('mini')
     hot[i].w=b.offsetWidth;hot[i].h=b.offsetHeight
    }
    // Une légende garde sa place tant qu'elle reste lisible. Elle n'en change qu'après un court délai, en glissant.
    const D=mobile?27:key==='z'&&selected===i&&!overview?94:38,garde=hot[i].garde,t=performance.now()
    const essai=([sx,sy,n],marge)=>{
     const w=n?32:hot[i].w,h=n?32:hot[i].h,dx=sx*D,dy=sy*D
     const X=clamp(x+dx-(dx===0?w/2:dx<0?w:0),edge,W-edge-w),Y=clamp(y+dy-h/2,edge,bottom-h)
     const endX=clamp(x,X+8,X+w-8),endY=clamp(y,Y+7,Y+h-7),d=Math.hypot(endX-x,endY-y)
     if(d<15-marge||d>Math.max(112,D*2.7)+marge*2||intersects(X+marge,Y+marge,w-2*marge,h-2*marge)||entries.some(e=>e.i!==i&&e.loc&&selected<0&&e.loc[0]>X-4+marge&&e.loc[0]<X+w+4-marge&&e.loc[1]>Y-4+marge&&e.loc[1]<Y+h+4-marge))return null
     return {X,Y,w,h,d,angle:Math.atan2(endY-y,endX-x),mini:n===1}
    }
    let best=garde&&essai(garde.o,9)
    if(best&&!(best.mini&&t-garde.t>700))garde.vu=t
    else{
     const sign=x<W/2?-1:1,up=(i%2===0||y>H*.57)?-1:1,places=[[sign,up],[sign,-up],[-sign,up],[-sign,-up],[0,up*1.65],[0,-up*1.65],[sign*1.8,0],[-sign*1.8,0],[0,up*2.35],[0,-up*2.35]]
     const reste=best;best=null
     for(let n=0;n<2&&!best;n++)for(const [a,b] of places){const e=essai([a,b,n],garde?-3:0);if(e){best=e;if(!garde||garde.o.join()!==[a,b,n].join()){if(garde){hot[i].el.classList.add('glisse');clearTimeout(hot[i].fin);hot[i].fin=setTimeout(()=>hot[i]?.el.classList.remove('glisse'),260)}hot[i].garde={o:[a,b,n],t,vu:t}};break}}
     best??=reste
     if(best?.mini&&hot[i].garde)hot[i].garde.t=t
    }
    if(!best){el.hidden=true;continue}
    const {X,Y,w,h,d,angle,mini}=best
    el.hidden=false;el.classList.toggle('mini',mini)
    el.style.transform='translate3d('+x+'px,'+y+'px,0)'
    b.style.transform='translate('+(X-x)+'px,'+(Y-y)+'px)'
    stem.style.width=d+'px';stem.style.transform='rotate('+angle+'rad)'
    keep.push([X-6,Y-6,X+w+6,Y+h+6])
   }
 }
 renderVoice('off',0,0,'',player.speed)
 const fieldObserver=new ResizeObserver(()=>state().engine?.mark())
 fieldObserver.observe(story);fieldObserver.observe(box);fieldObserver.observe($('#narrator'))
 const changed=()=>{if(small.matches&&selected>=0)showPlan=false;sync()}
 window.addEventListener('resize',changed)
 document.fonts.ready.then(changed)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 window.addEventListener('pagehide',stop)
 return {busy,ready:load,pick:choose,clear,sync,walkStep,endWalk,exit,escape,pause,project}
}
