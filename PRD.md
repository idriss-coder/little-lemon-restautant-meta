
### 📄 **Product Requirements Document (PRD)**

**Projet** : Little Lemon Restaurant
**Technologies** : Next.js, Tailwind CSS, Shadcn, Libraries de validation, Architecture hexagonale, API de réservation
**Objectif** : Créer un site web responsive pour un restaurant fictif, **Little Lemon**, avec des fonctionnalités modernes et une expérience utilisateur fluide, y compris un système de login, réservation d'événements et l'intégration d'une API pour obtenir des horaires disponibles. Le projet procedes son propre design system

---

### 1. **Objectif principal du projet**

Créer un site web dynamique et fonctionnel pour un restaurant fictif nommé **Little Lemon**, avec les sections principales suivantes :

* Page d'accueil
* Menu
* À propos
* Réservation
* Contact
* Intégration d'une fonctionnalité de **connexion** et d'une **sélection d'événements** dans la page de réservation.
* **Tests des fonctionnalités** (login, réservation, page d'accueil).

---

### 2. **Exigences fonctionnelles**

#### A. **Page d'accueil (Header avec login)**

* **Navigation principale** : Barre de navigation en haut avec les éléments suivants :

  * Accueil
  * Menu
  * À propos
  * Réserver une table
  * Contact
  * **Login** (bouton redirigeant vers la page de connexion)

#### B. **Page de Login**

* **Page de connexion** avec un formulaire permettant à un utilisateur de se connecter.
* Champs de formulaire :

  * **Email** (valider le format de l'email)
  * **Mot de passe**
* Le formulaire doit être validé via une **bibliothèque de validation** (par exemple, **React Hook Form + Yup**).
* Un **système de gestion d’erreurs** doit être en place (ex. : erreur d’identifiants).

#### C. **Page Réservation (avec sélection de type d'événement)**

* **Formulaire de réservation** avec les champs suivants :

  * **Nom**
  * **Email**
  * **Numéro de téléphone**
  * **Date et heure souhaitée**
  * **Nombre de personnes**
  * **Type d’événement** : Un menu déroulant permettant de sélectionner le type d'événement (par exemple, dîner, anniversaire, réunion d'affaires, etc.).
  * **Commentaires (optionnel)**
* En fonction du type d'événement sélectionné, des **horaires disponibles doivent être proposés** via l'API fournie. (L'API génère des horaires entre 17h et 23h en fonction de la date du jour).
* **Appel API pour récupérer les horaires** :

  * Utilisation de la fonction `fetchAPI(date)` pour récupérer les horaires.
  * La date du jour est envoyée comme paramètre pour générer les horaires disponibles.
  * Les horaires seront affichés sous forme de **sélection de créneaux horaires** (par exemple, 17:00, 17:30, etc.).
  * Exemple d'implémentation dans le formulaire de réservation avec un **composant DatePicker**.

#### D. **Page Contact**

* **Carte interactive** avec **Google Maps** intégrée.
* Informations de contact :

  * Email
  * Numéro de téléphone
  * Adresse physique

---

### 3. **Exigences techniques**

#### A. **Technologies**

* **Next.js** pour la gestion des pages statiques et dynamiques.
* **Tailwind CSS** pour le style du site web, avec un design moderne et responsive.
* **Shadcn** pour des composants UI interactifs et modernes.
* **React Hook Form + Yup** pour la validation des formulaires (réservation et login).
* **API de réservation** : Utilisation de l'API `fetchAPI(date)` pour récupérer des horaires disponibles en fonction du type d'événement et de la date.
* **Architecture hexagonale** : Organiser le code en couches (Core, Adapters, Ports) pour séparer les préoccupations.

#### B. **Architecture du projet (structure des dossiers)**
Architechture exagonale

#### C. **Tests**

* **Tests unitaires** : Tous les composants, services, et appels API doivent être testés.

  * **Tests de validation** (ex. : test de la validation des formulaires de réservation et de login).
  * **Tests fonctionnels** : Assurer que les horaires sont récupérés correctement via l'API.
  * **Tests d'intégration** : Tester le flux complet de la réservation, du login, et de la page d'accueil.
  * Utiliser **Jest** et **React Testing Library** pour la gestion des tests.

---

### 4. **Critères de succès**

* **Connexion fonctionnelle** avec validation des informations d'identification.
* **Page de réservation dynamique** avec choix de l'événement et horaires disponibles générés via l'API.
* **Validation des formulaires** de réservation et de login avec gestion des erreurs.
* **Site responsive** et **accessible**.
* **Tests couvrant toutes les fonctionnalités** principales : login, réservation, page d'accueil.

---

### 5. **Livrables**

* Code source complet sur GitHub avec une gestion des branches pour chaque fonctionnalité.
* Documentation sur la façon de configurer le projet et le tester.
* Site en ligne sur Vercel ou Netlify.
* Rapport de tests et couverture des tests.

---

### 6. **Roadmap**

* **Phase 1** : Création de la structure de base (Next.js, Tailwind, Shadcn).
* **Phase 2** : Implémentation du formulaire de réservation et de la page de login.
* **Phase 3** : Intégration de l'API pour récupérer les horaires disponibles et tester la fonctionnalité.
* **Phase 4** : Création des tests pour les fonctionnalités principales.
* **Phase 5** : Finalisation et déploiement.

---

Voilà le **PRD mis à jour** avec les nouvelles fonctionnalités (login, réservation avec horaires via API, tests) pour le projet **Little Lemon Restaurant**. Cela te donnera un cadre solide pour la mise en œuvre de ton projet avec Next.js, Tailwind, et Shadcn. Si tu as besoin de plus de détails ou d'aide avec l'implémentation, je suis là pour t'aider ! 😊

