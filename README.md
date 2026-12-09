# 🌱 FloraDesk — Gestion de Pépinière & Météo Agricole

FloraDesk est une application web **Front-End** en **JavaScript Vanilla** qui permet à une responsable de pépinière de gérer son inventaire de plantes et de consulter la météo de sa pépinière en temps réel, depuis un mobile comme depuis un ordinateur.

Projet réalisé dans le cadre du **brief de soutenance croisée N°1 — YouCode 2026/2027** (travail individuel du 30/11/2026 au 04/12/2026).

🔗 **Application en ligne :** [https://floradesk-plum.vercel.app](https://floradesk-plum.vercel.app)
📦 **Dépôt GitHub :** [github.com/rostomilyass/FloraDesk](https://github.com/rostomilyass/FloraDesk)

---

## 📖 Contexte

La pépinière FloraDesk, spécialisée dans les plantes ornementales, aromatiques et fruitières, suivait ses stocks sur papier : erreurs de comptage, ruptures imprévues et difficulté à adapter l'arrosage au climat local. Cette application digitalise la gestion quotidienne de l'inventaire et affiche les conditions météo de la ferme avec un conseil d'entretien.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs)
- Nombre total de **références** (espèces en stock)
- **Quantité totale** d'unités en stock
- **Valeur financière totale** de l'inventaire (en DH)
- Section **Stock critique** listant les plantes dont la quantité est **≤ 5**
- Aperçu de la météo de la ville de la pépinière

### 🌦️ Météo de la pépinière
- Choix ou saisie d'une ville (ex. Safi, Agadir, Rabat, Casablanca, Marrakech…)
- Géocodage de la ville puis météo actuelle via **Open-Meteo** (sans clé API)
- Affichage de la **température**, du **vent** (km/h) et des **précipitations** (mm)
- **Conseil d'entretien** adapté (ex. risque de pluie : réduire l'arrosage, forte chaleur : surveiller l'hydratation)
- Gestion des états : **loader** pendant la requête, **message d'erreur clair** en cas d'échec réseau ou de ville introuvable (`try / catch`)

### 🪴 Inventaire des plantes (CRUD complet)
- Chargement initial des plantes depuis un fichier local **`plants.json`** (`fetch` + `async / await`)
- **Grille responsive de cartes**, mise à jour sans rechargement de page
- **Ajout** via un formulaire accessible et validé
- **Modification** : le formulaire est pré-rempli, son titre passe à « Modifier la plante » et un bouton **« + Ajouter »** permet de revenir au mode ajout
- **Suppression** avec confirmation préalable
- Badge visuel **« Stock critique »** dès que la quantité est ≤ 5
- Sauvegarde des modifications dans le **`localStorage`**

### 🔍 Recherche, filtre et tri
- Recherche dynamique par **nom commun ou scientifique**
- Filtre par **catégorie** (Plante d'intérieur, Aromatique, Arbre fruitier, Succulente, Plante ornementale)
- Tri par **nom** (A-Z / Z-A), **prix** (croissant / décroissant) et **quantité** (croissante / décroissante)
- **Empty state** adapté quand l'inventaire est vide ou qu'aucun résultat ne correspond
- Compteur de résultats annoncé aux lecteurs d'écran (`aria-live`)

### ✅ Validation par Regex
Validation en temps réel et à la soumission, avec message d'erreur sous le champ concerné :

| Champ | Règle |
|---|---|
| Nom | Obligatoire, au moins 2 lettres |
| Quantité | Entier positif ou nul |
| Prix unitaire | Nombre strictement supérieur à 0 |
| URL de l'image | Optionnelle, `http` ou `https` valide |
| Catégorie / Exposition | Valeur de la liste |

### ♿ Accessibilité & responsive
- Balises sémantiques HTML5 (`header`, `nav`, `main`, `section`, `aside`)
- `<label>` associés (`for` / `id`), `aria-describedby`, `aria-invalid`, `aria-live`, `aria-label`
- Navigation clavier fluide (`Tab`) et focus visibles
- Mise en page adaptée **mobile (375px)**, **tablette (768px)** et **desktop (1440px)** avec Flexbox et CSS Grid
- Menu latéral rétractable sur mobile

---

## 🛠️ Technologies utilisées

| Domaine | Outils |
|---|---|
| Structure | HTML5 sémantique |
| Style | **Tailwind CSS v4** (via CDN) + thème personnalisé (couleurs, polices) |
| Logique | **JavaScript Vanilla (ES6+)**, modules ES (`import` / `export`) |
| Données | `plants.json` + `localStorage` |
| API | [Open-Meteo Forecast](https://open-meteo.com/en/docs) et [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) |
| Polices | Fraunces (titres), Instrument Sans (texte) |
| Versioning | Git / GitHub, commits conventionnels |
| Gestion de projet | Tableau Kanban (Jira) |
| Déploiement | Vercel |

Aucun framework JavaScript n'est utilisé.

---

## 🗂️ Structure du projet

```
FloraDesk/
├── index.html            # Tableau de bord (KPIs, stock critique, météo)
├── plantes.html          # Inventaire : liste, filtres, formulaire CRUD
├── meteo.html            # Widget météo par ville
├── plants.json           # Données initiales des plantes
├── assets/
│   ├── images/           # Logo et images
│   └── js/
│       ├── main.js       # Point d'entrée (imports et exécution)
│       ├── api.js        # Appels Open-Meteo (géocodage + météo)
│       ├── dashboard.js  # Calcul des KPIs et stock critique
│       ├── plants.js     # Ajout, modification, suppression
│       ├── filters.js    # Recherche, filtre par catégorie et tri
│       ├── render.js     # Rendu des cartes dans le DOM
│       └── validation.js # Validation des champs par Regex
└── README.md
```

Le code sépare les **données**, les **appels API** et le **rendu DOM**, avec des fonctions courtes et nommées clairement.

---

## 📋 User stories couvertes

| ID | Besoin |
|---|---|
| US-01 | Interface claire, responsive et accessible (mobile et PC) |
| US-02 | Voir les plantes du JSON et en ajouter via un formulaire validé en temps réel |
| US-03 | Modifier une plante existante (quantité, prix, catégorie) |
| US-04 | Supprimer une plante avec confirmation préalable |
| US-05 | Tableau de bord récapitulatif et badges « Stock critique » |
| US-06 | Choisir ou saisir la ville pour consulter la météo en temps réel |
| US-07 | Rechercher, filtrer par catégorie et trier par nom, prix ou stock |
| US-08 | Messages clairs si la liste est vide ou si l'API météo échoue |

---

## 🔄 Workflow Git

- Commits **conventionnels** : `feat:`, `fix:`, `style:`, `refactor:`, `docs:`
- Suivi de l'avancement des user stories sur un tableau **Kanban Jira**
- Historique réparti sur les 5 jours du projet

---

## 👤 Auteur

**Ilyass** — Projet réalisé à **YouCode** (Safi), promotion 2026/2027.

---

## 📄 Licence

Projet pédagogique réalisé dans le cadre de la formation YouCode.
