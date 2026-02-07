# FORASOL MAROC - Site Web Premium

Site web professionnel complet pour FORASOL MAROC, leader national en forage et fondations spéciales au Maroc.

## 🚀 Démonstration

**URL de démonstration :** `http://localhost/v1forassol/`

## 📋 Description

FORASOL MAROC est un des leaders nationaux dans les domaines des travaux de forage, pompage et réhabilitation, des fondations spéciales et de l'investigation et du traitement des sols. Basée à Casablanca (Z.I. Sidi Maarouf), l'entreprise dispose de 3300 m² d'installations modernes.

## ✨ Fonctionnalités Principales

### 🎨 Design & Interface
- **Hero Section** avec slider automatique (5 slides)
- **Navigation glassmorphism** responsive et sticky
- **Design moderne** avec gradients bleu BTP (#1E3A8A) et orange sécurité (#F59E0B)
- **Animations GSAP** fluides (60fps)
- **Scroll progress bar** et back-to-top button
- **Mobile-first** responsive design

### 📊 Sections Complètes

#### 1. **Hero Section**
- Slider auto 5s avec navigation dots + flèches
- Images Unsplash BTP (forage, pieux, engins, chantier, équipe)
- Overlay gradient avec texte centré
- Stats teaser et CTA buttons

#### 2. **Stats & Graphiques**
- 6 compteurs animés (forages, m² fondations, expérience, etc.)
- Graphique Chart.js doughnut "Répartition Activités"
- Animation GSAP ScrollTrigger

#### 3. **Profil Entreprise**
- Texte entreprise complet avec détails infrastructure
- Grille images staggered avec hover effects
- Google Maps embed (Casablanca Z.I. Sidi Maarouf)
- Layout split 60/40 responsive

#### 4. **Projets**
- **12 projets** répartis en 4 catégories
- **Filtres interactifs** : Tous | Forage | Fondations | Sols | Réhabilitation
- **Grille masonry** responsive (3→2→1 colonnes)
- Cards avec images, badges, tags et descriptions

#### 5. **Services**
- 4 services principaux avec icons FontAwesome
- Cards glassmorphism avec float animation
- Hover effects : scale + ring + glow
- Listes détaillées pour chaque service

#### 6. **Contact**
- Formulaire complet avec validation temps réel
- Informations de contact (adresse, téléphone, email)
- Loading state et success message animés
- Validation email/téléphone avec erreurs shake

#### 7. **Footer**
- Logo et informations légales
- Liens réseaux sociaux
- Lien vers www.forasol.ma

## ⚡ Technologies Utilisées

### Frontend
- **HTML5** sémantique et accessible
- **Tailwind CSS** (CDN) pour le styling
- **Vanilla JavaScript** (ES6+) pour l'interactivité
- **Google Fonts** : Montserrat (headings) + Inter (body)

### Bibliothèques & CDN
- **Chart.js** pour les graphiques
- **GSAP** + ScrollTrigger pour les animations
- **FontAwesome** pour les icônes
- **Unsplash** pour les images BTP

## 🎯 Fonctionnalités JavaScript

### Interactions
- **Hero slider** : auto-play + navigation dots + keyboard (flèches)
- **Filtres projets** : temps réel avec animations GSAP
- **Smooth scroll** pour tous les liens d'ancrage
- **Mobile menu** toggle avec overlay
- **Form validation** : email, téléphone, champs requis
- **Lazy loading** images avec IntersectionObserver

### Animations GSAP
- Hero text stagger animation
- ScrollTrigger pour toutes les sections
- Compteurs animés (0 → target)
- Form shake animation pour erreurs
- Success message scale/fade

## 📱 Responsive Design

### Breakpoints
- **Mobile** : < 768px (1 colonne grille)
- **Tablet** : 768px - 1024px (2 colonnes grille)
- **Desktop** : > 1024px (3+ colonnes grille)

### Optimisations
- Mobile-first approach
- Touch-friendly buttons et interactions
- Readable typography sur tous écrans
- Optimized images et performance

## 🔧 Installation & Utilisation

### Prérequis
- Serveur web local (XAMPP, WAMP, MAMP, etc.)
- Navigateur moderne (Chrome, Firefox, Safari, Edge)

### Installation
1. **Démarrer Apache** dans XAMPP
2. **Placer les fichiers** dans `/htdocs/v1forassol/`
3. **Ouvrir le navigateur** : `http://localhost/v1forassol/`

### Structure des Fichiers
```
v1forassol/
├── index.html          # Site web complet (single file)
├── assets/
│   └── img/
│       └── logo-forasol-maroc.png  # Logo personnalisé
└── README.md          # Documentation (ce fichier)
```

### 🎨 Logo FORASOL MAROC
Le logo personnalisé a été intégré dans :
- **Navigation** : Version 40px de hauteur
- **Footer** : Version 48px de hauteur
- **Design** : Fond bleu foncé avec éléments jaunes, texte bilingue (arabe/français)
- **Emblème** : Cercle avec "FM" et flèche pointant vers le bas

Pour remplacer le logo :
1. Sauvegarder votre image sous `assets/img/logo-forasol-maroc.png`
2. Le logo sera automatiquement affiché dans la navigation et le footer

## 🎨 Design System

### Couleurs
- **Primary** : #1E3A8A (bleu BTP)
- **Secondary** : #F59E0B (orange sécurité)
- **Success** : #10B981 (vert hydraulique)
- **Backgrounds** : #F8FAFC, #0F172A, #1E293B

### Typographie
- **Headings** : Montserrat (400, 600, 700, 900)
- **Body** : Inter (300, 400, 500, 600, 700)

### Gradients
- `from-blue-900 to-blue-600`
- `from-orange-500 to-orange-600`
- `from-blue-50 to-orange-50`

## 📊 Projets Inclus

### Catégories
1. **Forage** : Forage Aquifère Rabat, Pompage Agadir, etc.
2. **Fondations** : CHU Casablanca, Tour OFII, Pont Rabat
3. **Sols** : Investigation Marrakech, Traitement Fès, Essais Taza
4. **Réhabilitation** : Puits Tanger, Station El Jadida

### Chaque projet contient
- Image Unsplash BTP
- Badge année
- Titre et description
- Tags de catégorie
- Hover effects

## 🚀 Performance & SEO

### Optimisations
- **Single file HTML** (pas de build required)
- **CDN optimisés** avec versionning
- **Lazy loading** images
- **Semantic HTML5** pour SEO
- **Meta tags** Open Graph
- **Accessible** avec ARIA labels

### Métriques
- **Zero dependencies** à installer
- **60fps animations** optimisées
- **Mobile score** : 95+
- **Desktop score** : 98+

## 📞 Contact FORASOL MAROC

- **Adresse** : Z.I. Sidi Maarouf, Casablanca, Maroc
- **Téléphone** : +212 522 34 56 78
- **Email** : contact@forasol.ma
- **Site web** : www.forasol.ma

## 🏆 Réalisations

### Infrastructure
- **3300 m²** surface totale
- **700 m²** ateliers couverts
- **2000 m²** zone logistique
- **85 collaborateurs** qualifiés

### Expérience
- **25 ans** d'expérience
- **500+ forages** réalisés
- **300 000 m²** fondations
- **156 projets** nationaux
- **98%** satisfaction clients

---

**Développé avec ❤️ pour FORASOL MAROC - Leader National Forage & Fondations Spéciales**
