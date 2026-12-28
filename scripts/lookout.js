import * as T from './three.mjs'
import {geom} from './landscape.js'
import {sol} from './hauteurs.js'
// Abords du poing, d'après les photos de Lucas Sousseing (18 décembre 2025) : palissade sombre le long du parapet,
// vers de Paul Éluard en lettres d'or, chaîne au-dessus de l'entrée voûtée. Tout reste posé sur le relief LiDAR.
const ANGLE=[74.3,40.6],BOUTS=[[89.3,27.6],[62.3,34.6]],POING=[77.48,29.15],RECUL=.95,HAUT=1.55
export function abords(racine){
 const pan=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];let n=[-d[1],d[0]];if((POING[0]-a[0])*n[0]+(POING[1]-a[1])*n[1]<0)n=[-n[0],-n[1]];return {L,d,n,p:(s,o)=>[a[0]+d[0]*s+n[0]*o,a[1]+d[1]*s+n[1]*o]}}
 const sombre=new T.MeshStandardMaterial({color:0x10141b,roughness:.55,metalness:.25,side:2}),v=[]
 const quad=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d)
 const S=pan(ANGLE,BOUTS[0]),O=pan(ANGLE,BOUTS[1])
 // le dessus de la palissade est droit, le pied suit la pelouse
 const cote=[];for(const p of [S,O])for(let s=1;s<p.L;s+=1)cote.push(sol(...p.p(s,RECUL+.5)));const h=S.haut=cote.sort((a,b)=>a-b)[Math.floor(cote.length*.7)]+HAUT
 for(const p of [S,O]){
  const debut=RECUL/Math.tan(Math.acos(S.d[0]*O.d[0]+S.d[1]*O.d[1])/2)
  for(let s=debut;s<p.L-.6;s+=1.2){const e=Math.min(p.L-.6,s+1.2),[ax,az]=p.p(s,RECUL),[bx,bz]=p.p(e,RECUL),[cx,cz]=p.p(s,RECUL-.07),[dx,dz]=p.p(e,RECUL-.07),a=sol(...p.p(s,RECUL+.3))-.5,b=sol(...p.p(e,RECUL+.3))-.5
   quad([ax,a,az],[bx,b,bz],[bx,h,bz],[ax,h,az]);quad([cx,a,cz],[dx,b,dz],[dx,h,dz],[cx,h,cz]);quad([ax,h,az],[bx,h,bz],[dx,h,dz],[cx,h,cz])}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(v),3));g.computeVertexNormals();const m=new T.Mesh(g,sombre);m.name='Palissade';m.castShadow=m.receiveShadow=true;racine.add(m)
 // le vers, centré derrière le poing vu depuis l'entrée voûtée
 const c=document.createElement('canvas');c.width=2048;c.height=160;const x=c.getContext('2d');x.font='italic 600 104px "Cormorant Garamond", Georgia, serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#b99a4b';x.fillText('Tu rêvais d’être libre et je te continue…',1024,82,1990)
 const t=new T.CanvasTexture(c);t.colorSpace='srgb';t.anisotropy=8
 const long=9.6,s0=7.4,pt=(s,y)=>{const [a,b]=S.p(s,RECUL+.02);return [a,y,b]},y0=S.haut-.98,y1=y0+long*160/2048
 const gauche=s0-long/2,q=[pt(gauche,y0),pt(gauche+long,y0),pt(gauche+long,y1),pt(gauche,y1)]
 // sens de lecture vu depuis la pelouse
 const lu=S.d[0]*S.n[1]-S.d[1]*S.n[0]>0?[0,0,1,0,1,1,0,1]:[1,0,0,0,0,1,1,1]
 const f=new T.BufferGeometry;f.setAttribute('position',new T.BufferAttribute(new Float32Array(q.flat()),3));f.setAttribute('uv',new T.BufferAttribute(new Float32Array(lu),2));f.setIndex([0,1,2,0,2,3])
 const vers=new T.Mesh(f,new T.MeshBasicMaterial({map:t,side:2,transparent:true,depthWrite:false}));vers.name='Vers de Paul Éluard';vers.renderOrder=2;racine.add(vers)
 // socle du bronze
 const acier=geom(),[px,pz]=POING;acier.tube([px,sol(px,pz)-.3,pz],[px,sol(px,pz)+.03,pz],.86,.84,0x8b867c,24)
 // chaîne et potelets au-dessus de l'entrée voûtée, tracé indicatif
 const W=[[60.9,22.2],[63.9,23.0],[67.4,24.4],[69.0,27.6],[67.6,30.8]]
 W.forEach(([a,b],i)=>{const y=sol(a,b);acier.tube([a,y-.1,b],[a,y+.95,b],.028,.027,0x93938b,6);if(!i)return
  const [e,h]=W[i-1],z=sol(e,h),L=Math.hypot(a-e,b-h),n=Math.ceil(L/.075),pos=k=>[e+(a-e)*k,z+(y-z)*k+.9-1.1*k*(1-k),h+(b-h)*k]
  for(let k=0;k<n;k++)acier.tube(pos(k/n),pos((k+.82)/n),k%2?.012:.02,k%2?.012:.02,0xb5b6b0,5)})
 const o=acier.obj();o.material.roughness=.55;o.material.metalness=.3;o.castShadow=true;o.name='Potelets et socle';racine.add(o)
}
