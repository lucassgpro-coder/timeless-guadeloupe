import {murs,enceinte} from './hauteurs.js'
import {bati} from './routes.js'
import {LIEUX} from './domaines-lieux.js'
// Architectural guide drawings, measured in the local X/Z frame of the GLBs.
const rect=(x,z,w,h,fill='#dbc6a0',line='#425953',s=.48)=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${fill}" stroke="${line}" stroke-width="${s}"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
function building(x,z,w,h,tile='#c58b63'){
 const d=Math.min(w,h)*.42
 return `<g>${rect(x+1,z+1.3,w,h,'#233c3733','none')}${rect(x,z,w,h,'#e1ac85')}
 <path fill="${tile}" d="M${x},${z+h}l${d},${-h/2}h${w-2*d}l${d},${h/2}Z"/>
 <path d="M${x},${z}l${d},${h/2}h${w-2*d}l${d},${-h/2}M${x},${z+h}l${d},${-h/2}m${w-2*d},0l${d},${h/2}" fill="none" stroke="#634939" stroke-width=".34"/></g>`
}
const tree=(x,y,r=2)=>`<g fill="#889c6b" stroke="#546e4c" stroke-width=".2"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x-.25*r}" cy="${y-.25*r}" r="${r*.77}" fill="#b5bd86"/></g>`
const trace=p=>p.map(a=>a.join(',')).join(' ')
// Plan tiré du relevé LiDAR HD de l'IGN, nord en haut.
function fort(old){
 return `<path fill="#9dbdb5" d="M-160,150 L-120,170 -60,186 H-160Z"/><path fill="none" stroke="#8aa7a3" stroke-width="3" d="M150,-70 Q118,10 92,60 T62,186"/>
 <polygon points="${trace(enceinte)}" fill="#e1dfbc"/>
 ${murs.map(m=>`<polyline points="${trace(m)}" fill="none" stroke="#435951" stroke-width="3.4" stroke-linejoin="round"/><polyline points="${trace(m)}" fill="none" stroke="#fff4dd" stroke-width=".8"/>`).join('')}
 ${[old?bati[0]:[[-35.3,57.1],[-21.8,54.0],[-6.2,37.3],[-14.7,29.4],[-27.9,43.5],[-37.9,45.8]],...bati.slice(1)].map(q=>`<polygon points="${trace(q)}" fill="#c58b63" stroke="#634939" stroke-width=".6"/>`).join('')}
 ${old?repeat(5,i=>rect(-82,122+7.2*i,8,2,'#395c59')):'<circle cx="77.48" cy="29.15" r="5.8" fill="#bac39c" stroke="#435951" stroke-width="1.2"/><circle cx="-54.07" cy="26.36" r="6" fill="#f3edda" stroke="#9e9179" stroke-width="1.6"/>'}`
}
function mill(old){
 return `<g stroke-width=".25">
 ${rect(-56,-44,112,88,'#dddcb3','#62836f')}
 ${rect(-55,-43,109,14,'url(#cane)')}${rect(-55,29,109,14,'url(#cane)')}
 ${rect(-55,-25,19,23,'url(#cane)')}${rect(35,-25,19,6,'url(#cane)')}
 <g stroke="#fff6de" fill="none" stroke-width="3.6"><path d="M-53 6H49M20 -28V29M-31 -26V30M-53 -1H-30"/></g>
 ${old?repeat(6,i=>building(-51+(i%3)*5.5,-21+Math.floor(i/3)*10,4.6,6,'#ad794e')):rect(-53,-22,18,18,'#c7c795','#7b8e63')}
 ${building(-27,-22,11,8)}${building(-27,-11,11,7)}
 ${building(-37,8,24,11,'#aa856b')}
 ${[9.5,12,16].map(z=>`<path d="M-56 ${z}h112" fill="none" stroke="#344c4c" stroke-width=".9"/><path d="M-56 ${z}h112" stroke="#fbe8c2" stroke-width=".3" stroke-dasharray=".9 .65"/>`).join('')}
 ${repeat(6,i=>rect(-16+i*4.4,11,3.9,1.9,'#895543'))}
 ${repeat(3,i=>building(-14.6+i*8.6,-21.5,8,21,old?'#ae8160':'#7f9596'))}
 ${rect(11,-22,6,16,'#9b795a')}<circle cx="-8.5" cy="-24" r="2.1" fill="#9c6541" stroke="#503e27"/>
 ${old?'<circle cx="2" cy="-24" r="2" fill="#995f38"/>':''}
 ${building(24,-15,16,11)}${building(42,-15,7,8)}
 <circle cx="31" cy="20" r="3.8" fill="#cfa87a" stroke="#624e47" stroke-width=".6"/><circle cx="31" cy="20" r="2.6" fill="#e9ddbd" stroke="#624e47"/>
 ${repeat(8,i=>tree(25+3.4*i,-1,1.15))}${repeat(6,i=>tree(-30+i*7,24,1.5))}
 </g>`
}
// Villes et Grosse-Montagne : emprises du modèle, nord en haut
function emprises(k,old){
 const X=LIEUX[k].x[+!!old],t=old&&k==='g'?LIEUX[k].x[1].sols.map(([a,b,c,s,L,W])=>[[a,b],[a+c*L,b+s*L],[a+c*L+s*W,b+s*L-c*W],[a+s*W,b-c*W]]):X.blocs.map(q=>q.reduce((l,v,i)=>(i%2?l[l.length-1].push(v):l.push([v]),l),[]))
 const mer={a:'-180,80 8,78 120,131 126,176 180,200 180,240 -180,240',c:'-215,-290 -150,-200 -132,-140 -118,-118 -95,-100 -62,-62 -30,-15 0,50 18,110 40,150 105,190 195,290 -240,290'}[k]
 return `<rect x="-180" y="-220" width="360" height="440" fill="#eadfbf"/>${mer?`<polygon points="${mer}" fill="#9dbdb5"/>`:''}
 ${t.map(q=>`<polygon points="${trace(q)}" fill="#c58b63" stroke="#634939" stroke-width=".7"/>`).join('')}
 ${old?X.sols.map(([a,b,c,s,L,W])=>k==='g'?'':`<polygon points="${trace([[a,b],[a+c*L,b+s*L],[a+c*L+s*W,b+s*L-c*W],[a+s*W,b-c*W]])}" fill="#8d5a46"/>`).join('')+X.grands.map(q=>`<circle cx="${q[0]}" cy="${q[2]}" r="3.6" fill="#889c6b"/>`).join(''):''}`
}
export function plan(key,old){
 if('acg'.includes(key))return {w:360,h:440,doc:`<svg viewBox="-180 -220 360 440" aria-hidden="true">${emprises(key,old)}</svg>`}
 const f=key==='f',w=f?330:120,h=f?376:96
 const doc=`<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plan de la maquette de ${f?'Fort Delgrès':'Beauport'}" viewBox="${-w/2} ${-h/2} ${w} ${h}">
 <defs><pattern id="cane" width="1.7" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><rect width="1.7" height="2" fill="#c8cf9b"/><path d="M0 0V2" stroke="#82955f" stroke-width=".76"/></pattern></defs>
 <rect x="-50%" y="-50%" width="100%" height="100%" fill="#f4ebd6"/>
 ${f?fort(old):mill(old)}
 </svg>`
 return {w,h,doc}
}
