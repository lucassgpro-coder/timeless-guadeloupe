import {createGuide} from './guide.js'
import {planLinks,visitStops,life} from './stops.js'
import {visitTrail,sequence} from './routes.js'
import {additions} from './heritage.js'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const iconPaths={
 figures:'M13.5 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6 13l2-4 4-1 2.5 4 3.5 1M12 8l-1.5 6-4 7m4-7 4 2 2.5 5',
 grip:'m8 7-5 5 5 5m8-10 5 5-5 5',
 roof:'m2 10 10-7 10 7m-17 1v10h14V11M9 21v-7h6v7',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 play:'m6 3 14 9-14 9z',pause:'M8 5v14m8-14v14',

 plus:'M12 5v14M5 12h14',minus:'M5 12h14',aim:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 1v5m0 12v5M1 12h5m12 0h5M12 10a2 2 0 1 1-.01 4A2 2 0 0 1 12 10',
 cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',arrow:'M3 12h17m-6-6 6 6-6 6',back:'M21 12H4m6-6-6 6 6 6',
 close:'m6 6 12 12M6 18 18 6',left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',
 compare:'M12 2v20M8 5H3v14h5m8-14h5v14h-5',info:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 11v6M12 7v.2',
 map:'M3 5.5 9 3l6 2.5L21 3v15.5L15 21l-6-2.5L3 21ZM9 3v15.5m6-13V21',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 book:'M12 6C9 4 6 3.5 2 4v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2ZM12 6v15',
 rotate:'M4 13a8 8 0 1 0 2-6l-3 3m0-6v6h6',
 camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 clock:'M3 10a9 9 0 1 1 .5 6M3 5v5h5m4-3v6l3 2'
}
const svg=(p,size=24,line=1.7)=>`<svg viewBox="0 0 ${size} ${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`
const icon=n=>`<i data-icon="${n}">${svg(iconPaths[n])}</i>`
all('i[data-icon]').forEach(n=>n.innerHTML=svg(iconPaths[n.dataset.icon]))
const sites=[
 {k:'p',slug:'petit-canal',name:'Prison de Petit-Canal',area:'Petit-Canal · Grande-Terre',point:[16.38009,-61.49226],period:'Vers 1845',
  sign:'M3 34h34M5 34V15l9-6 9 6v19M23 18h12v16M3 16l11-8 11 8M10 34V24a4 4 0 0 1 8 0v10m-5-13v13m3-13v13M12 15h4m11 7h4v6h-4z',
  short:['Dans la cour de l’ancienne geôle, les racines du figuier maudit enlacent les murs et traversent les ouvertures.','Depuis la rue, on traversait le pavillon pour rejoindre la cour. En face se trouvait le bâtiment des cellules.'],
  story:'La première geôle communale est livrée en 1839. Le séisme de 1843 la détruit et sa reconstruction est décidée en 1844. La geôle pouvait détenir des personnes libres comme des personnes réduites en esclavage. Dans les années 1950, elle sert de fourrière avant son abandon.',
  now:'Le relevé partiel de REV montre les racines, le bas du tronc et plusieurs murs. La couronne du figuier, une partie des façades et les abords complètent la capture. Le modèle présente les vestiges avant restauration.',
  past:'La période choisie suit la décision de reconstruction de 1844. La distribution s’appuie sur les murs visibles et sur la fouille de l’Inrap : un enclos d’environ 21 mètres sur 18, un pavillon d’entrée pour le gardien et l’administration, avec cuisine et latrines, puis un bâtiment de trois cellules, deux collectives et un cachot. Les graffitis de navires et les lits de planches sont attestés, leur place est supposée. Le relief vient du LiDAR HD de l’IGN. La charpente, les tuiles, les cases du bourg, la tenue des gardiens et le nombre de détenus sont interprétés. L’orientation de l’entrée vers le sud est déduite du relief.',
  refs:[['Mémento, d’après l’Inrap · 14 décembre 2026','https://www.memento.fr/article_14-12-2026-l-inrap-fouille-l-ancienne-prison-de-petit-canal-avant-sa-restauration'],['Séverine Laborie · Bibliothèque numérique de la Grande-Terre','https://appbngt.cangt.fr/petit-canal-ra/petit-canal-lancienne-prison-communale/'],['Ministère de la Culture · Mérimée, 24 juillet 2026','https://pop.culture.gouv.fr/notice/merimee/PA00105886'],['Fondation du patrimoine · Ancienne prison de Petit-Canal','https://www.fondation-patrimoine.org/les-projets/ancienne-prison-de-petit-canal/102694'],['Karibinfo, d’après l’Inrap · Fouille de l’ancienne prison · 14 décembre 2026','https://www.karibinfo.com/news/guadeloupe-avant-sa-restauration-lancienne-prison-de-petit-canal-fait-lobjet-dune-fouille-archeologique-par-linrap/'],['IGN · LiDAR HD, modèles de terrain et de surface · Géoplateforme','https://geoservices.ign.fr/lidarhd']]},
 {k:'z',slug:'zevallos',name:'Habitation Zévallos',area:'Le Moule · Grande-Terre',point:[16.305412,-61.302109],period:'Vers 1875',
  sign:'M3 33h34M6 33V17H4l8-9h16l8 9H6m28 0v16M5 25h30M10 17v16m10-16v16m10-16v16M6 22h28M6 30h28M15 17v5m10-5v5m-10 3v5m10-5v5M14 13h3m6 0h3',
  short:['La double galerie de la maison du directeur donne sur le jardin. À environ 150 m de là, la cheminée en brique marque le site de la sucrerie.','Vers 1875, l’usine reçoit les cannes de plusieurs habitations. Des travailleurs indiens et créoles coupent, chargent et pèsent la canne.'],
  story:'L’usine centrale de Zévallos est construite en 1844. L’histoire du domaine est liée à l’esclavage puis à l’engagisme, notamment indien. La maison du directeur, composée d’éléments métalliques préfabriqués avec remplissage de briques, remonte au XIXᵉ siècle. Les Archives départementales datent l’adjudication du domaine du 19 décembre 1901. Christian Schnakenbourg situe la fermeture de l’usine en 1907.',
  now:'Les travées du scan guident la restitution des garde-corps et des menuiseries. Les barreaux, les volutes, les lames des persiennes et les petits-bois sont remodelés. Le détail de la fonte reste interprété. Le relevé conserve les surfaces de brique, les consoles et la frise. Les planchers et la tôle sont complétés. Le massif à gauche des marches reprend du feuillage du côté opposé. Des lacunes subsistent dans les décors fins et les abords. La cheminée provient d’un second scan REV. Son emplacement à environ 150 m de la maison et sa hauteur, près de 22 m, viennent de l’orthophoto et du LiDAR HD de l’IGN. « Isoler le relevé » affiche les deux captures, avec les abords de la cheminée recoupés.',
  past:'Vers 1875, l’usine est en activité et son chemin de fer vient d’ouvrir, le 1er mars 1870. La notice Mérimée atteste la structure en métal, les briques et les deux galeries. Les façades reprennent le scan actuel, y compris sa patine. Les menuiseries et les fers ont été repeints dans une teinte supposée. La cheminée reprend le relevé, y compris les consolidations visibles. Les sites touristiques la donnent à 17, 18 ou 25 m. Le LiDAR HD de l’IGN la mesure à près de 22 m. Le relief vient du LiDAR HD de l’IGN. La forme et la place des halles, les voies, l’allée de palmiers, les pavillons et les limites des champs sont des hypothèses. L’arrêté du gouverneur du 16 novembre 1855 fixe les vêtements dus aux engagés : pour un homme, deux chemises, deux pantalons et une veste de coton par an, pour une femme, deux chemises, deux robes et deux mouchoirs de tête. Les turbans, les couleurs et la place de chacun sont interprétés.',
  refs:[['Ministère de la Culture · Mérimée, 4 mars 2026','https://pop.culture.gouv.fr/notice/merimee/PA00105862'],['Archives départementales de la Guadeloupe · Vente de Zévallos, 7 janvier 2022','https://www.archivesguadeloupe.fr/2022/01/07/1901-vente-aux-encheres-de-lhabitation-zevallos/'],['Fondation du patrimoine · Habitation Zévallos au Moule','https://www.fondation-patrimoine.org/les-projets/habitation-zevallos-au-moule/70806']]},
 {k:'m',slug:'murat',name:'Habitation Murat',area:'Grand-Bourg · Marie-Galante',point:[15.87837,-61.298851],period:'1839',
  sign:'M8 36h24m-21 0 3-18 6-7 6 7 3 18M14 18h12M17 36v-5a3 3 0 1 1 6 0v5M7 6l26 22M7 28 33 6M16 14l-7-5 3-4 6 7m6 8 7 5-3 4-6-7m1-8 5-8 5 4-8 6m-8 4-5 8-5-4 8-6',
  short:['Autour du moulin de 1814 restent la plate-forme du moulin à bêtes, la sucrerie, la maison et la mare.','En 1839, 307 personnes réduites en esclavage font tourner ce domaine de Marie-Galante, des champs aux chaudières.'],
  story:'Dominique Murat achète l’habitation en 1807, avec 114 personnes réduites en esclavage. Elles sont 307 en 1839, 175 femmes et 132 hommes, sur environ 180 hectares. C’est alors l’une des plus grandes habitations de Guadeloupe. Le moulin porte la date de 1814. Après le séisme de 1843, l’abolition de 1848 et la concurrence du sucre de betterave, le domaine est saisi en 1868.',
  now:'La photogrammétrie montre les pierres de la tour et ses ouvertures. Le reste du domaine vient du LiDAR HD et de l’orthophoto de l’IGN : relief, emprises et hauteurs des murs. Selon la notice Mérimée, les restes de mécanismes visibles dans la tour viennent d’autres moulins.',
  past:'1839 est l’année pour laquelle le nombre de personnes réduites en esclavage est connu. L’emprise et la hauteur des bâtiments viennent du LiDAR HD de l’IGN. Leur identité suit le plan du panneau de l’écomusée, reproduit par l’Académie. Les toits de la sucrerie, les chaudières, le mécanisme du moulin à bêtes, la place et le nombre exact des cases, les champs et les chemins sont supposés. L’orientation de la tour n’est pas vérifiée. La visite place environ 185 personnes, moins que l’effectif réel. La tour garde sa patine actuelle. La rotation des ailes est illustrative, sa vitesse historique est inconnue. La coiffe en essentes de bois et les ailes toilées sont inspirées du moulin de Bézard sur la même île. Leur orientation, leurs proportions et la transmission sont hypothétiques.',
  refs:[['Ministère de la Culture · Mérimée, 4 mars 2026','https://pop.culture.gouv.fr/notice/merimee/PA00105880'],['Académie de Guadeloupe · L’habitation Murat, fiche pédagogique','https://pedagogie.ac-guadeloupe.fr/sites/default/files/File/obroutin/lhabitation_murat_fiche_ressources.pdf'],['Office du tourisme de Marie-Galante · Moulin de Bézard','https://www.ot-mariegalante.com/moulin-de-b%C3%A9zard'],['IGN · LiDAR HD, modèles de terrain et de surface · Géoplateforme','https://geoservices.ign.fr/lidarhd']]}
]
sites.push(...additions)
sites.find(s=>s.k==='f').refs[4][1]=planLinks.f[2]
sites.find(s=>s.k==='f').refs.push(['Auguste Lacour · Histoire de la Guadeloupe, tome III, 1858, p. 239 et 270 à 292','https://archive.org/details/histoiredelaguad03laco_0'])
sites.find(s=>s.k==='f').refs.push(['Département de la Guadeloupe · Fort Delgrès','https://www.cg971.fr/lieu/fort-delgres/'])
sites.find(s=>s.k==='z').refs.push(['Mission patrimoine · dossier 2020, p. 33','https://www.culture.gouv.fr/fr/content/download/272150/pdf_file/DP%20Mission%20Bern%202020_Les%2018%20sites%20embl%C3%A9matiques.pdf?inLanguage=fre-FR#page=33'])
sites.find(s=>s.k==='b').refs.push(['Département de la Guadeloupe · La Guadeloupe autrement, 2025, p. 20','https://www.cg971.fr/wp-content/uploads/2025/02/20250212_PUB_la-guadeloupe-autrement.pdf#page=11'])
sites.find(s=>s.k==='f').refs.push(
 ['Ministère de la Culture · Entretien avec Dimitri Fagbohoun · 12 septembre 2023','https://www.culture.gouv.fr/actualites/Commande-publique-une-experience-d-art-total-a-Basse-Terre-en-Guadeloupe'],
 ['Académie de Guadeloupe · Mémorial Louis Delgrès · fiche non datée','https://pedagogie.ac-guadeloupe.fr/sites/default/files/File/sjariel/projet_homer_arekian_01-1.pdf'])
