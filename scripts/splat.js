// Gaussian splatting : relevé de Lucas Sousseing affiché dans la visite, trié d'arrière en avant à chaque mouvement.
import * as T from './three.mjs'
import {charger,ouvrir} from './fort.js'
const texture=(data,width,height,type)=>{const t=new T.Texture;Object.assign(t,{isDataTexture:true,image:{data,width,height},format:1023,type,minFilter:1003,magFilter:1003,generateMipmaps:false,flipY:false,unpackAlignment:1,needsUpdate:true});return t}
const taille={x:1,y:1,set(x,y){this.x=x;this.y=y;return this},floor(){return this.set(Math.floor(this.x),Math.floor(this.y))}}
export async function splat(url,parent,leger=false){
 const b=await ouvrir(await charger(url)),L=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,L))),n=h.n,N=leger?Math.min(n,190000):n,o=4+L
 const p=new Uint16Array(b.slice(o,o+6*n)),s=new Uint8Array(b,o+6*n,3*n),r=new Int8Array(b,o+9*n,3*n),c=new Uint8Array(b,o+12*n,4*n)
 const W=1024,H=Math.ceil(N*2/W),geo=new Float32Array(W*H*4),pos=new Float32Array(N*3),HC=Math.ceil(N/W),cou=new Uint8Array(W*HC*4),l0=Math.log(5e-4),lk=(Math.log(1.7)-l0)/255
 for(let i=0;i<N;i++){const k=i*8,S=[0,1,2].map(j=>Math.exp(l0+s[j*n+i]*lk)),R=[0,1,2].map(j=>r[j*n+i]/127)
  for(let j=0;j<3;j++){geo[k+j]=pos[i*3+j]=h.lo[j]+p[j*n+i]/65535*h.e[j]}
  geo[k+3]=S[0];geo[k+4]=S[1];geo[k+5]=S[2]
  // trois corrélations réunies dans deux nombres
  geo[k+6]=Math.round((R[0]+1)*2000)+(Math.round((R[1]+1)*2000)*4096);geo[k+7]=R[2]
  for(let j=0;j<4;j++)cou[i*4+j]=c[j*n+i]}
 const HO=Math.ceil(N/4/512),ordre=new Float32Array(512*HO*4),to=texture(ordre,512,HO,1015)
 const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);g.isInstancedBufferGeometry=true;g.instanceCount=N
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,side:2,uniforms:{geo:{value:texture(geo,W,H,1015)},cou:{value:texture(cou,W,HC,1009)},ordre:{value:to},ecran:{value:taille}},
  vertexShader:`uniform sampler2D geo,cou,ordre;uniform vec2 ecran;varying vec2 q;varying vec4 teinte;
  void main(){
   int u=gl_InstanceID/4;int i=int(texelFetch(ordre,ivec2(u%512,u/512),0)[gl_InstanceID%4]);
   ivec2 t=ivec2((i*2)%${W},(i*2)/${W});vec4 a=texelFetch(geo,t,0),b=texelFetch(geo,t+ivec2(1,0),0);
   vec3 v=(viewMatrix*vec4(a.xyz,1.)).xyz;gl_Position=vec4(0.,0.,2.,1.);if(v.z>-.15)return;
   float y=floor(b.z/4096.),x=b.z-y*4096.;vec3 s=vec3(a.w,b.x,b.y),r=vec3(x,y,0.)/2000.-1.;r.z=b.w;
   float xy=r.x*s.x*s.y,xz=r.y*s.x*s.z,yz=r.z*s.y*s.z;mat3 C=mat3(s.x*s.x,xy,xz,xy,s.y*s.y,yz,xz,yz,s.z*s.z),V=mat3(viewMatrix);C=V*C*transpose(V);
   vec2 f=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*ecran*.5;
   vec3 j0=vec3(f.x/-v.z,0.,f.x*v.x/(v.z*v.z)),j1=vec3(0.,f.y/-v.z,f.y*v.y/(v.z*v.z));
   float A=dot(j0,C*j0)+.25,B=dot(j0,C*j1),D=dot(j1,C*j1)+.25,m=(A+D)*.5,d=sqrt(max((A-D)*(A-D)*.25+B*B,1e-9)),l1=m+d,l2=max(m-d,.1);
   vec2 e=abs(B)<1e-5?(A>=D?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(B,l1-A));
   q=position.xy*2.9;vec4 c=projectionMatrix*vec4(v,1.);teinte=texelFetch(cou,ivec2(i%${W},i/${W}),0);
   vec2 k=e*q.x*min(sqrt(l1),900.)+vec2(-e.y,e.x)*q.y*min(sqrt(l2),900.);gl_Position=vec4(c.xy+k/ecran*2.*c.w,c.zw);}`,
  fragmentShader:`varying vec2 q;varying vec4 teinte;void main(){float a=teinte.a*exp(-.5*dot(q,q));if(a<.004)discard;gl_FragColor=vec4(teinte.rgb*.95*a,a);}`})
 const o3=new T.Mesh(g,m);o3.frustumCulled=false;o3.renderOrder=5;o3.name='Releve_Karukera';let av=null
 const z=new Float32Array(N),cle=new Uint16Array(N),compte=new Uint32Array(65537)
 o3.onBeforeRender=(rendu,scene,cam)=>{
  rendu.getDrawingBufferSize(taille);m.uniformsNeedUpdate=true
  const e=cam.matrixWorldInverse.elements,x=e[2],y=e[6],w=e[10],P=cam.position
  if(av&&x*av[0]+y*av[1]+w*av[2]>.9994&&Math.hypot(P.x-av[3],P.y-av[4],P.z-av[5])<.25)return
  av=[x,y,w,P.x,P.y,P.z];let lo=1/0,hi=-1/0
  for(let i=0,k=0;i<N;i++,k+=3){const d=z[i]=pos[k]*x+pos[k+1]*y+pos[k+2]*w;if(d<lo)lo=d;if(d>hi)hi=d}
  const f=65535/(hi-lo||1);compte.fill(0);for(let i=0;i<N;i++){const q=(z[i]-lo)*f|0;cle[i]=q;compte[q+1]++}
  for(let i=0;i<65536;i++)compte[i+1]+=compte[i];for(let i=0;i<N;i++)ordre[compte[cle[i]]++]=i
  to.needsUpdate=true
 }
 parent.add(o3);return o3
}
