import * as T from './three.mjs'
import {sol} from './hauteurs.js'
export function siege(scene){
 const group=new T.Group();scene.add(group);group.visible=false
 const box=new T.BoxGeometry(1,1,1)
 // Coques effilées, ponts, haubans et voiles gonflées. Gabarits illustratifs.
 function shipModel(rigging){
  const pos=[],rgb=[],idx=[]
  function face(a,b,c,d,hex,v=1){
   const q=new T.Color(hex).multiplyScalar(v),i=pos.length/3
   for(let p of [a,b,c,d]){pos.push(...p);rgb.push(q.r,q.g,q.b)}
   idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  function line(a,b,w,col=0x39251a){
   const A=new T.Vector3(...a),B=new T.Vector3(...b),u=B.clone().sub(A).normalize()
   const v=u.clone().cross(new T.Vector3(1,.02,.02)).normalize().multiplyScalar(w),t=u.clone().cross(v)
   for(let k of [v,t])face(A.clone().sub(k).toArray(),A.clone().add(k).toArray(),B.clone().add(k).toArray(),B.clone().sub(k).toArray(),col)
  }
  const wood=0x5c3923
  const side=(s,t,h)=>[s*(4.4-Math.pow(Math.abs(t),3)*(t>0?4.22:1.75))*(.84+.16*Math.sin(.28+h*.58)),h+(t<0?2.12:.9)*t**4,t*19+Math.max(0,h-2)*t*.26]
  const bands=[[-3,1.9,0x33231b],[1.9,2.52,0xc98e4c],[2.52,3.54,wood],[3.54,3.82,0xdfb774],[3.82,4.35,0x39231d]]
  for(let i=0;i<32;i++){
   let t=i/16-1,n=t+1/16
   for(let s of [-1,1])for(let [h,l,col] of bands)
    face(side(s,t,h),side(s,t,l),side(s,n,l),side(s,n,h),col)
   face(side(-1,t,4.33),side(1,t,4.33),side(1,n,4.33),side(-1,n,4.33),0x926849)
  }
  for(const t of [-1,1])for(const [h,l,col] of bands)
   face(side(-1,t,h),side(1,t,h),side(1,t,l),side(-1,t,l),col)
  for(const j of [-1,0,1]){
   const h=j>0?25:j<0?21:29,z=j*10
   line([0,4,z],[0,h+1.3,z],.22,wood)
   for(let s of [-1,1])for(let i=0;i<3;i++)line([s*3.1,4.7,z-2+i*1.72],[0,h*.81,z],.032)
   if(j<1)line([0,h,z],[0,j<0?28:24,z+10],.034)
   for(let m=0;m<3;m++){
    const y=h-.62-m*(h-5.3)/3,w=(3.6+1.43*m)*(j<0?.74:1),L=(h-5.5)/3-.22
    const sail=(u,v)=>[u*w*(.96+.12*v),y-v*L-Math.cos(u*1.57)*.32*v,z+.1+Math.sin(v*Math.PI*.85)*(1.12-.72*u*u)+u*w*rigging]
    line(sail(-1.09,0),sail(1.09,0),.108,wood)
    for(let i=-6;i<6;i++)for(let n=0;n<6;n++)face(sail(i/6,n/6),sail((i+1)/6,n/6),sail((i+1)/6,(n+1)/6),sail(i/6,(n+1)/6),0xf3e7c7,(i%3===0?.95:1)*(.87+.09*m))
    for(let s of [-1,1])line(sail(s,0),[s*3.4,4.6,z-3],.026)
   }
  }
  line([0,4,12],[0,9.5,26],.15,wood);line([0,9.5,26],[0,24,10],.05)
  face([0,21,11],[0,10,23],[0,9,22],[0,10,12],0xf1dfbc)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3))
  g.setAttribute('color',new T.BufferAttribute(new Float32Array(rgb),3));g.setIndex(idx);g.computeVertexNormals()
  return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:2,roughness:.94}))
 }
 const ships=[]
 for(let i=0;i<3;i++){
  const ship=shipModel(.48-i*.12);ship.position.set([-430,-600,-690][i],-36.5,[60,-90,150][i])
  ship.rotation.y=.23-i*.37
  ship.name='Navire_'+i;ships.push(ship);group.add(ship)
 }
 const smoke=[]
 const cv=document.createElement('canvas');cv.width=cv.height=128;const ctx=cv.getContext('2d')
 for(let j=0;j<90;j++){
  const x=64+(Math.random()-.5)*56,y=64+(Math.random()-.5)*56,g=ctx.createRadialGradient(x,y,0,x,y,32)
  g.addColorStop(0,'rgba(255,255,255,.21)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 }
 const tex=new T.CanvasTexture(cv)
 for(let j=0;j<30;j++){
  const ob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,color:j%2?0xa9a294:0xd9d3c4,depthWrite:false,transparent:true}))
  smoke.push(ob);group.add(ob)
 }
 const light=new T.MeshBasicMaterial({color:0xffbb5c})
 const path=Array.from({length:43},(_,i)=>{
  const marker=new T.Mesh(box,light);group.add(marker);return marker
 })
 return {show(j,tm,cam){
  group.visible=true
  ships.forEach((s,i)=>{s.visible=j<2;s.rotation.x=.018*Math.sin(i+tm);s.position.z=[60,-90,150][i]+Math.sin(tm*.13+i)*4})
  smoke.forEach((s,i)=>{
   s.visible=j>=0&&j<2
   if(!s.visible)return
   const age=(i/30+tm*.22)%1
   const [x,y,z]=j===0?(i%2?[-80,2.2,131]:[-81,2.2,145]):[[-70,5,120],[-20,4,60],[-60,4,140]][i%3]
   s.position.set(x+(j?10:-17)*age,y+age*(j?20:8),z+Math.sin(i*28)*age*8);s.scale.setScalar(3+17*age);s.material.opacity=.61*(1-age);s.quaternion.copy(cam.quaternion)
  })
  path.forEach((obj,i)=>{
   obj.visible=j===2
   const a=(i/43+tm*.086)%1
   const x=30+a*34,z=88+a*22+Math.sin(a*5)*3;obj.position.set(x,sol(x,z)+.9+Math.sin(a*3.14)*.19,z)
   obj.scale.setScalar(.42+.24*(((i%6)/6)))
  })
 }}
}
