/* =========================================================================
   site.js — comportements communs (aucune dépendance)
   Menu mobile accessible · ombre d'en-tête · formulaire par email · année
   ========================================================================= */
(function () {
  'use strict';

  /* ── Menu mobile ──────────────────────────────────────────────── */
  var entete = document.querySelector('.entete');
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav');

  if (burger && nav) {
    var fermer = function () {
      nav.classList.remove('est-ouvert');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Ouvrir le menu');
    };

    burger.addEventListener('click', function () {
      var ouvert = burger.getAttribute('aria-expanded') === 'true';
      if (ouvert) {
        fermer();
      } else {
        nav.classList.add('est-ouvert');
        burger.setAttribute('aria-expanded', 'true');
        burger.setAttribute('aria-label', 'Fermer le menu');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('est-ouvert')) {
        fermer();
        burger.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('est-ouvert')) return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      fermer();
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) fermer();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) fermer();
    });
  }

  /* ── Ombre de l'en-tête au défilement ─────────────────────────── */
  if (entete) {
    var majOmbre = function () {
      entete.classList.toggle('est-collee', window.scrollY > 10);
    };
    window.addEventListener('scroll', majOmbre, { passive: true });
    majOmbre();
  }

  /* ── Page active si l'attribut n'est pas déjà posé ────────────── */
  var liens = document.querySelectorAll('.nav a');
  if (liens.length && !document.querySelector('.nav a[aria-current]')) {
    var page = window.location.pathname.split('/').pop() || 'index.html';
    Array.prototype.forEach.call(liens, function (lien) {
      var cible = (lien.getAttribute('href') || '').split('/').pop();
      if (cible && cible === page) lien.setAttribute('aria-current', 'page');
    });
  }

  /* ── Formulaire de contact : envoi par la messagerie du visiteur ─ */
  var formulaire = document.querySelector('.js-formulaire');
  if (formulaire) {
    formulaire.addEventListener('submit', function (e) {
      e.preventDefault();

      var valeur = function (nom) {
        var champ = formulaire.querySelector('[name="' + nom + '"]');
        return champ ? champ.value.trim() : '';
      };

      var destinataire = formulaire.dataset.destinataire || 'contact@easyfixit-smartphone.com';
      var sujet = (formulaire.dataset.sujet || 'Demande depuis le site') + ' — ' + (valeur('nom') || 'visiteur');
      var corps = [
        'Nom : ' + valeur('nom'),
        'Téléphone : ' + valeur('telephone'),
        'Email : ' + valeur('email'),
        'Modèle de téléphone ou projet : ' + valeur('sujet'),
        '',
        valeur('message')
      ].join('\n');

      window.location.href = 'mailto:' + destinataire
        + '?subject=' + encodeURIComponent(sujet)
        + '&body=' + encodeURIComponent(corps);
    });
  }

  /* ── Année du pied de page ────────────────────────────────────── */
  Array.prototype.forEach.call(document.querySelectorAll('[data-annee]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
