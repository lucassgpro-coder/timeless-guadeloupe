# Timeless Guadeloupe

La carte interactive des monuments de Guadeloupe, aujourd'hui et à leur époque.

En ligne : https://timeless-guadeloupe.lucassg-pro.workers.dev

## Ce qui est dans ce dépôt

- `index.html` : la page du projet (carte satellite, films de Beauport, comparateur)
- `carte.html` : la carte 3D, servie à l'adresse `/carte`
- `scripts/` : les fichiers de la carte V7 modifiés pour Beauport, et `vie.js`, la scène des années 1950
- `medias.json` : la liste des films et du modèle 3D, avec leur empreinte
- `app.html`, `sw.js`, `manifest.webmanifest` : le prototype d'application

Le Worker Cloudflare `timeless-guadeloupe` lit ces fichiers sur la branche `main`. Une modification est en ligne en 5 minutes environ. La branche `essai` sert aux aperçus.

Attention : envoyer un nouveau dossier sur ce Worker depuis le tableau de bord remplace tout le site.

## Beauport, années 1950

- Plan : photographies aériennes IGN 1950-1965 et carte IGN de 1955
- Travail : témoignage de Monique Ramsamy, Caribbean Boss Lady, 12 mars 2019
- Locomotive : Brookville à moteur Caterpillar conservées sur le site, voie de 1,20 m
- Supposé : hauteurs et façades des bâtiments, forme des wagons, vêtements, place de chacun
- Corps : MakeHuman / MPFB (CC0). Matières, ciels et arbres : Poly Haven (CC0)

Fonds de carte © IGN. © Contributeurs OpenStreetMap.

© Lucas Sousseing · Jérôme Nadessin
