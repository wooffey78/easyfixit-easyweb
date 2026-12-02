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

## 3. Mise en ligne sur OVH (automatique, recommandée)

Le dépôt contient un envoi automatique (`.github/workflows/deploy-ovh.yml`) : à chaque
modification poussée sur `main`, ou en cliquant sur **Run workflow** dans l'onglet **Actions**,
les fichiers du dépôt partent directement dans `/home/www`.

À configurer une seule fois : **Settings → Secrets and variables → Actions**, puis

- onglet *Secrets*, bouton *New repository secret* :
  - `FTP_SERVER` = `ftp.cluster121.hosting.ovh.net`
  - `FTP_USERNAME` = `easyfie`
  - `FTP_PASSWORD` = le mot de passe FTP OVH
- onglet *Variables* (facultatif) : `FTP_DIR` si le site n'est pas dans `/home/www`.

L'envoi utilise le FTP (port 21) : l'automatisation ne passe pas par le SFTP (port 22).
Il **n'efface rien** sur le serveur : les fichiers présents en ligne et absents du dépôt
(statistiques, `.well-known`, sauvegardes) sont conservés, seuls les fichiers du dépôt
remplacent les anciens. Le journal détaillé de chaque envoi est visible dans l'onglet *Actions*.

## 3 bis. Mise en ligne manuelle (FileZilla)

1. Dans FileZilla : hôte `ftp.cluster121.hosting.ovh.net`, utilisateur `easyfie`, port **22**
   (SFTP) ou 21 (FTP), mot de passe OVH.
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

1. **Médiateur de la consommation** — renseigné : Société de la Médiation Professionnelle (SMP),
   Alteritae, 5 rue Salvaing, 12000 Rodez, `saisine@mediateur-consommation-smp.fr`,
   <https://www.mediateur-consommation-smp.fr>, saisine sous deux mois après réclamation écrite.
   À vérifier de votre côté : que l'adhésion à la SMP est en cours de validité, la mention
   n'étant légitime que si la convention est signée.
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
