// Commun a la page et a la carte 3D : lecteur de films, fond de carte IGN.
// Films : un lecteur commun, partageable, téléchargeable et intégrable ailleurs.
const CINEMA={
 beauport:{nom:'Beauport',date:'Années 1950',actuel:0,scenes:[['beauport-1','La coupe','Les hommes coupent au coutelas, au ras du sol, puis étêtent et tronçonnent la canne. Les femmes l’attachent en paquets.'],['beauport-2','Le chargement','Avant les chargeuses mécaniques du début des années 1960, les paquets montent à la main dans les wagons.'],['beauport-3','L’arrivée à l’usine','Une locomotive Brookville tire la canne vers la pesée.']]},
 zevallos:{nom:'Habitation Zévallos',date:'Vers 1875',scenes:[['zevallos-1','La coupe','Travailleurs indiens et créoles coupent la canne au coutelas. À l’horizon, l’usine et sa cheminée.'],['zevallos-2','La pesée','Deux hommes poussent un wagon vers la bascule, un employé note le poids.'],['zevallos-3','La maison','Autour de la galerie, on porte l’eau, on bêche, on balaie, on secoue le linge.']]},
 'fort-delgres':{nom:'Fort Saint-Charles',date:'Mai 1802',scenes:[['fort-1','La batterie','Le 10 mai, les navires de Richepance sont en vue. Les servants chargent au refouloir et recalent l’affût.'],['fort-2','La cour','Entre deux alertes, on prépare les cartouches, on cuisine, on soigne, on porte les munitions.'],['fort-3','La poterne','Le 22 mai, à la nuit, Louis Delgrès et ses compagnons quittent le fort vers le Matouba.']]}}
