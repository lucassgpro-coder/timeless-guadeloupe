import * as T from './three.mjs'
const {cos,sin,PI,abs,sqrt,max,min}=Math, tau=2*PI
export const radius={p:19,z:16,m:40,t:63,b:69,f:128,a:62,c:62,g:66}
export const ground={p:-.04,z:.49,m:.79,t:-.06,b:-.06,f:-8.5,a:0,c:0,g:0}
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function geom(){
 const vertices=[],colors=[],indices=[]
 function v(p,c,s=1){vertices.push(...p);colors.push(c.r*s,c.g*s,c.b*s)}
 function blade(base,tip,w,mid,color,shade=.62){
  const k=vertices.length/3, a=mid.map((x,j)=>x-w[j]),b=mid.map((x,j)=>x+w[j])
  v(base,color,.38);v(a,color,shade);v(b,color,shade*1.17);v(tip,color,1.2)
  indices.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 function tube(a,b,r,s,col,n=6){
  const k=vertices.length/3,c=new T.Color(col)
  let d=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
  let e=new T.Vector3(abs(d.y)>.96?1:0,abs(d.y)>.96?0:1,0).cross(d).normalize(),u=d.clone().cross(e)
  for(let i=0;i<n;i++){
   const h=i*tau/n,t=e.clone().multiplyScalar(cos(h)).addScaledVector(u,sin(h))
   v([a[0]+t.x*r,a[1]+t.y*r,a[2]+t.z*r],c,.73);v([b[0]+t.x*s,b[1]+t.y*s,b[2]+t.z*s],c,.96)
   const l=k+2*i,j=k+2*((i+1)%n);indices.push(l,j,l+1,l+1,j,j+1)
  }
 }
 function obj(){
  const m=new T.BufferGeometry()
  m.setAttribute('position',new T.BufferAttribute(new Float32Array(vertices),3))
  m.setAttribute('color',new T.BufferAttribute(new Float32Array(colors),3))
  m.setIndex(indices);m.computeVertexNormals()
  const mesh=new T.Mesh(m,new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.98}));mesh.receiveShadow=mesh.castShadow=true;return mesh
 }
 return {obj,blade,tube}
}
function palm(x,y,z,height,tree,r){
 const lean=(r()-.5)*height*.2,leanZ=(r()-.5)*height*.24,base=[x,y-.45,z]
 let q=base
 for(let j=1;j<=16;j++){
  const t=j/16,a=[x+lean*t*(2-t),y+height*t,z+leanZ*t*t]
  tree.tube(q,a,.137+(1-t)**5*.15,.135, j%2?0xa29378:0x938469,7);q=a
 }
 const L=height*.24+1.25
 for(let j=0;j<14;j++){
  const a=j*2.4+r()*.36,d=j/14,ls=L*(.77+r()*.27),w=cos(a),v=sin(a)
  const col=new T.Color([0x65772c,0x76853a,0x738a44,0x557236,0x85923a][j%5])
  const pos=t=>[q[0]+w*t*ls*(1-.44*d),q[1]+ls*(t*(.68+1.15*d)-t*t*1.28),q[2]+v*t*ls*(1-.44*d)]
  let last=q
  for(let g=1;g<=13;g++){
   let t=g/13,next=pos(t),f=ls*(.032+.13*sin(t*PI)**.6)
   if(g%3===0){tree.tube(last,next,.04*(1-t)+.015,.035*(1-t)+.014,0x808546,3);last=next}
   for(let sign of [1,-1]){
    let start=pos(t-.064),c=pos(t+.028),end=pos(t+.115)
    tree.blade(start,[end[0]+sign*v*f,end[1]-f*(.65+r()*.7),end[2]-sign*w*f],[.056*w,.039,.056*v],[c[0]+sign*v*f*.56,c[1]-.06,c[2]-sign*w*f*.56],col,.96)
   }
  }
 }
}
export function landscapeTexture(){
 const cv=document.createElement('canvas');cv.width=cv.height=512
 const ctx=cv.getContext('2d'),img=ctx.createImageData(512,512),rng=random(88218),data=img.data
 let noise=new Float32Array(512*512)
 for(let n=4;n<=256;n*=2){
  let a=Float32Array.from({length:n*n},()=>rng()-.5),f=(x,y)=>a[(x%n)+(y%n)*n]
  for(let i=0;i<noise.length;i++){
   let x=(i%512)*n/512,y=(i>>9)*n/512,b=x|0,c=y|0,u=x-b,v=y-c
   noise[i]+=((1-v)*(f(b,c)*(1-u)+f(b+1,c)*u)+v*(f(b,c+1)*(1-u)+f(b+1,c+1)*u))*.35
  }
 }
 for(let i=0;i<noise.length;i++){
  const t=noise[i]+rng()*.52
  data.set([105+64*t,112+49*t,54+43*t,255],i*4)
 }
 ctx.putImageData(img,0,0)
 const map=new T.CanvasTexture(cv);map.wrapS=map.wrapT=1000;map.repeat.set(43,43);map.colorSpace='srgb';map.anisotropy=4;return map
}
function sky(parent,refresh,key){
 const geom=new T.BoxGeometry(1,1,1)
 const pano=new T.Texture(),image=new Image()
 const mat=new T.ShaderMaterial({side:1,depthWrite:false,depthTest:false,
   uniforms:{picture:{value:pano},ready:{value:0},west:{value:key==='f'?1:0}},
   vertexShader:'varying vec3 dir;void main(){ dir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
   fragmentShader:`varying vec3 dir; uniform sampler2D picture;uniform float ready,west;
   void main(){
    vec3 n=normalize(dir);float t=asin(n.y)/3.141593;
    vec2 uv=vec2(atan(n.z,n.x)/6.2831853+.5,clamp(.596+t*.77,.57,.99));
    vec3 c=mix(vec3(.79,.87,.88),vec3(.29,.64,.85),smoothstep(.0,.54,n.y));
    if(ready>.5){
     vec3 p=texture2D(picture,vec2(.02+uv.x*.98,uv.y)).rgb;
     if(uv.x>.96)p=mix(p,texture2D(picture,vec2((uv.x-.96)*.5,uv.y)).rgb,smoothstep(.96,1.,uv.x));
     float sea=west*smoothstep(.02,.24,-n.x)*(1.-smoothstep(.025,.105,t));
     vec3 haze=mix(vec3(.82,.84,.80),vec3(.69,.80,.85),west);
     c=mix(haze,mix(mix(p,c,.10),c,sea),smoothstep(-.012,.076,t));
    }gl_FragColor=vec4(c,1.);}`})
 image.onload=()=>{pano.image=image;pano.needsUpdate=true;mat.uniforms.ready.value=1;refresh()}
 image.src='assets/horizon.webp'
 const obj=new T.Mesh(geom,mat);obj.frustumCulled=false;obj.renderOrder=-3000
 parent.add(obj)
 return ()=>{image.onload=null;pano.dispose()}
}
export function outdoors(scene,key,past,refresh){
 const parent=new T.Group();scene.add(parent)
 const r=random(key.charCodeAt(0)*47),R=radius[key],Y=ground[key],fort=key==='f'
 const dispose=sky(parent,refresh,key)
 if('acg'.includes(key)){          // villes et Grosse-Montagne : tout le décor vient du modèle réel
  const sol=new T.Group();sol.name='Terrain_REV';parent.add(sol);scene.fog={isFogExp2:true,color:new T.Color(0xdfe6e0),density:.0011}
  return {parent,dispose,finish(){}}
 }
 const trees=geom(),grass=geom(),cane=geom(),scale=R>50?2.45:1
 const far=fort?640:key==='z'?435:R*2+165
 const terrain=new T.PlaneGeometry(far*2,far*2,148,148);terrain.rotateX(-PI/2)
 const attr=terrain.attributes.position
 const elevation=(x,z)=>{
  let d=Math.hypot(x,z),k=min(1,max(0,(d-R*1.5)/74))
  if(key==='z'){
   // Keep the two survey bases at a common local datum. Elevation elsewhere is illustrative.
   const band=Math.max(0,abs(x+9)-57,-190-z,z-28),mix=min(1,band/62)
   return Y+mix*(1.9*sin(x*.047+z*.035)+1.2*cos(z*.043)+.7*sin(x*.102)) - 11*max(0,(d-330)/105)
  }
  if(fort){
   if(x< -119)return -26
   if(z>61&&z<107)return -8.5-14*sin((z-61)/46*PI)
   return Y+max(0,(x-100)*.29)+max(0,z-105)*.16+sin(x*.08)*cos(z*.1)*k*2
  }
  return Y-11*max(0,(d-far*.55)/(far*.45))+k*(sin(x*.057+z*.035)*2.1+cos(z*.085)*.75+.12*sin(x*.53+z*1.7))+min(1,max(0,(d-R*1.7)/110))*(key==='p'?4:2)
 }
 for(let i=0;i<attr.count;i++)attr.setY(i,elevation(attr.getX(i),attr.getZ(i)))
 terrain.computeVertexNormals()
 const patch=landscapeTexture();patch.repeat.set(far/6,far/6)
 const lawn=new T.Mesh(terrain,new T.MeshStandardMaterial({map:patch,roughness:1,color:fort?0x9ca087:0xe9e9d8}))
 lawn.receiveShadow=true;parent.add(lawn)
 const rect={p:[11,10],m:[3.6,3.8],z:[9.6,7.8],f:[102,54],b:[56,44],t:[46,44]}[key]
 lawn.name='Terrain_REV'
 const palms={p:[[-15,7,8],[28,10,7],[20,-8,6]],m:[[17,-8,8],[31,-12,10]],z:[[-15,-4,9],[17,-10,8],[14,-12,6]],t:[],b:[],f:[]}
 for(let [x,z,height] of palms[key])palm(x,elevation(x,z),z,height,trees,r)
 context(parent,key,past,elevation,r)
 const palette=[0x879440,0x596c35,0x939b4d,0x7d913f,0x4d713a,0x879843].map(c=>new T.Color(c))
 for(let i=0;i<(fort?0:key==="p"?1300:2700);i++){
   const a=tau*r(),rad=R*(.55+1.4*r()),x=cos(a)*rad,z=sin(a)*rad
   if(key==="z"&&z>9.2&&z<14.4&&x>-14&&x<2||abs(x)<rect[0]+.16&&abs(z)<rect[1]+.2||key==="p"&&abs(z-13.6)<2.6||key==="m"&&z>4&&z<10&&x>-8&&x<2||abs(x)<1.9&&z>0||fort&&(x<-101||z>60&&z<103))continue
   let y=elevation(x,z),size=.08+r()**4*.39
   for(let k=0;k<4;k++){
    const u=r()*tau,w=cos(u)*size,v=sin(u)*size
    grass.blade([x,y-.03,z],[x+w*.57,y+size*(.6+r()*.5),z+v*.57],[v*.083,.006,-w*.083],[x+w*.15,y+.54*size,z+v*.15],palette[(r()*6)|0])
   }
 }
 if(past&&['m','t','b'].includes(key)){
  // Cultivation beyond the work yards. Illustrative field edges.
  const blocks={m:[[-27,-17,15,51,.7],[-8,-32,23,27,.56],[14,15,23,45,.64]],t:[[-72,-47,27,82,.86],[51,-31,30,61,.81],[32,46,22,57,.7]],b:[[-57,49,28,66,.8],[50,-74,33,98,.77]]}
  for(let [a,b,n,len,spacing] of blocks[key])for(let row=0;row<n;row++)for(let j=0;j<len;j++){
   const x=a+row*spacing+r()*.24,z=b+j*.59+r()*.13
   const y=elevation(x,z)-.16,h=1.49+r()*.82+.18*sin(row*.36)
   const col=palette[(r()*6)|0]
   cane.blade([x,y-.17,z],[x+.02,y+h,z],[.048,0,.021],[x,y+h*.54,z],col)
   for(let j=0;j<4;j++){
    const a=1.58*j+r(),w=cos(a),v=sin(a)
    cane.blade([x,y+h*.42,z],[x+w*.57,y+h*.83,z+v*.57],[v*.066,0,-w*.066],[x+w*.2,y+h*(1+r()*.14),z+v*.2],col)
   }
  }
  const stand=cane.obj();stand.castShadow=false;parent.add(stand)
 }
 if(key==='z'){
  // Patchy grass and isolated palms, with the open axis of the estate left clear.
  for(let i=0;i<7200;i++){
   const a=tau*r(),dist=2.15+16*r()**1.55,x=-19+dist*cos(a),z=-149.5+dist*sin(a)
   const t=.028+r()**3*.173
   grass.blade([x,Y-.01,z],[x+.04,Y+t,z+.013],[.012,0,.005],[x+.03,Y+t*.58,z],palette[i%6])
  }
  for(const [x,z,h] of (past?[[-52,-95,8],[-46,-55,9],[24,-30,6]]:[[-37,-136,7],[-42,-67,9],[12,-70,7],[-55,-87,8],[-62,-103,6],[-39,-44,7],[14,-22,6],[-49,-24,8]]))
    palm(x,elevation(x,z),z,h,trees,r)
  // Small patches of grass reduce the sharp boundary of the capture.
  for(let i=0;i<11500;i++){
   const x=(r()-.5)*53,z=(r()-.5)*46
   if(x>-13&&x<2&&z>10&&z<14.2||Math.abs(z-18.5+.12*x)<2.5||Math.abs(x)<10.3&&Math.abs(z)<10.8||Math.abs(x)<3&&z>0)continue
   const h=.025+r()*.115,dx=(r()-.5)*.064
   grass.blade([x,.482,z],[x+dx,.49+h,z],[.011,0,.005],[x,.49+h*.56,z],palette[i%6])
  }
 }
 const lawnGrass=grass.obj();lawnGrass.castShadow=false
 if(!fort)parent.add(lawnGrass)
 if(palms[key].length)parent.add(trees.obj())
 scene.fog={isFogExp2:true,color:new T.Color(0xe2e5d7),density:fort?.00115:key==='z'?.0031:R>50?.0025:.007}
 if(fort){
  const waterMat=new T.ShaderMaterial({
   vertexShader:'varying vec3 p; void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   fragmentShader:`varying vec3 p;
   float random(vec2 s){return fract(sin(dot(mod(s,2000.),vec2(12.94,78.2)))*40058.31);}
   float noise(vec2 q){vec2 b=floor(q),w=fract(q);w=w*w*(3.-2.*w);
   return mix(mix(random(b),random(b+vec2(1.,0.)),w.x),mix(random(b+vec2(0.,1.)),random(b+vec2(1.,1.)),w.x),w.y);}
   void main(){
    float d=distance(cameraPosition,p);
    float reefs=noise(p.xz*.028);
    float shallow=1.-smoothstep(100.,300.,-p.x+50.*reefs);
    float wave=noise(p.xz*vec2(2.5,.51)+reefs*6.);
    vec3 c=mix(vec3(.09,.30,.42),vec3(.11,.59,.56),shallow*.83+reefs*.22);
    c+=(wave-.5)*.11+smoothstep(.82,.96,wave)*.27;
    gl_FragColor=vec4(mix(c,vec3(.76,.84,.86),smoothstep(95.,1070.,d)),1.);}`})
  const water=new T.Mesh(new T.PlaneGeometry(1000,1700,1,1),waterMat)
  water.position.set(-617,-19.5,0);water.rotation.x=-PI/2;parent.add(water)
  const stream=new T.Mesh(new T.PlaneGeometry(330,7),new T.MeshStandardMaterial({color:0x587f79}))
  stream.position.set(35,-20,84);stream.rotation.x=-PI/2;parent.add(stream)
 }
 if(key==='z'&&!past){
  // IGN ortho is modern. Only use it on the present-day relief, fading to grass at ground level.
  const texture=new T.Texture(),source=new Image()
  texture.anisotropy=4
  source.onload=()=>{texture.image=source;texture.needsUpdate=true;refresh()}
  source.src='assets/zevallos-ign.jpg'
  lawn.material.userData.ortho=texture
  lawn.material.userData.source=source
 }
 weather(parent,key,patch)
 return {parent,dispose(){
  const data=lawn.material.userData
  if(data.ortho){data.source.onload=null;data.ortho.dispose()}
  dispose()
 },finish:(group)=>weather(group,key,patch)}
}

// Patina on reconstructed surfaces only. Noise is sampled at world scale.
function weather(root,key,patch){
 const seen=new Set()
 root.traverse(obj=>{
  if(!obj.isMesh||!obj.material.isMeshStandardMaterial||(obj.material.map&&obj.name!=="Terrain_REV")||obj.material.transparent||seen.has(obj.material))return
  if(/Chemins_de|Emprise_interpr/.test(obj.name))obj.material=obj.material.clone()
  const mat=obj.material;seen.add(mat)
  const name=mat.name+' '+obj.name
  const iron=/Fonte_|Futs_|Auvent_/.test(name),wood=/Menuiserie/.test(name),yard=/Emprise_|Chemins_de|Terrain_REV|Terrasse_du_fort|Enceinte|Esplanade/.test(name)
  const code={p:'abs(p.z-13.6+.012*p.x)',z:'min(min(abs(p.x-.011*p.z*p.z+1.)+max(0.,8.-p.z),abs(p.z-18.5+.12*p.x)),abs(p.z-12.4)+max(0.,p.x)+max(0.,-15.-p.x))',m:'min(abs(p.x+1.6*sin(.16*p.z)),abs(p.z-7.9+.08*p.x))',t:'min(abs(p.z-8.),abs(p.x+11.5))',b:'min(abs(p.z-12.),min(abs(p.z-5.),abs(p.x-21.)))',f:'abs(p.z-2.0)'}[key]
  const mode=yard?key:iron?'oxide':wood?'wood':'grain'
  const ign=!!mat.userData.ortho
  mat.customProgramCacheKey=()=> 'rev7-'+mode+(ign?'-orthophoto':'')
  mat.userData.patinaMap=patch
  mat.onBeforeCompile=shader=>{
   shader.uniforms.revMap={value:patch}
   if(ign){
    shader.uniforms.aerial={value:mat.userData.ortho}
    shader.fragmentShader='uniform sampler2D aerial;\n'+shader.fragmentShader
   }
   shader.vertexShader='varying vec3 revPos;\n'+shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n revPos=(modelMatrix*vec4(transformed,1.)).xyz;')
   shader.fragmentShader='varying vec3 revPos;uniform sampler2D revMap;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    {
     vec3 p=revPos;
     vec2 st=p.xz+vec2(.52,1.19)*p.y;
     float f=texture2D(revMap,st*.098).r-.19;
     float g=texture2D(revMap,st*.029+vec2(.4,.1)).g-.21;
     float grain=texture2D(revMap,st*.35).r-.19;
     float tone=clamp(1.+grain*1.6+f*1.25+g*1.42,.54,1.38);
     ${iron?`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.072,.036),smoothstep(.033,.128,grain+f)*.48);
     diffuseColor.rgb+=smoothstep(.079,.2,g+grain)*vec3(.19,.168,.132);`:''}
     ${wood?`float grain2=texture2D(revMap,p.xy*vec2(.22,.015)).r-.19;
     diffuseColor.rgb*=clamp(.99+grain2*2.7,.76,1.17);
     diffuseColor.rgb+=smoothstep(.11,.18,g+grain)*vec3(.072,.048,.03);`:''}
     ${yard?`float d=${code};
     float s=1.-smoothstep(1.05,2.44,d+g*4.8+f*3.1);
     float tracks=1.-smoothstep(.038,.23,abs(d-.77+f*.42));
     vec3 dirt=mix(vec3(.221,.137,.066),vec3(.451,.342,.202),clamp(.52+g*2.8+grain*3.,.03,1.));
     diffuseColor.rgb=mix(diffuseColor.rgb,dirt*(1.-.23*tracks),s*.88*smoothstep(.71,.96,abs(normalize(cross(dFdx(p),dFdy(p))).y)));
     tone=clamp(tone+1.6*f+g*2.23,.51,1.37);`:''}
     ${yard&&key==='z'?`float base=length(p.xz-vec2(-19.,-149.5));
     float verge=1.-smoothstep(2.2,5.3,base+g*6.+f*4.);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.092,.047),verge*.64);
     float yardPath=abs(p.x+12.+.047*(p.z+44.)+3.1*sin(p.z*.053));
     float used=(1.-smoothstep(.2,1.48,yardPath+g*6.))*smoothstep(-146.,-131.,p.z)*(1.-smoothstep(-24.,-9.,p.z));
     diffuseColor.rgb=mix(diffuseColor.rgb,dirt,used*.38);`:''}
     diffuseColor.rgb*=tone;
     ${ign?`
     vec2 local=vec2(dot(p.xz,vec2(.96593,-.25882))-10.,dot(p.xz,vec2(-.25882,-.96593))-75.);
     vec2 uvIGN=local/640.+.5;
     float heightFactor=smoothstep(8.,58.,cameraPosition.y);
     float region=1.-smoothstep(.415,.499,max(abs(uvIGN.x-.5),abs(uvIGN.y-.5)));
     float houses=smoothstep(9.,14.,max(abs(p.x),abs(p.z)*1.44));
     float chimney=smoothstep(2.9,5.1,length(p.xz-vec2(-19.,-149.5)));
     vec3 rgb=texture2D(aerial,uvIGN).rgb;
     float extent=length(cameraPosition.xz-p.xz);
     float blend=max(heightFactor,.84*smoothstep(20.,57.,extent));
     diffuseColor.rgb=mix(diffuseColor.rgb,1.1*pow(rgb,vec3(2.15)),blend*region*houses*chimney);
     `:''}
    }`)
  }
 })
}
// A local construction kit for small structures, field equipment and hand props.
export function workshop(){
 const p=[],col=[],idx=[]
 function face(a,b,c,d,hex,m=1){
  const rgb=new T.Color(hex).multiplyScalar(m),k=p.length/3
  for(const v of [a,b,c,d]){p.push(...v);col.push(rgb.r,rgb.g,rgb.b)}
  idx.push(k,k+1,k+2,k,k+2,k+3)
 }
 function box(x,y,z,w,h,d,c){
  const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,t=z-d/2,v=z+d/2
  face([a,l,v],[b,l,v],[b,u,v],[a,u,v],c)
  face([b,l,t],[a,l,t],[a,u,t],[b,u,t],c,.91)
  face([b,l,v],[b,l,t],[b,u,t],[b,u,v],c,.91)
  face([a,l,t],[a,l,v],[a,u,v],[a,u,t],c)
  face([a,u,v],[b,u,v],[b,u,t],[a,u,t],c,1.08)
  face([b,l,v],[a,l,v],[a,l,t],[b,l,t],c,.66)
 }
 function rod(a,b,r,c,top=r,n=8){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),dir=B.clone().sub(A).normalize()
  const e=new T.Vector3(abs(dir.y)>.94?1:0,abs(dir.y)>.94?0:1,0).cross(dir).normalize(),u=dir.clone().cross(e)
  function pt(b,r,i){let v=tau*i/n;return b.clone().addScaledVector(e,r*cos(v)).addScaledVector(u,r*sin(v)).toArray()}
  for(let i=0;i<n;i++){
   let a1=pt(A,r,i),a2=pt(A,r,i+1),b1=pt(B,top,i),b2=pt(B,top,i+1)
   face(a1,a2,b2,b1,c,.92+.08*cos(i*2.4))
   face(b1,b2,b,b,c,1.12);face(a2,a1,a,a,c,.74)
  }
 }
 function bake(root,name,shadows=true){
  if(!p.length)return
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(col),3))
  g.setIndex(idx);g.computeVertexNormals()
  const obj=new T.Mesh(g,new T.MeshStandardMaterial({side:2,vertexColors:true,roughness:.88}))
  obj.name=name;obj.receiveShadow=true;obj.castShadow=shadows;root.add(obj);return obj
 }
 return {box,face,rod,bake}
}
function context(parent,key,past,elevation,r){
 const {face,box,rod,bake}=workshop()
 function building(x,z,w,d,h,kind){
  const y=elevation(x,z)-.04,t=y+h,u=t+d*(kind===1?.26:.32),l=x-w/2,b=x+w/2,a=z-d/2
  const wall=kind===1?0xb99c78:kind===2?0xc0ad8e:[0xa39373,0x99805e,0xc0ad85,0xb7af8e,0x907252][Math.floor(r()*5)]
  const roof=kind===1?0x845d49:past?[0x675042,0x76513d,0x8c5f47,0x70544a][Math.floor(r()*4)]:0x9d7060
  const step=kind===1?3.1:2.05,tint=past?0x554634:0x35585a
  box(x,y-.22,z,w+.14,.97,d+.14,0x8a7961)
  box(x,y+h/2,z,w,h,d,wall)
  for(let s of [-1,1]){
   const f=z+s*d/2,v=f+s*.55
   face([l-.37,t-.12,v],[b+.37,t-.12,v],[b+.37,u,z],[l-.37,u,z],roof,.98)
   box(x,t-.14,v,w+.81,.115,.14,0x675344)
   face([x+s*w/2,t-.04,a],[x+s*w/2,t-.04,a+d],[x+s*w/2,u,z],[x+s*w/2,u,z],wall)
   let n=Math.max(2,Math.floor(w/step))
   for(let j=0;j<n;j++){
    const q=l+(j+.5)*w/n,high=kind===1?h*.69:1.41,base=j===0?.14:h*.29
    box(q,y+base+high*.5,f,.88,high,.11,0x332a21)
    box(q,y+base+high+.06,f,1.15,.095,.2,0xd4c19e)
    for(let i of [-1,1])box(q+i*.645,y+base+high*.5,f,.408,high,.1,tint)
   }
   if(kind===1||kind===0){
    for(let j=0;j<=n;j++)box(l+w*j/n,y+h*.438,f+s*1.12,.124,h*.906,.123,0x63442c)
    face([l-.2,t-.34,f],[b+.2,t-.34,f],[b+.2,t-.65,f+s*1.43],[l-.2,t-.65,f+s*1.43],roof)
   }
   if(key!=='f')for(let q=l;q<b;q+=.49)rod([q,t-.11,v],[q,u+.015,z],.026,0x886354,.023,4)
  }
  box(x,u,z,w+1,.136,.19,0x593e32)
 }
 function fence(x,z,n,spacing=2.3){
  for(let i=0;i<=n;i++){
   const X=x+i*spacing,y=elevation(X,z)
   box(X,y+.51,z,.13,1.11,.139,0x614d39)
   if(i)for(let v of [.37,.83])rod([X,y+v,z],[X-spacing,elevation(X-spacing,z)+v,z],.044,0x957653,.04,5)
  }
 }
 if(key==='p'){
  for(let [x,z,w] of [[-21,6,8],[-32,5,7],[20,5,7],[29,5.7,6],[-24,22,6],[-14,23,7],[14,23,7],[25,24,8],[-12,-22,7],[21,-16,8]]){
   building(x,z,w,4.7,2.85+r()*.77,0);fence(x-w*.64,z+(z>15?-5:5),4)
  }
 }else if(key==='z'){
  fence(-28,15.2,10);fence(4.2,15.2,11)
  if(past){
   // The mill footprint and rail alignment have no survey. Keep them away from the residential courtyard.
   building(-20,-167,27,10,6.1,1);building(-37,-130,19,10,5.36,1);building(-46,-149,11,8,3.7,1)
   for(let i of [-1,1])rod([-88,.56,-119+i*.53],[-8,.56,-119+i*.53],.059,0x4c4239,.058,4)
   for(let x=-87;x<-8;x+=.86)box(x,.5,-119,.19,.132,1.7,0x5c4832)
  }
 }else if(key==='m'){
  if(past){building(24,-14,18,8,4.3,1);building(23,-23,18,8,3.6,1);building(38,-24,8,6,3,0)}
  fence(-27,13,9);fence(7,14,9)
 }else if(key==='t'){
  fence(-61,36,19);fence(24,-45,15)
 }else if(key==='b'){
  fence(-77,-51,20)
  if(past)for(let j=0;j<4;j++)building(-67+j*11,-29,6,4.2,2.76,0)
 }else if(key==='f'){
  for(let j=0;j<4;j++)for(let i=0;i<9;i++){
   let x=-93+18*i+3*r(),z=-88-17*j+r()*5
   building(x,z,8+r()*4,6+r()*3,3+r()*4,2)
  }
 }
 bake(parent,'Abords_interpretés')
}

