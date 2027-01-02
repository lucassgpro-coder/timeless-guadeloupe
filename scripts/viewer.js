import {masque,regard} from './fort.js'
import * as T from './three.mjs'
import {OrbitControls,GLTFLoader,MeshoptDecoder} from './three.mjs'
import {outdoors,radius,ground} from './landscape.js'
import {trail,eye,walkable,sequence} from './routes.js'
import {cast} from './people.js'
import {siege} from './siege.js'
import {PIED,HAUTEUR} from './zevallos.js'
const points={
 "p":[["Ensemble",[27,21,40],[0,2.4,3],39],["Cour",[3.24,1.02,0.55],[-2.8,2.42,2.57],69],["Cellules",[1,35,10],[0,0,0],46],["Entrée",[-7.3,1.73,17],[-1.6,2.36,7.3],49]],
 "z":[["Ensemble",[20,15,37],[0,5.9,0],39],["Galeries",[-9,4.2,20],[-2,5.25,3],36],["Ferronnerie",[6.8,7.5,10],[3.4,6.42,4.95],36],["Toiture",[14,23,20],[0,8,0],48]],
 "m":[["Ensemble",[34,34,92],[-24,4,-26],41],["Baie",[-7,3.8,15],[0,5.02,0],38],["Moulin à bêtes",[2,8,36],[-20,2,14],46],["Sucrerie",[-8,7.5,58],[-34,3,16],44],["Cases",[14,13,-142],[-44,6,-182],48],["Coiffe",[4.5,13,16],[0,11.3,0],42],["Tour",[11,23,-12],[0,6.6,0],45]]
}

