// Fumée de poudre : jet, boule qui se dilate, voile emporté par l'alizé. Densité calculée, sans grain.
import * as T from './three.mjs'
const N=256
function volutes(){
 // bruit fractal lissé, densité et relief dans une même image
 const g=n=>{const a=new Float32Array(n*n);let s=n*7919;for(let i=0;i<a.length;i++){s=Math.imul(s^s>>>15,2246822519)+i*374761393|0;a[i]=((s^s>>>13)>>>0)/4294967296}return a}
 const O=[4,8,16,32,64].map(n=>[n,g(n)]),b=(x,y,m)=>{let v=0,p=.5;for(const [n,a] of O.slice(0,m)){const u=x*n/N,w=y*n/N,i=Math.floor(u),j=Math.floor(w);let s=u-i,t=w-j;s=s*s*(3-2*s);t=t*t*(3-2*t);const q=(k,l)=>a[(l%n)*n+k%n];v+=p*((q(i,j)*(1-s)+q(i+1,j)*s)*(1-t)+(q(i,j+1)*(1-s)+q(i+1,j+1)*s)*t);p*=.52}return v}
 const D=new Float32Array(N*N),R=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const r=Math.hypot(x-N/2+.5,y-N/2+.5)/(N/2),v=b(x,y,5);R[y*N+x]=b(x,y,3)*.75+Math.sqrt(Math.max(0,1-r*r))*.42;const bord=Math.max(0,1-r*r*1.02);D[y*N+x]=Math.max(0,Math.min(1,(v*1.35-.32)*1.5*Math.pow(bord,.8)+bord*.32-.10))*Math.min(1,bord*5)}
 const d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,q=(a,b)=>R[Math.max(0,Math.min(N-1,b))*N+Math.max(0,Math.min(N-1,a))];d[i*4]=128+Math.max(-127,Math.min(127,(q(x-7,y)-q(x+7,y))*520));d[i*4+1]=128+Math.max(-127,Math.min(127,(q(x,y+7)-q(x,y-7))*-520));d[i*4+2]=D[i]*255;d[i*4+3]=255}
 const t=new T.Texture;Object.assign(t,{isDataTexture:true,image:{data:d,width:N,height:N},format:1023,type:1009,minFilter:1008,magFilter:1006,generateMipmaps:true,flipY:false,unpackAlignment:1,needsUpdate:true});return t
}
let image
export function fumees(parent,max=420){
 image??=volutes()
 const geo=new T.PlaneGeometry(1,1),mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{volute:{value:image},soleil:{value:new T.Vector3(.55,.7,.45).normalize()}},
  vertexShader:`varying vec2 uvv;varying vec4 don;varying vec3 vx,vy;varying float haut;
   void main(){vec3 c=instanceMatrix[3].xyz;don=vec4(instanceColor,instanceMatrix[1][1]);float e=instanceMatrix[0][0],a=instanceMatrix[2][2];
    vec3 dr=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ha=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
    float s=sin(a),k=cos(a);vec2 p=position.xy;vec2 q=vec2(p.x*k-p.y*s,p.x*s+p.y*k);uvv=uv;vx=dr*k+ha*s;vy=ha*k-dr*s;
    vec3 w=c+(dr*q.x+ha*q.y)*e;haut=w.y-instanceMatrix[0][1];gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  fragmentShader:`varying vec2 uvv;varying vec4 don;varying vec3 vx,vy;varying float haut;uniform sampler2D volute;uniform vec3 soleil;
   void main(){vec4 t=texture2D(volute,uvv);float usure=don.y,dens=smoothstep(usure*.62,usure*.62+.62,t.b)*don.x*smoothstep(0.,.9,haut);if(dens<.004)discard;
    vec2 r=(t.rg-.5)*2.;vec3 n=normalize(vx*r.x+vy*r.y+cross(vx,vy)*.75);float l=.5+.5*dot(n,soleil);
    vec3 c=mix(vec3(.50,.53,.58),vec3(.95,.94,.91),smoothstep(.10,.98,l));c=mix(c,vec3(1.6,.78,.26),don.z*smoothstep(.25,.9,t.b));
    gl_FragColor=vec4(c,dens);
    #include <colorspace_fragment>
   }`})
 const o=new T.InstancedMesh(geo,mat,max);o.setColorAt(0,new T.Color);o.count=0;o.frustumCulled=false;o.renderOrder=6;parent.add(o)
 const vie=[],M=new T.Matrix4,C=new T.Color,VENT=[-1.35,.12,.35]
 const alea=()=>Math.random()
 return {objet:o,
  // (x,y,z) bouche du canon, (ux,uz) direction du tir, f taille
  tir(t,x,y,z,ux,uz,f=1){
   for(let i=0;i<17;i++){const k=i/17,v=(17*(1-k)+2.5)*f,e=(alea()-.5)*.24;vie.push({t:t+k*.05,x,y,z,vx:(ux+uz*e)*v,vy:(alea()-.35)*1.5*f,vz:(uz-ux*e)*v,r:.9+alea()*.7,g:(2.1+alea()*1.7)*f,b:y-1.3,d:5+alea()*4.5,a:alea()*6.3,s:(alea()-.5)*.35,o:.40,feu:k>.45?1:0})}
   for(let i=0;i<5;i++)vie.push({t,x:x-ux*2.6,y:y+.35,z:z-uz*2.6,vx:(alea()-.5)*.8,vy:1.7+alea(),vz:(alea()-.5)*.8,r:.35,g:.9*f,d:3.2+alea()*1.5,a:alea()*6.3,s:.2,o:.4,feu:0})},
  // volute lente : foyer ou impact
  volute(t,x,y,z,f=1,o=.3){vie.push({t,x,y,z,vx:0,vy:1.1,vz:0,r:.3*f,g:.55*f,d:6,a:alea()*6.3,s:.15,o,feu:0})},
  image(t,cam){
   for(let i=vie.length-1;i>=0;i--)if(t-vie[i].t>vie[i].d||vie[i].t-t>2)vie.splice(i,1)
   const l=vie.filter(p=>t>=p.t).map(p=>{const s=t-p.t,q=s/p.d,f=1-Math.exp(-s*2.6);return {p,s,q,x:p.x+p.vx*f/2.6+VENT[0]*(s-f/2.6),y:p.y+p.vy*f/2.6+VENT[1]*s+.34*Math.sqrt(s),z:p.z+p.vz*f/2.6+VENT[2]*(s-f/2.6)}})
   for(const e of l)e.k=(e.x-cam.x)**2+(e.y-cam.y)**2+(e.z-cam.z)**2
   l.sort((a,b)=>b.k-a.k);const n=Math.min(max,l.length)
   for(let i=0;i<n;i++){const {p,s,q,x,y,z}=l[l.length-n+i],e=p.r+p.g*(1-Math.exp(-s*1.5))+p.g*.42*s,m=M.elements;m.fill(0);m[0]=e;m[1]=p.b??-1e4;m[5]=q;m[10]=p.a+p.s*s;m[12]=x;m[13]=y;m[14]=z;m[15]=1;o.setMatrixAt(i,M)
    C.r=p.o*Math.min(1,s*9)*Math.pow(1-q,1.25);C.g=Math.min(1,q*1.05);C.b=p.feu*Math.max(0,1-s*7.5);o.setColorAt(i,C)}
   o.count=n;o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true;return n>0
  }}
}
