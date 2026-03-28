# KAF LOGISTICS SARL — Site Web
## Guide de déploiement LWS

---

## Structure du projet

```
kaf-logistics/
├── index.html              ← Page principale
├── css/
│   ├── variables.css       ← Variables CSS, thèmes dark/light, reset
│   ├── layout.css          ← Navbar, Hero, Slider, Ticker, Stats
│   └── sections.css        ← Services, About, Contact, Footer
├── js/
│   ├── i18n.js             ← Traductions FR / EN / AR
│   ├── main.js             ← Slider, animations, scroll, thème
│   └── contact.js          ← Formulaire AJAX
├── php/
│   └── send-mail.php       ← Envoi email côté serveur
└── images/
    ├── favicon.svg         ← Icône navigateur
    ├── slide1.jpg          ← Slide 1 : Transport routier
    ├── slide2.jpg          ← Slide 2 : Construction BTP
    ├── slide3.jpg          ← Slide 3 : Commerce
    ├── slide4.jpg          ← Slide 4 : Nettoyage
    ├── slide5.jpg          ← Slide 5 : Agriculture
    └── about.jpg           ← Photo section "À Propos"
```

---

## Images à ajouter

Placez vos photos dans images/ (format JPG, 1920x1080 recommandé) :
- slide1.jpg → Camion / transport
- slide2.jpg → Chantier construction
- slide3.jpg → Commerce / négoce
- slide4.jpg → Nettoyage / entretien
- slide5.jpg → Agriculture / élevage
- about.jpg  → Équipe ou locaux

Sans photos, le slider affiche des fonds colorés avec icônes.

---

## Configuration formulaire de contact

Dans php/send-mail.php :
  define('MAIL_TO',   'anta.karambe@gmail.com');
  define('MAIL_FROM', 'noreply@votre-domaine.td');

Fonctionne directement avec PHP Mail natif sur LWS mutualisé.

Pour PHPMailer SMTP (plus fiable) :
1. Installer PHPMailer : composer require phpmailer/phpmailer
2. Créer un mot de passe d'application Gmail (16 caractères)
3. Renseigner Username et Password dans send-mail.php

---

## Déploiement sur LWS

Via cPanel Gestionnaire de fichiers :
1. Connexion cPanel LWS
2. Ouvrir Gestionnaire de fichiers
3. Aller dans public_html/
4. Uploader TOUS les fichiers du projet
5. Vérifier que index.html est à la racine

Via FTP (FileZilla) :
  Hôte     : ftp.votre-domaine.td
  Port     : 21
  Dossier  : public_html/

---

## Fonctionnalités

✅ Multilingue : Français, Anglais, Arabe (RTL automatique)
✅ Thème Sombre / Clair (mémorisé)
✅ Slideshow hero : 5 slides auto + flèches + swipe tactile
✅ Ticker texte défilant
✅ Animations scroll (reveal progressif)
✅ Compteurs animés
✅ Formulaire AJAX avec réponse automatique à l'expéditeur
✅ Google Maps intégré
✅ 100% Responsive mobile
✅ Navigation active par section

KAF LOGISTICS SARL — N'Djaména, Tchad — 2017
