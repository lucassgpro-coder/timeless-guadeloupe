// REV · figures originales articulées. Unités locales en mètres, axe vertical Y.
// Positions de mise en scène, figures anonymes, rôles interprétés.
import * as T from './three.mjs'
import {workshop} from './landscape.js'
import {vie} from './vie.js'
import {fort,POING,VISAGE} from './fort.js'
import {zevallos} from './zevallos.js'
import {sol} from './hauteurs.js'
import {domaine} from './domaines.js'
import {regard} from './fort.js'
const {cos,sin,PI,abs}=Math
function joint(parent,x,y,z){
 const o=new T.Group();o.position.set(x,y,z);parent.add(o);return o
}
// Each rigid part is a single mesh. Sections run from bottom to top.
function tailor(group,material){
 const p=[],col=[],tri=[]
 function cut(tint,rows,x=0,z=0,n=12){
  const c=new T.Color(tint),start=p.length/3
  for(let i=0;i<rows.length;i++){
   const [y,a,b=a,offset=0,shift=0,fold=0]=rows[i]
   for(let j=0;j<n;j++){
    const t=j/n*2*PI,s=1+fold*cos(7*t+2*y)
    p.push(x+shift+a*cos(t)*s,y,z+offset+b*sin(t)*s)
    const v=(i===0?.73:i===1?.92:1)+.04*sin(3*t+y*13)
    col.push(c.r*v,c.g*v,c.b*v)
    if(i){
     const u=start+(i-1)*n+j,k=start+(i-1)*n+(j+1)%n
     tri.push(u,u+n,k,k,u+n,k+n)
    }
   }
  }
  const end=start+(rows.length-1)*n
  for(let j=1;j<n-1;j++)tri.push(start,start+j,start+j+1,end,end+j+1,end+j)
 }
 function oval(c,x,y,z,a,b,d,n=10){
  cut(c,[[-.99,.1],[-.72,.7],[-.28,.96],[.23,.97],[.7,.7],[.99,.1]].map(([h,r])=>[y+b*h,a*r,d*r]),x,z,n)
 }
 function sew(){
  const g=new T.BufferGeometry()
  for(const [name,data] of [['position',p],['color',col]])g.setAttribute(name,new T.BufferAttribute(new Float32Array(data),3))
  g.setIndex(tri);g.computeVertexNormals()
  const o=new T.Mesh(g,material);o.castShadow=o.receiveShadow=true;group.add(o)
 }
 return {cut,oval,sew}
}
function person(parent,past,feminine,scale,scheme,job){
 const mat=new T.MeshStandardMaterial({roughness:.89,vertexColors:true})
 const root=joint(parent,0,0,0),body=joint(root,0,.914,0),chest=joint(body,0,.10,0),head=joint(chest,0,.467,.012)
 root.scale.setScalar(scale/1.741)
 const [skin,hair]=[[0x85482d,0x211c1c],[0x613923,0x201916],[0xad6b46,0x2d211b],[0x73432d,0x251e19]][scheme%4]
 const top=job==='watch'?0x2a4057:job==='signal'?0x587584:job==='keys'?0x544e44:(past?[0xe0cfaa,0xeeddb7,0xa0adad,0xe7d6b7]:[0xe9a64a,0xe9e1d3,0x356070,0xb35434])[scheme%4]
 const bottom=job==='signal'?0x2d3e4c:job==='watch'?0xdbc9a7:past?(feminine?0x345060:0x544639):[0x293d48,0x4f706b,0x805939,0x213749][scheme%4]
 const leather=past?0x382a23:0x252327,trim=past?0x9d5031:0x30414d
 const skirt=past&&feminine
 {
  const {cut,oval,sew}=tailor(head,mat)
  cut(skin,[[.025,.031,.048,.045],[.047,.062,.07,.029],[.077,.077,.083,.012],[.139,.083,.098],[.186,.079,.091],[.219,.055,.061],[.23,.027,.035]],0,0,18)
  cut(skin,[[.094,.018,.014,.102],[.103,.016,.02,.105],[.139,.01,.009,.093]],0,0,10)
  oval(0x593027,0,.075,.096,.022,.004,.004)
  for(const sign of [-1,1]){
   oval(skin,.08*sign,.11,0,.012,.024,.016)
   oval(hair,.032*sign,.126,.089,.009,.004,.004)
   oval(hair,.033*sign,.14,.088,.021,.004,.006)
  }
  cut(hair,[[.069,.065,.044,-.045],[.14,.087,.078,-.027],[.174,.088,.101,-.008],[.207,.083,.093,-.012],[.242,.062,.073,-.015],[.26,.019,.02,-.015]],0,0,20)
  if(feminine){
   oval(hair,0,.192,-.11,.063,.071,.074,14)
   if(past){
    cut(0xbc6334,[[.15,.095,.113,-.014],[.18,.099,.115,-.014],[.23,.09,.10,-.01],[.265,.05,.06]],0,0,20)
    cut(0xe4b558,[[.176,.10,.118,-.013],[.189,.099,.117,-.012]],0,0,20)
    oval(0xc27742,.069,.235,.066,.059,.042,.044)
   }
  }else if(job==='signal'||job==='watch'||job==='keys'){
   cut(0x282728,[[.168,.101,.103],[.18,.113,.131,.035],[.191,.11,.112],[.24,.099,.094],[.268,.065,.061]],0,0,20)
   cut(job==='watch'?0x953929:0x51483e,[[.191,.113,.118],[.21,.113,.113]],0,0,20)
  }else if(past){
   cut(0xd0a466,[[.167,.203,.212],[.18,.213,.222],[.186,.118,.123],[.267,.1,.107],[.28,.082,.09]],0,0,28)
   cut(0x684535,[[.184,.121,.126],[.201,.118,.122]],0,0,22)
  }
  sew()
 }
 {
  const {cut,oval,sew}=tailor(chest,mat)
  const w=feminine?.154:.173
  cut(skin,[[.405,.058,.062],[.53,.053,.055,.009]])
  cut(top,[[-.075,w,.115,.002,0,.033],[-.025,w+.005,.12,0,0,.045],[.072,w-.021,.101],[.107,w-.013,.112,.006,0,.045],[.204,w,.115,.012],[.295,w+.016,.116,.015],[.365,w+.027,.104],[.398,w+.005,.088],[.435,.079,.073]],0,0,24)
  cut(past?0xeedfbf:top,[[.42,.09,.078],[.446,.072,.07],[.454,.061,.061]])
  if(past){
   if(job==='watch'){
    cut(0xdac6a0,[[.064,.176,.129],[.115,.177,.128]])
    for(let s of [-1,1])cut(0xad8746,[[.338,.065,.067],[.371,.077,.071],[.393,.048,.048]],s*.184,0,11)
   }
   for(let i=0;i<5;i++)oval(0x755c45,0,.137+.061*i,.119+.01*sin(i),.006,.006,.006,6)
  }else{
   cut(trim,[[.054,.116,.047],[.09,.15,.074],[.293,.151,.078],[.346,.1,.052]],0,-.139)
   cut(0x473b30,[[.088,.118,.022],[.19,.114,.03]],0,-.208)
   for(let sign of [-1,1])cut(trim,[[.08,.017,.024,.067],[.26,.019,.021,.112],[.37,.018,.021,.082],[.412,.017,.03,.021],[.419,.013,.064,-.024]],.111*sign,0,8)
  }
  sew()
 }
 {
  const {cut,sew}=tailor(body,mat)
  cut(bottom,[[-.064,.151,.097],[.01,.181,.118],[.139,.153,.102]])
  cut(skirt?trim:leather,[[.099,.185,.134],[.15,.181,.129]])
  if(skirt)cut(bottom,[[-.73,.278,.27,0,0,.054],[-.704,.281,.271,0,0,.057],[-.32,.219,.198,0,0,.044],[-.08,.188,.144],[.125,.159,.112]],0,0,32)
  if(skirt)cut(0x98603f,[[-.69,.288,.278,0,0,.05],[-.663,.285,.275,0,0,.05]],0,0,32)
  sew()
 }
 const limbs=[]
 for(const s of [-1,1]){
  const shoulder=joint(chest,s*(feminine?.181:.201),.348,0),elbow=joint(shoulder,0,-.296,0)
  const hip=joint(body,s*.091,0,0),knee=joint(hip,0,-.412,0),foot=joint(knee,0,-.414,0)
  const cuff=past?-.266:-.192
  let a=tailor(shoulder,mat)
  a.cut(skin,[[-.331,.035],[-.286,.044],[-.133,.057],[-.074,.042]])
  a.cut(top,[[cuff,.067,.067,0,0,.023],[cuff+.024,.07],[-.065,.077],[.004,.068],[.049,.039]])
  a.sew()
  a=tailor(elbow,mat)
  a.cut(skin,[[-.262,.027,.028],[-.23,.031],[-.089,.046],[-.04,.046],[.016,.036]])
  a.oval(skin,0,-.302,.008,.031,.078,.043)
  a.oval(skin,-s*.023,-.291,.042,.012,.039,.014)
  a.sew()
  a=tailor(hip,mat)
  a.cut(bottom,[[-.448,.064,.061],[-.384,.072,.071],[-.24,.081,.094],[-.075,.089,.105],[.035,.08,.102]])
  a.sew()
  a=tailor(knee,mat)
  a.cut(bottom,[[-.397,.062,.07],[-.366,.069,.076,0,0,.034],[-.307,.06,.062],[-.126,.067,.078,-.011],[-.055,.061,.072],[.016,.064,.069]])
  a.sew()
  a=tailor(foot,mat)
  a.cut(leather,[[-.084,.063,.132,.048],[-.054,.064,.138,.049],[-.029,.058,.12,.044],[.021,.052,.079], [.052,.042,.063]])
  a.cut(past?leather:0xd9ccc1,[[-.088,.064,.132,.047],[-.073,.066,.139,.049]])
  a.sew()
  limbs.push({s,shoulder,elbow,hip,knee,foot})
 }
// The accessory follows the wrist. Local +Z points towards the work.
 const work=workshop(),hands=limbs.map(({elbow})=>joint(elbow,0,-.303,.012))
 const prop=joint(hands[1],0,0,0)
 const brass=0xa37e42,wood=0x663e27
 function hoop(x,y,z,r,c,tube,aspect=1){
  for(let i=0;i<16;i++){
   let point=j=>[x+cos(j*PI/8)*r,y+sin(j*PI/8)*r*aspect,z]
   work.rod(point(i),point(i+1),tube,c,tube,5)
  }
 }
 if(job==='scribe'){
  work.rod([0,-.074,.039],[.04,.119,-.04],.0035,0x453123,.009)
  work.rod([.04,.119,-.04],[.043,.13,-.05],.009,brass)
 }else if(job==='cane'||job==='sample'){
  for(let j=0;j<(job==='sample'?4:12);j++){
   let y=.052+Math.floor(j/4)*.038,z=(j%4-1.5)*.032,a=job==='sample'?.5:.91
   work.rod([-.2-a-j%3*.037,y,z],[a-.2+sin(j)*.075,y,z],.017,[0x868049,0xb49958,0x93633b,0x706b3a][j%4],.014)
   for(let q=-a+.09;q<a;q+=.206)work.rod([q-.211,y,z],[q-.2,y,z],.018,0xa79663)
  }
  for(let x of [-.49,.065])work.box(x,job==='sample'?.05:.09,0,.024,job==='sample'?.046:.118,.147,0x665036)
 }else if(job==='water'){
  const c=0x785239
  work.rod([0,-.465,0],[0,-.185,0],.118,c,.154,16)
  work.rod([0,-.188,0],[0,-.174,0],.143,0x506365,.139,20)
  for(let y of [-.445,-.228])work.rod([0,y,0],[0,y+.016,0],y<-.4?.127:.155,0x47443c,y<-.4?.131:.157,16)
  for(let i of [-1,1])work.rod([0,-.215,i*.153],[0,0,0],.008,0x33312d)
 }else if(job==='signal'){
  work.rod([0,-.118,0],[0,.58,0],.013,wood)
  for(let i=0;i<7;i++){
   let point=(k,h)=>[.058*sin(k*.85),h-.004*k*k,.063*k]
   work.face(point(i,.298),point(i+1,.298),point(i+1,.57),point(i,.57),0x982e1c,1+.11*sin(i))
  }
 }else if(job==='watch'){
  work.rod([-.128,.018,-.115],[-.128,.018,.31],.026,0x49332b,.038,14)
  for(let z of [-.14,-.035,.13,.30])work.rod([-.128,.018,z],[-.128,.018,z+.038],.04,brass,.04,12)
  work.rod([-.128,.018,.339],[-.128,.018,.349],.033,0x22343a,.033,14)
  work.rod([-.13,0,0],[0,0,0],.014,wood)
 }else if(job==='keys'){
  hoop(0,-.047,0,.052,0x4c4942,.006)
  for(let j=-1;j<2;j++){
   let x=j*.027,y=-.21-.026*cos(j*2.7)
   hoop(x,-.108,0,.017,brass,.004)
   work.rod([x,-.12,0],[x,y,0],.005,brass)
   work.box(x+.009,y+.011,0,.021,.022,.007,brass)
  }
 }else if(job==='sack'){
  const {cut,sew}=tailor(prop,mat)
  cut(0xbc9d70,[[0,.20,.108],[.09,.29,.145],[.24,.258,.139],[.33,.115,.09],[.39,.039,.037],[.46,.066,.059]],-.20,0,18)
  cut(0x79502c,[[.38,.05],[.409,.049]],-.20);sew()
 }
 work.bake(prop,'Geste_'+job,past)
 let stream
 if(job==='water'){
  const tube=workshop()
  tube.rod([0,0,0],[0,-1,0],.012,0x83a6a4,.019,7)
  stream=tube.bake(root,'Eau',false)
  stream.material.transparent=true;stream.material.opacity=.65
 }
 const tip=new T.Vector3()

 function act(t){
  if(!job)return
  const wave=.5-.5*cos(t*1.52)
  const arm=(i,a,b,z=.045)=>{
   const {shoulder,elbow}=limbs[i]
   shoulder.rotation.set(a,0,z);elbow.rotation.x=b
   if(i===1)prop.rotation.set(-a-b-chest.rotation.x,0,-z)
  }
  if(job==='scribe'){
   const read=Math.max(0,cos(.65*t))**6
   head.rotation.x=.64-.52*read;head.rotation.y=.23*read+.06*sin(t*1.6)
   chest.rotation.x=.195-.12*read;chest.rotation.y=0
   arm(0,-.41,-.89,-.038);arm(1,-.443+.015*sin(10*t),-.945-.012*cos(10*t)-.24*read,-.18+.099*sin(2.2*t))
   // Constrain the nib to the paper during each downstroke.
   prop.localToWorld(tip.set(0,-.074,.039))
   body.position.y+=(1.414+.002*cos(12*t)+.088*read-tip.y)/root.scale.y
  }else if(['sample','cane','sack'].includes(job)){
   const offer=job==='sample'?wave*.29:job==='sack'?.09:.028*sin(3*t)
   chest.rotation.x=.095;head.rotation.x=.17;head.rotation.y=.12*sin(t*.93)
   for(let i of [0,1])arm(i,-.33-offer,-1.18+offer*.42,0)
  }else if(job==='water'){
   const pour=Math.max(0,sin(.92*t))**2
   head.rotation.x=.38;chest.rotation.x=.053+.16*pour
   arm(1,-.2-1.05*pour,-.34-.72*pour,.29)
   prop.rotation.x+=1.58*pour
   stream.visible=pour>.66
   if(stream.visible){
    prop.localToWorld(tip.set(0,-.183,.147))
    stream.scale.y=Math.max(.025,(tip.y-.50)/root.scale.y)
    stream.scale.x=stream.scale.z=Math.min(1,(pour-.66)*4)
    stream.position.copy(root.worldToLocal(tip))
   }
   arm(0,-.17-.62*pour,-.47-.43*pour,-.11)
  }else if(job==='signal'){
   const near=.5+.5*cos(Math.PI*(t-8)/9)
   head.rotation.y=.48-near*.81
   arm(1,-.57-near*1.23,-.52,-.035+.45*near)
   prop.rotation.x+=.66-.72*near;prop.rotation.y=.31+near*.74
  }else if(job==='watch'){
   const look=Math.min(1,Math.max(0,.66+.85*sin(.74*t)))
   chest.rotation.y=.23*sin(.46*t);head.rotation.set(.16*(1-look),0,0)
   arm(1,-.37-.985*look,-1.13-.66*look,-.12)
   arm(0,-.42-.9*look,-.94-.77*look,.31)
   prop.rotation.x+=.37*(1-look)
  }else if(job==='keys'){
   head.rotation.y=-.19+.44*wave;head.rotation.x=.25-wave*.18
   arm(1,-.32-wave*.55,-.84-wave*.18,.06)
   prop.rotation.z+=.13*sin(3*t)
  }
 }

 function pose(t,moving,phase){
  const swing=.85*(2/PI)*Math.asin(.99*sin(phase))+.15*sin(phase),turn=sin(.64*t),stride=moving?.396:.027
  body.position.y=.914-(moving?.059*swing*swing:.004*(1+turn))
  body.rotation.y=swing*stride*.23
  chest.rotation.y=-body.rotation.y*1.55+.05*sin(.96*t)
  chest.rotation.z=.014*cos(phase)
  chest.rotation.x=.033+.013*cos(1.81*t)
  head.rotation.y=.27*turn
  head.rotation.x=-.11+.073*sin(t*1.42)
  for(const {s,hip,knee,foot,shoulder,elbow} of limbs){
   const bend=moving?.07+.69*Math.max(0,s*cos(phase))**2:.066
   hip.rotation.x=-swing*stride*s-bend*.42
   knee.rotation.x=bend
   foot.rotation.x=-hip.rotation.x-bend*.86
   shoulder.rotation.z=s*.102
   shoulder.rotation.x=.092+s*stride*.76*swing-(s===1&&!moving?.225*(turn+1):0)
   elbow.rotation.x=-.27-(moving?.12:s===1?.46*(turn+1):.12)
  }
  act(t)
 }
 return {root,pose}
}
function shade(parent){
 const g=new T.PlaneGeometry(1.04,.72)
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.07,.045,.02,.51*(1.-smoothstep(.028,.5,length(v))));}'})
 const s=new T.Mesh(g,m);s.rotation.x=-PI/2;s.position.y=.012;parent.add(s)
}
// x, ground, z, heading, height, walking radius. Stop to turn at each endpoint.
export const placements={
 z:[[2.81,0,4.36,.32,1.66,0],[-5.58,.491,11.74,1.57,1.78,2.1],[4.9,.491,12.6,-2.61,1.71,0]],
 p:[[2.23,-.039,12.05,-2.55,1.68,0],[-5.12,-.039,14.18,1.57,1.78,2.6]],
 m:[[2.79,.793,5.25,-2.61,1.68,0],[-4.5,.793,8.52,1.57,1.74,2.14]],
 b:[[-5.52,.025,4.36,2.55,1.64,0],[5.3,.025,5.83,1.57,1.74,3.8],[20.66,.025,-1,-1.7,1.79,0]],
 t:[[-6.3,-.05,8.08,1.57,1.69,3.9],[8.2,-.05,4.2,-2.43,1.77,0],[13.93,-.05,12.17,-2.43,1.62,0]],
 f:[[-30,sol(-30,86)+.03,86,1.57,1.69,2.2],[-56.9,VISAGE,24.9,1.09,1.78,0],[76.2,POING,30.2,2.26,1.70,0],[-64,sol(-64,150)+.03,150,-1.9,1.74,0]]
}
export const actions={
 z:[[-3.13,.495,11.695,.07,1.748,0,'scribe'],[-2.65,.495,13.07,-2.89,1.68,0,'sample'],[-9,.495,13.5,PI*.5,1.73,2,'sack']],
 p:[[1.33,-.025,9.82,-.67,1.73,0,'keys'],[-4.8,-.039,13.65,PI*.5,1.63,2.4,'sack']],
 m:[[-4.2,.793,7.53,PI*.5,1.71,2.06,'cane'],[-1.28,.793,6.53,-1.02,1.67,0,'sample']],
 b:[[10.8,.025,9.72,-.75,1.75,0,'signal'],[-5.7,.025,5.51,PI*.5,1.77,3.8,'sack']],
 t:[[11.7,-.034,13.605,PI,1.73,0,'water'],[17.45,-.038,12.16,-PI*.5,1.64,1.95,'sack']],
 f:[[-81.6,.02,-1.66,-1.59,1.74,0,'watch'],[-76.2,.02,3.72,-1.57,1.78,2.3,'sack']]
}
function dress(group,key){
 const {box,face,rod,bake}=workshop()
 const wood=0x65402a,oak=0x8c613b,black=0x403832
 function barrel(x,y,z){
  rod([x,y,z],[x,y+.443,z],.26,oak,.319,16)
  rod([x,y+.443,z],[x,y+.88,z],.319,oak,.26,16)
  for(let h of [.041,.183,.614,.802]){
   let r=.336-.137*abs(h-.44)
   rod([x,y+h,z],[x,y+h+.038,z],r,black,r,16)
  }
  rod([x,y+.871,z],[x,y+.888,z],.224,wood,.224,17)
 }
 function crate(x,y,z){
  box(x,y+.24,z,.77,.48,.56,oak)
  for(let i of [-1,1]){
   for(let h of [.068,.416])box(x,y+h,z+i*.292,.81,.079,.03,wood)
   box(x+i*.349,y+.24,z,.072,.46,.61,wood)
  }
 }
 if(key==='z'){
  const x=-3.104,y=.491,z=12.19
  for(let a of [-.64,.64])for(let b of [-.197,.197])box(x+a,y+.398,z+b,.069,.805,.068,wood)
  for(let j=0;j<4;j++)box(x,y+.831,z+.143*(j-1.5),1.53,.066,.139,[0x916238,0x966841][j%2])
  box(x,y+.884,z-.08,.49,.038,.303,0x4f3027)
  for(let s of [-1,1]){
   box(x+s*.115,y+.911,z-.08,.224,.018,.275,0xecdcb7)
   for(let j=0;j<11;j++)box(x+s*.115,y+.922,z-.185+j*.02,.165+.022*cos(j*51),.0014,.002,0x887659)
  }
  rod([x-.31,y+.876,z],[x-.31,y+.96,z],.041,0x202823,.023,12)
  crate(-4.57,y,12.65);crate(-4.68,y,11.98);barrel(-5.4,y,12.25)
 }else if(key==='m'){
  // Two spoked wheels, cart bed, shafts, stakes and the cut ends of stalks.
  const x=-5.35,y=.79,z=5.28
  for(let side of [-1,1]){
   const w=z+side*.82
   const pt=i=>[x+cos(i*PI/16)*.675,y+.697+sin(i*PI/16)*.675,w]
   for(let i=0;i<32;i++){
    rod(pt(i),pt(i+1),.049,wood)
    if(i%2===0)rod([x,y+.697,w],pt(i),.022,oak,.029,5)
   }
   rod([x,y+.697,w-.121],[x,y+.697,w+.121],.128,wood)
   rod([x-1.4,y+.852,z+side*.48],[x+3.62,y+.078,z+side*.48],.068,wood)
   for(let j=-1;j<2;j++)box(x+j*1.14,y+1.25,z+side*.615,.083,.92,.084,wood)
  }
  rod([x,y+.697,z-.95],[x,y+.697,z+.95],.089,black)
  box(x,y+.83,z,2.72,.143,1.32,oak)
  for(let i=0;i<104;i++){
   let c=y+.952+Math.floor(i/11)*.057,d=z+(i%11-5)*.084,j=sin(i*104)
   rod([x-1.45+j*.24,c,d],[x+1.48+cos(i*27)*.197,c+.035*j,d],.037,[0x967243,0x9f8c56,0x7d803d,0xc3a360][i%4],.031,5)
  }
 }else if(key==='t'){
  let x=11.35,z=13
  box(x,.246,z,2.1,.48,.59,0x8b7b62)
  for(let s of [-1,1]){box(x,.485,z+s*.313,2.26,.17,.082,0xb09d80);box(x+s*1.086,.485,z,.076,.17,.6,0xb09d80)}
  box(x,.494,z,2.1,.029,.55,0x486766)
  barrel(9.78,.01,13.36);barrel(9.18,.01,13.55)
 }else if(key==='b'){
  for(let i=0;i<4;i++){crate(14.4+i*.84,.03,8.48);if(i<2)crate(14.4+i*.84,.51,8.48)}
 }else if(key==='f'){
  barrel(-80,0,-.18);barrel(-79.34,0,-.48);crate(-80.14,0,.62)
 }
 bake(group,'Mobilier_de_travail')
}

