import {sol,dedans} from './hauteurs.js'
import {solz,versChamp} from './zevallos-sol.js'
import {solD,libreD,dessus} from './domaines.js'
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
 ['Du champ au moulin',[13,2.49,17],[0,3.4,3],'En 1839, le travail de la canne reposait sur l’esclavage. Coupe, transport et broyage reliaient les champs aux bâtiments de production.']],
 b:[
 ['Les voies ferrées',[11,1.67,6],[1,2.6,12],'Les wagons acheminaient la canne depuis les balances. Des équipes assuraient la conduite des trains et l’entretien des voies.'],
 ['L’usine',[-6,1.67,6],[-6,7,-9],'Du chargement au broyage, la canne parcourt peu de distance dans la cour. La bagasse, résidu fibreux du broyage, sert de combustible.'],
 ['La direction',[20,1.67,-4],[30,3.6,-11],'Près du cœur industriel, la maison du directeur marque la hiérarchie des lieux de travail et d’habitation.'],
 ['Les logements',[-35,1.67,6],[-44,2,-9],'Le plan des Archives situe les logements de travailleurs à la périphérie, près des terres cultivées. Le nombre de maisons est indicatif.']],
 t:[
 ['Entre vent et vapeur',[25,1.67,13],[13.3,6,-1.7],'Le moulin porte la date de 1800. La sucrerie à vapeur se construit derrière vous de 1845 à 1863. L’emploi du vent est abandonné peu à peu.'],
 ['Les deux nefs',[11.5,1.67,43],[-6,3.2,60],'La sucrerie mesure 44 mètres sur 32. Un mur percé de huit arcades relie les deux nefs et porte la charpente.'],
 ['L’écurie et la mare',[-54,1.67,-97],[-44,2.6,-88],'La grande écurie, en brique sur un soubassement de pierre, daterait des années 1785 à 1790. Sa large porte regarde la mare.'],
 ['La maison de maître',[-16,1.67,-32],[-19,5.4,-47],'Une maison en bois à étage se dressait sur cette terrasse maçonnée. Le cyclone de 1928 l’a détruite.']],
 f:[
 ['La cour de la garnison',[-36,1.65,86],[-14,4.2,44],'La grande caserne longeait la cour. Les incendies du XIXᵉ puis du XXᵉ siècle l’ont profondément modifiée. À droite s’élève la partie la plus ancienne du fort.'],
 ['Les batteries',[-60,2.7,151],[-73,1.8,143],'Ce bastion regarde la rade et la ville. Le 10 mai 1802, les canons du fort visent les navires de Richepance.'],
 ['L’entrée voûtée',[55.5,15.6,24.4],[66,11.6,27.2],'Sous la pelouse, au pied du poing, une voûte d’andesite s’enfonce dans le sol. Lucas Sousseing l’a photographiée en décembre 2025. Nous ne savons pas encore où elle mène.'],
 ['La poterne',[34.6,6.1,91.8],[27.5,6.1,86.4],'Une poterne ouvrait sur le Galion. Elle a permis la sortie des résistants, le 22 mai 1802. Sa place exacte sur ce mur est interprétée.']]
}
Object.assign(trail,{
 a:[
 ['La fontaine et la halle',[-113.6,1.8,1.6],[-141,2.4,-16],'La halle et la fontaine sont inaugurées le même jour, le 17 janvier 1874. La fontaine marque l’arrivée de l’eau courante dans la ville.'],
 ['Sous la halle',[-139.5,1.9,-16.6],[-160,2.2,-23.5],'Six fermes cintrées, des colonnes de fonte à volutes : la structure vient de la maison Joly, à Argenteuil. En 1906, une carte postale montre déjà le toit de tôle. Les étals de bois sont supposés.'],
 ['Une rue de maisons créoles',[85,1.6,-54],[30,4,-24],'Maçonnerie en bas, bois en haut, balcons de fer et lucarnes. Les maisons de bois sont placées d’après la BD TOPO de l’IGN. Le décor de chacune est supposé.'],
 ['L’ancien presbytère',[73,1.6,-131],[99,4.4,-116],'Un grand bâtiment tout en bois, à portique, dans son enclos. Il est construit en 1845, après le séisme de 1843. Son péristyle et son fronton sont rares dans la ville.'],
 ['Le kiosque',[144,2.6,-66],[156,3.6,-84],'Le théâtre de la place brûle en 1882. Un kiosque de bois prend sa place. Son dessin est une proposition.'],
 ['Les allées de sabliers',[79.5,1.3,15.5],[118,4,-76],'Les sabliers bordent la place sur deux rangs. Victor Hugues les fait planter à partir de 1794. Les bancs et la place de chaque arbre sont supposés.'],
 ['La place de la Victoire',[56,1.5,88],[98,4,22],'L’esplanade ronde, ou agora, date de 1995. Vers 1910, la place s’ouvre directement sur la darse. Le sol de terre et la pelouse sont supposés.'],
 ['La darse',[29.3,1.3,81],[57.4,1.4,109],'Les goélettes relient la ville aux autres îles et aux communes. Portefaix, barriques et sacs passent par ce quai.'],
 ['Devant la maison Karukéra',[-7.5,1.2,38.5],[6,2.6,12],'Le relevé de Lucas Sousseing montre l’ancienne chambre de commerce telle qu’elle est aujourd’hui. Passez à « Aujourd’hui » pour la voir. Sa date est discutée : 1827 ou 1927.'],
 ['L’église Saint-Pierre-et-Saint-Paul',[59,4,-143],[64,9,-166],'L’église rouvre en 1853, dix ans après le séisme. Sa charpente de métal vient de la maison Joly, comme la halle du marché. La façade suit une carte postale ancienne. Le dessin du clocher est supposé.']],
 c:[
 ['Le marché',[161.6,1.8,179.9],[139.8,2.1,182.5],'Deux pavillons de métal de 1892, des galeries en appentis et une fontaine. Le cyclone de 1928 détruit l’ensemble.'],
 ['Sous un pavillon',[147.2,1.8,186.6],[128,2,193],'Les marchandes s’installent au sol ou derrière des bancs de bois. La place de chacune est supposée.'],
 ['Le cours Nolivos',[-60,.8,-150.8],[-93.5,2.2,-193.8],'Trois rangs de tamarins sur une promenade de terre battue, face à la mer. Le boulevard actuel n’existe pas encore.'],
 ['La maison Chapp',[-86,1.6,-172],[-54,5,-184],'Une façade en pierre volcanique, trois niveaux, des garde-corps de fer. La maison est protégée au titre des monuments historiques.'],
 ['L’appontement',[-122.8,.6,-141.3],[-153.2,.4,-114.3],'Dans l’axe de la rue Schœlcher, l’appontement de bois sert aux voyageurs et aux marchandises. Un poste de garde en surveille l’entrée.'],
 ['La ville vue de la rade',[-180.6,.6,-95.9],[-70,4,-150],'Au bout de l’appontement, on retrouve la ville comme on la découvrait en arrivant par la mer.']],
 g:[
 ['La cour à cannes',[29.5,1.6,31],[-18,5,-2],'La canne arrive par cabrouet, par camion et par le rail. La photo aérienne des années 1950 montre la terre battue de cette cour.'],
 ['Les moulins',[-28.6,1.9,-41.1],[-26.3,2.4,-19],'Un transporteur incliné monte les cannes vers trois moulins en ligne. La machinerie est supposée, d’après d’autres usines de l’époque.'],
 ['L’atelier de cuite',[-16,1.9,-30],[-12,4.5,-44],'Le jus est épuré, évaporé puis cuit. Les malaxeurs et les turbines séparent le sucre de la mélasse. La place des appareils est supposée.'],
 ['La distillerie',[-58,1.6,-33],[-77.5,2.7,-48],'De l’autre côté de la route, la mélasse et le jus de canne donnent le rhum. Les barriques attendent devant les portes.'],
 ['Les maisons de la route',[-64,1.6,-92],[-78,2,-100],'De petites maisons bordent la route sur la photo aérienne. Leurs façades sont une proposition.']]
})
trail.b.push(['Les ateliers',[-25,1.67,6],[-21,3.8,-12],'Les machines et les voies nécessitaient un entretien régulier. Le plan de Beauport situe les ateliers près de la sucrerie.'])
trail.f.push(['La poudrière',[48.5,15.2,-17],[62,15.4,-43],'La grande poudrière servait au stockage de la poudre. En 1976, elle a accueilli des scientifiques pendant la crise de la Soufrière.'])
trail.t.push(['La cheminée',[-37,1.67,47],[-23.9,9.5,58.5],'Le piédestal est en pierre de taille, le conduit en brique et de section carrée. Le LiDAR HD de l’IGN lui donne environ 18 mètres.'])
trail.m.push(['Le moulin à bêtes',[-17.7,2.5,1.2],[-17.7,2.8,14.7],'Des mules tournent autour des rouleaux. La plate-forme polygonale mesure 18 mètres. Le manège aurait servi jusqu’en 1839, en complément du moulin à vent.'],
 ['La sucrerie',[-35.6,.2,29.2],[-37.6,-.5,17],'Deux équipages de neuf chaudières cuisaient le jus de canne. L’étage servait à égoutter le sucre. Le toit et la place des chaudières sont supposés.'],
 ['Les cases',[-24,4,-168],[-46,3.8,-181],'En 1839, 307 personnes sont réduites en esclavage sur ce domaine, 175 femmes et 132 hommes. Une centaine de cases se trouvaient près de la mare.'],
 ['La maison des Murat',[-78,8,-74],[-91,12.4,-101],'La maison néo-classique, édifiée dans les années 1810 à 1820, domine le domaine et la mer. Les cases sont derrière elle.'])
