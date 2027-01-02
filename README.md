# Timeless Guadeloupe

La carte interactive des monuments de Guadeloupe, aujourd'hui et à leur époque.

En ligne : https://timeless-guadeloupe.lucassg-pro.workers.dev

## Ce qui est dans ce dépôt

- `index.html` : la page du projet (carte satellite, films, comparateur)
- `carte.html` : la carte 3D, servie à l'adresse `/carte`
- `scripts/` : les fichiers de la carte V7 modifiés, plus les nouveaux : `domaines.js`, `domaines-lieux.js` et `domaines-murat.js` (Petit-Canal vers 1845, Murat en 1839, Roussel-Trianon vers 1865), `domaines-pap.js`, `domaines-pap-murs.js`, `domaines-bt.js` et `domaines-gm.js` (Pointe-à-Pitre et Basse-Terre vers 1910, Grosse-Montagne dans les années 1950), `garnison.js` (la garnison de 1802), `foule.js` (personnages animés cuits dans Blender), `fumee.js` (fumées), `recits.js` (sources et hypothèses des films), `vie.js` (Beauport, années 1950), `zevallos.js` et `zevallos-sol.js` (Zévallos, vers 1875), `fort.js` (le fort réel et sa garnison), `hauteurs.js` (altitudes et tracé des remparts), et `commun.js` (lecteur de films et fond de carte, partagé par les deux pages)
- `medias.json` : la liste des films et des modèles 3D, avec leur empreinte
- `app.html`, `sw.js`, `manifest.webmanifest` : le prototype d'application

## Les films

Chaque lieu a un film de 33 s et trois scènes. Lien à partager ou à intégrer dans une iframe : `/?film=fort-delgres`, `/?film=zevallos`, `/?film=beauport`, `/?film=pointe-a-pitre`, `/?film=basse-terre`, `/?film=grosse-montagne`. Les lecteurs ne proposent pas de téléchargement.

Le Worker Cloudflare `timeless-guadeloupe` lit ces fichiers sur la branche `main`. Une modification est en ligne en 5 minutes environ. La branche `essai` sert aux aperçus.

## Ce qui est dans Cloudflare

Les maquettes et le code de la carte V7 (84 fichiers) sont stockés avec le Worker, les films et les nouveaux modèles dans son espace KV. Attention : envoyer un nouveau dossier sur ce Worker depuis le tableau de bord remplace tout le site.

## Fort Saint-Charles, mai 1802

- Remparts, relief et bâtiments : LiDAR HD de l'IGN et photos de Lucas Sousseing, décembre 2025
- Effectifs : Auguste Lacour, Histoire de la Guadeloupe, tome III, 1858, p. 239 et 270 à 292. 3 470 hommes et dix bâtiments pour Richepance, sortie de 400 soldats, d'une foule de recrues et de femmes le 22 mai
- Supposé : l'effectif total. La visite place environ 860 personnes. Uniformes, places de chacun, nombre de canons et de navires

## Petit-Canal, vers 1845

- Plan et histoire : fouille de l'Inrap présentée en décembre 2026, relevé REV de Lucas Sousseing
- Supposé : nombre et tenue des détenus et des gardiens, toits, cases du bourg, place des graffitis, entrée orientée au sud

## Murat, 1839

- Personnes, bâtiments, dates : Linda Boustani, Académie de Guadeloupe, 2020-2021
- Emprises et hauteurs : LiDAR HD et orthophotographie de l'IGN. Tour du moulin : relevé REV
- Supposé : place des cases, champs, chemins, toit de la sucrerie, chaudières, mécanisme du moulin à bêtes, coiffe et ailes, orientation de la tour

## Roussel-Trianon, vers 1865

- Sucrerie, moulin, écurie, maison : Linda Boustani, Académie de Guadeloupe, 2020-2021
- Emprises et hauteurs : LiDAR HD et orthophotographie de l'IGN
- Supposé : place des machines, toits, dessin de la maison, ailes au repos, champs. Petite écurie non localisée

## Beauport, années 1950

