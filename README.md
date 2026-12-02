# easyfixit-smartphone.com — site unique EasyFixit & EasyWeb-Dev

Site statique prêt à déposer sur l'hébergement OVH (`/home/www`).
Il réunit les deux activités de l'entreprise (même SIREN 888 485 695) :

- `/` — page de garde : choix entre les deux activités
- `/easyfixit/` — réparation de smartphones en atelier, à Challans
- `/easyweb/` — création de sites vitrines pour TPE et indépendants
- `/mentions-legales.html` — informations légales communes

## 1. Ce qui a changé dans cette version

**Refonte complète du frontend**

- nouvelles polices : **Sora** pour les titres, **Inter** pour le texte, hébergées sur le serveur
  (aucun appel à Google Fonts, donc aucun cookie ni requête vers un tiers) ;
- nouvelle palette : encre `#0a1628`, bleu `#1747c4`, vert EasyFixit `#0e9f6e`, cyan EasyWeb `#0b87c7` ;
- un seul fichier de style (`assets/css/site.css`) et un seul script (`assets/js/site.js`) ;
- deux univers visuels cohérents : EasyFixit en clair et vert, EasyWeb-Dev en sombre et bleu ;
- mise en page mobile d'abord, navigation clavier, contrastes AA, texte redimensionnable.

**Contenus réécrits, plus courts et plus clairs**

- EasyFixit : la réparation se fait **uniquement à l'atelier** (plus de déplacement à domicile),
  le client prend contact par téléphone, email ou réseaux sociaux, le diagnostic est fait par
  téléphone ou sur place, et **le prix annoncé comprend la pièce, la main-d'œuvre et la garantie** ;
- EasyWeb-Dev : positionnement TPE et auto-entrepreneurs — **90 € la page, une seule fois**,
  **aucun abonnement, aucune maintenance imposée**, aucune prestation vendue sans demande du client ;
- la page « zone d'intervention » devient « atelier » (`/easyfixit/atelier.html`).

**SEO et indexation**

- toutes les URL déclarent **`https://www.easyfixit-smartphone.com`** (canonical, Open Graph,
  données structurées, sitemap) — c'est la propriété utilisée dans Search Console ;
- `robots.txt` corrigé : il n'interdit plus le sitemap et n'a plus de `noindex` sur les pages
  commerciales ; seule la page 404 est exclue ;
- `sitemap.xml` régénéré (19 URL, toutes indexables) ;
- `.htaccess` : redirection unique vers HTTPS + www, anciennes adresses redirigées en 301
  (`/services.html` → `/easyfixit/services.html`, `/zone.html` → `/easyfixit/atelier.html`, etc.) ;
- SIRET **888 485 695 00033** ajouté dans les mentions légales et les conditions de vente.

## 2. Structure des fichiers

```
index.html                      page de garde
mentions-legales.html           mentions légales communes (RGPD, cookies, médiation)
404.html
robots.txt  sitemap.xml  .htaccess  favicon.svg
easyfixit/
  index.html services.html fonctionnement.html
  atelier.html marques.html contact.html
  mentions-legales.html cgv.html
easyweb/
  index.html services.html tarifs.html
  processus.html portfolio.html a-propos.html contact.html
  mentions-legales.html cgv.html
assets/
  css/site.css                  feuille de style unique
  js/site.js                    menu mobile, formulaire mailto, année
  fonts/                        Sora + Inter (woff2, latin et latin-ext)
  img/                          logo et aperçus des deux sites
```

## 3. Mise en ligne sur OVH (FileZilla)

1. Dans FileZilla : hôte `ftp.cluster121.hosting.ovh.net`, utilisateur `easyfie`, port **22**
   (SFTP), mot de passe OVH.
2. **Sauvegarder l'existant** : télécharger tout le contenu de `/home/www` sur l'ordinateur
   avant de le remplacer.
3. Se placer dans `/home/www`, puis envoyer le contenu de ce dossier (et non le dossier
   lui-même) : `index.html`, les dossiers `easyfixit/`, `easyweb/`, `assets/`, ainsi que
   `robots.txt`, `sitemap.xml`, `.htaccess`, `404.html`, `mentions-legales.html`, `favicon.svg`.
4. Écraser les fichiers existants. Supprimer les anciens dossiers devenus inutiles
   (`css/`, `js/` à la racine s'ils existent encore) et l'ancien `zone.html`.
5. Vérifier que le fichier `.htaccess` a bien été transféré (fichiers cachés : activer
   « Serveur → Forcer l'affichage des fichiers cachés » dans FileZilla).

## 4. Après la mise en ligne

- Activer / vérifier le certificat SSL dans le Manager OVH (onglet Multisite), puis contrôler que
  `https://www.easyfixit-smartphone.com` répond correctement.
- Dans Search Console (propriété `https://www.easyfixit-smartphone.com/`) :
  1. envoyer le sitemap `sitemap.xml` ;
  2. « Inspection de l'URL » sur les pages Services, Atelier, Marques, Contact, puis
     « Demander une indexation » pour chacune ;
  3. vérifier que la balise `noindex` a disparu (« Exclusion par la balise noindex » ne doit
     plus apparaître).
- Vérifier les redirections : `https://easyfixit-smartphone.com/services.html` doit mener à
  `https://www.easyfixit-smartphone.com/easyfixit/services.html`.

## 5. Ce qui reste à compléter (informations non fournies)

Ces points ne peuvent pas être inventés ; ils sont à confirmer ou à compléter :

1. **Médiateur de la consommation** — les mentions légales et les conditions de vente indiquent
   qu'un médiateur est compétent et que ses coordonnées figurent sur les devis et factures.
   Dès que l'adhésion est confirmée (Société de la Médiation Professionnelle ou autre), ajouter
   sa dénomination, son adresse et son site dans les trois pages concernées.
2. **Assurance responsabilité civile professionnelle** — une clause générique est présente
   (« références communiquées sur simple demande »). Ajouter le nom de l'assureur et le numéro
   de police si vous souhaitez les afficher.
3. **Prix EasyFixit** — les pages indiquent « prix annoncé avant l'intervention » et « sur devis »
   par modèle. Si vous voulez afficher des fourchettes de prix publiques, elles peuvent être
   ajoutées sur `easyfixit/services.html` (une table existe déjà pour cela).
4. **Anciens PDF** — les documents `easyfixit/docs/*.pdf` (CGV, confidentialité, mentions,
   transparence) n'ont pas été repris : ils contenaient les anciennes conditions (déplacement à
   domicile, ancien domaine, médiation FEVAD). Ils restent disponibles dans l'ancienne archive
   si vous voulez les remplacer par des versions à jour.
5. **easyweb-dev.com** — si ce domaine existe et doit pointer vers ce site, décommenter le bloc
   correspondant dans `.htaccess`.

## 6. Modifier le site plus tard

Les pages sont des fichiers HTML simples : un texte se modifie directement dans le fichier, sans
logiciel particulier. Les styles communs sont dans `assets/css/site.css`.
