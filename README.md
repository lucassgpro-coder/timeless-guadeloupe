# Timeless Guadeloupe

Site vitrine et prototype d'application (PWA) pour la conservation du patrimoine guadeloupéen.

- `index.html` : site vitrine
- `app.html` : prototype d'application (carte IGN, porte du temps, mini-jeux, scans 3D)
- `sw.js`, `manifest.webmanifest` : installation sur téléphone

En ligne : https://timeless-guadeloupe.lucassg-pro.workers.dev

Le Worker Cloudflare `timeless-guadeloupe` lit les fichiers de la branche `main` : une modification ici est en ligne en quelques minutes. Les photos (`img/`) et icônes (`icons/`) sont conservées dans Cloudflare KV ; un fichier du même nom ajouté dans ce dépôt les remplace.

Fond de carte : © IGN – Géoplateforme.

© Lucas Sousseing · Jérôme Nadessin