sites.find(s=>s.k==='f').refs.push(['Dimitri Fagbohoun · Fort Delgrès, commande publique 2019–2023','https://fortdelgres.com/'])
sites.find(s=>s.k==='f').refs.push(['OpenStreetMap · Mémorial, point 9127845099','https://www.openstreetmap.org/node/9127845099'],['OpenStreetMap · Poing, point 13311209140','https://www.openstreetmap.org/node/13311209140'])
sites.find(s=>s.k==='z').refs.push(['Christian Schnakenbourg · La création des usines en Guadeloupe (1843–1884) · Bulletin de la Société d’histoire de la Guadeloupe, 124–125, 2000, note 151','https://www.erudit.org/fr/revues/bshg/2000-n124-125-bshg03402/1043188ar.pdf#page=24'])
sites.find(s=>s.k==='z').refs.push(
 ['Habitation Zévallos · Visites, cheminée de 17 m · sans date','https://habitationzevallos.com/'],
 ['Maisons Créoles · Zévallos, son usine et sa maison coloniale','https://maisonscreoles.net/patrimoine/patrimoine-guadeloupe/zevallos-son-usine-et-sa-maison-coloniale'],
 ['Revue coloniale, décembre 1856 · Arrêté du 16 novembre 1855 sur les engagés, Guadeloupe','https://www.zananas-martinique.com/immigration-indienne/1-coulis-indiens-colonies.html'],
 ['IGN · LiDAR HD, terrain et surface · Géoplateforme','https://geoservices.ign.fr/lidarhd'],
 ['IGN · Orthophotographie du domaine · Géoplateforme, consultée le 24 décembre 2026','https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&STYLES=&CRS=EPSG:4326&BBOX=16.3050,-61.30295,16.3071,-61.3015&WIDTH=738&HEIGHT=1110&FORMAT=image/jpeg'])
