// The pick positions and viewing coordinates are local to the GLB meshes (Y up).
// Each caption reads the current state. The narration follows the same feature through time.
const stop=(name,at,from,walk,refs,now,then,story,oldAt=null)=>({name,at,from,walk,refs,now,then,story,oldAt})
export const stops={
p:[
stop('Le pavillon',[.2,2.2,8.95],[6.5,4.4,19],2,[1,0],
'Sur la façade côté rue, cherchez la seule porte en plein cintre.',
'La porte ouvre sur le pavillon d’entrée. La toiture et les vantaux sont proposés à titre d’hypothèse.',
'À Petit-Canal, une seule porte relie la rue à la prison. En janvier 1839, la commune reçoit sa première geôle. Quatre ans plus tard, le tremblement de terre du 8 février 1843 détruit le bâtiment. En 1844, le Conseil colonial décide de le reconstruire.'),
stop('La cour',[3,.5,1.35],[9,13,5],0,[1,3],
'Entre les deux bâtiments, la bande de sol à ciel ouvert permet de lire la profondeur de la cour.',
'La cour sépare le pavillon administratif des espaces de détention. Le dallage est interprété.',
'Franchissons le pavillon. La rue disparaît derrière nous. Devant, une cour étroite sépare deux bâtiments. Le premier abrite l’administration. De l’autre côté de cet espace à ciel ouvert commence la partie de la prison destinée à la détention.'),
stop('Les cellules',[4.8,3.8,-3.6],[12,16,2],1,[0,1],
'Les murs qui avancent vers la cour aident à repérer les séparations intérieures.',
'Utilisez « Retirer les toits » pour suivre les murs intérieurs. La fonction de chaque pièce reste incertaine.',
'Qui pouvait être enfermé ici ? Les recherches archéologiques rappellent que cette geôle communale pouvait recevoir des personnes libres et des personnes réduites en esclavage. Les murs donnent des indices sur la distribution des pièces. Ils ne suffisent pas à identifier chaque cellule.',[4.8,5.2,-3.6]),
stop('Le figuier',[-5,6.6,4.55],[-14,8,17],3,[1,3],
'Les racines se confondent avec la maçonnerie. Seule une partie du tronc vient du relevé photographique.',
'À cet emplacement, le pignon du pavillon apparaît sans les racines qui ont gagné la maçonnerie après l’abandon.',
'Regardez le côté du pavillon. Après l’abandon de la geôle, le figuier maudit a glissé ses racines entre les pierres. Changez d’époque au même endroit. Là où le tronc attire aujourd’hui le regard, vous retrouvez le profil du mur.',[-5.65,3,5.25])
],
z:[
stop('Le perron',[0,1.42,7.5],[6,4.4,16],0,[0,1],
'Au sommet des marches commence la galerie du rez-de-chaussée. Un second relevé montre la cheminée de la sucrerie, derrière la maison.',
'Cette maison de direction appartenait à un domaine sucrier. La position exacte des champs de canne vers 1875 reste inconnue.',
'Au Moule, le perron mène à la maison du directeur. Mais l’histoire de Zévallos commence ici par une usine. Construite en 1844, elle rassemble les cannes de plusieurs exploitations. La maison que vous regardez aurait été assemblée bien plus tard, autour de 1870.'),
stop('Les galeries',[-5.2,5.55,5.24],[-11,6.4,14],1,[0,3],
'Les deux planchers ont été complétés à partir des fragments de sol présents dans le scan.',
'De fines colonnes relient les deux coursives. Leur dessin s’appuie sur la maison conservée.',
'Suivez la ligne du balcon jusqu’à l’angle. Elle se prolonge sur le côté de la maison. Au rez-de-chaussée, une deuxième galerie suit le même tracé. Derrière cette façade se trouve une ossature préfabriquée, en métal, dont les intervalles sont remplis de briques.'),
stop('Les ferronneries',[3.4,6.42,5.05],[6.26,7.3,9.34],2,[0,3],
'Regardez les motifs ajourés devant les persiennes. Les ornements en alternance, les traverses et les volutes ont été redessinés en suivant les travées du scan.',
'L’espacement des fers et la disposition des persiennes suivent le relevé actuel. Leur état exact vers 1875 reste inconnu.',
'Approchez-vous du garde-corps. La finesse du métal contraste avec la brique des murs. Cette maison de direction ne montre qu’une partie du domaine. L’histoire de son industrie passe aussi par le travail de personnes réduites en esclavage, puis par celui de travailleurs engagés, notamment venus d’Inde.'),
stop('La toiture',[1,11,3.45],[8,19,17],4,[1,4,0],
'En prenant de la hauteur, remarquez les petites fenêtres qui percent les versants du toit.',
'La couverture reprend les tuiles photographiées. Sa patine donne à voir l’état actuel.',
'Au-dessus des galeries, de petites lucarnes ouvrent le toit. Imaginez maintenant ce qui se trouvait au-delà de la maison. Une cheminée et un aiguillage témoignent encore du passé industriel du domaine. Le domaine est vendu aux enchères en mille neuf cent un. L’historien Christian Schnakenbourg situe la fermeture de l’usine en mille neuf cent sept.')
],
m:[
stop('La baie',[.1,4.15,3.92],[-3,4.1,11.8],0,[0,1],
'Cherchez la clef de voûte, la pierre au milieu de l’arc. Elle porte la date de 1814.',
'La baie remet le visiteur à l’échelle de la tour. La date gravée est antérieure à la période représentée.',
'À Marie-Galante, levez les yeux au-dessus de l’ouverture du moulin Murat. La pierre qui ferme l’arc porte une date, 1814. Ce détail a traversé le temps. Les ailes, la couverture et une grande partie de la mécanique ont disparu.'),
stop('La tour',[-3.73,6.2,.7],[-13.7,7.7,6.1],2,[0,1],
'Le relevé montre les assises de pierre de taille et les percements de la tour.',
'Dans la restitution, la tour conserve la patine observée lors du relevé.',
'Observez les rangs de pierres qui enveloppent la tour. Le moulin s’inscrivait dans une habitation où la fabrication du sucre reposait sur l’esclavage. En 1839, trois cent sept personnes étaient réduites en esclavage sur ce domaine.'),
stop('La coiffe',[.1,10.8,-1.7],[9.2,18,-11],3,[0,2],
'La tour se termine à ciel ouvert. La forme de son ancienne couverture est incertaine.',
'La couverture conique en bois est inspirée du moulin de Bézard sur la même île.',
'En tournant autour du sommet, on voit où la maçonnerie s’arrête. Comment couvrait-on cette tour ? Pour proposer une silhouette, la restitution emprunte au moulin de Bézard, sur la même île, le principe d’une coiffe de bois.',[.1,13.8,-1.7]),
stop('Les ailes',[2.4,8.25,2.1],[12,12,22],1,[0,1],
'Les ailes ont disparu. Passez vers 1830 pour découvrir leur mouvement.',
'Activez « Animer les ailes ». La vitesse et la transmission sont illustratives.',
'Le vent faisait tourner les ailes. Ce mouvement entraînait les rouleaux qui écrasaient la canne pour en extraire le jus. Un détail change notre regard sur le monument. Les mécanismes conservés dans la tour proviennent en réalité d’autres moulins.',[3.1,14.9,4.1])
],
b:[
stop('Les voies ferrées',[6,2.8,12],[18,8,26],0,[2,1,4],
'Le train de visite suit l’axe des voies. Les rails relient le paysage des champs à celui de l’usine.',
'Les wagons représentent le transport de la canne. Le tracé de chaque voie est schématique.',
'À Port-Louis, entrons dans Beauport par le chemin de fer. Les cannes coupées à Port-Louis, à Petit-Canal et à Anse-Bertrand convergeaient vers cette usine. Suivez les rails du regard. Ils relient des champs dispersés à un même lieu de transformation.'),
stop('La sucrerie',[-4,10,-10],[-24,22,23],1,[0,1],
'Les charpentes indiquent le volume des halles. Les équipements industriels ne sont pas tous représentés.',
'Les halles couvertes occupent le cœur de la maquette. Repérez la tour industrielle sur le côté.',
'Les grandes halles marquent une rupture dans le trajet de la canne. Après la coupe et le transport vient le broyage. À Beauport, la fabrication du sucre mobilisait aussi les ouvriers des ateliers. Sur le plan conservé aux Archives, des bureaux côtoient ces lieux de travail.'),
stop('La direction',[31.8,5.2,-9],[19,12,10],2,[0],
'Repérez la maison séparée des halles par une allée. C’est la résidence du directeur dans la maquette.',
'La maison de direction est proche de la sucrerie. Les distances exactes ne sont pas connues ici.',
'À quelques pas de l’usine, une maison se distingue des bâtiments industriels. C’est celle du directeur. Sur le plan de Beauport, sa position est remarquable. Elle se trouve au cœur de l’ensemble, alors que les logements des ouvriers sont rejetés vers les champs.'),
stop('Les logements',[-44,.4,-12],[-59,15,7],3,[0,1],
'La lisière est dégagée dans cette interprétation. Changez d’époque pour faire apparaître les logements.',
'Le plan d’archives place les logements près des champs. Leur nombre et leur forme sont indicatifs.',
'À la limite des cultures, cherchons les maisons des travailleurs. Le plan nous apprend où elles se situaient par rapport à la direction. La maquette propose une disposition possible. Elle ne permet pas de retrouver la maison d’une famille en particulier.',[-44,3.6,-12]),
stop('Les ateliers',[-21,5,-12],[-35,16,5],4,[0,1],
'Les ateliers et les bureaux prolongent les grandes halles. Le site s’est reconverti après la fermeture.',
'Les différents bâtiments donnent à lire la diversité des métiers liés à la sucrerie.',
'Revenons aux ateliers. Il fallait entretenir les machines et la voie ferrée pour que la canne arrive jusqu’aux moulins. La production s’arrête en 1989. En 2004, Beauport ouvre ses portes au public. Le voyage en train sert désormais à découvrir cette histoire.')
],
t:[
stop('Le moulin',[-23,10,1],[-38,16,17],0,[0,1],
'Le moulin et la cheminée se font face de part et d’autre des halles.',
'La présence des ailes en 1865 n’est pas établie. Elles montrent comment le vent pouvait entraîner le moulin.',
'À Roussel-Trianon, deux silhouettes racontent un changement technique. Regardez d’abord la tour du moulin à vent. Puis cherchez, au-delà des murs de la sucrerie, la haute cheminée de brique. Leur présence sur la même habitation invite à comparer le vent et la vapeur.'),
stop('Les halles',[5,5,-12],[21,17,14],1,[0,1],
'Les murs et les percements aident à reconstituer les volumes des deux halles.',
'Les grandes toitures réunissent les espaces de production. Leurs formes sont interprétées.',
'Dans les halles, l’usine se modernise au milieu du dix-neuvième siècle. Cette transformation traverse un autre bouleversement. En 1848, l’esclavage est définitivement aboli en Guadeloupe. Les murs de la sucrerie ont connu le travail avant et après cette rupture.'),
stop('La cheminée',[35,20,-12],[51,19,12],4,[0,1],
'Observez le changement de matériau entre le soubassement clair et le conduit de briques.',
'La cheminée marque l’emplacement de l’installation à vapeur dans la restitution.',
'Suivez la cheminée depuis sa base en pierre jusqu’au conduit de briques. Elle permettait d’évacuer les fumées. La machine à vapeur donnait à l’usine une force motrice indépendante du vent. La production s’arrête en 1874.'),
stop('Les écuries',[3,3,24],[19,12,42],2,[0,1],
'Les maçonneries associent calcaire et brique. La mare se trouve à proximité.',
'La couverture des écuries est proposée pour aider à saisir les dimensions de l’ensemble.',
'Longeons la mare pour retrouver les écuries. La brique souligne la pierre claire des ouvertures. Même après l’arrivée de la vapeur, une habitation devait encore faire une place aux animaux. Un bâtiment agricole raconte ainsi une autre partie du travail quotidien.')
],
f:[
stop('Les batteries',[-73,2.4,145],[-55,6.4,157],1,[2,6],
'Ce bastion domine la rade et la ville de Basse-Terre. Le relief est celui du LiDAR HD de l’IGN.',
'La position des pièces illustre la défense de la rade. Leur nombre ne constitue pas un inventaire de 1802.',
'Depuis les hauteurs de Basse-Terre, le fort domine la rade. En mai 1802, on l’appelle encore le fort Saint-Charles. Louis Delgrès et ses compagnons y résistent aux troupes envoyées par Bonaparte. Ils défendent la liberté conquise lors de la première abolition de l’esclavage.'),
stop('La caserne',[-12,8.5,34],[-52,16,92],0,[1,4],
'Une partie de la caserne est restaurée. Le reste subsiste en murs arasés.',
'La façade présentée est une hypothèse. Les bâtiments du fort ont connu de nombreuses transformations.',
'Tournons le dos à la mer. Au bord de la cour, une longue façade domine les autres bâtiments. C’est la grande caserne, destinée au logement des soldats. Pour comprendre la vie de la garnison, il faut aussi chercher deux ressources essentielles, l’eau et la poudre.'),
stop('L’entrée voûtée',[64,12.6,26.6],[47,21,19],2,[4],
'Le creux visible dans le relief est une entrée voûtée en andesite, photographiée par Lucas Sousseing en décembre 2025.',
'L’entrée est montrée dans son état actuel. Son usage en 1802 n’est pas établi.',
'Au pied du poing, la pelouse s’ouvre sur une entrée voûtée. Ses pierres sombres sont de l’andesite, une roche volcanique. Nous ne savons pas encore où mène ce passage, ni à quoi il servait en 1802. Magasin, abri ou citerne, la question reste ouverte. Les plans militaires du fort pourraient y répondre.'),
stop('La poudrière',[63.5,17,-42],[34,30,-12],4,[4,6],
'Le bâtiment isolé à deux pans correspond à la grande poudrière. Son usage a changé au fil du temps.',
'Le volume indique le stockage de la poudre. La position et l’aspect sont simplifiés.',
'La grande poudrière servait à conserver la poudre des canons. Bien plus tard, en 1976, ce même bâtiment a accueilli des scientifiques pendant la crise de la Soufrière. Une histoire de surveillance du volcan se superpose ici à celle de la défense de la ville.'),
stop('La poterne',[28.2,6.4,87],[50,11,107],3,[0,3],
'Une poterne ouvrait du côté du Galion. Sa place exacte sur ce mur est interprétée.',
'La poterne représente l’issue empruntée par les résistants. Le récit du siège poursuit leur trajet.',
'Regardez cette ouverture discrète dans le rempart, du côté du Galion. Le 22 mai, selon la date retenue par la Direction des affaires culturelles, les résistants quittent le fort. Le dernier épisode se déroule ailleurs, au Matouba. Le 28 mai, Delgrès et ses compagnons font exploser le retranchement de l’habitation d’Anglemont.')
]}
export const planLinks={
 b:['Archives départementales de la Guadeloupe · 15 J · 2022','Plan des installations de Beauport','https://www.archivesguadeloupe.fr/2022/12/01/le-plan-de-lusine-sucriere-et-distillerie-de-beauport/'],
 f:['DAC Guadeloupe · Bilan 2011–2013 · p. 27','Plan du fort et sondages archéologiques','https://www.culture.gouv.fr/mc/content/download/157808/file/BSR%202011%20-%202013.pdf?inLanguage=fre-FR&version=3#page=28']
}

