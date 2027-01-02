// Fort Delgrès réel : relief LiDAR HD de l'IGN, remparts et bâtiments, garnison de mai 1802 (Blender).
import * as T from './three.mjs'
import {GLTFLoader,MeshoptDecoder} from './three.mjs'
import {workshop} from './landscape.js'
import {abords} from './lookout.js'
import {garnison,CANONS} from './garnison.js'
import {sol,relief,arbres,etat,champSol} from './hauteurs.js'
// Position de la caméra, tenue à jour par la visionneuse
export const regard=new T.Vector3
// Altitude du sol au pied des deux sculptures
export const POING=15.28,VISAGE=4.35
const PI=Math.PI,cache={}
export const charger=u=>cache[u]??=fetch(u).then(r=>{if(!r.ok)throw Error('Fort indisponible');return r.arrayBuffer()}).catch(e=>{delete cache[u];throw e})
// Les modèles des villes sont comprimés en gzip (.glz)
export const ouvrir=async d=>{const o=new Uint8Array(d,0,2);return o[0]===31&&o[1]===139?new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():d.slice(0)}
export const lire=async d=>{const b=await ouvrir(d);return new Promise((ok,non)=>new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(b,'',ok,non))}
export function image(u,srgb=true){const t=new T.Texture(),i=new Image();if(srgb)t.colorSpace='srgb';t.wrapS=t.wrapT=1000;t.anisotropy=8;i.onload=()=>{t.image=i;t.needsUpdate=true};i.src=u;return t}
// De près, l'image aérienne ne donne plus que la teinte générale : herbe, terre et pierre viennent de textures photographiées. Brume bleutée au loin.
const BRUME=`#ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.60,.70,.77),.72*(1.-exp(-vFogDepth*.0011)));
     #endif`