for(const [k,f] of Object.entries(CINEMA))f.scenes.unshift([k+'-film','Le film, 33 s','Les trois scènes réunies, avec leurs légendes. Reconstitution 3D : ce qui est documenté et ce qui est supposé est détaillé sur la page du projet.'])
function cinema(slug,n=0,depuis3d=false){
 const f=CINEMA[slug];if(!f)return
 const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,lien=location.origin+'/?film='+slug
 let d=document.querySelector('#cinema');if(!d){d=document.createElement('dialog');d.id='cinema';d.setAttribute('aria-label','Films');document.body.append(d)}
 d.innerHTML=`<div class="tete"><h2>${f.nom}<span>${f.date}</span></h2><button class="ferme" aria-label="Fermer le film">${ic('M6 6l12 12M6 18 18 6')}</button></div>
 <video controls playsinline muted></video><p class="leg" aria-live="polite"></p>
 <div class="liste" role="group" aria-label="Choisir un film">${f.scenes.map(([id,t],i)=>`<button data-n="${i}"><img src="/films/${id}.jpg" alt=""><b>${t}</b></button>`).join('')}</div>
 <div class="actes"><button class="act" data-a="partage">${ic('M8 11.5 16 7M8 12.5l8 4.5M6 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z')}Partager</button><a class="act" data-a="fichier" download>${ic('M12 4v11m-5-5 5 5 5-5M5 20h14')}Télécharger</a><button class="act" data-a="code">${ic('m8 7-5 5 5 5m8-10 5 5-5 5')}Intégrer</button>${depuis3d?`<button class="act or" data-a="retour">Reprendre la visite 3D</button>`:`<a class="act or" href="/carte#${slug}/passe/3d">Visiter en 3D</a>`}<p class="dit" role="status"></p></div>`
 const v=d.querySelector('video'),dit=d.querySelector('.dit'),$=q=>d.querySelector(q)
 const choisir=i=>{const [id,t,x]=f.scenes[i];d.querySelectorAll('.liste button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));$('.leg').textContent=x;v.loop=i>0;v.poster=`/films/${id}.jpg`;v.src=`/films/${id}.mp4`;v.setAttribute('aria-label',f.nom+', '+t);$('[data-a=fichier]').href=v.src;$('[data-a=fichier]').setAttribute('download','timeless-guadeloupe-'+id+'.mp4');v.play().catch(()=>{})}
 d.querySelectorAll('.liste button').forEach(b=>b.onclick=()=>choisir(+b.dataset.n))
 const copie=async(t,ok)=>{try{await navigator.clipboard.writeText(t);dit.textContent=ok}catch{dit.textContent='À copier :';const z=document.createElement('textarea');z.readOnly=true;z.value=t;dit.append(z);z.select()}}
 $('[data-a=partage]').onclick=async()=>{if(navigator.share&&matchMedia('(pointer: coarse)').matches){try{await navigator.share({title:f.nom+', '+f.date.toLowerCase()+' · Timeless Guadeloupe',url:lien})}catch{}}else copie(lien,'Lien du film copié.')}
 $('[data-a=code]').onclick=async()=>{const c=`<iframe src="${lien}" title="${f.nom}, ${f.date.toLowerCase()} · Timeless Guadeloupe" style="width:100%;aspect-ratio:16/9;border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>`;await copie(c,'Code copié. Collez-le dans la page qui doit afficher le film.');if(!dit.querySelector('textarea')){const z=document.createElement('textarea');z.readOnly=true;z.value=c;dit.append(z)}}
 const fermer=()=>d.close();$('.ferme').onclick=fermer;if($('[data-a=retour]'))$('[data-a=retour]').onclick=fermer
 d.onclick=e=>{if(e.target===d)fermer()};d.onclose=()=>{v.pause();v.removeAttribute('src');v.load()}
 choisir(n);if(!d.open)d.showModal()
}
addEventListener('click',e=>{const b=e.target.closest?.('[data-cinema]');if(b){e.preventDefault();const [s,n]=b.dataset.cinema.split('/');cinema(s,+n||0,b.dataset.depuis==='3d')}})
document.head.append(Object.assign(document.createElement('style'),{textContent:"/* Lecteur de films, commun à la page et à la carte */\n#cinema{position:fixed;inset:0;margin:auto;width:min(1080px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 24px);overflow:auto;padding:0;border:1px solid #ffffff2e;border-radius:18px;background:#071e27;color:#fffaf0;box-shadow:0 30px 90px #000a;font-family:DM,Arial,sans-serif}\n#cinema::backdrop{background:#04131ad9}\n#cinema .tete{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 14px 14px 22px}\n#cinema .tete h2{font:600 clamp(1.45rem,2.6vw,2rem)/1.05 Garamond,Georgia,serif;letter-spacing:-.02em;margin:0}\n#cinema .tete span{color:#ecca90;font-size:15px;font-weight:500;margin-left:10px;font-family:DM,Arial,sans-serif;letter-spacing:0}\n#cinema button,#cinema a.act{font:600 15px/1.2 DM,Arial,sans-serif;color:inherit;cursor:pointer}\n#cinema .ferme{width:44px;height:44px;flex:none;border-radius:50%;background:#ffffff14;border:0;display:grid;place-items:center}\n#cinema svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#cinema video{display:block;width:100%;aspect-ratio:16/9;max-height:54dvh;background:#04151d;object-fit:contain}\n#cinema .leg{margin:0;padding:14px 22px 0;color:#d3dfdb;line-height:1.5;font-size:16px;min-height:3.2em}\n#cinema .liste{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:14px 22px 4px}\n#cinema .liste button{display:block;height:auto;background:none;border:0;padding:0;text-align:left;border-radius:10px;overflow:hidden}\n#cinema .liste img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;border:2px solid transparent;opacity:.72;transition:opacity .2s}\n#cinema .liste button:hover img,#cinema .liste [aria-pressed=true] img{opacity:1}\n#cinema .liste [aria-pressed=true] img{border-color:#ecca90}\n#cinema .liste b{display:block;font-weight:500;font-size:14.5px;padding:7px 2px 0}\n#cinema .actes{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:14px 22px 20px}\n#cinema .act{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 15px;border-radius:10px;background:#ffffff12;border:1px solid #ffffff24;text-decoration:none}\n#cinema .act:hover{background:#ffffff22}#cinema .act.or{background:#ecca90;color:#0a232e;border-color:#ecca90;margin-left:auto}\n#cinema .dit{flex-basis:100%;margin:0;color:#ecca90;font-size:14.5px;line-height:1.45}#cinema .dit:empty{display:none}\n#cinema .dit textarea{display:block;width:100%;height:76px;margin-top:8px;padding:10px;border-radius:8px;border:1px solid #ffffff30;background:#04151d;color:#dfe9e6;font:13px/1.45 ui-monospace,Menlo,monospace;resize:none}\n#cinema :focus-visible{outline:3px solid #ecca90;outline-offset:2px}\n@media(max-width:640px){#cinema{border-radius:14px}#cinema .tete{padding:10px 10px 10px 16px}#cinema .tete span{display:block;margin:4px 0 0}#cinema .leg{padding:12px 16px 0;font-size:15px}\n #cinema .liste{display:flex;overflow-x:auto;padding:12px 16px 2px;scroll-snap-type:x mandatory}#cinema .liste button{flex:0 0 132px;scroll-snap-align:start}#cinema .actes{padding:12px 16px 16px}#cinema .act{flex:1 1 auto;justify-content:center;padding:0 11px}#cinema .act.or{flex-basis:100%;order:-1;margin:0}}\n"}))
/* Fond de carte IGN : satellite d'aujourd'hui et photographies aériennes de 1950-1965, avec séparation glissante. */
function fondIGN(el,o){
 const calme=matchMedia('(prefers-reduced-motion: reduce)').matches,tactile=matchMedia('(pointer: coarse)').matches,fin2=devicePixelRatio>1?1:0
 const tuile=(couche,f,q)=>L.tileLayer('https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER='+couche+'&STYLE=normal&TILEMATRIXSET=PM&FORMAT=image/'+f+'&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}',{minZoom:8,maxZoom:18.25,maxNativeZoom:18-fin2,...(fin2?{tileSize:128,zoomOffset:1}:{}),...q})
 const carte=L.map(el,{zoomControl:false,attributionControl:false,scrollWheelZoom:o.molette!==false,dragging:!(tactile&&o.page),zoomSnap:.25,zoomDelta:.75,wheelPxPerZoomLevel:110,maxBounds:[[15.3,-62.6],[17,-60.2]],maxBoundsViscosity:.8,minZoom:innerWidth>700?9:8,maxZoom:18.25}).setView([16.18,-61.4],9)
 carte.createPane('passe').style.zIndex=250
 // Au large, l'IGN renvoie des tuiles blanches dès le zoom 12 : elles sont retirées et laissent voir la mer du zoom 11.
 tuile('ORTHOIMAGERY.ORTHOPHOTOS','jpeg',{maxNativeZoom:11-fin2}).addTo(carte)
 const toile=document.createElement('canvas').getContext('2d',{willReadFrequently:true});toile.canvas.width=toile.canvas.height=16
 const lire=(t,n)=>{toile.canvas.width=toile.canvas.height=n;toile.drawImage(t,0,0,n,n);return toile.getImageData(0,0,n,n)}
 const vides=(couche,vide,large)=>couche.on('tileload',e=>{try{
  const d=lire(e.tile,16).data;let n=0;for(let i=0;i<1024;i+=4)if(d[i+3]>200&&vide(d[i],d[i+1],d[i+2]))n++
  if(n>250)e.tile.style.visibility='hidden'
  else if(n>14){const m=lire(e.tile,256),q=m.data;for(let i=0;i<q.length;i+=4)if(large(q[i],q[i+1],q[i+2]))q[i+3]=0;toile.putImageData(m,0,0);e.tile.src=toile.canvas.toDataURL()}
 }catch{}})
 vides(tuile('ORTHOIMAGERY.ORTHOPHOTOS','jpeg',{minZoom:11.25,crossOrigin:true}),(r,v,b)=>Math.min(r,v,b)>248,(r,v,b)=>Math.min(r,v,b)>228).addTo(carte)
 const passe=tuile('ORTHOIMAGERY.ORTHOPHOTOS.1950-1965','png',{pane:'passe',minZoom:13,minNativeZoom:14-fin2,crossOrigin:true});vides(passe,(r,v,b)=>r+v+b<9,(r,v,b)=>r+v+b<24)
 const volet=carte.getPane('passe'),lisiere=document.createElement('div')
 lisiere.className='lisiere';lisiere.hidden=true
 lisiere.innerHTML='<em>Aujourd’hui</em><em>Années 1950</em><button role="slider" aria-label="Séparation entre la vue satellite et la photo aérienne des années 1950" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5"/></svg></button>'
 el.append(lisiere);L.DomEvent.disableClickPropagation(lisiere);L.DomEvent.disableScrollPropagation(lisiere)
 const poignee=lisiere.querySelector('button');let coupe=100,ouvert=false,anim,agrandi=null
 function rogner(){
  const t=carte.getSize(),a=carte.containerPointToLayerPoint([0,0]),b=carte.containerPointToLayerPoint(t),x=a.x+t.x*coupe/100
  volet.style.clip=`rect(${a.y}px,${b.x}px,${b.y}px,${x}px)`;lisiere.style.setProperty('--x',coupe+'%');poignee.setAttribute('aria-valuenow',Math.round(coupe))
 }
 carte.on('move zoom resize viewreset zoomend',rogner)
 // La photo de 1950 n'existe qu'en vue rapprochée : plus haut, ni séparation ni étiquettes.
 const montrer=()=>{const oui=ouvert&&carte.getZoom()>=13;lisiere.hidden=!oui;el.classList.toggle('compare',oui)}
 carte.on('zoom zoomend',montrer)
 function couper(v){coupe=Math.max(2,Math.min(98,v));rogner()}
 function glisser(de,vers,ms=1300){
  cancelAnimationFrame(anim);if(calme)return couper(vers)
  const t0=performance.now();(function pas(t){const u=Math.min(1,(t-t0)/ms),e=u*u*(3-2*u);couper(de+(vers-de)*e);if(u<1)anim=requestAnimationFrame(pas)})(t0)
 }
 function comparer(oui){
  if(oui===ouvert)return;ouvert=oui;montrer()
  if(oui){passe.addTo(carte);const s=o.lieux[actif]
   // tirage nettoyé et agrandi autour du lieu, par-dessus les tuiles d'origine
   if(s?.cadre)agrandi=L.imageOverlay('/films/'+s.slug+'-1950.webp',s.cadre,{pane:'passe'}).addTo(carte)
   glisser(98,o.milieu?o.milieu():50)}else{cancelAnimationFrame(anim);passe.remove();agrandi?.remove();agrandi=null}
 }
 poignee.onpointerdown=e=>{e.preventDefault();e.stopPropagation();cancelAnimationFrame(anim);poignee.setPointerCapture(e.pointerId)}
 poignee.onpointermove=e=>{if(poignee.hasPointerCapture(e.pointerId)){const r=el.getBoundingClientRect();couper((e.clientX-r.left)/r.width*100)}}
 poignee.onkeydown=e=>{const v={ArrowLeft:coupe-3,ArrowRight:coupe+3,Home:2,End:98}[e.key];if(v!==undefined){e.preventDefault();e.stopPropagation();couper(v)}}
 // Repères
 const reperes=o.lieux.map((s,i)=>{
  const m=L.marker(s.point,{icon:L.divIcon({className:'repere '+(s.cote||'r'),iconSize:[0,0],html:`<a href="#${s.slug}/passe" aria-label="${s.nom}"><i></i><span>${s.signe}${s.court}</span></a>`}),keyboard:false,riseOnHover:true}).addTo(carte)
  m.getElement().querySelector('a').addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();o.choix(i)});return m})
 const marge=()=>{const m=o.marge?o.marge():{};return{paddingTopLeft:m.hg||[24,24],paddingBottomRight:m.bd||[24,24]}}
 let actif=-1
 const api={carte,comparer,
  archipel(vite){actif=-1;comparer(false);reperes.forEach(m=>m.getElement().classList.remove('actif'));if(tactile&&o.page)carte.dragging.disable()
   carte[vite||calme?'fitBounds':'flyToBounds']([[15.83,-61.82],[16.52,-61.0]],{...marge(),duration:1.6,...(vite||calme?{animate:false}:{})})},
  aller(i,vite){
   if(i===actif)return;actif=i;const s=o.lieux[i];reperes.forEach((m,n)=>m.getElement().classList.toggle('actif',n===i))
   carte.dragging.enable();comparer(false)
   const z=s.zoom||17,m=marge(),d=L.point((m.paddingTopLeft[0]-m.paddingBottomRight[0])/2,(m.paddingTopLeft[1]-m.paddingBottomRight[1])/2),c=carte.unproject(carte.project(s.point,z).subtract(d),z)
   const fin=()=>{if(actif===i)comparer(true)}
   if(vite||calme){carte.setView(c,z,{animate:false});fin()}else{carte.once('moveend',fin);carte.flyTo(c,z,{duration:2.4,easeLinearity:.2})}
  }}
 api.archipel(true);new ResizeObserver(()=>{carte.invalidateSize({pan:false});if(actif<0)api.archipel(true);else rogner()}).observe(el)
 return api
}