stops.z.push(stop('L’auvent du perron',[.05,5.17,6.62],[5.3,8.94,13.43],3,[0,1,3],
'La tôle ondulée repose sur des consoles ajourées. Sa pente suit les fragments du scan. La frise de rive vient de la capture.',
'Les persiennes, le balcon et l’auvent reprennent la maison actuelle. Aucun document consulté ne confirme la couleur de la tôle à cette époque.',
'Depuis la galerie haute, suivez les fines ondulations du toit au-dessus du perron. L’eau de pluie s’écoule vers le jardin. Sous le bord du toit, les volutes de métal rejoignent les poteaux. Au-delà du jardin, l’usine recevait les cannes de plusieurs habitations. Les documents consultés ne situent pas précisément les champs.'))
stops.f.push(
stop('Le mémorial',[-54,1.51+4.32,25.2],[-54.58,1.87+4.32,19.68],5,[8,7,10],
'Roger Arékian, 2002. Le visage de Louis Delgrès émerge du sol. Tournez autour du portrait pour suivre les reliefs de la chevelure.',
'Cette œuvre a été installée deux siècles après les combats.',
'Approchez du visage, puis déplacez-vous sur le côté. Les lignes qui partent du front se prolongent jusque derrière les oreilles. En deux mille deux, deux cents ans après la mort de Louis Delgrès, Roger Arékian lui consacre ce mémorial. Pour le réaliser, il associe le béton moulé, la pierre basaltique et les pavés du fort. Une autre sculpture, réalisée vingt et un ans plus tard, prolonge ce portrait.'),
stop('Le poing levé',[78.452,1.56+15.34,28.6636],[74.103,1.65+15.34,23.8473],6,[9,7,11],
'Dimitri Fagbohoun, 2023. Bronze de 3 m. À environ 132 m à l’est du mémorial, le poing se dresse sur le bastion plat.',
'Le poing est une création contemporaine.',
'Regardez les doigts repliés et le pouce qui vient les serrer. Le poing surgit du sol, comme le visage de Delgrès. Dimitri Fagbohoun explique qu’il a imaginé le fort tout entier comme le corps de cet homme. Le vingt-sept mai deux mille vingt-trois, la Guadeloupe commémore l’abolition de l’esclavage. C’est le jour choisi pour inaugurer cette œuvre. Son titre reprend un vers de Paul Éluard. Tu rêvais d’être libre et je te continue.'))
stops.z.push(stop('La grande cheminée',[-19,7.06,-149.5],[4.5,7.6,-120],5,[5,6,1],
'Le fût de brique s’élève sur un socle carré. Le LiDAR HD de l’IGN la mesure à près de 22 m, et le relevé REV est mis à cette échelle. La maison se trouve à environ 150 m.',
'La sucrerie est en activité. La cheminée reprend le scan actuel. Les halles et les voies sont des hypothèses.',
'Commencez par le bas de la cheminée. Sur deux faces du socle, le relevé laisse voir des ouvertures. Suivez les rangs de briques. Passé la corniche, le carré laisse place à un long conduit circulaire. Cette cheminée évacuait les fumées de la sucrerie. À Zévallos, on conserve aussi une balance et la plateforme qui permettait de retourner la locomotive. Revenez à la vue du domaine. Environ cent cinquante mètres séparent la cheminée de la maison du directeur. Cette distance est estimée sur une photographie aérienne actuelle.'))
stops.b.push(stop('La manœuvre du train',[10.0,1.7,11.0],[17.6,2.3,6.4],0,[3,2,4],
'Le train de visite rappelle le réseau qui reliait les champs à l’usine.',
'La locomotive reprend les Brookville à trois essieux conservées sur le site. Le fanion et la course du train sont illustratifs.',
'Regardez la locomotive jaune. Deux machines de ce type sont conservées à Beauport, avec leur moteur Caterpillar. Elles circulaient sur une voie d’un mètre vingt. Derrière elle, les paquets s’empilent entre les montants des wagons. Avant les chargeuses mécaniques du début des années soixante, il fallait les monter à la main.'))
// Fort Delgrès : relief LiDAR HD IGN.
// Scenes are conjectural. Their bibliographic links document the site and task.
export const life={
 z:stop('La pesée des cannes',[8.4,-.9,-117.2],[17.2,-.25,-106.9],6,[1,2],'',
 'Vers 1875 · Deux hommes poussent un wagon vers la bascule. Un employé note le poids. Le local de pesée existe encore, le reste de la scène est restitué.',
 'Vous êtes dans la cour de l’usine. Les cannes arrivent de plusieurs habitations voisines, Bellevue, Letaye ou Saint-Jean. Le chemin de fer est inauguré le premier mars dix-huit cent soixante-dix. Avant de passer au moulin, chaque chargement est pesé. Le propriétaire a demandé soixante travailleurs indiens cette année-là. Ils travaillent ici avec des ouvriers créoles, vingt-sept ans après l’abolition de l’esclavage. Un arrêté de dix-huit cent cinquante-cinq oblige l’engagiste à fournir à chaque homme deux chemises, deux pantalons et une veste de coton par an. Au fond, la cheminée est celle que Lucas Sousseing a numérisée. Les halles ont disparu, leur forme est une hypothèse.'),
 p:stop('La garde du seuil',[.75,1,10.26],[-1.6,1.79,13.07],2,[0,1,3],'',
 'XIXᵉ siècle · Une silhouette tient les clés à l’entrée. Le rôle du pavillon est probable. La rue et le geste sont proposés à titre illustratif.',
 'Depuis la rue, regardez le passage sous le pavillon. Cette entrée sépare le bourg de l’espace de détention. Le trousseau que tient la figure au seuil évoque le contrôle des accès. Nous ignorons comment se déroulaient les rondes. La geôle communale pouvait enfermer des personnes libres ou réduites en esclavage.'),
 m:stop('De la coupe au moulin',[-3.34,1.89,6.98],[.75,2.73,12.78],0,[0,1],'',
 'Vers 1830 · Des personnes réduites en esclavage acheminent les cannes. La charrette et son emplacement illustrent cette étape de la production.',
 'Avant que les ailes du moulin ne mettent les rouleaux en mouvement, il faut couper puis transporter les cannes. Regardez la longueur des tiges et les liens qui maintiennent le faisceau. Vers dix-huit cent trente, ce travail a lieu dans le cadre de l’esclavage. Le trajet, les outils et les gestes sont une proposition de restitution.'),
 b:stop('La coupe et l’amarrage',[-11.4,1.05,30.4],[-3.6,2.15,38.6],0,[4,3,0],'',
 'Années 1950 · Les hommes coupent au coutelas, les attacheuses lient les paquets. Les gestes suivent un témoignage. La place de chacun est interprétée.',
 'Approchez du carré de canne. Le coupeur saisit la tige, la tranche au ras du sol, fait tomber le bouquet de feuilles, puis la recoupe en tronçons. Derrière lui, une attacheuse rassemble les morceaux et serre le paquet avec un lien de feuilles. Monique Ramsamy a fait ce métier pour l’usine de Beauport. Elle raconte les départs à pied, dès trois ou quatre heures du matin. À ses débuts, une attacheuse devait lier trois cent trente-quatre paquets dans la journée.'),
 t:stop('L’eau des écuries',[11.23,1.07,13.51],[14.98,1.95,10.44],2,[0,1],'',
 'Vers 1865 · Un seau est vidé près des écuries. La mare et les bâtiments guident la scène. L’emplacement de cette auge est hypothétique.',
 'Observez la rangée des arcades et, à proximité, la mare. Les écuries rappellent que les animaux demandent des soins quotidiens, même après l’arrivée de la vapeur dans la sucrerie. Nous avons choisi de montrer un geste possible, celui de remplir une auge. Aucun relevé ne confirme la présence de cette auge à cet endroit.'),
 f:stop('La batterie face à la rade',[-72.6,2.3,146.2],[-59.6,4.1,153.4],1,[0,2,3,7],'',
 'Mai 1802 · Les servants chargent une pièce au refouloir. Un officier observe la rade. Les places et les tenues sont interprétées.',
 'Vous êtes sur le bastion qui regarde la rade. Le chargeur pousse la charge au fond du canon avec un long refouloir. Un servant soulève l’affût au levier. Derrière la pièce, le chef vise. En mai dix-huit cent deux, Louis Delgrès et ses compagnons défendent ici la liberté acquise en dix-sept cent quatre-vingt-quatorze, face aux troupes de Richepance. Les remparts suivent le relevé de l’IGN. Ces figures sont anonymes.')
}
for(const v of Object.values(life))v.life=true
export const visitStops=(k,era,both)=>{
 const base=k==='f'&&(era||both)?stops.f.slice(0,5):stops[k]
 return era&&!both?[...base,life[k]]:base
}

