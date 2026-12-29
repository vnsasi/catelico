# Catelico

Site du cabinet Catelico (catelico.com) et portfolio de son fondateur, François Nsasi.

Sites statiques en HTML, CSS et JavaScript, sans framework ni étape de compilation, pour rester rapides. Charte indigo reprise de Mabonza (bleu #1000EB vers indigo #040057, police Public Sans).

| Dossier | Contenu | Projet Netlify |
| --- | --- | --- |
| `site/` | Site du cabinet : services, méthode, fondateur, demande de devis (Netlify Forms) | catelico.com |
| `portfolio/` | Portfolio bilingue FR/EN de François Nsasi | francois.catelico.com |

## Déploiement sur Netlify

Pour chaque projet Netlify : *Project configuration* > *Build & deploy* > *Link repository* vers `vnsasi/catelico`, branche `main`, puis :

- **Base directory** : `site` (ou `portfolio`)
- **Build command** : vide
- **Publish directory** : `site` (ou `portfolio`), ou vide : le `netlify.toml` du dossier s'en charge.

Formulaire de devis : dans le projet du site, activer *Forms* > *Enable form detection*, puis ajouter une notification e-mail vers contact@catelico.com.

## Modifier le contenu

- Textes : directement dans `index.html` de chaque dossier.
- Portfolio : le français est dans le HTML, l'anglais dans les attributs `data-en`.
- Photo du fondateur : `site/assets/francois.*` et `portfolio/assets/photo.*`.
