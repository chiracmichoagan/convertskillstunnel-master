# CONVERTSKILLS - Tunnel de Vente High-Ticket

## 📋 Vue d'ensemble

CONVERTSKILLS est un tunnel de vente complet conçu pour proposer des audits stratégiques LinkedIn → Email → Conversion aux responsables marketing de PME tech/services en Europe francophone.

## 🎯 Public cible

- **Profil** : Responsable marketing salariée en PME tech/services
- **Âge** : 32-40 ans
- **Secteur** : SaaS B2B ou société de conseil
- **Problématique** :
  - Taux de conversion faible (2-5%)
  - Audience LinkedIn établie (~20 000 abonnés)
  - Leads froids sans nurturing structuré
  - Pas d'automatisation multi-canaux
  - ROI marketing insuffisant

## 🏗️ Structure du tunnel

### Pages principales

1. **index.html** - Page de capture (Landing Page)
   - Proposition de valeur claire
   - Mise en avant du problème
   - Formulaire de capture (prénom, email, société, poste)
   - Sections : Problème, Solution, Méthodologie, Expertise, FAQ

2. **qualification.html** - Formulaire de qualification
   - Questions sur le secteur d'activité
   - Maturité digitale
   - Challenge principal
   - Taille de l'audience LinkedIn
   - Outils utilisés
   - Attentes spécifiques

3. **calendrier.html** - Page de réservation
   - Intégration calendrier (Calendly/TidyCal/Cal.com)
   - Récapitulatif de l'audit
   - Ce qui sera couvert pendant l'audit
   - Barre de progression

4. **confirmation.html** - Page de remerciement
   - Confirmation de la réservation
   - Instructions de préparation
   - Mini-diagnostic bonus
   - Informations sur les rappels email

### Séquence d'emails

Dans le dossier `emails/` :

1. **email-1-rappel-j-3.html** - Email J-3
   - Guide des 3 fuites courantes dans un tunnel
   - Mini-exercice préparatoire
   - Rappel des détails de l'audit

2. **email-2-rappel-j-1.html** - Email J-1
   - Rappel du rendez-vous
   - Checklist de préparation
   - Ce qui sera abordé

3. **email-3-rappel-jour-j.html** - Email le jour J
   - Dernier rappel 2h avant
   - Lien de visioconférence
   - Points clés à avoir sous la main

## 🎨 Design et Couleurs

### Palette de couleurs

```css
--color-primary: #FF6B35        /* Orange principal */
--color-secondary: #6B4423      /* Marron */
--color-accent: #FFE5D9         /* Orange très clair */
--color-success: #2D6A4F        /* Vert */
```

### Typographie

- **Titres** : Poppins (700-800)
- **Corps** : Inter (400-600)
- Google Fonts importées dans chaque page

### Méthodologie CSS

- **BEM** (Block Element Modifier) pour la structure
- **Mobile-first** responsive design
- Variables CSS pour cohérence
- Animations fluides et subtiles

## 📁 Structure des fichiers

```
TunnelHighTicket/
│
├── index.html              # Landing page
├── qualification.html      # Page de qualification
├── calendrier.html         # Page de réservation
├── confirmation.html       # Page de confirmation
├── CLAUDE.md              # Instructions du projet
├── README.md              # Ce fichier
│
├── styles/
│   └── main.css           # CSS principal avec BEM
│
├── scripts/
│   └── main.js            # JavaScript (validation, navigation)
│
└── emails/
    ├── email-1-rappel-j-3.html
    ├── email-2-rappel-j-1.html
    └── email-3-rappel-jour-j.html
```

## 🚀 Installation et utilisation

### Prérequis

- Navigateur web moderne
- Serveur web (optionnel pour développement local)
- Outil de calendrier en ligne (Calendly, TidyCal, Cal.com)

### Déploiement

1. **Hébergement statique** :
   - Netlify, Vercel, ou GitHub Pages
   - Uploadez simplement tous les fichiers
   - Configurez le nom de domaine

2. **Configuration du calendrier** :
   - Créez un compte Calendly/TidyCal
   - Copiez le code d'intégration
   - Collez-le dans `calendrier.html` à la place du placeholder

