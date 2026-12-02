# EasyFixit & EasyWeb-Dev — site vitrine

Site vitrine fusionné des deux activités de la même entreprise (Damien Coulibaly, Challans) :

- **EasyFixit** — réparation de smartphones en atelier, à Challans (85).
- **EasyWeb-Dev** — création de sites vitrines pour TPE, autoentrepreneurs et artisans.

En ligne : https://www.easyfixit-smartphone.com

## Structure du site

```
index.html                     page de garde (choix de l'activité)
mentions-legales.html          mentions légales communes aux deux activités
404.html
robots.txt
sitemap.xml
.htaccess                      HTTPS + www, redirections 301, en-têtes de sécurité
assets/css/site.css            feuille de style unique
easyfixit/                     index, services, fonctionnement, atelier, marques, contact, mentions, cgv
easyweb/                       index, services, tarifs, processus, portfolio, a-propos, contact, mentions, cgv
```

## Technique

- HTML et CSS statiques, aucun framework, aucun CMS, aucune dépendance JavaScript externe.
- Polices **Sora** (titres) et **Inter** (texte) auto-hébergées : aucune requête vers Google Fonts.
- Aucun cookie de mesure d'audience ni de publicité.
- Mise en page mobile first, navigation clavier, contrastes conformes.
- Domaine canonique uniforme : `https://www.easyfixit-smartphone.com` (avec www, en HTTPS).
- Anciennes adresses EasyFixit conservées par redirections 301 (`zone.html` → `atelier.html`).

## Mise en ligne (OVH)

1. Sauvegarder le dossier `/home/www` actuel.
2. Envoyer le contenu de l'archive de livraison à la racine de `/home/www` (le fichier `.htaccess` inclus, en mode visible dans FileZilla).
3. Vérifier dans le Manager OVH que le certificat SSL couvre `easyfixit-smartphone.com` et `www.easyfixit-smartphone.com`.
4. Dans Search Console, renvoyer `sitemap.xml` puis demander l'indexation des pages Services, Atelier, Marques et Contact.

## Contenu juridique

Entrepreneur individuel — SIREN 888 485 695, SIRET 888 485 695 00033, TVA non applicable (art. 293 B du CGI).
Médiateur de la consommation désigné : Société de la Médiation Professionnelle (SMP), Alteritae, 5 rue Salvaing, 12000 Rodez — saisine@mediateur-consommation-smp.fr — https://www.mediateur-consommation-smp.fr

Pages juridiques en `noindex` volontaire, accessibles depuis le pied de page.