export function cast(scene,key,past,model){
 // Beauport : personnages, gestes et train issus de la reconstitution des années 1950.
 const relief=key==='f'?fort(scene,model,past):key==='z'?zevallos(scene,model,past):/[pmtacg]/.test(key)?domaine(scene,model,past,key):null
 if(relief)return {group:relief.figures,update:t=>relief.update(t,regard)}
 if(past&&key==='b'){const v=vie(scene,model);v.update(0);return {group:v.groupe,update:v.update}}
 if(key==='b'){          // visiteurs d'aujourd'hui, chargés seulement dans cette vue
  const g=new T.Object3D;g.name='Visiteurs';scene.add(g);let v=null;import('./actuel.js').then(m=>m.actuel('b',g,g,{leger:innerWidth<760})).then(q=>{v=q;dispatchEvent(new Event('decor-pret'))}).catch(e=>console.warn('Actuel',e));return {group:g,update:t=>v?.image(t,regard)}
 }
 const group=joint(scene,0,0,0),people=[]
 group.name='Figures_interprétées'
 const train=past&&model?.getObjectByName('Train_Beauport')
 const rail=train?.position?.x
 if(past)dress(scene,key)
 ;(past?actions:placements)[key].forEach(([x,y,z,heading,height,r,job],i)=>{

  const place=joint(group,x,y,z)
  if(!past&&key==='z'&&i===0)place.position.y=5.886+.016*x-.034*z
  const personAt=person(place,past,past?(job==='sample'||job==='sack'&&key==='p'):!r&&i%2===0,height,i+(past?1:0),job)
  shade(place)
  people.push({place,...personAt,r,x,z,heading,i})
 })
 function update(time,detail=false){
  if(train)train.position.x=rail+7.8*Math.sin(time*PI/9-1.35)
  people.forEach(({place,root,pose,r,x,z,heading,i})=>{
   place.visible=!detail||i===2
   const t=time+2.7*i
   const duration=r*2/.91,period=duration+1.32
   const u=t%(2*period),fwd=u<period?1:-1,k=u%period
   const travel=fwd*r*(2*Math.min(1,k/Math.max(.01,duration))-1)
   const turns=Math.max(0,(k-duration)/1.32),ease=turns*turns*(3-2*turns)
   root.rotation.y=heading+(r?PI*((fwd>0?0:1)+ease):0)
   place.position.x=x+sin(heading)*travel;place.position.z=z+cos(heading)*travel
   const phase=r?Math.min(k,duration)/duration*Math.ceil(r/.60)*PI:sin(t*.72)
   pose(t,r>0&&k<duration,phase)
  })
 }
 update(0)
 return {group,update}
}