3. **Configuration des emails** :
   - Utilisez un outil d'email marketing (Mailchimp, Sendinblue, etc.)
   - Créez une séquence automatisée
   - Importez les templates HTML des emails
   - Remplacez les variables `{{prenom}}`, `{{date_audit}}`, etc.

### Personnalisation

#### Modifier les couleurs

Dans `styles/main.css`, ligne ~10-20, modifiez les variables CSS :

```css
:root {
  --color-primary: #FF6B35;      /* Votre couleur principale */
  --color-secondary: #6B4423;    /* Votre couleur secondaire */
  /* etc. */
}
```

#### Modifier les textes

Chaque page HTML contient des textes éditables directement. Recherchez et remplacez :
- `CONVERTSKILLS` par votre nom de marque
- Les descriptions de problèmes/solutions
- Les informations de contact

#### Modifier les formulaires

Les formulaires utilisent des `data-validation` pour la validation côté client.
Modifiez les champs dans les fichiers HTML selon vos besoins.

## 🔧 Intégrations recommandées

### Calendrier

- **Calendly** (recommandé) : Simple, fiable, webhooks disponibles
- **TidyCal** : Alternative moins chère, one-time payment
- **Cal.com** : Open-source, auto-hébergeable

### Email Marketing

- **Mailchimp** : Interface simple, gratuit jusqu'à 500 contacts
- **Sendinblue** : Bon rapport qualité/prix
- **ConvertKit** : Orienté créateurs de contenu

### Analytics

- **Google Analytics 4** : Suivi complet du tunnel
- **Plausible** : Alternative privacy-first
- **Hotjar** : Heatmaps et enregistrements de session

### CRM

- **HubSpot** : CRM gratuit, intégration facile
- **Pipedrive** : Simple et efficace pour PME
- **Notion** : Solution DIY économique

## 📊 Tracking et optimisation

### Événements à tracker

1. **Page de capture** :
   - Page vue
   - Début de remplissage du formulaire
   - Soumission du formulaire
   - Taux de conversion

2. **Page de qualification** :
   - Page vue
   - Progression dans le formulaire
   - Soumission

3. **Page de calendrier** :
   - Page vue
   - Interaction avec le calendrier
   - Réservation confirmée

4. **Page de confirmation** :
   - Page vue
   - Soumission du mini-diagnostic

### KPIs à suivre

- **Taux de conversion landing → qualification** : Cible > 40%
- **Taux de conversion qualification → réservation** : Cible > 60%
- **Taux de réservation → audit réalisé** : Cible > 70%
- **Taux de no-show** : À minimiser < 20%

## 🎯 Optimisations futures

### Court terme

- [ ] A/B testing du headline
- [ ] Optimisation mobile des formulaires
- [ ] Ajout de preuves sociales (avec permission)
- [ ] Vidéo de présentation sur landing page

### Moyen terme

- [ ] Chatbot de qualification
- [ ] Quiz interactif pour engagement
- [ ] Témoignages vidéo clients
- [ ] Calculateur de ROI personnalisé

### Long terme

- [ ] Webinaire automatisé pré-audit
- [ ] Plateforme de réservation custom
- [ ] Dashboard client personnalisé
- [ ] Programme de parrainage

## 🔐 Conformité RGPD

### Points importants

1. **Consentement** : Checkbox explicite pour acceptation des conditions
2. **Politique de confidentialité** : À créer et lier
3. **Droit d'accès** : Prévoir un système de gestion des données
4. **Droit à l'oubli** : Processus de suppression des données
5. **Sécurité** : HTTPS obligatoire, données chiffrées

### Pages légales à créer

- Mentions légales
- Politique de confidentialité
- CGV (si vente de services)
- Gestion des cookies

## 📞 Support et questions

Pour toute question sur l'utilisation de ce tunnel :

- **Email** : contact@convertskills.com
- **Documentation** : Ce README + commentaires dans le code
- **Customization** : Modifier directement les fichiers HTML/CSS/JS

## 📝 Licence

© 2026 CONVERTSKILLS. Tous droits réservés.

Ce tunnel est fourni tel quel pour usage par CONVERTSKILLS.
Toute modification ou redistribution nécessite une autorisation.

---

**Version** : 1.0.0
**Dernière mise à jour** : Janvier 2026
**Auteur** : Claude Sonnet 4.5 pour CONVERTSKILLS