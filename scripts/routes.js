import {sol,dedans} from './hauteurs.js'
import {solz,versChamp} from './zevallos-sol.js'
export const trail={
 p:[
 ['Dans la cour',[3.24,2.01,.55],[-2.8,2.42,2.57],'Le figuier a poussé après l’abandon. Changez d’époque ici pour retrouver la cour et les murs avant son implantation.'],
 ['Le corps de détention',[4.35,2.04,.63],[.5,2.6,-2.9],'Les percements et les refends des murs aident à lire les cellules. La fonction précise de chaque pièce reste à établir.'],
 ['Depuis la rue',[-4,1.66,13.4],[0,2.31,7.3],'Le pavillon d’entrée aurait accueilli le gardien. La geôle communale pouvait enfermer des personnes libres ou réduites en esclavage.']],
 z:[
 ['Au pied du perron',[-.7,2.25,15.2],[0,5.6,2],'La maison du directeur surplombe le domaine. Le perron donne accès à la galerie qui protège les ouvertures du soleil.'],
 ['La galerie basse',[-5.8,3.01,4.35],[3.5,2.88,4.36],'Les poteaux rythment la galerie. La surface de circulation a été reprise à partir des fragments de sol du relevé.'],
 ['La galerie haute',[-6.45,7.32,4.43],[3.4,6.99,4.54],'Les balustrades dessinent une seconde coursive. Les deux vues gardent les motifs encore visibles sur le relevé de REV.'],
 ['Sous l’auvent',[3.65,2.16,11.38],[.08,4.7,7.22],'Suivez les volutes de métal qui soutiennent l’auvent. Les ondulations de la tôle descendent vers le jardin pour évacuer la pluie.']],
 m:[
 ['Devant la baie',[-3.4,2.72,7.4],[0,4.61,.3],'La date de 1814 est gravée au-dessus de la baie. La pierre taillée souligne le contour des ouvertures.'],
 ['Au vent',[7.8,2.56,2],[0,6.2,0],'La force du vent actionnait les rouleaux. Les mécanismes présents dans la tour proviennent d’autres moulins.'],
 ['À la lisière',[-8,2.49,-4.4],[-14.5,2.2,-4.5],'Vers 1830, le travail de la canne reposait sur l’esclavage. Coupe, transport et broyage reliaient les champs aux bâtiments de production.']],
 b:[
 ['Les voies ferrées',[11,1.67,6],[1,2.6,12],'Les wagons acheminaient la canne depuis les balances. Des équipes assuraient la conduite des trains et l’entretien des voies.'],
 ['L’usine',[-6,1.67,6],[-6,7,-9],'Du chargement au broyage, la canne parcourt peu de distance dans la cour. La bagasse, résidu fibreux du broyage, sert de combustible.'],
 ['La direction',[20,1.67,-4],[30,3.6,-11],'Près du cœur industriel, la maison du directeur marque la hiérarchie des lieux de travail et d’habitation.'],
 ['Les logements',[-35,1.67,6],[-44,2,-9],'Le plan des Archives situe les logements de travailleurs à la périphérie, près des terres cultivées. Le nombre de maisons est indicatif.']],
 t:[
 ['Entre vent et vapeur',[0,1.67,11],[-14,3,-4],'Le moulin à vent et l’usine à vapeur racontent deux générations de techniques de broyage. Leur coexistence ne prouve pas un emploi simultané.'],
 ['Les halles',[12,1.67,1],[9,4,-18],'Deux nefs séparées par une file d’arcades accueillaient la fabrication du sucre. La cheminée domine le site.'],
 ['La mare et les écuries',[13,1.67,12],[4,2.2,19],'Les écuries et le point d’eau rappellent les besoins quotidiens du domaine, dont le soin des animaux et le transport de la canne.'],
 ['Le logement de direction',[-16,1.67,13],[-24,4,26],'Sur la terrasse se dressait une maison à étage en bois. Elle a disparu en 1928. La modernisation de l’usine s’est poursuivie après l’abolition de 1848.']],
 f:[
 ['La cour de la garnison',[-36,1.65,86],[-14,4.2,44],'La grande caserne longeait la cour. Les incendies du XIXᵉ puis du XXᵉ siècle l’ont profondément modifiée. À droite s’élève la partie la plus ancienne du fort.'],
 ['Les batteries',[-60,2.7,151],[-73,1.8,143],'Ce bastion regarde la rade et la ville. Le 10 mai 1802, les canons du fort visent les navires de Richepance.'],
 ['L’entrée voûtée',[55.5,15.6,24.4],[66,11.6,27.2],'Sous la pelouse, au pied du poing, une voûte d’andesite s’enfonce dans le sol. Lucas Sousseing l’a photographiée en décembre 2025. Nous ne savons pas encore où elle mène.'],
 ['La poterne',[34.6,6.1,91.8],[27.5,6.1,86.4],'Une poterne ouvrait sur le Galion. Elle a permis la sortie des résistants, le 22 mai 1802. Sa place exacte sur ce mur est interprétée.']]
}
trail.b.push(['Les ateliers',[-25,1.67,6],[-21,3.8,-12],'Les machines et les voies nécessitaient un entretien régulier. Le plan de Beauport situe les ateliers près de la sucrerie.'])
trail.f.push(['La poudrière',[48.5,15.2,-17],[62,15.4,-43],'La grande poudrière servait au stockage de la poudre. En 1976, elle a accueilli des scientifiques pendant la crise de la Soufrière.'])
trail.t.push(['La cheminée',[29,1.67,6],[35,9,-12],'Au-dessus du soubassement en pierre, le conduit de briques évacuait les fumées de la sucrerie à vapeur.'])
trail.z.push(['Les lucarnes',[3,2.1,18],[1,11,3.45],'Depuis le jardin, levez les yeux au-dessus de la galerie haute. Les lucarnes percent le versant du toit de tuiles.'])
trail.z.push(['Au pied de la cheminée',[-12,-2.03,-141],[-19,-.2,-149.5],'La corniche marque le passage du socle carré au conduit circulaire. Contournez la base pour repérer les deux ouvertures.'])
trail.m.push(['La coiffe',[2,2.55,-8],[0,11,0],'Le sommet de la tour est aujourd’hui ouvert. La forme de la toiture ancienne est une hypothèse inspirée du moulin de Bézard.'])
trail.p.push(['Sous le figuier',[2.7,2,1.4],[-5,4.2,4.6],'Du côté du pavillon, les racines se sont introduites entre les pierres après l’abandon de la geôle.'])
export const sequence=[
 ['10 mai 1802','La rade sous le feu',[-58.6,4.3,154.6],[-74,2.4,150.4],'Louis Delgrès et les résistants défendent la liberté acquise en 1794. Les canons de Saint-Charles ouvrent le feu contre les navires de Richepance.'],
 ['À partir du 18 mai','Le siège se resserre',[-150,88,205],[-8,1,60],'Les troupes de Richepance disposent de canons et de mortiers. Le bombardement du fort s’intensifie. Les affrontements s’étendent aussi aux mornes.'],
 ['22 mai','Par la poterne du Galion',[58,13,112],[27,6,87],'Les résistants quittent le fort du côté du Galion. Un groupe conduit par Joseph Ignace gagne la Grande-Terre. Louis Delgrès se replie vers le Matouba.'],
 ['28 mai · Hors du fort','Le Matouba',[-200,190,300],[10,0,30],'Sur l’habitation d’Anglemont, au Matouba, Delgrès et ses compagnons font exploser leur retranchement. Cet événement a lieu six jours après l’évacuation du fort.']
]
export const areas={
 p:[[-.2,5.25,-.54,1.78],[2.65,5.25,-.66,3.01],[-9.5,9.5,11,16.3]],
 z:[[-17,17,10.5,19.5],[-17,-12,-12,13],[12,17,-12,13],[-17,17,-13,-10.25]],
 m:[[-9,9,4.35,10],[-9,9,-10,-4.25],[4.4,9,-6,5],[-9,-4.5,-6,5]],
 t:[[-40,42,10,13],[-12,36,-4.5,12],[-40,-32,-36,12],[-16,-12,10,39],[39,43,-35,31],[14,16,10,33]],
 b:[[-43,42,5,7.3],[19,21,-34,32]],
 f:[[-76,78,-6,9],[-42,26,-13,19],[19,26,10,40],[39,43,-35,31],[-50,-43,-32,29]]
}
// Emprises bâties : on ne traverse pas les murs.
export const bati=[[[-35.3,57.4],[-21.7,54.3],[18.6,11.2],[9.7,2.9],[-28.0,43.2],[-38.0,45.5]],[[22.0,41.5],[31.3,47.4],[36.6,39.2],[27.3,33.2]],[[33.3,48.7],[46.0,56.9],[51.3,48.6],[38.6,40.5]],[[50.6,-36.5],[69.0,-34.8],[70.6,-51.3],[52.2,-53.1]]]
const dansBati=(x,z)=>bati.some(q=>{let r=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const [a,b]=q[i],[c,d]=q[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)r=!r}return r})
export function walkable(k,stop,x,z){
 if(k==='f'&&dansBati(x,z))return false
 if(k==='f'&&stop===5){
  const r=Math.hypot(x+54,z-25.2)
  return (r>=1.94&&r<3.65)||(Math.abs(x+54)<1.42&&z>19.6&&z<=23.2)
 }
 if(k==='f'&&stop===6){
  const r=Math.hypot(x-78.452,z-28.6636)
  return r>=1.13&&r<5.13
 }
 if(k==='z'&&stop===5){
  const u=Math.abs(x+19),v=Math.abs(z+149.5)
  return Math.max(u,v)>3.85&&Math.hypot(u,v)<14
 }
 if(k==='z'&&stop===trail.z.length-2)return x>-12&&x<40&&z>-120.6&&z<-96&&!(x>0&&x<16&&z<-115.4)
 if(k==='z'&&stop===trail.z.length-1){const [a,b]=versChamp(x,z);return a>-15&&a<2.6&&b>-3&&b<42&&Math.hypot(a+5.7,b-19.3)>2.6}
 if(k==='z'&&[1,2].includes(stop))return x>-7.99&&x<8&&z>4.05&&z<4.8
 if(k==='f'){const d=.7;return dedans(x,z)&&Math.hypot(sol(x+d,z)-sol(x-d,z),sol(x,z+d)-sol(x,z-d))<1.25}
 return areas[k].some(([l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b)
}
export function eye(k,stop,x,z,period){
 if(k==='z'&&[1,2].includes(stop))return 1.65+(.016*x-.034*z+(stop===1?1.589:5.89))
 if(k==='z'&&stop>=5)return solz(x,z)+1.65
 if(k==='m')return 2.44+Math.max(0,1-Math.hypot(x,z)/6)*.58
 if(k==='p')return z>10?1.65:1.99
 if(k==='f'&&stop!==6)return sol(x,z)+(stop===5?1.71:1.65)
 return trail[k][stop][1][1]
}

trail.f.push(
 ['Le mémorial',[-54.5,1.71+4.32,21.78],[-54,1.58+4.32,25.2],'En 2002, Roger Arékian donne un visage au souvenir de Louis Delgrès. Faites quelques pas sur le côté pour découvrir le profil du portrait.'],
 ['Le poing levé',[75.5643,1.65+15.34,25.4664],[78.452,1.58+15.34,28.6636],'Le poing mesure 3 m. La caméra est à 1,65 m du sol. Le paysage reprend le panorama de REV. Depuis le mémorial, le poing se trouve à environ 132 m à vol d’oiseau vers l’est.'])
trail.z.push(['La cour à cannes',[17.2,-.27,-106.9],[5,.0,-121.6],'Les wagons passent à la bascule avant le moulin. Le local de pesée est conservé. Les halles, les rails et le wagon sont restitués.'],
 ['Dans la canne',[118,1.3,-52],[110.9,1.35,-61.7],'Vers 1870, le propriétaire demande soixante travailleurs indiens. Ils coupent aux côtés des ouvriers créoles. La place du carré est supposée, d’après le tracé visible sur la photo aérienne des années 1950.'])
export const visitTrail=(k,era,both)=>k==='z'&&(!era||both)?trail.z.slice(0,-2):k==='f'&&(era||both)?trail.f.slice(0,5):trail[k]
