import * as T from './three.mjs'
import {landscapeTexture,geom} from './landscape.js'
import {POING} from './fort.js'

// Local view from the REV panorama. The standalone panorama remains unmodified.
// No projection of another camera station onto the fort's approximate plan.
export function lookout(scene,group,world,sun,refresh){
 const shadow=sun.shadow
 const local=new T.Group();scene.add(local);local.visible=false;local.position.y=POING
 const tex=new T.Texture(),image=new Image()
 const sky=new T.ShaderMaterial({side:1,depthWrite:false,depthTest:false,
  uniforms:{capture:{value:tex},ready:{value:0}},
  vertexShader:'varying vec3 dir;void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}',
  fragmentShader:`varying vec3 dir;uniform sampler2D capture;uniform float ready;
  void main(){
   vec3 d=normalize(dir);
   vec2 axis=normalize(vec2(.67018,.74220));
   float phi=atan(dot(d.xz,vec2(-axis.y,axis.x)),dot(d.xz,axis));
   float u=.5+(phi+.35*sin(phi))/6.28318531;
   float lat=asin(clamp(d.y,-1.,1.))/3.14159265;
   float v=clamp(.496+lat,.405,.829);
   vec3 c=texture2D(capture,vec2(u,v)).rgb;
   // The centre of the photo contains the scanned bronze. Use only its flanks
   // as distant scenery so a second fist never appears when orbiting.
   float a=abs(u-.5);
   float weight=1.-smoothstep(.049,.073,a);
   vec3 left=texture2D(capture,vec2(.445-a*.38,v)).rgb;
   vec3 right=texture2D(capture,vec2(.555+a*.38,v)).rgb;
   c=mix(c,mix(left,right,smoothstep(.454,.546,u)),weight);
   c=mix(c,vec3(.67,.79,.92),smoothstep(.24,.39,lat));
   c=mix(vec3(.74,.82,.86),c,ready);
   gl_FragColor=vec4(c,1.);
  }`})
 const box=new T.Mesh(new T.BoxGeometry(1,1,1),sky)
 box.frustumCulled=false;box.renderOrder=-3000;local.add(box)
 image.onload=()=>{tex.image=image;tex.needsUpdate=true;sky.uniforms.ready.value=1;refresh()}
 image.src='assets/fort-360.webp'
 const g=new T.PlaneGeometry(34,34,72,72)
 g.rotateX(-Math.PI*.5)
 const map=landscapeTexture();map.repeat.set(5,5)
 const a=g.attributes.position
 const col=[]
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i),r=Math.hypot(x,z)
  const t=1-.47*Math.exp(-r*r/1.26)-.13*Math.exp(-((r-5.7)**2)*1.3)
  a.setY(i,groundLevel(-.74220*x+.67018*z,-.67018*x-.74220*z))
  col.push(t*1.04,t*1.26,t*.99)
 }
 g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(new Float32Array(col),3))
 const turf=new T.Mesh(g,new T.MeshStandardMaterial({map,vertexColors:true,roughness:1}))
 turf.position.set(78.452,0,28.6636);turf.receiveShadow=true;local.add(turf)
 surround(local);inscription(local)
 const status=document.createElement('span')
 status.id='scaleHint';status.textContent='Bronze · 3 m   /   Fond adapté du panorama REV'
 document.querySelector('#tour').append(status);status.hidden=true
 function set(active,figures){
  if(active===local.visible&&status.dataset.figures===String(figures))return
  status.dataset.figures=String(figures)
  status.textContent=figures?'Bronze 3 m   ·   Visiteuse 1,70 m   ·   Fond 360° adapté':'Bronze 3 m   ·   Fond 360° adapté'
  if(active===local.visible)return
  status.hidden=!active;local.visible=active
  world.parent.visible=!active
  group.children.forEach(o=>o.visible=!active||/Poing/.test(o.name))
 
  // Narrow the shadow frustum around the small sculpture while in the local view.
  const extent=active?12:128*1.26,h=active?34:128
  sun.position.set((active?78.452:0)+h*1.13,2.1*h+(active?POING:0),(active?28.6636:0)+h*1.2)
  sun.target.position.set(active?78.452:0,active?1.5+POING:4,active?28.6636:0)
  Object.assign(shadow.camera,{left:-extent,right:extent,bottom:-extent,top:extent,far:h*5.7})
  shadow.camera.updateProjectionMatrix();shadow.normalBias=active?.013:128*.0015
  shadow.needsUpdate=true
 }
 return {set,dispose(){tex.dispose();image.onload=null;status.remove()}}
}

