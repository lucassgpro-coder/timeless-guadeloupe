// Beauport, années 1950 : personnages, gestes de travail, locomotive Brookville et wagons (modélisés dans Blender).
import * as T from './three.mjs'
import {GLTFLoader} from './three.mjs'
const PI=Math.PI
let source,matP
const charger=()=>source??=fetch('/modeles/beauport-1950.glb').then(r=>{if(!r.ok)throw Error('Scène de vie indisponible');return r.arrayBuffer()}).catch(e=>{source=null;throw e})
const alea=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
const REPOS={Coupeur:0,Attacheuse:4,Attacheuse_2:8,Chargeur:12,Aiguilleur:16,Conducteur:20}
// Paquet d'une dizaine de tronçons d'un mètre, noué avec des feuilles. Géométrie légère, axe X.
export function fagot(graine,n=11,ray=.0145){
 const r=alea(graine),p=[],c=[],ix=[],pl=[],tube=(pts,ray,coul,cotes)=>{
  const k0=p.length/3
  pts.forEach((q,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),u=new T.Vector3(Math.abs(d.x)>.7?0:1,Math.abs(d.x)>.7?1:0,0).cross(d).normalize(),v=d.clone().cross(u)
   for(let j=0;j<cotes;j++){const t=j*2*PI/cotes,x=Math.cos(t)*ray,y=Math.sin(t)*ray;p.push(q[0]+u.x*x+v.x*y,q[1]+u.y*x+v.y*y,q[2]+u.z*x+v.z*y);c.push(...coul[i])}})
  for(let i=0;i<pts.length-1;i++)for(let j=0;j<cotes;j++){const a=k0+i*cotes+j,b=k0+i*cotes+(j+1)%cotes;ix.push(a,b,b+cotes,a,b+cotes,a+cotes)}
  for(const [i,sens] of [[0,-1],[pts.length-1,1]])for(let j=1;j<cotes-1;j++)ix.push(k0+i*cotes,k0+i*cotes+(sens>0?j:j+1),k0+i*cotes+(sens>0?j+1:j))
 }
 for(let i=0;i<n;i++){let q;for(let e=0;e<50;e++){const a=r()*2*PI,d=Math.sqrt(r())*.062;q=[Math.cos(a)*d,Math.sin(a)*d];if(pl.every(o=>Math.hypot(o[0]-q[0],o[1]-q[1])>.029))break}pl.push(q)
  const L=.93+r()*.14,x0=-L/2+(r()-.5)*.05,ton=r()
  const vert=[.34-.10*ton,.31-.04*ton,.045+.03*ton],pal=[.40,.32,.12],pts=[],col=[]
  for(let k=0;k<=5;k++){const u=k/5;pts.push([x0+u*L,q[0]*(.78+.22*Math.abs(2*u-1)),q[1]*(.78+.22*Math.abs(2*u-1))]);col.push(k%5===0?[.52,.44,.22]:k%2?vert:pal)}
  tube(pts,ray,col,5)}
 for(const x of [-.02,.015])tube(Array.from({length:11},(_,i)=>{const a=i*2*PI/10;return[x+.015*Math.sin(a),.066*Math.cos(a),.066*Math.sin(a)]}),.007,Array(11).fill([.13,.19,.04]),4)
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(c),3));g.setIndex(ix);g.computeVertexNormals();return g
}
export function vie(scene,modele){
 const groupe=new T.Object3D();groupe.name='Beauport_1950';scene.add(groupe)
 const lecteurs=[],leger=innerWidth<760,train=new T.Object3D();groupe.add(train);let pret=false
 ;(async()=>{
  const data=await charger(),lire=()=>new Promise((ok,non)=>new GLTFLoader().parse(data.slice(0),'',ok,non))
  const [a,b]=[await lire(),await lire()]
  for(const n of ['Train_Beauport','12_•_Matériel_ferroviaire'])modele.traverse(o=>{if(o.name===n||/Matériel_ferroviaire/.test(o.name))o.visible=false})
  function acteurs(glb,places,decal){
   const base=glb.scene,G={};base.updateMatrixWorld(true)
   for(const o of [...base.children]){
    const nom=/^(Attacheuse_2|Coupeur|Attacheuse|Chargeur|Aiguilleur|Conducteur)_/.exec(o.name)?.[1]
    if(!nom||!places[nom]){if(nom)base.remove(o);continue}
    const g=G[nom]??=new T.Object3D(),d=g.children[0]??(()=>{const q=new T.Object3D();q.position.x=-REPOS[nom];g.add(q);return q})();d.add(o)
   }
   for(const n in G){const [x,y,z,cap,parent]=places[n];G[n].position.set(x,y,z);G[n].rotation.y=cap;G[n].userData.parent=parent;base.add(G[n])}
   base.traverse(o=>{if(o.isMesh){const c=/Cuir|Ceinture/.test(o.material.name)?0x2b1f17:/Ruban/.test(o.material.name)?0x33281f:0;if(c){o.material.color.set(c);o.material.roughness=.85}o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false}})
   const noms=new Set;base.traverse(o=>noms.add(o.name));const geste=glb.animations[0];geste.tracks=geste.tracks.filter(t=>noms.has(t.name.slice(0,t.name.lastIndexOf('.'))))
   const m=new T.AnimationMixer(base);m.clipAction(geste).play();lecteurs.push([m,decal]);return [base,G]
  }
  // gabarits : retirés de la scène avant le classement des acteurs
  const gab={};for(const o of [...a.scene.children])if(/^(touffe|herbe|paillis|paquet)\d|^Loco|^Wagon/.test(o.name)){gab[o.name]=o;a.scene.remove(o)}
  for(const o of [...b.scene.children])if(/^(touffe|herbe|paillis|paquet)\d|^Loco|^Wagon/.test(o.name))b.scene.remove(o)
  const [A]=acteurs(a,{Coupeur:[-12.7,.06,29.4,-PI/2-.35],Attacheuse:[-8.6,.06,31.6,1.9],Attacheuse_2:[-7.4,.06,26.6,.5],Chargeur:[-12.2,.05,17.95,PI],Aiguilleur:[8.3,.03,8.7,.6],Conducteur:[0,0,0,PI/2]},0)
  const [B]=acteurs(b,{Coupeur:[-12.5,.06,34.8,-PI/2+.2],Attacheuse:[-8.9,.06,37.0,2.6],Chargeur:[-17.4,.05,17.95,PI]},2.7)
  groupe.add(A,B)
  const paq=[fagot(11),fagot(29)]
  for(const n of [0,1])gab['paquet'+n].traverse(o=>{if(o.isMesh)o.geometry=paq[n]})
  for(const q of [A,B])q.traverse(o=>{if(/_paquet/.test(o.name))o.traverse(m=>{if(m.isMesh){m.geometry=paq[0];m.material=matP??=Object.assign(m.material.clone(),{vertexColors:true})}})})
  const mailles=o=>{const l=[];o.traverse(x=>x.isMesh&&l.push(x));return l}
  function semer(nom,liste,parent=groupe,ombre=true){
   if(!liste.length)return
   const M=new T.Matrix4,R=new T.Object3D
   for(const m of mailles(gab[nom])){const i=new T.InstancedMesh(m.geometry,m.material,liste.length)
    liste.forEach(([x,y,z,r,e],k)=>{R.position.set(x,y,z);R.rotation.set(0,r,0);R.scale.setScalar(e);R.updateMatrix();i.setMatrixAt(k,M.copy(R.matrix))})
    i.castShadow=ombre;i.receiveShadow=true;i.frustumCulled=false;parent.add(i)}
  }
  const r=alea(4207),lot=()=>[[],[],[]]
  // carré de canne en cours de coupe
  const T3=lot(),H=lot(),L=lot(),K=lot()
  for(let i=0;i<9;i++)for(let k=0;k<(leger?20:32);k++){if(i>2&&k%2)continue
   T3[k*7+i&1?(r()*3|0):(r()*3|0)].push([-13.9-i*1.5+r()*.25,-.02,22+k*(leger?.98:.6)+r()*.15,r()*6.3,.88+r()*.25])}
  for(let k=0;k<(leger?90:190);k++)L[r()*2|0].push([-13.6+r()*10.8,.075+r()*.01,22.4+r()*18,r()*6.3,.85+r()*.5])
  for(let c=0;c<3;c++)for(let k=0;k<11;k++){const x=-6.2+c*1.9,z=23+k*1.55;for(let q=0;q<4;q++)K[r()*2|0].push([x+r()*.12,.19+.12*(q>>1),z+(q%2)*.17,.12-r()*.24,1])}
  for(let q=0;q<9;q++)K[q%2].push([-11.75+r()*.1,.12+.03*(q>>1),17.4+r()*.12,.4+r()*.2,1],[-16.95+r()*.1,.12+.03*(q>>1),17.4+r()*.12,.4+r()*.2,1])
  for(let k=0;k<(leger?120:340);k++){const v=[4.6,9.6,14.1,18.7][k%4];H[r()*2|0].push([-34+r()*62,.03,v+(r()-.5)*1.3,r()*6.3,.45+r()*.65])}
  T3.forEach((l,i)=>semer('touffe'+i,l));L.slice(0,2).forEach((l,i)=>semer('paillis'+i,l,groupe,false));K.slice(0,2).forEach((l,i)=>semer('paquet'+i,l));H.slice(0,2).forEach((l,i)=>semer('herbe'+i,l,groupe,false))
  // chargement des wagons : paquets simplifiés sur les faces visibles, coeur plein
  const modP=mailles(gab.paquet0)[0],brun=modP.material.clone();brun.vertexColors=false;brun.color.set(0x6e6233)
  function wagon(plein){
   const w=new T.Object3D(),c=gab.Wagon_canne.clone();c.position.set(0,0,0);w.add(c);c.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
   if(!plein)return w
   const h=1.62*plein,coeur=new T.Mesh(new T.BoxGeometry(4.1,h,1.5),brun);coeur.position.y=.80+h/2;coeur.castShadow=true;w.add(coeur)
   const l=[];for(let y=.88;y<.80+h;y+=.128)for(const x of [-1.55,-.52,.52,1.55])for(const s of [-.8,.8])l.push([x+(r()-.5)*.1,y,s,(r()-.5)*.08,1])
   for(const x of [-1.55,-.52,.52,1.55])for(let z=-.74;z<.8;z+=.137)l.push([x+(r()-.5)*.1,.82+h,z,(r()-.5)*.1,1])
   semer('paquet0',l.filter((_,i)=>!leger||i%2===0),w);return w
  }
  const loco=gab.Locomotive_Brookville;loco.position.set(8.1,0,0);train.add(loco);loco.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
  ;[1,.95,1].forEach((p,i)=>{const w=wagon(p);w.position.x=8.1-5.5-5.05*i;train.add(w)})
  const cond=A.children.find(o=>o.children[0]?.position.x===-20);if(cond){cond.position.set(8.1-1.45,1.16,-.30);train.userData.cond=cond}
  train.position.set(0,.30,12)
  ;[[-10.2,.5],[-15.25,1],[-20.3,1]].forEach(([x,p])=>{const w=wagon(p);w.position.set(x,.30,16.15);groupe.add(w)})
  pret=true
 })().catch(e=>console.warn(e))
 return {groupe,update(t){
  if(!pret)return
  const x=3.4*Math.sin(t*PI/9-1.35);train.position.x=x;const c=train.userData.cond;if(c)c.position.set(8.1-1.45+x,1.46,11.70)
  for(const [m,d] of lecteurs)m.setTime((t+d)%6)
 }}
}
