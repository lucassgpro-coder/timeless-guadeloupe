# Timeless Guadeloupe

Le site du projet, construit autour de la carte interactive 3D des monuments de Guadeloupe, aujourd'hui et à leur époque.

En ligne : https://timeless-guadeloupe.lucassg-pro.workers.dev

## Ce qui est dans ce dépôt

- `index.html` : la page du projet (carte d'ouverture, comparateur d'époques)
- `carte.html` : l'entrée de la carte 3D, servie à l'adresse `/carte`
- `app.html`, `sw.js`, `manifest.webmanifest` : le prototype d'application

Le Worker Cloudflare `timeless-guadeloupe` lit ces fichiers sur la branche `main`. Une modification ici est en ligne en 5 minutes environ.

## Ce qui est dans Cloudflare

Les maquettes, les images et le code de la carte V7 (84 fichiers, 148 Mo) sont stockés avec le Worker. Attention : envoyer un nouveau dossier sur ce Worker depuis le tableau de bord Cloudflare remplace tout le site, page comprise.

## Adresses utiles

- `/#petit-canal/passe` : le comparateur, ouvert sur un lieu
- `/carte#petit-canal/passe/3d` : la visite 3D
- Lieux : `petit-canal`, `zevallos`, `murat`, `beauport`, `trianon`, `fort-delgres`

Relief © IGN. © Contributeurs OpenStreetMap.

© Lucas Sousseing · Jérôme Nadessin