trail.z.push(['Les lucarnes',[3,2.1,18],[1,11,3.45],'Depuis le jardin, levez les yeux au-dessus de la galerie haute. Les lucarnes percent le versant du toit de tuiles.'])
trail.z.push(['Au pied de la cheminée',[-12,-2.03,-141],[-19,-.2,-149.5],'La corniche marque le passage du socle carré au conduit circulaire. Contournez la base pour repérer les deux ouvertures.'])
trail.m.push(['La coiffe',[2,2.55,-8],[0,11,0],'Le sommet de la tour est aujourd’hui ouvert. La forme de la toiture ancienne est une hypothèse inspirée du moulin de Bézard.'])
trail.p.push(['La salle commune',[-3,2,-2.2],[-5.6,1.4,-5.6],'Deux salles collectives et un cachot, selon l’Inrap. Les planches qui servaient de lit ont laissé leur empreinte. Des navires sont gravés dans l’enduit.'])
trail.p.push(['Sous le figuier',[2.7,2,1.4],[-5,4.2,4.6],'Du côté du pavillon, les racines se sont introduites entre les pierres après l’abandon de la geôle.'])
export const sequence=[
 ['10 mai 1802','La rade sous le feu',[-58.6,4.3,154.6],[-74,2.4,150.4],'Louis Delgrès et les résistants défendent la liberté acquise en 1794. Les canons de Saint-Charles ouvrent le feu sur l’escadre de Richepance : dix bâtiments et 3 470 hommes, selon l’historien Auguste Lacour. Des recrues, qui pour la plupart n’avaient jamais tenu une arme, servent les pièces aux côtés des soldats.'],
 ['À partir du 18 mai','Le siège se resserre',[-150,88,205],[-8,1,60],'Les troupes de Richepance disposent de canons et de mortiers. Leur tranchée s’ouvre à 600 mètres du fort. Dans l’enceinte, des femmes portent les boulets et les munitions aux batteries. Le 21 et le 22 mai, le bombardement redouble et démonte les canons un à un.'],
 ['22 mai, huit heures du soir','Par la poterne du Galion',[58,13,112],[27,6,87],'Delgrès sort avec 400 soldats, une foule de recrues armées et de nombreuses femmes. Les blessés restent dans le fort. Un groupe conduit par Joseph Ignace gagne la Grande-Terre. Louis Delgrès se replie vers le Matouba.'],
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
 if(/[mtpacg]/.test(k))return libreD(k,x,z)
 if(k==='f'&&dansBati(x,z))return false
 // autour des sculptures : libre, sans entrer dans l'œuvre
 if(k==='f'&&(Math.hypot(x+54.07,z-26.36)<1.7||Math.hypot(x-77.48,z-29.15)<1.2))return false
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
// planchers et plates-formes maçonnées, plus hauts que le relief
function dalle(k,x,z,e){
 const h=solD(k,x,z,e);if(k==='m'&&Math.hypot(x+17.7,z-14.7)<9.2)return Math.max(h,1.36)
 if(k==='t'&&x>-23.4&&x<21.6&&z>38.7&&z<70)return Math.max(h,-.53)
 return h
}
export function eye(k,stop,x,z,period){
 if(k==='z'&&[1,2].includes(stop))return 1.65+(.016*x-.034*z+(stop===1?1.589:5.89))
 if(k==='z'&&stop>=5)return solz(x,z)+1.65
 if(k==='m'||k==='t')return dalle(k,x,z,period)+1.65
 if('acg'.includes(k))return dessus(k,x,z,period)+1.65
 if(k==='p')return (Math.abs(x)<10.4&&z<9.1&&z>-9?.36:solD(k,x,z,period))+1.65
 if(k==='f')return sol(x,z)+1.65
 return trail[k][stop][1][1]
}

trail.f.push(
 ['Le mémorial',[-58.2,5.97,28.6],[-54.07,5.5,26.36],'En 2002, Roger Arékian donne un visage au souvenir de Louis Delgrès. Il regarde vers la mer. Faites quelques pas sur le côté pour découvrir le profil du portrait.'],
 ['Le poing levé',[72.6,16.6,23.9],[77.48,16.9,29.15],'Le poing mesure 3 m. Derrière lui, le vers de Paul Éluard court sur la palissade, le long du parapet. Depuis le mémorial, le poing se trouve à environ 132 m à vol d’oiseau vers l’est.'])
trail.z.push(['La cour à cannes',[17.2,-.27,-106.9],[5,.0,-121.6],'Les wagons passent à la bascule avant le moulin. Le local de pesée est conservé. Les halles, les rails et le wagon sont restitués.'],
 ['Dans la canne',[118,1.3,-52],[110.9,1.35,-61.7],'Vers 1870, le propriétaire demande soixante travailleurs indiens. Ils coupent aux côtés des ouvriers créoles. La place du carré est supposée, d’après le tracé visible sur la photo aérienne des années 1950.'])
export const visitTrail=(k,era,both)=>k==='z'&&(!era||both)?trail.z.slice(0,-2):k==='f'&&(era||both)?trail.f.slice(0,5):trail[k]