Object.assign(points,{
 b:[['Ensemble',[52,59,103],[0,3,-2],40],['Voies',[19,4,22],[1,3,7],38],['Usine',[-24,22,32],[-3,6,-10],47],['Direction',[39,8,4],[30,4,-11],53]],
 t:[['Ensemble',[92,58,112],[-4,2,6],39],['Moulin',[34,8,20],[13,6,-2],43],['Sucrerie',[30,9,12],[-2,4,50],46],['Écurie',[-62,4.5,-104],[-44,2.5,-82],44]],
 f:[['Ensemble',[-190,118,250],[-2,0,42],39],['Caserne',[-36,5.2,88],[-14,4.2,40],50],['Batteries',[-59.5,4.0,153.2],[-72,1.4,144.8],54],['Poterne',[44,7.2,101],[27.5,6.0,86.4],50]]
})
Object.assign(points,{
 a:[['Ensemble',[46,165,262],[4,0,2],46],['Le marché',[-111.5,7.4,5],[-146,2.4,-17],58],['La place de la Victoire',[48,12,110],[92,1.5,42],54],['La darse',[36,13,58],[66,-1,122],52],['Maison Karukéra',[-7,2.6,42],[4.5,2.9,14],46]],
 c:[['Ensemble',[-236,140,166],[14,-6,0],50],['Le marché',[166.5,5.6,183.5],[138,2.2,181],62,[92,30,238]],['Le cours Nolivos',[-34,15,-112],[-96,1,-190],50],['L’appontement',[-104,7,-158],[-158,-1,-112],50]],
 g:[['Ensemble',[92,60,104],[-14,3,-6],43],['La cour à cannes',[48,11,46],[-12,4,0],48],['Les moulins',[-29.4,3.4,-43],[-26.4,2.2,-22],64],['La distillerie',[-44,10,-24],[-79,3,-47],46]]
})
// Centre des ombres portées : celui dont on regarde le quartier
const FOYERS={a:[[-150,2,-16],[120,2,-28],[62,0,92],[20,0,-30]],c:[[142,2,185],[-88,2,-178],[-150,0,-112],[20,0,-20]],g:[[-10,4,-4],[-72,3,-44]]}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
async function clean(glb,name,signal){
 const scan=glb.scene.getObjectByName('Scan_REV')
 if(!scan)return
 const res=await fetch('assets/'+name+'.mask',{signal})
 if(!res.ok)throw Error('Filtre de maillage absent')
 const buf=new Uint32Array(await res.arrayBuffer())
 // REV5 GLBs already carry the repaired indices. The sidecar only restores
 // original capture triangles while viewing the isolated survey.
 if(buf[0]===0x52455635){
  let k=2,part=0
  scan.traverse(o=>{
   if(!o.isMesh)return
   const geo=o.geometry,idx=geo.index.array,faces=buf[k++],holes=buf[k++]
   if((faces-holes)*3!==idx.length)throw Error('Relevé et compléments incompatibles')
   const ids=buf.subarray(k,k+holes);k+=holes
   const raw=new idx.constructor(faces*3)
   let from=0,to=0
   for(const f of ids){
    const count=f*3-to
    raw.set(idx.subarray(from,from+count),to)
    raw.set(buf.subarray(k,k+3),f*3)
    k+=3;from+=count;to=f*3+3
   }
   raw.set(idx.subarray(from),to)
   o.userData.cleanIndex=geo.index;o.userData.rawIndex=new T.BufferAttribute(raw,1);part++
  })
  if(k!==buf.length||part!==buf[1])throw Error('Index du relevé incomplet')
  return
 }
 let i=1
 scan.traverse(obj=>{
  if(!obj.isMesh)return
  const mesh=obj.geometry,idx=mesh.index.array,faces=buf[i++],missing=buf[i++]
  if(faces*3!==idx.length)throw Error('Topologie inattendue')
  const ids=buf.subarray(i,i+missing),out=new idx.constructor(idx.length-3*missing)
  let a=0,b=0
  for(let n of ids){out.set(idx.subarray(a,n*3),b);b+=n*3-a;a=n*3+3}
  out.set(idx.subarray(a),b);obj.userData.rawIndex=mesh.index;mesh.setIndex(new T.BufferAttribute(out,1));obj.userData.cleanIndex=mesh.index;i+=missing
 })
}
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
function positionChimney(root,chimney){
 chimney.name='Grande_Cheminee'
 chimney.position.set(-19,PIED,-149.5);chimney.scale.setScalar(HAUTEUR/17)
 root.add(chimney)
}
function clear(scene){
 const resources=new Set()
 scene?.traverse(ob=>{
   if(ob.shadow)ob.shadow.dispose()
   if(!ob.isMesh)return
   resources.add(ob.geometry)
   for(let material of [].concat(ob.material)){
    resources.add(material)
    Object.values(material).forEach(t=>{if(t?.isTexture)resources.add(t)})
   }
 })
 for(let t of resources){t.dispose();if(t.isTexture)t.image?.close?.()}
}

