// Foules animées : chaque geste est cuit dans Blender en 16 images, lu par la carte graphique, avec un modèle léger au loin.
import * as T from './three.mjs'
const cache={}
const lire=u=>cache[u]??=fetch(u).then(r=>{if(!r.ok)throw Error('Foule indisponible');return r.arrayBuffer()}).catch(e=>{delete cache[u];throw e})
// « commun » : les variantes de vêtement partagent le même geste (positions, triangles, matière) et n'ajoutent que leurs couleurs
function gabarit(h,buf,base,temps,commun){
 const cou=new Uint8Array(buf,base+h.c,h.v*3),col=new Float32Array(h.v*3);for(let i=0;i<h.v*3;i++)col[i]=(cou[i]/255)**2.2
 const k=commun[h.p]??=forme(h,buf,base,temps),g=new T.BufferGeometry;g.setAttribute('position',k.pos);g.setAttribute('normal',k.nor);g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(k.tri);return {g,m:k.m}
}
function forme(h,buf,base,temps){
 const q=new Uint16Array(buf,base+h.p,h.f*h.v*3),tri=new Uint16Array(buf,base+h.i,h.t*3),d=new Float32Array(h.v*h.f*2*4),pos=new Float32Array(h.v*3),n=new Float32Array(h.v*3)
 for(let f=0;f<h.f;f++){
  const o=f*h.v;n.fill(0)
  for(let i=0;i<h.v;i++)for(let k=0;k<3;k++)d[(o+i)*4+k]=h.lo[k]+q[(o+i)*3+k]/65535*h.e
  for(let i=0;i<tri.length;i+=3){const [a,b,c]=[tri[i],tri[i+1],tri[i+2]],A=(o+a)*4,B=(o+b)*4,C=(o+c)*4,ux=d[B]-d[A],uy=d[B+1]-d[A+1],uz=d[B+2]-d[A+2],vx=d[C]-d[A],vy=d[C+1]-d[A+1],vz=d[C+2]-d[A+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const j of [a,b,c]){n[j*3]+=x;n[j*3+1]+=y;n[j*3+2]+=z}}
  for(let i=0;i<h.v;i++){const l=Math.hypot(n[i*3],n[i*3+1],n[i*3+2])||1,p=((h.f+f)*h.v+i)*4;d[p]=n[i*3]/l;d[p+1]=n[i*3+1]/l;d[p+2]=n[i*3+2]/l}
 }
 for(let i=0;i<h.v;i++)for(let k=0;k<3;k++)pos[i*3+k]=d[i*4+k]
 const t=new T.Texture;Object.assign(t,{isDataTexture:true,image:{data:d,width:h.v,height:h.f*2},format:1023,type:1015,minFilter:1003,magFilter:1003,generateMipmaps:false,flipY:false,unpackAlignment:1,needsUpdate:true})
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.86});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{gestes:{value:t},temps,duree:{value:h.T}})
  // la couleur d'instance porte : teinte, phase, allure
  s.vertexShader=`uniform sampler2D gestes;uniform float temps,duree;
   vec3 geste(float k){float u=fract(temps/duree*instanceColor.z+instanceColor.y)*${h.f}.;int a=int(u),b=(a+1)%${h.f};return mix(texelFetch(gestes,ivec2(gl_VertexID,a+int(k)),0).xyz,texelFetch(gestes,ivec2(gl_VertexID,b+int(k)),0).xyz,fract(u));}
`+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=geste(0.);').replace('#include <beginnormal_vertex>',`vec3 objectNormal=normalize(geste(${h.f}.));`).replace('#include <color_vertex>','vColor=color*instanceColor.x;')
  s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`#ifdef USE_FOG
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.60,.70,.77),.72*(1.-exp(-vFogDepth*.0011)));
     #endif`)}
 m.customProgramCacheKey=()=>'foule'+h.f
 return {m,pos:new T.BufferAttribute(pos,3),nor:new T.BufferAttribute(new Float32Array(h.v*3).map((_,i)=>i%3===1?1:0),3),tri:new T.BufferAttribute(tri.slice(),1)}
}
// liste : {n:geste, x, y, z, a:cap, p:phase, e:échelle, v:allure} ; bouge(t) peut déplacer x, y, z, a
export async function foule(url,parent,{leger=false,pres=42}={}){
 const buf=await lire(url),L=new DataView(buf).getUint32(0,true),tete=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,L))),temps={value:0},G={},commun={}
 for(const h of tete)G[h.nom]={h}          // préparé seulement au premier emploi : un lieu ne charge que ses propres gestes
 const lots=new Map,gens=[],M=new T.Object3D,teinte=new T.Color
 // ombre portée simple, couchée du côté opposé au soleil
 const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(0,0,0,.62)');r.addColorStop(.55,'rgba(0,0,0,.34)');r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64)
 const og=new T.PlaneGeometry(1,1);og.rotateX(-Math.PI/2);const om=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:0});let ombres
 const lot=(nom,n)=>{let l=lots.get(nom);if(!l||l.max<n){l?.o.removeFromParent();const q=G[nom],k=q.g?q:Object.assign(q,gabarit(q.h,buf,4+L,temps,commun)),max=Math.ceil(n*1.2)+4,o=new T.InstancedMesh(k.g,k.m,max);o.setColorAt(0,teinte);o.frustumCulled=false;o.receiveShadow=true;parent.add(o);l={o,max,n:0};lots.set(nom,l)}return l}
 let dernier=-1e9,cam=new T.Vector3(1e9,0,0),mobiles=false
 return {temps,gens,gestes:Object.keys(G),
  ajouter(l){gens.push(...l);mobiles=gens.some(g=>g.bouge);dernier=-1e9;return l},
  image(t,position,soleil){
   temps.value=t;for(const g of gens)g.bouge?.(g,t)
   const loin=Math.hypot(position.x-cam.x,position.y-cam.y,position.z-cam.z)>2.5;if(!mobiles&&!loin&&t-dernier<2&&dernier>=0)return
   if(loin)cam.copy(position);dernier=t;const compte={};let no=0
   for(const g of gens){if(g.cache)continue;const d=Math.hypot(g.x-position.x,g.z-position.z,g.y-position.y),nom=(d>(leger?pres*.35:pres)||!G[g.n])&&G[g.n+'~']?g.n+'~':g.n;(compte[nom]??=[]).push(g);no++}
   if(!ombres||ombres.max<no){ombres?.o.removeFromParent();const o=new T.InstancedMesh(og,om,no+40);o.frustumCulled=false;o.renderOrder=1;parent.add(o);ombres={o,max:no+40}}
   for(const l of lots.values())l.o.count=0
   let k=0;const sx=soleil?.x??-.6,sz=soleil?.z??-.5,sl=Math.hypot(sx,sz)||1
   for(const nom in compte){const l=lot(nom,compte[nom].length);compte[nom].forEach((g,i)=>{
     M.position.set(g.x,g.y,g.z);M.rotation.set(0,g.a,0);M.scale.setScalar(g.e??1);M.updateMatrix();l.o.setMatrixAt(i,M.matrix);teinte.r=g.c??1;teinte.g=g.p??0;teinte.b=g.v??1;l.o.setColorAt(i,teinte)
     M.position.set(g.x+sx/sl*.42,g.y+.03,g.z+sz/sl*.42);M.rotation.set(0,Math.atan2(sx,sz),0);M.scale.set(.62,1,1.55);M.updateMatrix();ombres.o.setMatrixAt(k++,M.matrix)});l.o.count=compte[nom].length;l.o.instanceMatrix.needsUpdate=true;l.o.instanceColor.needsUpdate=true}
   ombres.o.count=k;ombres.o.instanceMatrix.needsUpdate=true
  }}
}
// marche le long d'une ligne brisée, aller-retour ou en boucle
export function trajet(points,sol){
 const s=[0];for(let i=1;i<points.length;i++)s.push(s[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]))
 const L=s[s.length-1]
 return {L,en(d,cote=0){d=Math.max(0,Math.min(L-.001,d));let i=1;while(s[i]<d)i++;const [a,b]=points[i-1],[c,e]=points[i],k=(d-s[i-1])/(s[i]-s[i-1]),l=s[i]-s[i-1],ux=(c-a)/l,uz=(e-b)/l,x=a+(c-a)*k-uz*cote,z=b+(e-b)*k+ux*cote;return [x,sol(x,z),z,Math.atan2(ux,uz)]}}
}