- Plan : photographies aériennes IGN 1950-1965 et carte IGN de 1955
- Travail : témoignage de Monique Ramsamy, Caribbean Boss Lady, 12 mars 2019
- Locomotive : Brookville à moteur Caterpillar conservées sur le site, voie de 1,20 m
- Supposé : hauteurs et façades des bâtiments, forme des wagons, détail des vêtements, place de chacun
- Corps : MakeHuman / MPFB (CC0). Matières, ciels et arbres : Poly Haven (CC0)

## Zévallos, vers 1875

- Maison et cheminée : relevés REV de Lucas Sousseing, textures d'origine
- Terrain, hauteur de la cheminée (21,9 m), arbres et maisons d'aujourd'hui : LiDAR HD et orthophotographie de l'IGN
- Usine de 1844 : Archives départementales de la Guadeloupe, 2022
- Chemin de fer du 1er mars 1870, bascule, demande de 60 engagés indiens : Maisons Créoles
- Vêtements et outils des engagés : arrêté du 16 novembre 1855, Revue coloniale, décembre 1856
- Supposé : halles, voies, locomotive, wagons, charrette, champs, allée de palmiers, peinture de la maison, turbans et couleurs, place de chacun

## Pointe-à-Pitre, vers 1910

- Rues et parcelles : Parcellaire Express, comparé aux photographies aériennes IGN 1950-1965. Relief : LiDAR HD
- Marché : carte postale « No 44 », oblitérée en 1906, et carte de G. de Chambertrand, non datée, communiquées par Lucas Sousseing. Toit de tôle, lanterneau, vasque à huit côtés, grands arbres, foule. L'Inventaire signale un premier toit en tuile, déjà remplacé en 1906
- Église : notice IA97100213, façade d'après la carte « Sortie de messe » (éd. Phos), hauteurs du LiDAR HD. Les cartes postales servent de référence de forme, elles ne sont pas reproduites
- Halle et fontaine de 1874, place de la Victoire, théâtre et kiosque, port : Inventaire général, notices IA97100207, 208, 204, 881 et 211
- Maison Karukéra (vue d'aujourd'hui) : Gaussian splatting de Lucas Sousseing, 357 000 points gardés sur 1,08 million, calé en position, orientation et échelle sur le LiDAR HD (écart médian des toits et des murs : environ 0,2 m). Affiché par `splat.js`. L'arrière, hors du champ du relevé, est un volume simple. Date discutée : 1927 (Département) ou 1827 (Caraib Creole News, citant la présidente du Comité du tourisme)
- Types de maisons : photographies et cartes postales des années 1900 (Wikimedia Commons, catégorie « Postcards of Pointe-à-Pitre »), Sites et Monuments (maison natale de Saint-John Perse), Patrimoine pointois (maisons en fer et brique)
- Maisons de bois : BD TOPO, champ « matériaux des murs » (178 bâtiments en bois dans le secteur), avec leur nombre d'étages
- Monuments protégés placés à leurs coordonnées : ancien hôtel de ville, maison natale de Saint-John Perse, maison Souques-Pagès, musée L'Herminier, Musarth, caserne. Ancien presbytère : parcelle AL 332, d'après la notice Mérimée PA00105882. Sa galerie est datée de 1889 (Patrimoine pointois) ou de 1940 (Mérimée) : elle n'est montrée qu'aujourd'hui
- Supposé : dessin et couleur de chaque façade, étals, marchandises, goélettes, dessin du kiosque, clocher, place de la gendarmerie et du buste de Gourbeyre, espèce des arbres du marché, bassin au sol et enfants de la fontaine, vêtements, place de chacun

## Pointe-à-Pitre, aujourd'hui