function build(glb,key,past,refresh){
 const scene=new T.Scene(),group=glb.scene
 scene.add(group)
 group.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=true;o.receiveShadow=true
  if(past&&key==='f'&&o.name.startsWith('Palmes_de_cour'))o.visible=false
  if(o.material.vertexColors&&!/Fonte_|Auvent_|Futs_|Menuiserie/.test(o.name))o.material.roughness=.91
  if(o.name.startsWith('Fonte_'))o.material.side=2
  if(o.material.map){
   o.material.map.anisotropy=8
   // The scan already contains baked light and contact shadows.
   if(/Photogrammétrie REV|REV_Poing|REV_Visage/.test(o.material.name)){
    o.material.emissiveMap=o.material.map;o.material.emissive.setRGB(.24,.24,.24)
    o.material.color.multiplyScalar(.77)
   }
  }
  if(o.material.normalMap)o.material.normalScale.multiplyScalar(.62)
 })
 const keyLight=new T.DirectionalLight(past?0xffdfae:0xfff0d9,past?2.45:2.06)
 const R=radius[key];keyLight.position.set(1.48*R,1.91*R,1.07*R);keyLight.target.position.set(0,4,0)
 keyLight.castShadow=true
 const shadow=keyLight.shadow
 shadow.autoUpdate=false;shadow.needsUpdate=true
 const extent=R*1.26
 shadow.mapSize.setScalar(window.innerWidth<700?1024:2048)
 Object.assign(shadow.camera,{left:-extent,right:extent,bottom:-extent,top:extent,near:1,far:R*5.7})
 shadow.camera.updateProjectionMatrix();shadow.normalBias=R*.00065;shadow.bias=-.00022
 const rim=new T.DirectionalLight(0xd0eaff,.88)
 rim.position.set(-5,5,-7)
 scene.add(keyLight,keyLight.target,rim,new T.HemisphereLight(0xfafaff,0xd1bea8,1.76))
 const world=outdoors(scene,key,past,refresh)
 // sans mipmaps, la couture du ciel panoramique disparaît
 scene.traverse(o=>{const p=o.material?.uniforms?.picture?.value;if(p){p.generateMipmaps=false;p.minFilter=1006}})
 const people=cast(scene,key,past,group)
 world.finish(group)
 world.finish(people.group)
 const story=key==='f'&&past?siege(scene):null
 let mixer=null
 if(glb.animations.length){
  mixer=new T.AnimationMixer(group);mixer.clipAction(glb.animations[0]).play()
 }
 return {keyLight,scene,group,world,story,people,shadow,mixer,roof:group.getObjectByName('Toitures_PetitCanal'),scan:group.getObjectByName('Scan_REV')}
}
export function visit(container,key,onLost,project){
 let render=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 render.shadowMap.enabled=true;render.shadowMap.type=T.PCFSoftShadowMap
 const dom=render.domElement
 dom.setAttribute('aria-label','Maquette 3D interactive. Les flèches permettent de tourner autour du monument.')
 dom.tabIndex=0
 dom.addEventListener('webglcontextlost',onLost)
 container.append(dom)
 const cam=new T.PerspectiveCamera(39,1,radius[key]>50?.12:.035,1700)
 const ctl=new OrbitControls(cam,dom)
 ctl.enableDamping=true;ctl.dampingFactor=.085;ctl.autoRotateSpeed=.9
 ctl.minDistance=.5;ctl.maxDistance=key==='z'?355:radius[key]*6.4;ctl.zoomToCursor=true;ctl.screenSpacePanning=true
 let epoch=0,split=false,cut=.5,closing=false,raf,last=0,dirty=true,vu=true,view=0,width=0,height=0,turn=false,open=false,solo=false
 let ombreM=0,showPeople=document.querySelector('#figures').getAttribute('aria-pressed')==='true',tick=0,sceneTime=0
 let stackData
 let versions=[null,null],inFlight=[null,null],abort=new AbortController()
 const mark=()=>{dirty=true}
 let initialized=false,walking=-1,chapter=-1,yaw=0,pitch=0,held=new Set(),drag=null,begun=0,overlay,play=true
 function ghost(){
   if(reduced||!versions[epoch]||closing)return
   overlay?.remove()
   const over=document.createElement('canvas');overlay=over
   over.width=Math.min(1728,dom.width);over.height=Math.round(dom.height*over.width/dom.width);over.className='ghost'
   render.render(versions[epoch].scene,cam)
   over.getContext('2d').drawImage(dom,0,0,over.width,over.height);container.append(over)
   const anim=over.animate([{opacity:1,filter:'none'},{opacity:.64,filter:'sepia(.26) brightness(1.11)',offset:.42},{opacity:0,filter:'sepia(.24) brightness(1.2) blur(4px)'}],{duration:1380,easing:'ease-in-out'})
   anim.onfinish=()=>over.remove()
 }
 const lim=(v,lo,hi)=>Math.max(lo,Math.min(v,hi))
 function look(){
   cam.rotation.order='YXZ';cam.rotation.set(pitch,yaw,0,'YXZ');mark()
 }
 function manual(pos,aim,fov){
   ctl.enabled=false;ctl.autoRotate=false;cam.clearViewOffset()
   cam.position.fromArray(pos);cam.lookAt(...aim);cam.fov=fov;cam.updateProjectionMatrix()
   cam.rotation.reorder('YXZ');pitch=cam.rotation.x;yaw=cam.rotation.y;look()
 }
 function move(dt){
   const d=(...keys)=>Number(keys.some(k=>held.has(k)))
   const dz=d('z','w','arrowup')-d('s','arrowdown')
   const dx=d('d','arrowright')-d('q','a','arrowleft')
   if(!(dx||dz))return
   let v=dt*(radius[key]>50?3.9:1.75)/(Math.hypot(dx,dz)||1)
   const p=cam.position,x=p.x+v*(dx*Math.cos(yaw)-dz*Math.sin(yaw)),z=p.z-v*(dz*Math.cos(yaw)+dx*Math.sin(yaw))
   if(walkable(key,walking,x,p.z))p.x=x
   if(walkable(key,walking,p.x,z))p.z=z
   p.y=eye(key,walking,p.x,p.z,epoch);mark()
 }
 const keypress=(e)=>{
   if(walking<0||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||e.target.getAttribute?.('role')==='slider')return
   const c=e.key.toLowerCase();if(['q','a','z','w','s','d','arrowup','arrowleft','arrowright','arrowdown'].includes(c)){
    e.preventDefault();if(e.type==='keydown')held.add(c);else held.delete(c)
   }
 }
 const listen=(el,k,fn)=>el.addEventListener(k,fn,{signal:abort.signal})
 listen(window,'keydown',keypress);listen(window,'keyup',keypress);listen(window,'blur',()=>held.clear())
 // le décor se charge après la scène : on redessine même sans personnages animés
 listen(window,'decor-pret',()=>{versions.forEach(v=>{if(v)v.shadow.needsUpdate=true});mark()})
 listen(dom,'pointerdown',e=>{if(walking>=0){dom.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}})
 listen(dom,'pointermove',e=>{if(walking<0||!drag)return
  yaw-=(e.clientX-drag[0])*.005;pitch=lim(pitch-(e.clientY-drag[1])*.005,-1.24,1.35);drag=[e.clientX,e.clientY];look()})
 for(const k of ['pointerup','pointercancel','lostpointercapture'])listen(dom,k,()=>drag=null)
 function step(i){
  stopFlight();ghost();chapter=-1;walking=i;held.clear()
  const [,pos,aim]=trail[key][i]
  manual([pos[0],eye(key,i,pos[0],pos[2],epoch),pos[2]],aim,cam.aspect<1?79:66)
 }
 function stage(i){
  stopFlight();ghost();walking=-1;chapter=i;begun=performance.now();held.clear()
  const [,,pos,aim]=sequence[i];manual(pos,aim,cam.aspect<1?76:52)
 }

 ctl.addEventListener('change',mark)
 function reset(num=0){
  stopFlight();walking=chapter=-1;held.clear();drag=null;ctl.enabled=true;versions[1]?.story?.show(-1,0,cam);view=num
  const [,past,aim,fov,today]=points[key][num],pos=!epoch&&!split&&today||past
  const full=num===0&&!/[ac]/.test(key)||(key==='p'&&num===2)
  ctl.maxPolarAngle=full?Math.PI*.499:Math.PI*.82
  const auto=ctl.autoRotate
  ctl.autoRotate=false;ctl.reset()
  ctl.target.fromArray(aim);cam.position.fromArray(pos)
  const portrait=cam.aspect<.94
  cam.fov=full?fov:Math.min(89,fov*(portrait?1.27:1))
  const factor=full?Math.max(radius[key]>50?1.07:key==='m'?1.13:1.05,(key==='m'?.93:1.30)/cam.aspect):1
  cam.position.sub(ctl.target).multiplyScalar(factor).add(ctl.target)
  cam.clearViewOffset()
  if(full)cam.setViewOffset(width,height,0,height*(portrait?.024:key==='p'&&num===0?.046:.024),width,height)
  cam.updateProjectionMatrix();ctl.update();ctl.autoRotate=auto;mark()
 }
 function fit(){
  width=container.clientWidth;height=container.clientHeight
  if(!width||!height)return
  const prev=cam.aspect;cam.aspect=width/height;cam.updateProjectionMatrix()
  render.setPixelRatio(Math.min(window.devicePixelRatio,1.6));render.setSize(width,height)
  if(walking>=0||chapter>=0){cam.fov=walking>=0?(cam.aspect<1?79:66):(cam.aspect<1?76:52);cam.updateProjectionMatrix();mark();return}
  if(feature){frame(...feature);return}
  if(Math.abs(prev-cam.aspect)>.1)reset(view);else if(cam.view?.enabled)cam.setViewOffset(width,height,0,height*(cam.aspect<.94?.024:key==='p'&&view===0?.046:.024),width,height);mark()
 }
 let flight=null,feature=null
 const ro=new ResizeObserver(fit);ro.observe(container);fit();reset()
 // rien n'est calculé quand la vue sort de l'écran
 const io=new IntersectionObserver(l=>{vu=l[l.length-1].isIntersecting;if(vu)mark()});io.observe(container)
 // Interpolate the camera and its target together. Pointer input always takes priority.
 function stopFlight(){flight=null;feature=null}
 ctl.addEventListener('start',stopFlight)
 function frame(pos,aim){
   if(walking>=0||chapter>=0)return
   feature=[pos,aim]
   const domain=key==='z'&&aim[2]===-68
   const chimney=key==='z'&&aim[2]===-149.5
   if(domain&&width<960){pos=[32,140,96];aim=[-9,1,-57]}
   ctl.autoRotate=false;ctl.enabled=true;ctl.maxPolarAngle=Math.PI*.84
   cam.clearViewOffset()
   // Keep the selected feature in the open part of the view above the caption.
   if(width<=620){
     const top=height<550?49:109
     const bottom=height<550?214:310
     const shift=Math.min(.235*height,(bottom-top)*.5)
     cam.setViewOffset(width,height,0,shift,width,height)
   }
   if(domain&&width<=620)cam.setViewOffset(width,height,0,height*.146,width,height)
   if(width>=960&&domain)cam.setViewOffset(width,height,-Math.min(width*.133,160),height*.015,width,height)
   const target=new T.Vector3(...aim),end=new T.Vector3(...pos)
   const factor=domain?(width<960?1.245:Math.max(1,1.82/cam.aspect)):cam.aspect<.86?Math.min('ac'.includes(key)?1.1:1.7,.88/cam.aspect):chimney&&aim[1]<10?1.125:1
   end.sub(target).multiplyScalar(factor).add(target)
   const arc=key==='z'?Math.max(0,Math.abs(cam.position.z-end.z)-55)*.32:0
   flight={arc,p:cam.position.clone(),t:ctl.target.clone(),f:cam.fov,target,end,start:performance.now()}
   mark()
 }
 function animateFrame(now){
   const f=flight, u=reduced?1:lim((now-f.start)/890,0,1),t=u*u*(3-2*u)
   cam.position.lerpVectors(f.p,f.end,t);cam.position.y+=4*f.arc*t*(1-t);ctl.target.lerpVectors(f.t,f.target,t)
   cam.fov=f.f+(cam.aspect<.86?('ac'.includes(key)?74:59)-f.f:44-f.f)*t
   cam.updateProjectionMatrix();ctl.update();mark()
   if(u===1)flight=null
 }
 function draw(now){
  if(closing)return
  raf=requestAnimationFrame(draw)
  const dt=Math.min(.075,(now-last)/1000);last=now
  if(document.hidden||!vu||document.querySelector('dialog[open]'))return
  if(flight)animateFrame(now)
  else if(walking>=0)move(dt)
  else if(chapter>=0){
    const sec=reduced?2:(now-begun)/1000
    const [,,pos,aim]=sequence[chapter]
    cam.position.fromArray(pos).lerp(new T.Vector3(...aim),.11*(1-Math.cos(Math.min(1,sec/12)*Math.PI)))
    cam.lookAt(...aim)
    versions[1]?.story?.show(chapter,sec,cam);if(!reduced||dirty)mark()
  } else ctl.update(dt)
  if(turn&&versions[1]&&(epoch===1||split)){versions[1].mixer?.update(dt);if(now-ombreM>160){ombreM=now;versions[1].shadow.needsUpdate=true}mark()}
  if(!versions[epoch])return
  const poseNow=showPeople&&(chapter<0||key==='f')&&!solo&&!reduced&&!turn&&(now-tick>1000/25)
  if(poseNow||turn&&!reduced){sceneTime+=Math.min(.08,(now-tick)/1000);tick=now;mark()}
  if(!dirty)return
  regard.copy(cam.position)
  const ombres=key==='f'&&innerWidth<760?4:10
  for(const i of split?[0,1]:[epoch]){
   const cast=versions[i]?.people
   if(/[pmtacg]/.test(key))versions[i].scene.fog.density=.0011
   if(key==="f")versions[i].scene.fog.density=innerWidth<760?.00048:.0011
   if(!cast)continue
   if(FOYERS[key]){
    const {keyLight:light,shadow}=versions[i],d=([x,,z])=>Math.hypot(cam.position.x-x,cam.position.z-z)*.6+Math.hypot(ctl.target.x-x,ctl.target.z-z),ici=FOYERS[key].reduce((b,f)=>d(f)<d(b)?f:b)
    if(light.userData.lieu!==ici){light.userData.lieu=ici;const R=radius[key];light.target.position.set(...ici);light.position.set(ici[0]+1.48*R,ici[1]+1.91*R,ici[2]+1.07*R);light.target.updateMatrixWorld();shadow.needsUpdate=true}
   }
   if(key==='z'){
    const {keyLight:light,shadow}=versions[i]
    versions[i].scene.fog.density=.0011
    // l'ombre portée suit l'endroit visité : maison, cheminée, cour à cannes, champ
    const lieux=[[0,4,0],[-19,3,-149.5],[9,0,-122],[113,1,-59]],ici=walking===5?1:lieux.reduce((b,[x,,z],n)=>{const a=Math.hypot(cam.position.x-x,cam.position.z-z)+Math.hypot(ctl.target.x-x,ctl.target.z-z);return a<b[0]?[a,n]:b},[1e9,0])[1]
    if(light.userData.lieu!==ici){
     light.userData.lieu=ici
     light.target.position.set(...lieux[ici])
     light.position.copy(light.target.position).add(new T.Vector3(...(i?[-17.4,24.6,14.6]:[23.68,26.56,17.12])))
     light.target.updateMatrixWorld()
     shadow.needsUpdate=true
    }
   }
   const showing=showPeople&&!solo&&chapter<(key==='f'?3:0)
   if(cast.group.visible!==showing||showing&&Math.floor(sceneTime*ombres)!==versions[i].shadowFrame){
    versions[i].shadow.needsUpdate=true;versions[i].shadowFrame=Math.floor(sceneTime*ombres)
   }
   cast.group.visible=showing
   if(cast.group.visible)cast.update(sceneTime)
   if(i===1&&chapter<0){
    versions[1].story?.show(-1,sceneTime,cam)
    if(cast.group.visible&&key==='b')versions[1].shadow.needsUpdate=true
   }
  }
  dirty=false
  if(project){
   cam.updateMatrixWorld()
   const dir=cam.getWorldDirection(new T.Vector3())
   project((a)=>{
    const v=new T.Vector3(...a).project(cam)
    if(v.z>1||v.z< -1||Math.abs(v.x)>1||Math.abs(v.y)>1)return null
    return [(v.x+1)*width*.5,(1-v.y)*height*.5]
   },width,height,cam.position,dir,ctl.target,walking>=0||chapter>=0,key==='f'?a=>masque(epoch,cam.position,a):null)
  }
  if(split&&versions[0]&&versions[1]){
    let x=Math.round(width*cut)
    render.setScissorTest(true)
    render.setScissor(0,0,x,height);render.render(versions[0].scene,cam)
    render.setScissor(x,0,width-x,height);render.render(versions[1].scene,cam)
    render.setScissorTest(false)
  }else render.render(versions[epoch].scene,cam)
 }
 raf=requestAnimationFrame(draw)
 async function get(i,progress){
  if(versions[i])return
  if(!inFlight[i])inFlight[i]=(async()=>{
    if(FOYERS[key]){progress(60);versions[i]=build({scene:new T.Group(),animations:[]},key,i,mark);return}
    const hd=(key==='z'||key==='p'&&!i&&container.clientWidth>=800)&&!navigator.connection?.saveData
    const model=key+(key==='z'?0:i)+(hd?'-photo':'')
    const resp=await fetch('assets/'+model+'.glb',{signal:abort.signal})
    if(!resp.ok)throw Error('Modèle indisponible')
    const size=Number(resp.headers.get('content-length'));let buf
    if(resp.body&&size){
      let bytes=0,arr=[],stream=resp.body.getReader()
      while(true){let {done,value}=await stream.read();if(done)break
       arr.push(value);bytes+=value.length
       progress(Math.min(92,Math.round(bytes/size*92)))
      }
      buf=await new Blob(arr).arrayBuffer()
    }else buf=await resp.arrayBuffer()
    if(closing)return
    progress(94)
    const glb=await loader.parseAsync(buf,'')
    if(closing){clear(glb.scene);return}
    if(!i||key!=='z')await clean(glb,model,abort.signal)
    if(closing){clear(glb.scene);return}
    if(key==='z'){
     try{
      stackData??=fetch('assets/cheminee.glb',{signal:abort.signal}).then(response=>{
       if(!response.ok)throw Error('Scan de la cheminée indisponible')
       return response.arrayBuffer()
      })
      const data=await stackData
      if(closing){clear(glb.scene);return}
      progress(97)
      const stack=await loader.parseAsync(data,'')
      positionChimney(glb.scene,stack.scene)
     }catch(err){clear(glb.scene);stackData=null;throw err}
     if(closing){clear(glb.scene);return}
    }
    versions[i]=build(glb,key,i,mark)
  })().finally(()=>{inFlight[i]=null})
  await inFlight[i]
 }
 function modes(){
  const cur=versions[0],past=versions[1]
  if(cur&&cur.scan){
   cur.group.children.forEach(o=>o.visible=!solo||o.name==='Grande_Cheminee'||o===cur.scan||!!o.getObjectByName('Scan_REV'))
   cur.scan.traverse(o=>{if(o.userData.cleanIndex)o.geometry.setIndex(solo?o.userData.rawIndex:o.userData.cleanIndex)})
   cur.world.parent.visible=!solo;cur.shadow.needsUpdate=true
  }
  if(past?.roof){past.roof.visible=!open;past.shadow.needsUpdate=true}
  mark()
 }
 const rotateBy=(a,b)=>{
   const d=cam.position.clone().sub(ctl.target),s=new T.Spherical().setFromVector3(d)
   s.theta+=a;s.phi=T.MathUtils.clamp(s.phi+b,.02,ctl.maxPolarAngle)
   cam.position.setFromSpherical(s).add(ctl.target);ctl.update();mark()
 }
 dom.addEventListener('keydown',e=>{
  if(walking>=0||chapter>=0)return
  let v={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key]
  if(v){e.preventDefault();rotateBy(...v)}
 })
 return {
   async load(i,both,progress,valid){
    await get(i,progress)
    if(closing||!valid())return
    if(both)await get(1-i,progress)
    if(closing||!valid())return
    if(i!==epoch&&!both&&!split&&initialized)ghost()
    epoch=i;split=both;initialized=true
    if(walking>=0)cam.position.y=eye(key,walking,cam.position.x,cam.position.z,epoch)
    modes()
    progress(100)
   },
   figures(on){showPeople=on;mark()},frame,mark,step,stage,hold(k,on){if(on){held.add(k);move(.06)}else held.delete(k)},setCut(x){cut=x;mark()},
   options(opts){turn=opts.sails;open=opts.roof;solo=opts.isolate;modes()},
   zoom(f){stopFlight();cam.position.sub(ctl.target).multiplyScalar(f).add(ctl.target);ctl.update();mark()},
   rotate(yes){if(yes)stopFlight();ctl.autoRotate=yes;mark()}, reset,
   dispose(){if(closing)return;closing=true;abort.abort();ro.disconnect();io.disconnect()
    cancelAnimationFrame(raf);ctl.dispose();overlay?.remove();versions.forEach(v=>{v?.world.dispose();v?.mixer?.stopAllAction();clear(v?.scene)});dom.removeEventListener('webglcontextlost',onLost);render.dispose();render.forceContextLoss();dom.remove()}
 }
}
