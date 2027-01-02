// Zévallos : relief LiDAR HD de l'IGN, usine et travail vers 1875, voisinage d'aujourd'hui (Blender). Maison et cheminée : relevés REV.
import * as T from './three.mjs'
import {charger,lire,image,matieresSol,panneaux,brume,gazon,regard} from './fort.js'
import {fagot} from './vie.js'
import {solz,releverSol,champ,versChamp,parcelles,arbresz,champSol} from './zevallos-sol.js'
// Le LiDAR HD de l'IGN mesure la cheminée à 21,9 m au-dessus du sol. Le relevé avait été mis à l'échelle sur 17 m.
export const PIED=-3.68,HAUTEUR=21.9
const PI=Math.PI,alea=s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),vers=(x,z,a,b)=>Math.atan2(a-x,b-z)
const NEUF=[[/^Auvent_tole/,0x9a4535,.5],[/^Auvent_rives|^Futs/,0xbcb5a4,.5],[/^Fonte_balustres/,0x33403c,.5],[/^Menuiserie/,0x84908b,.6]]
export function zevallos(scene,modele,passe){
 const monde=scene.getObjectByName('Terrain_REV')?.parent,racine=new T.Object3D(),gens=new T.Object3D();racine.name='Zevallos_reel';gens.name='Zevallos_1875';(monde||scene).add(racine);racine.add(gens)
 if(monde)for(const o of monde.children)if(o!==racine&&o.renderOrder!==-3000)o.visible=false
 for(const o of modele.children){if(/^A\W/.test(o.name)||/coupe$/.test(o.name)&&/Sol/.test(o.name))o.visible=false}
 if(passe)modele.traverse(o=>{if(!o.isMesh)return;for(const [q,c,r] of NEUF)if(q.test(o.name)||q.test(o.material.name)){o.material=o.material.clone();o.material.map=null;o.material.color?.set(c);o.material.roughness=r;o.material.metalness=0}})
 const lecteurs=[],marcheurs=[],leger=innerWidth<760,train=new T.Object3D();racine.add(train);let pret=false,vif=null
 ;(async()=>{
  const g=(await lire(await charger('/modeles/zevallos-'+(passe?'1875':'actuel')+'.glb'))).scene,herbe=image('/modeles/herbe.jpg'),gab={}
  let nappe;g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&o.name==='Relief_zev'){releverSol(o);nappe=o}})
  for(const o of [...g.children])if(/^(Wagon|Palmier|Cabrouet)/.test(o.name)){gab[o.name]=o;g.remove(o)}
  g.traverse(o=>{if(!o.isMesh)return;const sol=/^Relief/.test(o.name);o.receiveShadow=true;o.castShadow=!sol;if(o.material.map)o.material.map.anisotropy=8;if(!sol){o.material.side=2;if(/^Tuiles/.test(o.material.name))o.material.color.set(0xa08a82)}matieresSol(o.material,herbe,passe?1.5:3)})
  racine.add(g);if(nappe)gazon(racine,nappe,champSol(),leger)
  const place=(o,l,ombre=true,dans=racine)=>{if(l.length)o.traverse(m=>{if(!m.isMesh)return;const i=new T.InstancedMesh(m.geometry,m.material,l.length),r=new T.Object3D;l.forEach(([x,y,z,a,e],k)=>{r.position.set(x,y,z);r.rotation.set(0,a,0);r.scale.setScalar(e??1);r.updateMatrix();i.setMatrixAt(k,r.matrix)});i.castShadow=ombre;i.receiveShadow=true;i.frustumCulled=false;dans.add(i)})}
  panneaux(arbresz[passe?'passe':'actuel'].filter((_,i)=>!leger||i%2),place)
  if(!passe){vif=await import('./actuel.js').then(m=>m.actuel('z',racine,gens,{leger})).catch(e=>console.warn('Actuel',e));pret=true;return}          // vent seulement : accès du public non confirmé
  const r=alea(4207),data=await charger('/modeles/zevallos-vie.glb')
  // palmiers royaux : une allée est rapportée, sa place est supposée
  const pal=[];for(let k=0;k<10;k++)for(const x of [-5.2,5.2]){const z=-24-k*8.2;pal.push([x,solz(x,z)-.1,z,r()*6.3,1+r()*.25])}
  for(const [x,z,e] of [[-17,9,1.1],[17.5,5,1.2],[15,-8,1]])pal.push([x,solz(x,z)-.1,z,r()*6.3,e]);gab.Palmier.position.set(0,0,0);place(gab.Palmier,pal)
  // canne sur pied : rangs en panneaux, touffes au premier plan
  const libre=(x,z)=>{const [a,b]=versChamp(x,z);return x>62&&x<170&&z>-150&&z<-20&&a<3.1},rang=[],bout=[]
  for(const [x0,z0,x1,z1] of parcelles){for(let z=z0+1;z<z1;z+=leger?4.8:3.2)for(let x=x0+3;x<x1;x+=6)if(!libre(x,z)&&!libre(x-3,z)&&!libre(x+3,z)&&Math.hypot(x-118,z+52)>(leger?14:19))rang.push([x+(r()-.5),solz(x,z)-.05,z,(r()-.5)*.06+(r()<.5?PI:0),.94+r()*.12]);for(const x of [x0,x1])for(let z=z0+3;z<z1;z+=6)if(!libre(x,z))bout.push([x,solz(x,z)-.05,z,PI/2,1])}
  {const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array([-3,0,0,3,0,0,3,3.28,0,-3,3.28,0]),3));b.setAttribute('normal',new T.BufferAttribute(new Float32Array([0,.8,.6,0,.8,.6,0,.8,.6,0,.8,.6]),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));b.setIndex([0,1,2,0,2,3])
   const m=new T.MeshStandardMaterial({map:image('/modeles/canne.webp'),alphaTest:.4,side:2,roughness:1,color:0xf4f2dc});brume(m,'canne-brume',true);place(new T.Mesh(b,m),rang.concat(bout),false)}
  // le dessus des champs, vu de haut
  {const p=[],u=[],q=[],c=[],G=6
   for(const [x0,z0,x1,z1] of parcelles)for(let x=x0;x<x1;x+=G)for(let z=z0;z<z1;z+=G){
    const X1=Math.min(x1,x+G),Z1=Math.min(z1,z+G),mx=(x+X1)/2,mz=(z+Z1)/2;if(libre(x,z)||libre(X1,z)||libre(x,Z1)||libre(X1,Z1)||Math.hypot(mx-118,mz+52)<26)continue
    const k=p.length/3;for(const [a,b] of [[x,z],[X1,z],[X1,Z1],[x,Z1]]){const h=Math.sin(a*1.7+b*2.3)*.18;p.push(a,solz(a,b)+2.5+h,b);u.push(a*.21,b*.21);const t=.82+.3*Math.abs(Math.sin(a*.7+b*1.1));c.push(t,t,t*.9)}q.push(k,k+2,k+1,k,k+3,k+2)}
   const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array(u),2));b.setAttribute('color',new T.BufferAttribute(new Float32Array(c),3));b.setIndex(q);b.computeVertexNormals()
   const m=new T.MeshStandardMaterial({map:herbe,vertexColors:true,color:0x9db15c,roughness:1,side:2});brume(m,'nappe-brume');const o=new T.Mesh(b,m);o.receiveShadow=true;racine.add(o)}
  // personnages : trois lectures décalées des mêmes gestes
  const X={Coupeur:0,Amarreuse:4,Amarrindienne:8,Chargeur:12,Surveillant:16,Pousseur:20,Peseur:24,Porteur:28,Porteuse:32,Jardinier:36,Balayeuse:40,Directeur:44}
  const ch=(x,y,dx,dy)=>{const [a,b]=champ(x,y),[c,d]=champ(x+dx,y+dy);return [a,b,vers(a,b,c,d)]},zb=(x,z)=>.016*x-.034*z+1.60,zh=(x,z)=>.016*x-.034*z+5.90,matP=new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),paq=[fagot(11),fagot(29)],gros=[fagot(7,5,.024),fagot(17,5,.024)]
  const poses=[[0,{Coupeur:ch(1.75,5.7,1,-.38),Amarreuse:ch(-1.75,6.6,.55,-1),Amarrindienne:ch(-3.7,12.4,1,-.5),Chargeur:ch(-5.4,17.6,-.2,1),Surveillant:[13.2,-122.4,vers(13.2,-122.4,12,-117.5)],Pousseur:['w',.48],Peseur:[3.3,-114.95,PI/2],Porteur:['p',.3],Porteuse:['s',1.6],Jardinier:[-11.6,10.6,vers(-11.6,10.6,-10.2,9.4)],Balayeuse:[3.2,4.2,vers(3.2,4.2,1.6,5.4),zb(3.2,4.2)],Directeur:[-1.9,4.55,vers(-1.9,4.55,-2.6,9),zh(-1.9,4.55)]}],
   [2.7,{Coupeur:ch(2,11.2,1,.3),Amarreuse:ch(-7.4,10.2,.6,-1),Surveillant:ch(-1.6,24,.3,-1),Pousseur:['w',-.5],Porteur:['p',5.3],Porteuse:['s',7],Jardinier:[7.4,10.8,vers(7.4,10.8,8.2,9.2)]}],
   [4.4,{Coupeur:ch(2.2,18.5,1,-.1),Porteur:['p',10.6],Amarrindienne:[17.2,-126.6,.4]}]]
  for(const [decal,P] of poses){
   if(leger&&decal>3)continue
   const glb=await lire(data),b=glb.scene,G={},noms=new Set
   for(const o of [...b.children]){
    if(/^(touffe|herbe|paillis|souche)\d/.test(o.name)){if(!decal)gab[o.name]=o;b.remove(o);continue}
    const n=o.name.split('_')[0],p=P[n];if(!p){b.remove(o);continue}
    const q=G[n]??=(()=>{const q=new T.Object3D,w=new T.Object3D;w.position.x=-X[n];q.add(w);return q})();q.children[0].add(o)
   }
   for(const n in G){const q=G[n],p=P[n];b.add(q);if(typeof p[0]==='string')marcheurs.push([q,p[0],p[1]]);else{q.position.set(p[0],p[3]??solz(p[0],p[1])+.02,p[1]);q.rotation.y=p[2]}}
   b.traverse(o=>{noms.add(o.name);if(!o.isMesh)return;if(/_paquet/.test(o.name)||/_paquet/.test(o.parent.name)){o.geometry=paq[0];o.material=matP}if(/Cuir/.test(o.material.name))o.material.color.set(0x2b1f17);if(o.material.metalness>.4){o.material.metalness=.15;o.material.color.set(/Lame|Fer/.test(o.material.name)?0x8d8a84:0x4a4742)}o.castShadow=o.receiveShadow=true;o.frustumCulled=false})
   const c=glb.animations[0];c.tracks=c.tracks.filter(t=>noms.has(t.name.slice(0,t.name.lastIndexOf('.'))));const m=new T.AnimationMixer(b);m.clipAction(c).play();lecteurs.push([m,decal]);gens.add(b)
  }
  // coupe : touffes, souches, paille et paquets liés
  const lots=n=>Array.from({length:n},()=>[]),to=lots(3),pa=lots(2),so=[],he=lots(2),pl=lots(2),tas=lots(2),sol=(q,d=0)=>solz(q[0],q[1])+d
  for(let i=0;i<(leger?5:9);i++)for(let k=0;k<(leger?26:44);k++){if(i>3&&k%2)continue;const q=champ(3.3+i*1.45+r()*.2,-2+k*.62+r()*.15);if(q[0]<170)to[r()*3|0].push([q[0],sol(q),q[1],r()*6.3,.88+r()*.25])}
  for(let k=0;k<(leger?140:300);k++){const q=champ(2.6-r()*17,1+r()*34);if(q[0]>62)pa[r()*2|0].push([q[0],sol(q,.03),q[1],r()*6.3,.85+r()*.5])}
  for(let i=0;i<9;i++)for(let k=0;k<22;k++){const q=champ(1.6-i*1.45+(r()-.5)*.2,1+k*1.1+(r()-.5)*.3);if(q[0]>62)so.push([q[0],sol(q),q[1],r()*6.3,.8+r()*.5])}
  const cap0=Math.atan2(-(champ(1,0)[1]-champ(0,0)[1]),champ(1,0)[0]-champ(0,0)[0])
  ;[-.55,-2.9,-5.4,-8.2].forEach((x0,j)=>{for(let k=0;k<16;k++){const x=x0+(r()-.5)*.4,y=8.6+j*.9+k*1.35;if(Math.hypot(x+5.6,y-19)<2.9||Math.hypot(x+1.6,y-24)<1||Math.hypot(x+3.7,y-12.4)<1.2||Math.hypot(x+7.4,y-10.2)<1.2)continue;const q=champ(x,y);for(let n=0;n<3;n++)pl[r()*2|0].push([q[0]+(r()-.5)*.1,sol(q,.09+.115*(n>>1)),q[1]+(n%2)*.15,cap0+(r()-.5)*.3,1])}})
  // tas de cannes devant le moulin
  for(const [cx,cz,R,h] of [[18.6,-130.2,3.3,2],[22.8,-127.6,2.8,1.5]])for(let y=0;y<h;y+=.125)for(let k=0;k<(leger?14:30)*(1-y/h)+5;k++){const a=r()*6.3,q=R*(1-y/h)**.8*(.55+.45*Math.sqrt(r())),x=cx+q*Math.cos(a),z=cz+q*.8*Math.sin(a);tas[k%2].push([x,solz(x,z)+.08+y,z,r()*6.3,1])}
  for(let k=0;k<(leger?90:260);k++){const a=r()*6.3,d=10+r()*16,x=k%2?d*Math.cos(a):-14+r()*48,z=k%2?d*Math.sin(a)*.8:-98-r()*24;if(k%2&&Math.abs(x)<12.6&&Math.abs(z)<10.4)continue;he[r()*2|0].push([x,solz(x,z)-.01,z,r()*6.3,.35+r()*.5])}
  const origine=o=>{o.position.set(0,0,0);return o}
  to.forEach((l,i)=>place(origine(gab['touffe'+i]),l));pa.forEach((l,i)=>place(origine(gab['paillis'+i]),l,false));he.forEach((l,i)=>place(origine(gab['herbe'+i]),l,false));place(origine(gab.souche0),so,false);pl.forEach((l,i)=>place(new T.Mesh(paq[i],matP),l));tas.forEach((l,i)=>place(new T.Mesh(gros[i],matP),l))
  // wagons et cabrouet chargés : paquets sur les faces visibles, cœur plein
  const brun=new T.MeshStandardMaterial({color:0x6e6233,roughness:1})
  function charge(o,L,l,y0,h,xs){const w=new T.Object3D(),c=origine(o.clone());c.rotation.set(0,0,0);w.add(c);c.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});const co=new T.Mesh(new T.BoxGeometry(L-.3,h,l-.12),brun);co.position.y=y0+h/2;w.add(co);const p=[];for(let y=y0+.08;y<y0+h;y+=.128)for(const x of xs)for(const s of [-l/2,l/2])p.push([x+(r()-.5)*.1,y,s,(r()-.5)*.08,1]);for(const x of xs)for(let z=-l/2+.05;z<l/2;z+=.137)p.push([x+(r()-.5)*.1,y0+h+.02,z,(r()-.5)*.1,1]);place(new T.Mesh(gros[0],matP),p,true,w);return w}
  const wx=[-1.55,-.52,.52,1.55];train.add(charge(gab.Wagon,4.4,1.6,.80,1.5,wx));for(let i=0;i<2;i++){const x=25.7+5.05*i,w=charge(gab.Wagon,4.4,1.6,.80,1.6,wx);w.position.set(x,solz(x,-117)+.215,-117);racine.add(w)}
  const ca=charge(gab.Cabrouet,3.1,1.2,.99,.75,[-1,0,1]),qc=champ(-5.7,19.35);ca.position.set(qc[0],sol(qc),qc[1]);ca.rotation.y=cap0+.10;racine.add(ca)
  pret=true
 })().catch(e=>console.warn('Zévallos',e))
 const R={p:[[18.8,-125.6],[8.2,-141.2],1.05],s:[[-10.8,15.2],[11,12.6],1]}
 return {figures:gens,update(t){
  vif?.image(t,regard)
  if(!pret||!lecteurs.length)return
  for(const [m,d] of lecteurs)m.setTime((t+d)%6)
  const u=(t*.35+7.4)%12.9,x=20.6-u;train.position.set(x,solz(x,-117)+.215,-117)
  for(const [q,k,d] of marcheurs){
   if(k==='w'){q.position.set(x+3,solz(x+3,-117+d)+.08,-117-d);q.rotation.y=-PI/2;continue}
   const [[a,b],[c,e],v]=R[k],L=Math.hypot(c-a,e-b),w=(t*v+d)%L,X=a+(c-a)*w/L,Z=b+(e-b)*w/L;q.position.set(X,solz(X,Z)+.02,Z);q.rotation.y=Math.atan2(c-a,e-b)
  }
 }}
}