const source=([name,url])=>`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a></li>`
const modal=$('#modal'),content=$('#content')
function dialog(html,wide=false){
 guide.pause()
 modal.classList.toggle('wide',wide)
 content.innerHTML=html;modal.showModal();modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('#about').onclick=()=>dialog(`<div class="overline">REV · Reach Endless Vision</div><h2>Timeless Guadeloupe</h2>
<p>Que voyait-on depuis la cour de la prison avant que le figuier ne gagne les murs ? À quoi ressemblait le moulin quand ses ailes tournaient encore ?</p>
<p>Cet atlas réunit neuf lieux du patrimoine guadeloupéen. La prison, le moulin Murat et la maison de Zévallos ont été numérisés par Lucas Sousseing pour REV. Les visites associent la photogrammétrie aux restitutions architecturales.</p>
<h3>Deux lectures d’un même lieu</h3>
<p>Pour les trois lieux numérisés par REV, « Aujourd’hui » correspond à la capture complétée et nettoyée. Les maquettes de Beauport, de Roussel-Trianon, de Pointe-à-Pitre, de Basse-Terre et de Grosse-Montagne reposent sur des sources documentaires et sur les données de l’IGN. Au fort Delgrès, le relief et les remparts viennent du LiDAR HD de l’IGN, et deux œuvres contemporaines numérisées par REV les complètent. Retrouvez le panorama de terrain au repère 7. Les paysages, la lumière, les champs et le panorama de synthèse évoquent une ambiance. Ils ne décrivent pas des limites foncières ni des vues photographiées sur place. La vue historique propose une restitution hypothétique. Chaque notice en détaille les sources et les incertitudes.</p>
<h3>Scènes de vie</h3><p>Choisissez une époque passée puis ouvrez « Points de vue ». La première entrée donne accès à une scène de travail, de garde ou de transport. Les personnages sont anonymes. Leurs vêtements, leurs gestes et leurs déplacements sont des interprétations. Le bouton Personnages les masque ou les rétablit. La préférence de réduction des animations de votre appareil les laisse immobiles.</p><h3>Écouter et se repérer</h3><p>Dans la vue 3D, choisissez un repère pour lire sa légende ou lancez l’audioguide pour suivre le récit. La voix de synthèse dépend du navigateur et de l’appareil. Le texte intégral et ses sources restent consultables sur chaque repère. À Beauport et au fort Delgrès, les plans interactifs reprennent la géométrie des maquettes. Les liens sous les plans donnent accès aux documents de référence.</p><h3>La carte</h3>
<p>Le relief est tiré de l’ombrage du modèle numérique de terrain LiDAR HD de l’IGN. Les couleurs et les lignes en mer sont graphiques. Les positions des repères sont indicatives. Les socles des maquettes sont conventionnels. Les modèles 3D restent dans leurs repères locaux.</p>
<ul>${[
 ['Timeless Guadeloupe · Projet de REV','https://timeless-guadeloupe.lucassg-pro.workers.dev/'],
 ['IGN · LiDAR HD, modèle numérique de terrain, licence ouverte Etalab 2.0','https://geoservices.ign.fr/lidarhd'],
 ['© Contributeurs OpenStreetMap · ODbL','https://www.openstreetmap.org/copyright'],
 ['Littoral · Geo Maps, résolution 100 m','https://github.com/simonepri/geo-maps'],
 ['Coordonnées · Petit-Canal, Wikimedia Commons','https://commons.wikimedia.org/wiki/Category:Ancienne_prison_%C3%A0_Petit_Canal'],
 ['Coordonnées · Zévallos','https://97.lavieduvillage.fr/Autre.php?NumAutre=A970024'],
 ['Coordonnées · Moulin Murat','https://97.lavieduvillage.fr/Moulin.php?NumMoulin=I970002'],
 ['Crédits des logiciels et des polices','credits.txt']].map(source).join('')}</ul><p>Documentation consultée du 18 au 23 décembre 2026.</p>`)
let index=0,era=0,visiting=false,current=sites[0],engine,seq=0,angle=0,spin=false,both=false,flat=false,options={}
const MF=(s,n)=>typeof CINEMA!=='undefined'&&CINEMA[s]?'films/'+s+'-'+n+'.jpg':'films/'+s+'-vue-1.jpg',VUES={m:['films/murat-vue-0.jpg','films/murat-vue-1.jpg',null,MF('murat',1)],t:['films/trianon-vue-0.jpg','films/trianon-vue-1.jpg','films/trianon-vue-0.jpg',MF('trianon',1)],p:[null,'films/petit-canal-vue-1.jpg',null,MF('petit-canal',1)],f:['films/fort-vue-0.jpg','films/fort-vue-1.jpg','films/fort-vue-2.jpg','films/fort-2.jpg'],z:['films/zevallos-vue-0.jpg','films/zevallos-vue-1.jpg',null,'films/zevallos-2.jpg'],b:[null,'films/beauport-2.jpg',null,'films/beauport-1.jpg'],a:['films/pointe-a-pitre-vue-0.jpg','films/pointe-a-pitre-vue-1.jpg','films/pointe-a-pitre-vue-0.jpg',MF('pointe-a-pitre',1)],c:['films/basse-terre-vue-0.jpg','films/basse-terre-vue-1.jpg','films/basse-terre-vue-0.jpg',MF('basse-terre',1)],g:['films/grosse-montagne-vue-0.jpg','films/grosse-montagne-vue-1.jpg','films/grosse-montagne-vue-0.jpg',MF('grosse-montagne',1)]}
const url=(period,detail=false)=>VUES[current.k]?.[+period+(detail?2:0)]??`assets/${current.k}${period}${detail?'-detail':''}.webp`
$('#places').onclick=()=>{
 dialog(`<div class="overline">Archipel de la Guadeloupe</div><h2>Les neuf lieux</h2>`+sites.map((s,i)=>`<button class="entry" data-n="${i}"><img src="${VUES[s.k]?.[2]??`assets/${s.k}0-detail.webp`}" alt=""><span><strong>${s.name}</strong><small>${s.area}</small></span>${icon('right')}</button>`).join(''))
 all('.entry').forEach(el=>el.onclick=()=>{modal.close();center();navigate(+el.dataset.n,0,false)})
}
all('.read').forEach(el=>el.onclick=()=>dialog(`<div class="overline">${current.area}</div><h2>${current.name}</h2><p>${current.story}</p><h3>${additions.includes(current)?current.k==='f'?'Sculptures numérisées · Relief du fort par LiDAR':'Maquette documentaire · sans scan':'Le relevé de REV'}</h3><p>${current.now}</p><h3>La restitution · ${current.period}</h3><p>${current.past}</p><h3>Sources</h3><ul>${current.refs.map(source).join('')}</ul><p>Documentation consultée du 18 au 23 décembre 2026.</p>`))
function compareImages(){
 dialog(`<div class="overline">Comparer les époques</div><h2>${current.name}</h2>
 <div id="pair"><img src="${url(0)}" alt="Vue contemporaine"><img src="${url(1)}" alt="Hypothèse historique"><span>Aujourd’hui</span><span>${current.period}</span><b></b><input type="range" min="0" max="100" value="50" aria-label="Part visible de l’état actuel"></div>
 <div id="caption"><span>${current.k==='z'?'Le même point de vue aujourd’hui et vers 1875.':'Faites glisser le curseur pour comparer les deux époques.'}</span><button>${icon('camera')}<span>Voir le détail</span></button></div>`,true)
 $('#pair input').oninput=e=>$('#pair').style.setProperty('--edge',e.target.value+'%')
 let detail=false
 $('#caption button').onclick=()=>{detail=!detail;all('#pair img').forEach((el,i)=>el.src=url(i,detail));$('#caption button span').textContent=detail?'Vue d’ensemble':'Voir le détail'}
}
$('.shot .compare').onclick=compareImages

const plane=$('#plane'),chart=$('#chart'),box=$('#mapbox')
let zoom=1,tx=0,ty=0,w=0,h=0
function plot(){
 w=Math.min(box.clientWidth,box.clientHeight*1.1625)*zoom
 h=w/1.1625
 const limX=w*.45,limY=h*.45
 tx=Math.max(-limX,Math.min(limX,tx));ty=Math.max(-limY,Math.min(limY,ty))
 plane.style.width=w+'px';plane.style.height=h+'px'
 plane.style.transform=`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px))`
 $('#grid').style.backgroundSize=`${w/9.2}px ${h/7.6}px`
 $('#grid').style.backgroundPosition=`calc(50% + ${tx}px) calc(50% + ${ty}px)`
 const km=zoom<1.6?10:zoom<3?5:2
 $('#scale').style.width=(w*km/98.36)+'px';$('#scale').textContent=km+' km';$('#scale').dataset.scale=km+' km'
 $('#more').disabled=zoom>=5;$('#less').disabled=zoom<=.8
}
function center(){zoom=1;tx=0;ty=0;plot()}
function magnify(f,x,y){
 const r=box.getBoundingClientRect()
 const next=Math.max(.8,Math.min(5,zoom*f)),ratio=next/zoom
 tx=tx*ratio+(1-ratio)*(x===undefined?0:x-r.left-r.width/2)
 ty=ty*ratio+(1-ratio)*(y===undefined?0:y-r.top-r.height/2)
 zoom=next;plot()
}
$('#more').onclick=()=>magnify(1.33);$('#less').onclick=()=>magnify(.75);$('#orient').onclick=center
const pointers=new Map()
function spacing(){let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
chart.onpointerdown=e=>{
 if(e.target.closest('button,a')||e.button!==0)return
 chart.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);chart.classList.add('drag')
}
chart.onpointermove=e=>{
 const last=pointers.get(e.pointerId);if(!last)return
 const d=pointers.size===2?spacing():0
 pointers.set(e.pointerId,e)
 if(d){let [a,b]=pointers.values();magnify(spacing()/d,(a.x+b.x)/2,(a.y+b.y)/2)}
 else{tx+=e.x-last.x;ty+=e.y-last.y;plot()}
}
chart.onlostpointercapture=chart.onpointercancel=chart.onpointerup=e=>{pointers.delete(e.pointerId);if(!pointers.size)chart.classList.remove('drag')}
chart.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0019),e.clientX,e.clientY)},{passive:false})
new ResizeObserver(()=>{if(!visiting)plot()}).observe(box)
$('#pins').innerHTML=sites.map((s,i)=>`<button class="pin ${s.k}" aria-label="${s.name}" style="top:${(16.56-s.point[0])/.76*100}%;left:${(61.86+s.point[1])/.92*100}%"><span class="medal">${svg(s.sign,40,1.8)}</span><strong>${s.label||s.name}</strong></button>`).join('')
all('.pin').forEach((el,i)=>el.onclick=()=>{navigate(i,0,false);$('#card').scrollTop=0})
all('.eras').forEach(eras=>{
 eras.innerHTML=`<button>${icon('sun')}Aujourd’hui</button><button>${icon('clock')}<span></span></button>`
 ;[...eras.children].forEach((b,i)=>b.onclick=()=>{if(i!==era||both)navigate(index,i,visiting,true)})
})
const angles={p:['Vue d’ensemble','Dans la cour','Plan des cellules','Depuis la rue'],z:['Vue d’ensemble','Double galerie','Ferronneries','Toiture et lucarnes','Auvent du perron','La grande cheminée'],m:['Vue d’ensemble','Baie principale','Sommet de la tour','Vue arrière']}
Object.assign(angles,{a:['Vue d’ensemble','Le marché','La place de la Victoire','La darse','Maison Karukéra'],c:['Vue d’ensemble','Le marché','Le cours Nolivos','L’appontement'],g:['Vue d’ensemble','La cour à cannes','Les moulins','La distillerie'],b:['Vue d’ensemble','Le chemin de fer','La sucrerie','La direction'],t:['Vue d’ensemble','Le moulin','Les écuries','Les halles'],f:['Vue d’ensemble','La caserne','Les batteries','La poterne']})
const views=$('#views'),special=$('#special'),divider=$('#divider'),handle=$('#handle')
const byKey={p:'Vers 1845',m:'En 1839',z:'Vers 1875'}
function update(){
 $('#card').dataset.study=String(additions.includes(current));$('#name').classList.toggle('long',current.name.length>21)
 document.title=current.name+' · Timeless Guadeloupe'
 all('.pin').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 all('.eras').forEach(eras=>{
   eras.querySelector('span').textContent=current.period
   ;[...eras.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===era&&!both))
 })
 $('#ordinal').textContent='0'+(index+1)+' / 09'
 $('#locality').innerHTML=icon('pin')+current.area
 $('#name').textContent=current.name;$('#description').textContent=current.short[era]
 const photo=$('#photo')
 const src=url(era,!(current.k==='m'&&era))
 if(photo.getAttribute('src')!==src){photo.src=src;photo.alt=current.name+' · '+(era?current.period:additions.includes(current)?'maquette documentaire':'état du relevé')}
 $('#card').dataset.site=current.k;$('#card').dataset.period=era
 $('#atlas').hidden=visiting;$('#tour').hidden=!visiting
 $('#maplink').classList.toggle('active',!visiting)
 // films du lieu : bouton principal de la fiche, bouton et proposition dans la 3D
 const f=typeof CINEMA==='undefined'?null:CINEMA[current.slug]
 $('#film').hidden=!f;$('#cine').hidden=!f||flat&&!visiting;$('#cineprop').hidden=!f||!visiting||propose.has(current.slug)
 if(f){$('#film span').textContent='Voir le film, '+f.date.toLowerCase();$('#propvoir img').src='films/'+f.scenes[2][0]+'.jpg';$('#propvoir b').textContent='Voir la vie ici, '+f.date.toLowerCase();$('#propvoir small').textContent='Film de 33 s et 3 scènes'}
 if(visiting){
   $('#tourlocation').textContent=current.area;$('#tourname').textContent=current.name
   $('#rightLabel').textContent=current.period
   refresh()
 }else plot()
}
const propose=new Set
$('#film').onclick=()=>cinema(current.slug)
$('#cine').onclick=$('#propvoir').onclick=()=>{guide.pause();propose.add(current.slug);$('#cineprop').hidden=true;cinema(current.slug,0,true)}
$('#propnon').onclick=()=>{propose.add(current.slug);$('#cineprop').hidden=true}
function rotate(on){spin=on;engine?.rotate(on);$('#auto').setAttribute('aria-pressed',on)}
function menu(open){
 views.hidden=!open;$('#angle').setAttribute('aria-expanded',open)
 if(open)views.querySelector('button[aria-pressed="true"]')?.focus()
}
function lifeView(){
 if(!era||both||flat)return
 if(figures.getAttribute('aria-pressed')!=='true')figures.click()
 if(current.k==='m'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){options.sails=true;engine?.options(options);refresh()}
 guide.pick(visitStops(current.k,era,false).length-1)
 menu(false)
}
function refresh(){
 const k=current.k
 const active=options.isolate||options.roof||options.sails||options.iron
 const label= !era?'Isoler le relevé':k==='p'?'Retirer les toits':k==='m'?'Animer les ailes':'Voir les ferronneries'
 const text= !active?label:!era?'Rétablir la maquette':k==='p'?'Remettre les toits':k==='m'?'Arrêter les ailes':'Revenir à l’ensemble'
 special.hidden=both||flat
 special.innerHTML=icon(!era?'eye':k==='m'?(active?'pause':'play'):k==='p'?'roof':'camera')+'<span>'+text+'</span>'
 special.setAttribute('aria-pressed',!!active)
 $('#type').textContent=both?'Relevé et restitution hypothétique':options.isolate?'Photogrammétrie REV · Relevé seul':era?'Restitution hypothétique · '+byKey[k]:k==='p'?'Relevé nettoyé avant restauration · REV':k==='z'?'Maison et cheminée · Relevés REV':'Relevé nettoyé · Photogrammétrie REV'
 if(additions.includes(current))$('#type').textContent=both?'Comparaison · Maquettes documentaires':era?'Restitution hypothétique · '+current.period:k==='a'?'Maquette documentaire · Maison Karukéra : relevé 3D':'Maquette documentaire · Sans relevé 3D'
 if(k==='z'&&(era||both))$('#type').textContent=both?'Maison et cheminée · Deux mises en scène':'Vers 1875 · Relevés actuels et restitution'
 const monuments=k==='f'&&!era&&!both
 if(k==='z'&&(!era||both)&&!flat&&!options.isolate)$('#type').textContent+=' · Sol © IGN'
 if(monuments)$('#type').textContent='Sculptures REV · Relief LiDAR HD de l’IGN'
 $('#tour .compare').setAttribute('aria-pressed',both)
 views.innerHTML=(flat?['Vue d’ensemble','Détail']:monuments?[...angles[k],'Le mémorial','Le poing levé']:angles[k]).map((a,i)=>'<button aria-pressed="'+(i===angle)+'">'+a+'</button>').join('')
 ;[...views.children].forEach((b,i)=>b.onclick=()=>{if(monuments&&i>=4)guide.pick(i+1);else if(k==='z'&&i>=4&&!flat)guide.pick(i);else camera(i);menu(false);$('#angle').focus()})
 if(era&&!both&&!flat){
  let entry=document.createElement('button')
  entry.className='lifeView';entry.innerHTML=icon('figures')+'<span>'+life[k].name+'</span>'
  entry.onclick=()=>{lifeView();$('#angle').focus()}
  views.prepend(entry)
 }
 $('#help').textContent=flat?'3D indisponible. Les rendus des deux époques restent accessibles.':both?'Déplacez la séparation pour comparer les deux époques sous le même angle.':options.sails?'Mouvement illustratif des ailes · Vitesse et sens hypothétiques':options.roof?'Deux cellules collectives et un cachot sont proposés autour du vestibule.':options.isolate?'Les lacunes du scan deviennent visibles lorsque les compléments sont masqués.':matchMedia('(pointer:coarse)').matches?'Glissez pour tourner · Pincez pour zoomer':'Glisser pour tourner · Molette pour zoomer · Clic droit pour déplacer'
 controls()
}
function camera(i){
 guide.clear(false)
 angle=i;rotate(false)
 if(!flat){
  if(current.k==='p'&&(era||both))options.roof=i===2
  if(current.k==='z'&&era)options.iron=i===2
  engine?.options(options);engine?.reset(i)
 }else $('#fallback').src=url(era,i===1)
 refresh()
}
special.onclick=()=>{
 if(!era){options.isolate=!options.isolate;engine?.options(options);refresh()}
 else if(current.k==='m'){options.sails=!options.sails;engine?.options(options);refresh()}
 else camera(angle===2?0:2)
}
function dispose(){guide.exit();$('#canvas').classList.remove('soir');engine?.dispose();engine=null;rotate(false)}
function fallback(){
 circuit=null;
 if(!visiting)return
 ++seq;dispose();flat=true;both=false;options={};angle=angle===1?1:0
 $('#load').hidden=true;$('#fallback').hidden=false;$('.tourTools').hidden=true;$('#retry').hidden=false;divider.hidden=true
 $('#fallback').alt=current.name+' · rendu de la maquette';$('#fallback').src=url(era,angle===1)
 update();guide.ready();if(pending===-2){pending=-1;lifeView()}else if(pending>=0){const target=pending;pending=-1;guide.pick(target)}
}
async function view(){
 const ticket=++seq
 const valid=()=>ticket===seq&&visiting
 guide.busy();$('#load').hidden=false;$('#load progress').removeAttribute('value');$('#load span').textContent=both?'Chargement des deux époques…':'Chargement du modèle…'
 $('#fallback').hidden=true;$('.tourTools').hidden=!!circuit;$('#retry').hidden=true;divider.hidden=true
 try{
  if(!engine){
   const {visit}=await import('./viewer.js')
   if(!valid())return
   engine=visit($('#canvas'),current.k,fallback,guide.project)
   engine.reset(angle)
  }
  engine.options(options)
  await engine.load(era,both,n=>{
   if(!valid())return
   $('#load progress').value=n
   $('#load span').textContent=n>92?'Préparation de la scène…':'Chargement du modèle · '+n+' %'
  },valid)
  if(valid()){$('#load').hidden=true;divider.hidden=!both;refresh();guide.ready();if(pending===-2){pending=-1;lifeView()}else if(pending>=0){const target=pending;pending=-1;guide.pick(target)}}
 }catch(err){if(valid()){console.warn('Visite 3D',err);fallback()}}
}
let pending=-1
function navigate(i,t,v,replace=false,fromURL=false,split=false){
 $('#fieldbook')?.close()
 $('#fort360')?.close()
 if(!fromURL)pending=-1
 if(t!==era||split!==both){
  if(current.k==='f'&&circuit)stopTour()
  guide.clear(false)
 }
 if(split!==both||fromURL)guide.clear(false)
 if(circuit&&(i!==index||!v||fromURL||split||circuit==='siege'))stopTour()
 const fresh=i!==index||visiting!==v
 if(fresh){seq++;dispose();angle=0;flat=false}
 menu(false)
 index=i;era=t;current=sites[i];visiting=v;both=split&&visiting&&!flat;options={}
 if(both){setCut(50);rotate(false)}
 if((era||both)&&angle===2){options.roof=current.k==='p';options.iron=current.k==='z'}
 update()
 if(v){if(flat)fallback();else view();if(fresh)$('#back').focus({preventScroll:true})}
 if(!fromURL)history[replace?'replaceState':'pushState']({},'','#'+current.slug+'/'+(t?'passe':'actuel')+(v?'/3d':'')+(both?'/comparer':''))
}
function route(){
 if(modal.open)modal.close()
 const [slug,t,v,mode]=location.hash.slice(1).split('/')
 pending=t==='passe'&&v==='3d'&&mode==='vie'?-2:slug==='pointe-a-pitre'&&t==='actuel'&&mode==='karukera'?5:slug==='zevallos'&&v==='3d'?(mode==='cheminee'?5:mode==='auvent'?4:mode==='fers'?2:-1):slug==='fort-delgres'&&t==='actuel'&&v==='3d'?(mode==='memorial'?5:mode==='poing'?6:-1):-1
 navigate(Math.max(0,sites.findIndex(s=>s.slug===slug)),+(t==='passe'),v==='3d',true,true,mode==='comparer')
}
function setCut(n){
 const x=Math.min(100,Math.max(0,n))
 divider.style.setProperty('--edge',x+'%');handle.setAttribute('aria-valuenow',Math.round(x));engine?.setCut(x/100)
}
handle.onpointerdown=e=>{handle.setPointerCapture(e.pointerId);e.preventDefault()}
handle.onpointermove=e=>{if(handle.hasPointerCapture(e.pointerId)){const r=divider.getBoundingClientRect();setCut((e.clientX-r.left)*100/r.width)}}
handle.onkeydown=e=>{
 let n=+handle.getAttribute('aria-valuenow'),v={ArrowRight:n+2,ArrowLeft:n-2,Home:0,End:100}[e.key]
 if(v!==undefined){e.preventDefault();setCut(v)}
}
$('#tour .compare').onclick=()=>flat?compareImages():navigate(index,era,true,true,false,!both)
$('#retry').onclick=()=>{flat=false;update();view()}
$('#go').onclick=()=>navigate(index,era,true)
$('#back').onclick=()=>{navigate(index,era,false);$('#go').focus({preventScroll:true})}
$('#maplink').onclick=()=>{if(visiting)navigate(index,era,false);center()}
$('.brand').onclick=e=>{e.preventDefault();navigate(0,0,false);center()}
$('#prev').onclick=()=>{center();navigate((index+sites.length-1)%sites.length,0,false)}
$('#next').onclick=()=>{center();navigate((index+1)%sites.length,0,false)}
$('#angle').onclick=()=>menu(views.hidden)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#angle,#views'))menu(false)})
$('#near').onclick=()=>engine?.zoom(.8);$('#far').onclick=()=>engine?.zoom(1.25)
$('#auto').onclick=()=>rotate(!spin)
$('#home').onclick=()=>{options={};camera(0)}
window.addEventListener('keydown',e=>{if(modal.open||document.querySelector('#cinema')?.open||$('#fort360')?.open||$('#fieldbook')?.open)return
 if(e.key==='Escape'&&visiting){
  if(guide.escape())return
  if(circuit)stopTour()
  else if(!views.hidden){menu(false);$('#angle').focus()}
  else if(both)$('#tour .compare').click()
  else $('#back').click()
 }
 if(circuit)return
 if(e.key==='+'||e.key==='=')visiting?engine?.zoom(.8):magnify(1.25)
 if(e.key==='-')visiting?engine?.zoom(1.25):magnify(.8)
})
const figures=$('#figures')
figures.onclick=()=>{
 const on=figures.getAttribute('aria-pressed')!=='true'
 figures.setAttribute('aria-pressed',String(on))
 figures.title=on?'Masquer les personnages':'Afficher les personnages'
 engine?.figures(on)
}
const stroll=$('#stroll'),battle=$('#battle'),narrator=$('#narrator'),pad=$('#pad')
let circuit=null,stop=0
function controls(){
 figures.hidden=!!options.isolate||flat
 const detailed=additions.includes(current)
 $('#tour').dataset.guided=circuit||''
 $('#tour').dataset.site=current.k
 $('#cine').hidden=typeof CINEMA==='undefined'||!CINEMA[current.slug]||!!circuit
 stroll.hidden=flat||!visiting||!!circuit
 battle.hidden=flat||current.k!=='f'||!visiting||!!circuit||both
 special.hidden=both||flat||detailed||!!circuit
 $('#tour .tourTools').hidden=flat||!!circuit
 $('#tour .tourBar').hidden=circuit==='siege'
 $('#tour #angle').hidden=!!circuit
 $('#tour .compare').hidden=!!circuit
 if(circuit==='walk')$('#help').textContent=matchMedia('(pointer:coarse)').matches?'Glissez pour regarder · Maintenez une flèche pour marcher':'Glissez pour regarder · Flèches ou ZQSD pour marcher'
 if(circuit==='siege')$('#help').textContent='Évocation du siège · Positions et effets illustratifs'
 narrator.hidden=!circuit;pad.hidden=circuit!=='walk'
 guide.sync()
}
function stopTour(reset=true){
 if(!circuit)return
 guide.endWalk();circuit=null;stop=0
 if(reset&&engine){angle=0;engine.reset(0)}
 if(visiting)refresh()
}
function runStep(i){
 if(!circuit||!engine)return
 const war=circuit==='siege',path=war?sequence:visitTrail(current.k,era,both)
 stop=(i+path.length)%path.length
 const item=path[stop]
 if(war)engine.stage(stop);else engine.step(stop)
 $('#narrate').textContent=(war?'Siège · '+item[0]:'À pied · '+(stop+1)+' / '+path.length)
 $('#subject').textContent=item[war?1:0];$('#comment').textContent=item[war?4:3]
 $('#nextstep').textContent=stop===path.length-1?'Terminer':'Suite  →'
 $('#prevstep').disabled=stop===0
 controls();guide.walkStep(stop,war,item)
}
async function startWalk(war,at=0){
 if(!engine||!$('#load').hidden)return
 const k=current.k
 guide.clear(false);menu(false);rotate(false);options={};engine.options(options);angle=0
 if(both||war&&!era){
  both=false;era=war?1:era;update()
  history.replaceState({},'','#'+current.slug+'/'+(era?'passe':'actuel')+'/3d')
  await view()
 }
 if(!visiting||current.k!==k||flat||!engine)return
 circuit=war?'siege':'walk';runStep(at)
}
stroll.onclick=()=>startWalk(false);battle.onclick=()=>startWalk(true)
$('#nextstep').onclick=()=>stop===(circuit==='siege'?sequence:visitTrail(current.k,era,both)).length-1?stopTour():runStep(stop+1)
$('#prevstep').onclick=()=>runStep(stop-1)
$('#end').onclick=()=>stopTour()
for(const b of all('#pad button')){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);engine?.hold(b.dataset.key,true)}
 b.onpointercancel=b.onpointerup=b.onlostpointercapture=()=>engine?.hold(b.dataset.key,false)
 b.onclick=e=>{if(e.detail===0){engine?.hold(b.dataset.key,true);engine?.hold(b.dataset.key,false)}}
}

const guide=createGuide({
 state:()=>({current,era,visiting,engine,both,flat,circuit,stop,solo:options.isolate}),
 focus:point=>{rotate(false);menu(false)
 if(point.life){
  if(figures.getAttribute('aria-pressed')!=='true')figures.click()
  if(current.k==='m'&&!options.sails&&!matchMedia('(prefers-reduced-motion: reduce)').matches){options.sails=true;engine?.options(options);refresh()}
 }
 engine?.frame(point.from,era&&point.oldAt?point.oldAt:point.at)},
 reset:()=>{rotate(false);angle=0;engine?.reset(0);refresh()},
 walk:i=>startWalk(false,i),jump:i=>runStep(i), next:()=>$('#nextstep').click()
})
window.addEventListener('popstate',route)
route()
