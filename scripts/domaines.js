// Petit-Canal vers 1845, Murat en 1839, Roussel-Trianon vers 1865, Pointe-à-Pitre et Basse-Terre vers 1910, Grosse-Montagne dans les années 1950 : relief LiDAR HD de l'IGN, bâtiments, champs et population (Blender).
import * as T from './three.mjs'
import {charger,lire,image,matieresSol,panneaux,brume,gazon} from './fort.js'
import {foule} from './foule.js'
import {fumees} from './fumee.js'
import {splat} from './splat.js'
import {LIEUX} from './domaines-lieux.js'
import PAP from './domaines-pap.js'
import BT from './domaines-bt.js'
import GM from './domaines-gm.js'
Object.assign(LIEUX,{a:PAP,c:BT,g:GM})
for(const {gens:G} of [PAP,BT,GM])for(const v of G.V)v[1]=G.C[v[1]]          // trajets partagés
const PI=Math.PI,PAS=1.6,N=301,H={},alea=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
const FICHIER={p:'pc',m:'mu',t:'rt',a:'pap',c:'bt',g:'gm'},NEUTRE={p:0,m:.9,t:0,a:0,c:0,g:0},ville=k=>'acg'.includes(k)
// Altitudes lues dans la maille régulière du relief : x croissant, z décroissant dans Blender
function relever(cle,o){
 const [cx,cz]=LIEUX[cle].c,X0=cx-240,Z0=cz-240,h=new Float32Array(N*N).fill(-1e3),p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){const a=Math.round((p.getX(i)-X0)/PAS),b=Math.round((p.getZ(i)-Z0)/PAS);if(a>=0&&b>=0&&a<N&&b<N)h[b*N+a]=p.getY(i)}
 return {H:h,X0,Z0,PAS,NX:N,NZ:N}
}
let courant={}
export function solD(k,x,z,passe){
 const e=passe??courant[k]??1,c=H[k+e]??H[k+(1-e)];if(!c)return NEUTRE[k]
 const u=(x-c.X0)/PAS,w=(z-c.Z0)/PAS,i=Math.max(0,Math.min(N-2,Math.floor(u))),j=Math.max(0,Math.min(N-2,Math.floor(w))),a=u-i,b=w-j,h=c.H,q=j*N+i
 return (h[q]*(1-a)+h[q+1]*a)*(1-b)+(h[q+N]*(1-a)+h[q+N+1]*a)*b
}
// Planchers, pavages et pontons plus hauts que le relief : [x, z, cos, sin, longueur, largeur, altitude]
export function dessus(k,x,z,passe){
 const e=passe??courant[k]??1;let h=solD(k,x,z,e)
 for(const [a,b,c,s,L,W,y] of LIEUX[k].x?.[+e]?.sols||[]){const u=(x-a)*c+(z-b)*s,v=(x-a)*s-(z-b)*c;if(u>0&&v>0&&u<L&&v<W)h=Math.max(h,y)}
 return h
}
// Marche libre sur le domaine, sans traverser les murs ; les portes sont ouvertes.
export function libreD(k,x,z){
 const L=LIEUX[k],[cx,cz]=L.c;if(ville(k))return libreV(L.x[+(courant[k]??1)],k,x,z)
 if(Math.abs(x-cx)>150||Math.abs(z-cz)>150)return false
 for(const [a,b,r] of L.ronds)if(Math.hypot(x-a,z-b)<r)return false
 for(const [a,b,c,d] of L.murs){const l=(c-a)**2+(d-b)**2,t=l?Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l)):0;if(Math.hypot(x-a-t*(c-a),z-b-t*(d-b))<.62)return false}
 return Math.hypot(solD(k,x+.7,z)-solD(k,x-.7,z),solD(k,x,z+.7)-solD(k,x,z-.7))<1.3
}
// Villes et usine : maisons, grilles, arbres et plan d'eau
function libreV(X,k,x,z){
 if(Math.abs(x)>205||Math.abs(z)>215)return false
 const h=dessus(k,x,z),s=solD(k,x,z);if(X.mer!==null&&h<X.mer+.25)return false
 for(const [a,b,r] of X.ronds)if(Math.hypot(x-a,z-b)<r)return false
 const pres=(a,b,c,d)=>{const l=(c-a)**2+(d-b)**2,t=l?Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/l)):0;return Math.hypot(x-a-t*(c-a),z-b-t*(d-b))<.5}
 for(const [a,b,c,d] of X.murs)if(pres(a,b,c,d))return false
 for(const q of X.blocs){if(Math.abs(q[0]-x)>90||Math.abs(q[1]-z)>90)continue;let r=false;for(let i=0,j=q.length-2;i<q.length;j=i,i+=2){const a=q[i],b=q[i+1],c=q[j],d=q[j+1];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)r=!r;if(pres(a,b,c,d))return false}if(r)return false}
 return h>s+.02||Math.hypot(solD(k,x+.7,z)-solD(k,x-.7,z),solD(k,x,z+.7)-solD(k,x,z-.7))<1.3
}
// Sols redessinés d'après l'image aérienne : on garde leurs couleurs, avec un grain fin de près
function grainFin(m,herbe,dalle){          // sol des places vu de près : joints ravivés, grain de matière neutre (luminance seule, aucune teinte ajoutée)
 // dalle : carreau de 8 m de la place du marché (sites/photo_sol.py), posé exactement comme dans sites/sol_hd.py (dallage) : il affine les vraies dalles de près, sans ajouter de motif
 const terre=image('/modeles/terre.jpg'),PRES=dalle?`vec2 g_=vec2(vMapUv.x*120.-97.9,38.1-98.*vMapUv.y);float u_=g_.x*.97630-g_.y*.21644,v_=g_.x*.21644+g_.y*.97630;vec2 s1=vec2(u_,v_-2.27)/8.,s2=vec2(v_,-2.27-u_)/8.;
   vec3 f1=texture2D(dalle,s1).rgb/max(textureLod(dalle,s1,1.9).rgb,.02),f2=texture2D(dalle,s2).rgb/max(textureLod(dalle,s2,1.9).rgb,.02);float al=step(-2.15,v_)*step(v_,2.27)*step(-78.,u_),pv=smoothstep(.20,.30,lumi(diffuseColor.rgb))*(1.-smoothstep(1.02,1.15,diffuseColor.g/max(diffuseColor.r,.004)));
   diffuseColor.rgb*=mix(vec3(1.),clamp(mix(f2,f1,al),.5,1.8),pv*(1.-smoothstep(9.,24.,d)));pierre=mix(pierre,1.,pv*.85);joint=mix(joint,1.,pv*.8);`:''
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{terre:{value:terre},brin:{value:herbe},dalle:{value:dalle||terre}})
  s.vertexShader='varying vec3 vMonde;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvMonde=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader='varying vec3 vMonde;uniform sampler2D terre,brin,dalle;\nfloat lumi(vec3 c){return dot(c,vec3(.3,.55,.15));}\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   {float d=distance(cameraPosition,vMonde),p=1.-smoothstep(14.,70.,d),q=1.-smoothstep(4.,16.,d);vec2 w=vMonde.xz,r=mat2(.8,.6,-.6,.8)*w;
   float v=smoothstep(1.04,1.2,diffuseColor.g/max(diffuseColor.r,.004));
   float l=lumi(texture2D(map,vMapUv).rgb),f=lumi(texture2D(map,vMapUv,2.2).rgb);float joint=clamp(l/max(f,.01),.6,1.5);
   float a=lumi(texture2D(terre,w*.47).rgb)/max(lumi(textureLod(terre,w*.47,6.).rgb),.01),b=lumi(texture2D(terre,r*1.9).rgb)/max(lumi(textureLod(terre,r*1.9,6.).rgb),.01);
   float h=lumi(texture2D(brin,w*.45).rgb)/max(lumi(textureLod(brin,w*.45,6.).rgb),.01),g=lumi(texture2D(brin,r*1.3).rgb)/max(lumi(textureLod(brin,r*1.3,6.).rgb),.01);
   float pierre=mix(1.,clamp(a,.6,1.5),p*.26)*mix(1.,clamp(b,.55,1.6),q*.30),vert=mix(1.,clamp(h,.5,1.7),p*.62)*mix(1.,clamp(g,.5,1.7),q*.45);
   ${PRES}
   diffuseColor.rgb*=mix(1.,joint,p*.55)*mix(pierre,vert,v);}`)}
 m.customProgramCacheKey=()=>dalle?'pave-dalles':'pave2'
}
// Lumière douce dans les feuillages : normales tournées vers l'extérieur de la couronne
function houppier(o){o.traverse(m=>{if(!m.isMesh||!/^Feuille/.test(m.material.name))return;const p=m.geometry.attributes.position,n=new Float32Array(p.count*3);m.geometry.computeBoundingSphere();const c=m.geometry.boundingSphere.center;for(let i=0;i<p.count;i++){const x=p.getX(i)-c.x,y=p.getY(i)-c.y+1.2,z=p.getZ(i)-c.z,l=Math.hypot(x,y,z)||1;n.set([x/l,y/l,z/l],i*3)}m.geometry.setAttribute('normal',new T.BufferAttribute(n,3));m.material.side=2;m.material.roughness=.95})}
export function domaine(scene,modele,passe,cle){
 const L=LIEUX[cle],s=FICHIER[cle],e=+passe,leger=innerWidth<760,sol=(x,z)=>solD(cle,x,z,e)
 const monde=scene.getObjectByName('Terrain_REV')?.parent,racine=new T.Object3D,gens=new T.Object3D;racine.name='Domaine_reel';gens.name='Figures_'+s;(monde||scene).add(racine);racine.add(gens)
 if(monde)for(const o of monde.children)if(o!==racine&&o.renderOrder!==-3000)o.visible=false
 for(const o of modele.children)if(cle==='t'||/coupe/.test(o.name)&&/Sol|Assise/.test(o.name)||/(^|_)(Terre|Assise)/.test(o.name))o.visible=false
 let troupe=null,vif=null,brume_=null,bras=null,dernier=-9;const fini=o=>{o.traverse(q=>{if(q.isMesh){q.castShadow=q.receiveShadow=true;q.material.side=2;if(q.material.map)q.material.map.anisotropy=8}});return o}
 const place=(o,l,ombre=true,dans=racine)=>{if(l.length){o.updateMatrixWorld(true);o.traverse(m=>{if(!m.isMesh)return;const i=new T.InstancedMesh(m.geometry,m.material,l.length),r=new T.Object3D;l.forEach(([x,y,z,a,k],n)=>{r.position.set(x,y,z);r.rotation.set(0,a,0);r.scale.setScalar(k??1);r.updateMatrix();i.setMatrixAt(n,r.matrix)});i.castShadow=ombre;i.receiveShadow=true;i.frustumCulled=false;dans.add(i)})}}
 ;(async()=>{
  const g=(await lire(await charger('/modeles/'+s+'-'+(passe?'passe':'actuel')+(ville(cle)?'.glz':'.glb')))).scene,herbe=image('/modeles/herbe.jpg');let nappe,cases=[],grands=[],pavages=[]
  g.updateMatrixWorld(true)
  for(const o of [...g.children]){if(/^Relief_/.test(o.name)&&!/lointain/.test(o.name)){nappe=o;H[cle+e]=relever(cle,o)}if(/^Place_/.test(o.name))pavages.push(o);if(/^Case_/.test(o.name)){cases.push(o);g.remove(o)}if(/^Arbre_ville/.test(o.name)){grands.push(o);g.remove(o)}}
  for(const o of pavages)relever(cle,o).H.forEach((y,i)=>{if(y>-900)H[cle+e].H[i]=y})          // places découpées dans la même maille
  g.traverse(o=>{if(!o.isMesh)return;const so=/^(Relief|Place)_/.test(o.name);if(/^Pave_/.test(o.material.name))grainFin(o.material,herbe,/marche/.test(o.material.name)&&image('/modeles/dalles_marche.webp'));if(leger&&/^Photo_/.test(o.material.name)&&o.material.map?.image?.width>2048){const q=o.material.map.image,c=document.createElement('canvas');c.width=2048;c.height=Math.round(q.height*2048/q.width);c.getContext('2d').drawImage(q,0,0,c.width,c.height);o.material.map.image=c;q.close?.();o.material.map.needsUpdate=true}o.receiveShadow=true;o.castShadow=!so;if(o.material.map)o.material.map.anisotropy=8;if(!so)o.material.side=2;if(/^Eau_mare/.test(o.material.name)){o.material.roughness=.12;o.material.metalness=.25;o.castShadow=false}if(/^Tuiles/.test(o.material.name))o.material.color.set(0xd6cabd);if(/^(Calcaire|Pierre_taille|Badigeon|Dalles)/.test(o.material.name))o.material.color.set(0xe2eaf5);matieresSol(o.material,herbe,passe||cle==='p'?1.5:3)})
  racine.add(g);gazon(racine,pavages.find(o=>/victoire/.test(o.name))||nappe,H[cle+e],leger);panneaux(L.arbres[passe?0:1].filter((_,i)=>!leger||i%2),place)
  grands.sort((a,b)=>a.name<b.name?-1:1).forEach((o,n)=>{houppier(o);place(o,L.x[e].grands.filter(q=>q[5]===n))})
  if(!passe){          // gens d'aujourd'hui, voitures, eau et vent : module et modèles chargés ici seulement
   const a=import('./actuel.js').then(m=>m.actuel(cle,racine,gens,{leger,gabarits:grands.filter(o=>{let v=false;o.traverse(q=>{if(/^Carrosserie/.test(q.material?.name))v=true});return v})})).then(q=>{vif=q}).catch(q=>console.warn('Actuel',q))
   if(cle==='a')await splat('/modeles/karukera.glz',racine,leger);await a;return}
  for(const o of cases){fini(o);place(o,L.cases)}
  if(cle==='t'){          // coiffe et ailes au repos, d'après la carte V7 : la tour sert encore de repère, la vapeur l'a remplacée
   const m=(await lire(await charger('/assets/m1.glb'))).scene,q=new T.Object3D;for(const o of [...m.children].concat([...(m.getObjectByName('Rotor_Murat')?.children||[])]))if(/Charpente|Bardeaux|Arbre|Vergues/.test(o.name))q.attach(o)
   q.position.set(13.3,.98,-1.7);racine.add(fini(q))}
  // canne sur pied
  const r=alea(1839),libre=(x,z)=>L.gens.P.some(p=>Math.hypot(p[1]-x,p[3]-z)<5.5)||L.gens.V.some(v=>v[1].some(p=>Math.hypot(p[0]-x,p[2]-z)<4)),rang=[],bout=[]
  for(const [x0,z0,x1,z1] of L.champs){for(let z=z0+1;z<z1;z+=leger?5.2:3.4)for(let x=x0+3;x<x1;x+=6)if(!libre(x,z))rang.push([x+(r()-.5),sol(x,z)-.05,z,(r()-.5)*.06+(r()<.5?PI:0),.94+r()*.12]);for(const x of [x0,x1])for(let z=z0+3;z<z1;z+=6)if(!libre(x,z))bout.push([x,sol(x,z)-.05,z,PI/2,1])}
  {const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array([-3,0,0,3,0,0,3,3.28,0,-3,3.28,0]),3));b.setAttribute('normal',new T.BufferAttribute(new Float32Array([0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6]),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));b.setIndex([0,1,2,0,2,3])
   const m=new T.MeshStandardMaterial({map:image('/modeles/canne.webp'),alphaTest:.4,side:2,roughness:1,color:0xf4f2dc});brume(m,'canne-brume',true);place(new T.Mesh(b,m),rang.concat(bout),false)}
  {const p=[],u=[],q=[],c=[],G=6;for(const [x0,z0,x1,z1] of L.champs)for(let x=x0;x<x1;x+=G)for(let z=z0;z<z1;z+=G){const X1=Math.min(x1,x+G),Z1=Math.min(z1,z+G);if(libre((x+X1)/2,(z+Z1)/2))continue
    const k=p.length/3;for(const [a,b] of [[x,z],[X1,z],[X1,Z1],[x,Z1]]){p.push(a,sol(a,b)+2.5+Math.sin(a*1.7+b*2.3)*.18,b);u.push(a*.21,b*.21);const t=.82+.3*Math.abs(Math.sin(a*.7+b*1.1));c.push(t,t,t*.9)}q.push(k,k+2,k+1,k,k+3,k+2)}
   if(q.length){const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array(u),2));b.setAttribute('color',new T.BufferAttribute(new Float32Array(c),3));b.setIndex(q);b.computeVertexNormals()
   const m=new T.MeshStandardMaterial({map:herbe,vertexColors:true,color:0x9db15c,roughness:1,side:2});brume(m,'nappe-brume');const o=new T.Mesh(b,m);o.receiveShadow=true;racine.add(o)}}
  if(L.z.bras){bras=new T.Object3D;const [x,z,y]=L.z.bras,m=new T.MeshStandardMaterial({color:0x5a4634,roughness:.9});bras.position.set(x,y,-z);for(let k=0;k<4;k++){const c=new T.Mesh(new T.BoxGeometry(.16,6.1,.16),m),a=k*PI/2;c.position.set(2.95*Math.cos(a),-.72,-2.95*Math.sin(a));c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(5.9*Math.cos(a),-1.45,-5.9*Math.sin(a)).normalize());c.castShadow=true;bras.add(c)}racine.add(bras)}
  // population : mêmes places et mêmes gestes que dans les films
  const F=await foule('/modeles/'+(cle==='a'||cle==='c'?'villes':'travail')+'-foule.bin',gens,{leger,pres:leger?14:30}),l=[],G=L.gens
  G.P.forEach(([n,x,y,z,a,p,c,v],i)=>{if(leger&&i%3===2)return;l.push({n:G.N[n],x,y,z,a,p,c,v,e:.95+r()*.1})})
  for(const [n,P,s0,vit,cote,p,c] of G.V){const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]));const D=S[S.length-1]
   l.push({n:G.N[n],x:0,y:0,z:0,a:0,p,c,v:1,e:.95+r()*.1,bouge(g,t){const d=((s0+t*vit)%D+D)%D;let i=1;while(i<S.length-1&&S[i]<d)i++;const k=(d-S[i-1])/(S[i]-S[i-1]||1),A=P[i-1],B=P[i],E=P[Math.min(P.length-1,i+1)],Z=P[Math.max(0,i-2)],ux=E[0]-Z[0],uz=E[2]-Z[2],m=Math.hypot(ux,uz)||1;g.x=A[0]+(B[0]-A[0])*k+uz/m*cote;g.z=A[2]+(B[2]-A[2])*k-ux/m*cote;g.y=A[1]+(B[1]-A[1])*k;g.a=Math.atan2(ux,uz)}})}
  F.ajouter(l);troupe=F
  if(L.z.fumee)brume_=fumees(racine,leger?70:150)
 })().catch(q=>console.warn('Domaine',q)).finally(()=>{for(const t of [0,500,2000,5000])setTimeout(()=>dispatchEvent(new Event('decor-pret')),t)})
 return {figures:gens,update(t,cam){
  courant[cle]=e
  if(bras)bras.rotation.y=2*PI*t/24
  if(troupe&&cam)troupe.image(t,cam)
  if(vif&&cam)vif.image(t,cam)
  if(brume_&&cam){if(t<dernier)dernier=t-9;if(t-dernier>.30){dernier=t;const [x,z,y]=L.z.fumee;brume_.volute(t,x+(Math.random()-.5)*.4,y,-z,3.3,.32)}brume_.image(t,cam)}
 }}
}