export const brume=(m,cle,plat)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',BRUME);if(plat)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};m.customProgramCacheKey=()=>cle}
let terre,moellon
export function matieresSol(m,herbe,flou=1.5){
   if(/^Sol_/.test(m.name)){terre??=image('/modeles/terre.jpg');moellon??=image('/modeles/moellon.jpg')
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,{brin:{value:herbe},terre:{value:terre},moellon:{value:moellon},flou:{value:flou}})
     s.vertexShader='varying vec3 vMonde,vPente;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvMonde=(modelMatrix*vec4(transformed,1.)).xyz;vPente=mat3(modelMatrix)*normal;')
     s.fragmentShader='varying vec3 vMonde,vPente;uniform sampler2D brin,terre,moellon;uniform float flou;\n'+s.fragmentShader.replace('#include <map_fragment>',`
      {float d=distance(cameraPosition,vMonde);vec3 c=mix(textureLod(map,vMapUv,flou).rgb,texture2D(map,vMapUv).rgb,smoothstep(25.,110.,d));
      float vert=smoothstep(1.0,1.16,c.g/max(c.r,.004));c=mix(c,vec3(dot(c,vec3(.333)))*vec3(1.05,1.,.93),.55*(1.-vert)*(1.-smoothstep(60.,170.,d)));
      vec3 a=texture2D(brin,vMonde.xz*.42).rgb,b=texture2D(brin,vMonde.xz*.13+.3).rgb,k=a*b*18.;k=mix(vec3(dot(k,vec3(.33))),k,.22);
      float t=dot(texture2D(terre,vMonde.xz*.37).rgb,vec3(.333))*dot(texture2D(terre,vMonde.xz*.083+.37).rgb,vec3(.333))/0.0072;
      k=mix(vec3(t),k,vert);k=mix(k,vec3(1.),smoothstep(30.,170.,d));c*=mix(vec3(1.),clamp(k,.35,2.1),.74);
      vec3 n=normalize(vPente);float r=smoothstep(.70,.50,n.y)*(1.-vert);
      if(r>0.){vec2 q=n.xz*n.xz;q/=q.x+q.y+1e-4;c=mix(c,(texture2D(moellon,vMonde.zy/6.).rgb*q.x+texture2D(moellon,vMonde.xy/6.).rgb*q.y)*.95,r);}
      diffuseColor.rgb*=c;}`)}
    m.customProgramCacheKey=()=>'sol-fort3'}
   // au loin, une brume bleutée plutôt que blanche
   if(/^Loin_/.test(m.name))brume(m,'loin-fort')
}
// Herbe rase en volume autour du visiteur : les touffes suivent la caméra, posées sur le relief là où le sol est vert.
export function gazon(racine,maille,champ,leger){
 const {H,X0,Z0,PAS,NX,NZ}=champ,n=leger?4600:14000,C=leger?14:18,r=(s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296))(91)
 const carte=new T.Texture;Object.assign(carte,{isDataTexture:true,image:{data:H,width:NX,height:NZ},format:1028,type:1015,minFilter:1003,magFilter:1003,generateMipmaps:false,flipY:false,unpackAlignment:1,needsUpdate:true})
 // passage du sol à sa texture, déduit de trois sommets éloignés
 const P=maille.geometry.attributes.position,U=maille.geometry.attributes.uv,q=new T.Vector3,S=[]
 for(const [a,b] of [[-1,-1],[1,-1],[-1,1]]){let m=-1e9,k=0;for(let i=0;i<P.count;i++){const v=a*P.getX(i)+b*P.getZ(i);if(v>m){m=v;k=i}}q.fromBufferAttribute(P,k).applyMatrix4(maille.matrixWorld);S.push([q.x,q.z,U.getX(k),U.getY(k)])}
 const [A,B,D]=S,x1=B[0]-A[0],z1=B[1]-A[1],x2=D[0]-A[0],z2=D[1]-A[1],d=x1*z2-x2*z1,co=k=>{const u=B[k]-A[k],v=D[k]-A[k],a=(u*z2-v*z1)/d,b=(x1*v-x2*u)/d;return new T.Vector3(a,b,A[k]-a*A[0]-b*A[1])}
 const p=[],c=[];for(let i=0;i<n;i++){const cx=r()*C,cz=r()*C,h=.06+.12*r()*r();for(let b=0;b<5;b++){const a=r()*6.28,l=.005+.005*r(),e=.02+.07*r(),t=h*(.6+.6*r()),g=r()*6.28,ox=e*Math.cos(g),oz=e*Math.sin(g),ca=Math.cos(a),sa=Math.sin(a),f=t*(.25+.5*r())
  for(const [u,y,w] of [[-l,0,0],[l,0,0],[0,t,f]]){p.push(ox+u*ca-w*sa,y,oz+u*sa+w*ca);c.push(cx,cz,y>0?1:0)}}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(p.length).map((_,i)=>i%3===1?1:0),3));g.setAttribute('touffe',new T.BufferAttribute(new Float32Array(c),3))
 const m=new T.MeshStandardMaterial({roughness:1,side:2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{alt:{value:carte},peau:{value:maille.material.map},cu:{value:co(2)},cv:{value:co(3)}})
  s.vertexShader=`attribute vec3 touffe;uniform sampler2D alt,peau;uniform vec3 cu,cv;varying vec3 vBrin;
   float lu(ivec2 i){return texelFetch(alt,clamp(i,ivec2(0),ivec2(${NX-1},${NZ-1})),0).r;}
`+s.vertexShader.replace('#include <begin_vertex>',`
   vec2 o=mod(touffe.xy-cameraPosition.xz,${C}.)+cameraPosition.xz-${C/2}.,w=(o-vec2(${X0}.,${Z0}.))/${PAS},f=fract(w);ivec2 i=ivec2(floor(w));
   vec4 e=vec4(lu(i),lu(i+ivec2(1,0)),lu(i+ivec2(0,1)),lu(i+ivec2(1,1)));float y=mix(mix(e.x,e.y,f.x),mix(e.z,e.w,f.x),f.y),ecart=max(max(e.x,e.y),max(e.z,e.w))-min(min(e.x,e.y),min(e.z,e.w));
   vec2 pp=vec2(dot(cu,vec3(o,1.)),dot(cv,vec3(o,1.)));vec3 t=textureLod(peau,pp,1.).rgb;float k=step(0.,min(min(pp.x,pp.y),min(1.-pp.x,1.-pp.y)))*smoothstep(.97,1.07,t.g/max(t.r,.004))*(1.-smoothstep(${C*.34},${C*.49},distance(vec3(o.x,y,o.y),cameraPosition)))*step(ecart,.7);
   vBrin=t*mix(vec3(.55,.6,.5),vec3(1.62,1.5,1.2),touffe.z);vec3 transformed=k<.04?vec3(o.x,y-50.,o.y):vec3(o.x+position.x*k,y-.012+position.y*k,o.y+position.z*k);`)
  s.fragmentShader='varying vec3 vBrin;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=vBrin;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')}
 m.customProgramCacheKey=()=>'gazon'+NX+C;const o=new T.Mesh(g,m);o.name='Gazon';o.frustumCulled=false;o.receiveShadow=true;racine.add(o);return o
}
// Arbres en panneaux croisés : [x, y, z, hauteur]
export function panneaux(liste,place){
{const p=[],n=[],u=[],q=[];for(const [a,k] of [[0,0],[PI/2,.5]]){const c=Math.cos(a)*.5,s=Math.sin(a)*.5,b=p.length/3;for(const [i,y,U,W] of [[-1,0,0,0],[1,0,.5,0],[1,1,.5,1],[-1,1,0,1]]){p.push(i*c,y,i*s);n.push(0,.9,.43);u.push((U?.494:.006)+k,W?.992:.004)}q.push(b,b+1,b+2,b,b+2,b+3)}
   const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));b.setAttribute('normal',new T.BufferAttribute(new Float32Array(n),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array(u),2));b.setIndex(q)
   const m=new T.MeshStandardMaterial({map:image('/modeles/arbres.webp'),alphaTest:.42,side:2,roughness:1,color:0xe8efcf});brume(m,'arbres-brume',true);const o=new T.Mesh(b,m);place(o,liste.map(([x,y,z,h],i)=>[x,y,z,i*1.7,h]))}
}
// Un repère est-il derrière un mur, un toit ou le relief ? Calcul direct sur les triangles des murs et des bâtiments.
const obstacles=[null,null]
function relever(g,passe){const v=[],p=new T.Vector3;g.traverse(o=>{if(!o.isMesh||!/^(Remparts|Batiments)/.test(o.name)&&!/^(Remparts|Batiments)/.test(o.parent.name))return;const a=o.geometry.attributes.position,k=o.geometry.index,n=k?k.count:a.count;for(let i=0;i<n;i++){p.fromBufferAttribute(a,k?k.getX(i):i).applyMatrix4(o.matrixWorld);v.push(p.x,p.y,p.z)}});obstacles[+passe]=new Float32Array(v)}
export function masque(epoque,c,[x,y,z]){
 const t=obstacles[epoque];if(!t)return false
 const ox=c.x,oy=c.y,oz=c.z,dx=x-ox,dy=y-oy,dz=z-oz,L=Math.hypot(dx,dy,dz),fin=1-1.6/L
 for(let i=1;i<40;i++){const k=i/40;if(k>fin)break;if(sol(ox+dx*k,oz+dz*k)>oy+dy*k+.4)return true}
 for(let i=0;i<t.length;i+=9){
  const ax=t[i],ay=t[i+1],az=t[i+2],ex=t[i+3]-ax,ey=t[i+4]-ay,ez=t[i+5]-az,fx=t[i+6]-ax,fy=t[i+7]-ay,fz=t[i+8]-az
  const px=dy*fz-dz*fy,py=dz*fx-dx*fz,pz=dx*fy-dy*fx,d=ex*px+ey*py+ez*pz;if(d>-1e-9&&d<1e-9)continue
  const sx=ox-ax,sy=oy-ay,sz=oz-az,u=(sx*px+sy*py+sz*pz)/d;if(u<0||u>1)continue
  const qx=sy*ez-sz*ey,qy=sz*ex-sx*ez,qz=sx*ey-sy*ex,w=(dx*qx+dy*qy+dz*qz)/d;if(w<0||u+w>1)continue
  const k=(fx*qx+fy*qy+fz*qz)/d;if(k>.002&&k<fin)return true}
 return false
}
// Batterie : s le long du parapet, d vers l'intérieur
const F0=[-95,-119],l0=Math.hypot(5,41),FU=[5/l0,41/l0],FN=[FU[1],-FU[0]]
const lieu=(s,d)=>[F0[0]+FU[0]*s+FN[0]*d+15.3,37.6-(F0[1]+FU[1]*s+FN[1]*d)]
const cap=(a,b)=>Math.atan2(FU[0]*a+FN[0]*b,-(FU[1]*a+FN[1]*b))
export function fort(scene,modele,passe){
 const racine=new T.Object3D(),monde=scene.getObjectByName('Terrain_REV')?.parent;racine.name='Fort_reel';(monde||scene).add(racine);const gens=new T.Object3D();gens.name='Garnison_1802';racine.add(gens)
 // L'enceinte schématique et son décor cèdent la place au relief relevé. Les deux sculptures numérisées restent.
 for(const o of [...modele.children]){
  if(/Poing$/.test(o.name)&&/REV/.test(o.name)){o.position.set(77.48,15.5,29.15);o.rotation.set(0,-.30,0)}
  else if(/REV_Visage/.test(o.name)){/* place, taille (2,40 m) et orientation recalées sur 160 points du LiDAR HD : le visage regarde le sud-ouest, vers la mer */o.position.set(-54.07,4.2,26.36);o.rotation.set(0,288.1*PI/180,0);o.scale.setScalar(.83)}
  else modele.remove(o)
 }
 if(monde)for(const o of [...monde.children]){
  if(o.name==='Terrain_REV'||/Abords_interpret/.test(o.name)||o.position.y===-20)o.visible=false
  else if(o.position.y===-19.5){o.position.set(-2800,-36.55,900);o.scale.set(9,6,1)}
 }
 const lecteurs=[],marcheurs=[],leger=innerWidth<760;let pret=false,troupe=null,vif=null
 ;(async()=>{
  const g=(await lire(await charger('/modeles/fort-'+(passe?'1802':'actuel')+'.glb'))).scene,herbe=image('/modeles/herbe.jpg')
  let canon,nappe;g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&(o.name==='Relief_fort'||o.parent.name==='Relief_fort')&&/^Sol_/.test(o.material.name)){relief(o);nappe=o}})
  let fregate;for(const o of [...g.children]){if(o.name==='Fregate'){fregate=o;g.remove(o)}else if(/^wdg|_ball_/.test(o.name))g.remove(o);else if(o.name==='Canon'){canon=o;g.remove(o)}}
  g.traverse(o=>{if(!o.isMesh)return
   const m=o.material;o.receiveShadow=true;o.castShadow=!/Relief/.test(o.name)&&!/Relief/.test(o.parent.name)
   if(m.map)m.map.anisotropy=8
   if(/^Toit_/.test(m.name)){const c=m.color,g=(c.r+c.g+c.b)/3;c.setRGB(g+(c.r-g)*.6,g+(c.g-g)*.6,g+(c.b-g)*.35)}
   matieresSol(m,herbe)
  })
  relever(g,passe);racine.add(g);if(nappe)gazon(racine,nappe,champSol(),leger);if(!passe)abords(racine)
  const place=(o,l,garde)=>{o.traverse(m=>{if(!m.isMesh)return;const i=new T.InstancedMesh(m.geometry,m.material,l.length),r=new T.Object3D;l.forEach(([x,y,z,a,e],k)=>{r.position.set(x,y,z);r.rotation.set(0,a,0);r.scale.setScalar(e);r.updateMatrix();i.setMatrixAt(k,r.matrix)});i.castShadow=i.receiveShadow=true;i.frustumCulled=false;racine.add(i);garde?.push(i)})}
  // les frégates remplacent les navires schématiques
  if(fregate){fregate.position.set(0,0,0);fregate.traverse(o=>{o.castShadow=false});for(let i=0;i<3;i++){const n=scene.getObjectByName('Navire_'+i);if(n){n.clear();n.add(fregate.clone())}}}
  const pieces=[5,12.2,19.4,26.6,33.8].map((s,i)=>{const [x,z]=lieu(s,i===1?9.25:5.85);return [x,1.05,z,cap(0,-1),i%2?0:1]}),corps=[]
  if(canon){for(const [x,z,a,t] of CANONS)pieces.push([x,sol(x,z)+.02,z,a,t]);canon.position.set(0,0,0);place(canon,pieces.map(([x,y,z,a])=>[x,y,z,a,1.6]),corps)}
  // arbres en panneaux croisés
  panneaux(arbres[passe?'passe':'actuel'].filter((_,i)=>!leger||i%2),place)
  if(passe){
   const objets=workshop(),y0=1.02;let [x,z]=[-22.5,79.5],y=sol(x,z)
   // foyer et marmite, table aux cartouches, tonneaux et boulets
   for(const [r0,h0,r1,h1] of [[.12,.24,.26,.32],[.26,.32,.30,.46],[.30,.46,.25,.62],[.25,.62,.28,.66]])objets.rod([x,y+h0,z],[x,y+h1,z],r0,0x161514,r1,20)
   for(let i=0;i<5;i++){const a=i*1.257;objets.box(x+.36*Math.cos(a),y+.10,z+.36*Math.sin(a),.24,.24,.2,0x4b4742)}
   for(let i=0;i<6;i++){const a=i*1.05;objets.rod([x+.6*Math.cos(a),y+.05,z+.6*Math.sin(a)],[x,y+.12,z],.03,0x3a2416)}
   const [tx,tz]=[-17.5,76.2],ty=sol(tx,tz);objets.box(tx,ty+.86,tz,2.2,.06,.85,0x6d4c31);for(const a of [-1,1])for(const b of [-.34,.34])objets.box(tx+a,ty+.42,tz+b,.09,.84,.09,0x57391f)
   const r=(s=>()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296))(77);for(let i=0;i<40;i++){const a=tx-.95+r()*1.9,b=tz-.32+r()*.5;objets.rod([a-.045,ty+.90,b],[a+.045,ty+.90,b+.01],.010,0xd9cda9,.010,6)}
   const tonneau=(x,y,z)=>{objets.rod([x,y,z],[x,y+.44,z],.27,0x6b4526,.34,14);objets.rod([x,y+.44,z],[x,y+.88,z],.34,0x6b4526,.27,14);for(const h of [.1,.3,.56,.76]){const q=.352-.16*Math.abs(h-.44);objets.rod([x,y+h,z],[x,y+h+.04,z],q,0x2d2723,q,14)}}
   for(const [s,d] of [[15.2,11.2],[15.9,11.5],[15.4,12.1],[22.8,10.4]]){const [a,b]=lieu(s,d);tonneau(a,y0,b)}
   for(const [a,b] of [[-14.8,74.6],[-14.1,75.1]])tonneau(a,sol(a,b),b)
   for(const [s0,d0] of [[14.2,5.3],[21.6,5.3],[9.4,5.4]])for(let h=0;h<4;h++){const n=4-h;for(let i=0;i<n;i++)for(let k=0;k<n;k++){const [a,b]=lieu(s0+(i-(n-1)/2)*.155,d0+(k-(n-1)/2)*.155);objets.rod([a,y0+.02+h*.112,b],[a,y0+.09+h*.112,b],.05,0x1a1817,.078,8);objets.rod([a,y0+.09+h*.112,b],[a,y0+.15+h*.112,b],.078,0x1a1817,.045,8)}}
   objets.bake(racine,'Objets_1802')
   // poterne du Galion, place et forme interprétées
   {let and;g.traverse(o=>{if(o.isMesh&&o.material.name==='Andesite')and=o.material})
    const p=(u,d,h)=>[27.5+.371*u+.928*d,4.6+h,86.6-.928*u+.371*d],w=.85,H=1.75,n=14,arc=(a,b,i)=>[a*Math.cos(PI*i/n),H+b*Math.sin(PI*i/n)]
    const inn=[[w,0]],out=[[w+.34,0]];for(let i=0;i<=n;i++){inn.push(arc(w,w*.85,i));out.push(arc(w+.34,w*.85+.36,i))}inn.push([-w,0]);out.push([-w-.34,0])
    const pan=(faces,m)=>{const a=[],t=[];for(const q of faces)for(const i of [0,1,2,0,2,3]){a.push(...p(...q[i]));t.push((q[i][0]+q[i][1])*.5,q[i][2]*.5)}const b=new T.BufferGeometry;b.setAttribute('position',new T.BufferAttribute(new Float32Array(a),3));b.setAttribute('uv',new T.BufferAttribute(new Float32Array(t),2));b.computeVertexNormals();const o=new T.Mesh(b,m);o.castShadow=o.receiveShadow=true;racine.add(o)}
    const pierre=and?and.clone():new T.MeshStandardMaterial({color:0x5b5851});pierre.side=2;const F=[],N=[]
    for(let i=0;i<inn.length-1;i++){const [a,b]=inn[i],[c,d]=inn[i+1],[e,h]=out[i],[k,l]=out[i+1];F.push([[a,2.2,b],[e,2.2,h],[k,2.2,l],[c,2.2,d]],[[a,2.2,b],[c,2.2,d],[c,1.9,d],[a,1.9,b]],[[e,2.2,h],[k,2.2,l],[k,1.2,l],[e,1.2,h]]);N.push([[0,1.98,0],[a,1.98,b],[c,1.98,d],[0,1.98,0]])}
    pan(F,pierre);pan(N,new T.MeshBasicMaterial({color:0x0b0a08,side:2}))
    pan([[[w,2.24,0],[w+.95,2.8,0],[w+.95,2.8,2.35],[w,2.24,2.35]]],new T.MeshStandardMaterial({color:0x33241a,roughness:.95,side:2}))
   }
   const X={Chargeur:0,Servant:4,Chef:8,Officier:12,Garde:16,Cuisiniere:20,Cartouches:24,Marcheur:28,Porteuse:32},data=await charger('/modeles/fort-vie.glb')
   for(const [decal,P] of [[0,{Chargeur:[...lieu(12.51,5.55),cap(0,1)],Servant:[...lieu(10.85,9.5),cap(.85,-.35)],Chef:[...lieu(12.25,11.15),cap(0,-1)],Officier:[...lieu(16.2,5.15),cap(.18,-1)],Garde:[-62,90.5,2.4],Cuisiniere:[-23.0,80.05,.75],Cartouches:[-18.1,75.55,.1],Marcheur:'a',Porteuse:'b'}],[2.6,{Chargeur:[...lieu(26.9,3.9),cap(0,1)],Servant:[...lieu(28.2,6.8),cap(-.8,-.3)],Chef:[...lieu(19.45,8.2),cap(0,-1)],Garde:[...lieu(30.4,9.4),cap(-.4,-.8)],Cartouches:[-16.8,75.55,-.1],Marcheur:'c',Porteuse:'d'}],[1.3,{Marcheur:'e',Porteuse:'f'}],[3.9,{Marcheur:'g',Porteuse:'h'}]]){
    if(leger&&decal>2)continue
    const glb=await lire(data),b=glb.scene,noms=new Set
    for(const o of [...b.children]){const n=o.name.split('_')[0],p=P[n];if(!p||n==='Chargeur'&&decal){b.remove(o);continue}
     const q=new T.Object3D,w=new T.Object3D;w.position.x=-X[n];q.add(w);w.add(o);b.add(q)
     if(typeof p==='string')marcheurs.push([q,p,decal]);else{q.position.set(p[0],p[1]>118?y0:sol(p[0],p[1])+.03,p[1]);q.rotation.y=p[2]}}
    b.traverse(o=>{noms.add(o.name);if(o.isMesh){if(/Cuir/.test(o.material.name))o.material.color.set(0x241a13);o.castShadow=o.receiveShadow=true;o.frustumCulled=false}})
    const c=glb.animations[0];c.tracks=c.tracks.filter(t=>noms.has(t.name.slice(0,t.name.lastIndexOf('.'))));const m=new T.AnimationMixer(b);m.clipAction(c).play();lecteurs.push([m,decal,b]);b.userData.sortie=P.Marcheur>'d';gens.add(b)
   }
  }
  if(passe){const m=new T.Object3D,reculer=(i,d)=>{const [x,y,z,a]=pieces[i];m.position.set(x-Math.sin(a)*d,y,z-Math.cos(a)*d);m.rotation.set(0,a,0);m.scale.setScalar(1.6);m.updateMatrix();for(const c of corps){c.setMatrixAt(i,m.matrix);c.instanceMatrix.needsUpdate=true}}
   const f=new T.Object3D;f.name='Foule_1802';f.userData.foule=true;gens.add(f);troupe=await garnison(f,gens,pieces,reculer,leger)}
  // visiteurs d'aujourd'hui et vent : chargés seulement dans cette vue
  if(!passe){const f=new T.Object3D;f.name='Visiteurs';f.userData.foule=true;gens.add(f);vif=await import('./actuel.js').then(m=>m.actuel('f',racine,f,{leger})).catch(e=>console.warn('Actuel',e))}
  pret=true
 })().catch(e=>console.warn('Fort',e))
 // rondes dans la cour : aller, demi-tour, retour
 const R={a:[[-38,66],[-8,44],1.2,0],c:[[-38,66],[-8,44],1.2,1.5],b:[[-30,94],[-14,70],1.05,0],d:[[-46,92],[-30,72],1.05,8],
  e:[[29.9,87.5],[64,110],.95,6.4,1],f:[[29.9,87.5],[64,110],.95,4.1,1],g:[[29.9,87.5],[64,110],.95,1.9,1],h:[[29.9,87.5],[64,110],.95,11,1]}
 return {figures:gens,update(t){
  if(!pret)return
  for(const o of gens.children)if(!o.isMesh)o.visible=o.userData.foule||!!o.userData.sortie===etat.sortie
  troupe?.image(t,regard);vif?.image(t,regard)
  for(const [m,d,b] of lecteurs)if(b.visible)m.setTime((t+d)%6)
  for(const [q,k,d] of marcheurs){const [[a,b],[c,e],v,s,seul]=R[k];if(!!seul!==etat.sortie)continue;const L=Math.hypot(c-a,e-b);let u=(t*v+s)%(seul?L:2*L);const r=u>L;if(r)u=2*L-u;const x=a+(c-a)*u/L,z=b+(e-b)*u/L;q.position.set(x,sol(x,z)+.03,z);q.rotation.y=Math.atan2(c-a,e-b)+(r?PI:0)}
 }}
}