- Volumes et toits : LiDAR HD et BD TOPO de l'IGN. Écart médian des toits au relevé : 0,10 m. Sols : orthophotographie de l'IGN, redessinée au sol pour la place de la Victoire et la place du marché
- Façades : 446 façades reprojetées à partir de photographies à 360° du 4 février 2026, publiées sur Panoramax (instance IGN, producteur « gds », Licence Ouverte Etalab 2.0). Chaque prise de vue est recalée sur la ligne des toits du LiDAR. Passants et numéros de téléphone effacés
- Marché : photographies de Lucas Sousseing, 19 mars 2024 (Nikon Z6). Fontaine, tour à dôme, arbres, bornes, dalles et façades du sud de la place. Maison de bois du 46 rue Jean-Jaurès : travées reprises sur d'autres maisons de bois, le bâtiment lui-même est hors du modèle
- Abords de la maison Karukéra et square de la Banque : photo de drone du 24 février 2026 et sept prises à 360° du 24 avril 2025, par Lucas Sousseing, calées sur le LiDAR HD et sur le Gaussian splatting. Kiosque : forme d'après une carte postale de P. Candalen, postérieure à 1930. Immeuble à l'angle sud-est du marché et maisons voisines : deux photos de Lucas Sousseing
- Animation : `actuel.js` place 180 personnes et 4 voitures à Pointe-à-Pitre, et quelques visiteurs à Basse-Terre, Murat, au fort, à Beauport et à Petit-Canal. Tous sont fictifs. L'eau et les feuillages bougent. Tout s'arrête si l'appareil demande moins de mouvement
- Supposé : le dos de la fontaine et de la tour, l'ordre des bornes peintes, les étages de la boutique Dody (redessinés d'après photo), les murs des rues non photographiées (travées réelles répétées), rambarde du kiosque, lampadaires, voitures, étals. Monument aux morts simplifié. Fonction et date des bassins en losange non trouvées

## Basse-Terre, vers 1910

- Rivage : photographie aérienne IGN des années 1950. Rues et parcelles : Parcellaire Express
- Marché de 1892 et cours Nolivos : Inventaire général, notices IA97100968 et IA97100994. Maison type : IA97100939. Façades : cartes postales et photographies de la maison Chapp (Wikimedia Commons), BD TOPO pour les maisons de bois. Maisons Chapp, Coquille et Liensol à leurs coordonnées. Les cartes postales montrent un sol de terre au cours Nolivos, l'Inventaire décrit une place pavée
- Supposé : trait de côte de 1910, dimensions des pavillons, longueur de l'appontement, façades, bateaux, cathédrale simplifiée, vêtements, place de chacun

## Grosse-Montagne, années 1950

- Halles, cheminée, chemins et maisons : photographie aérienne IGN des années 1950
- Histoire : Maisons Créoles, ville du Lamentin. Aujourd'hui : BD TOPO (bâtiments en ruine) et LiDAR HD (arbres)
- Supposé : hauteurs (estimées d'après les ombres), machines, rails de la cour, locomotive, façades, vêtements, place de chacun

## Trains de la canne

- Tracés : relevés sur la carte IGN Guadeloupe 1955 (service EDUGEO) et, hors de son emprise (nord d'Anse-Bertrand, abords de Gardel), sur les photographies aériennes IGN 1950-1965
- Contrôle : 39,8 km relevés pour Beauport, contre 41 km de voies principales en octobre 1947
- Dates, longueurs, écartements : Thomas Kautzor, The Railways of Guadeloupe, International Steam, 2013 et 2014. Zévallos, 1er mars 1870 : Maisons Créoles
- Non trouvé : tracé de Zévallos, dates des lignes de Blanchet et de Gardel, étapes de construction de Beauport entre 1866 et 1928. Ces lignes sont en tirets aux époques concernées

## Fort Delgrès, mai 1802

- Relief et remparts : LiDAR HD de l'IGN. État actuel : orthophotographie de l'IGN
- Caserne, bâtiment au passage voûté, poudrière, pierres du mémorial : dimensions lues dans le LiDAR HD (surface moins terrain), comparées aux photos de Lucas Sousseing, décembre 2025
- Visage de Delgrès : hauteur (2,40 m), place et orientation (vers le sud-ouest) recalées sur 160 points du nuage LiDAR HD de l'IGN, dalle LHD_GLP_0636_1769
- Pierre, tuile et herbe : photos du fort par Lucas Sousseing
- État du fort en 1802 et sortie du 22 mai : Édouard Boulogne, Guadeloupe 2000 (lescrutateur.com, 2010)
- Gestes des canonniers : dossier du musée national de la Marine, Révolution et Empire
- Supposé : uniformes, aspect des bâtiments en 1802, prolongement de la caserne au nord-est, nombre de canons et de navires, place exacte de la poterne, activités de la cour, place de chacun

Fonds de carte © IGN. © Contributeurs OpenStreetMap.

© Lucas Sousseing · Jérôme Nadessin