// Repère local du cliché frontal. Les distances vers les chaînes ne sont pas levées.
export function surround(local){
 const {sin,cos,PI}=Math
 const at=(u,h,d)=>[78.452-.74220*u-.67018*d,h,28.6636+.67018*u-.74220*d]
 const steel=geom()
 // Potelets et chaînette suivant la rupture de pente visible sur la photo.
 const pts=[[-6,4.4],[-4.3,5.86],[-2.25,6.65],[.07,6.96],[2.5,6.9],[4.86,6.52],[7,5.62]]
 pts.forEach(([u,d],i)=>{
  const y=groundLevel(u,d)
  steel.tube(at(u,y-.055,d),at(u,y+.78,d),.028,.027,0x93938b,4)
  steel.tube(at(u,y+.755,d),at(u,y+.784,d),.031,.001,0xbab9ad,6)
  if(!i)return
  const [a,b]=pts[i-1],du=u-a,dd=d-b,len=Math.hypot(du,dd),loops=Math.ceil(len/.053)
  const p=t=>[a+t*du,b+t*dd]
  const pos=t=>{
   const [U,D]=p(t)
   return at(U,.716+(1-t)*groundLevel(a,b)+t*y-.84*t*(1-t),D)
  }
  for(let n=0;n<loops;n++){
   // Each link has its own tangent and alternating plane.
   const t=(n+.5)/loops
   const c=new T.Vector3(...pos(t)),dir=new T.Vector3(...pos(t+.01)).sub(new T.Vector3(...pos(t-.01))).normalize()
   const side=dir.clone().cross(new T.Vector3(0,1,0)).normalize()
   const up=side.clone().cross(dir).normalize()
   const b0=side.multiplyScalar(n%2?-.68:.73).addScaledVector(up,n%2?.73:.68)
   let prev
   for(let j=0;j<=8;j++){
    const angle=j*PI/4
    const q=c.clone().addScaledVector(dir,.035*cos(angle)).addScaledVector(b0,.015*sin(angle)).toArray()
    if(prev)steel.tube(prev,q,.0047,.0047,0xb5b6b0,4)
    prev=q
   }
  }
 })
 const links=steel.obj();links.name='Chaînes du talus · tracé indicatif'
 links.material.roughness=.53;links.material.metalness=.29;local.add(links)
}
// Flat beneath the measured sculpture and the visitor, falling away toward the fence.
export function groundLevel(u,d){
 const t=Math.max(0,Math.min(1,(d-2.95)/6.7))
 return .018-.57*t*t*(3-2*t)+.003*Math.cos(3*u+d)+.004*Math.sin(1.6*d)+.019*Math.max(0,Math.hypot(u,d)-8)
}

function inscription(parent){
 const c=document.createElement('canvas');c.width=2048;c.height=192
 const ctx=c.getContext('2d')
 ctx.font='italic 600 83px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle'
 ctx.fillStyle='#b2a877';ctx.fillText('Tu rêvais d’être libre et je te continue…',1024,99,1960)
 const map=new T.CanvasTexture(c);map.colorSpace='srgb';map.anisotropy=8
 const geo=new T.PlaneGeometry(7.7,.72,80,1),p=geo.attributes.position
 const R=5.65
 for(let i=0;i<p.count;i++){
  const t=p.getX(i)/R, u=R*Math.sin(t),d=-R*Math.cos(t)
  p.setXYZ(i,78.452-.74220*u-.67018*d,.46+p.getY(i),28.6636+.67018*u-.74220*d)
 }
 geo.computeVertexNormals()
 const letters=new T.Mesh(geo,new T.MeshBasicMaterial({map,side:2,transparent:true,opacity:.76,depthWrite:false}))
 letters.name='Vers de Paul Éluard · disposition interprétée'
 parent.add(letters)
}
