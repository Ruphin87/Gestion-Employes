# PeoplePulse HRM — Frontend React connecté au backend Spring Boot

Application front-end React reproduisant les 5 écrans conçus dans Google Stitch
(**Login**, **Dashboard**, **Employee Directory**, **Employee Profile**,
**Add New Employee**) pour « PeoplePulse HRM », **connectée à un vrai backend
Spring Boot** (`ControllerEmploye` / `ControllerDepartement`).

## ✅ Champs calés sur ton vrai backend

D'après `Employe.java` / `EmployeDTO.java`, un employé n'a que ces champs :
```
{ id, nom, prenom, email, poste, departement }
```
Le frontend a été ajusté en conséquence : **plus de téléphone, adresse, date
d'embauche ou statut réel** dans les formulaires/fiches (ces champs
n'existent pas côté backend). Le badge "Active" affiché est une valeur de
présentation par défaut, pas une donnée réelle.

Le Dashboard calcule maintenant ses graphiques ("Employees by Department",
"Employees by Position") **en direct** à partir des vraies données chargées
(`departement` et `poste`), plus de valeurs statiques.

## Endpoints appelés

| Action                | Endpoint                                               |
|------------------------|---------------------------------------------------------|
| Liste des employés     | `GET /api/employes`                                     |
| Détail d'un employé    | `GET /api/employes/{id}`                                 |
| Créer un employé       | `POST /api/employes/create`                              |
| Modifier un employé    | `PUT /api/employes/update/{id}` *(⚠️ voir ci-dessous)*   |
| Supprimer un employé   | `DELETE /api/employes/{id}`                              |
| Créer un département   | `POST /api/departements/create`                          |

Sans backend lancé, l'app **ne plante pas** : elle affiche un message d'erreur
clair avec un bouton "Réessayer".

## ⚠️ 2 corrections à faire côté backend

**1. Route PUT incomplète** — `ControllerEmploye.java` :
```java
@PutMapping("/update")   // ← manque {id}
public ResponseEntity<Employe> updateEmploye(@PathVariable long id, @RequestBody EmployeDTO dto) {
```
à corriger en :
```java
@PutMapping("/update/{id}")
```
Le frontend appelle déjà `PUT /api/employes/update/{id}` en anticipant cette
correction (la fonctionnalité "Edit Profile" n'est pas encore branchée côté
UI de toute façon).

**2. `config.java` ne fait rien** — la méthode `corsConfigurer()` n'est pas
annotée `@Bean`, donc Spring ne l'utilise jamais. Ça fonctionne quand même
actuellement grâce à `@CrossOrigin` sur les deux contrôleurs. Mais si tu
ajoutes `@Bean` un jour, pense à changer `allowedOrigins("http://localhost:3000")`
en `"http://localhost:5173"` (port par défaut de Vite), sinon ça cassera le
CORS silencieusement. Le plus simple : supprime `config.java`, il est
redondant avec `@CrossOrigin`.

## Configuration de l'URL du backend

Voir `.env` :
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## Installation

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Structure du projet

```
src/
  api/
    httpClient.js       fetch() générique + gestion d'erreurs (ApiError)
    employeApi.js        appels vers /api/employes/*
    departementApi.js    appels vers /api/departements/*
  adapters/
    employeAdapter.js    mapping EXACT Employe (nom/prenom/poste/departement) <-> UI
  components/            Sidebar, TopNav, Footer, AppLayout, Avatar, Icon
  context/
    EmployeesContext.jsx état des employés (fetch au montage, CRUD via l'API,
                           loading/error exposés aux pages)
  data/
    mockData.js           UNIQUEMENT ce qui n'a pas encore d'endpoint backend
                           (départements/postes pour les <select> du formulaire)
  pages/
    Login.jsx
    Dashboard.jsx         stats + graphiques calculés en direct depuis les vraies données
    Employees.jsx         recherche + pagination côté client, delete via API
    EmployeeProfile.jsx   lookup local + fallback GET /api/employes/{id}
    AddEmployee.jsx       POST /api/employes/create, gestion des erreurs API
  App.jsx                 Routes (react-router-dom)
```

## Testé avec un faux serveur reproduisant exactement ton schéma

J'ai vérifié (recherche, ajout, suppression, affichage profil) contre un
serveur mock renvoyant exactement `{ id, nom, prenom, email, poste, departement }`
— tout le CRUD fonctionne correctement avec ces noms de champs.

## Ce qui n'est PAS encore branché sur le backend

- **Départements** : pas de `GET /api/departements`, donc la liste déroulante
  du formulaire "Add Employee" reste statique (`src/data/mockData.js`). Note
  aussi que `Employe.departement` est une simple `String`, pas une relation
  vers l'entité `Departement` — créer un département ne le lie à aucun employé
  pour l'instant.
- **Modifier un profil** ("Edit Profile") : le bouton existe mais n'ouvre pas
  encore de formulaire d'édition (Create/Read/Delete sont branchés, pas
  Update, en attendant la correction du `@PutMapping`).
- **Statut réel** (actif/en congé), téléphone, adresse, date d'embauche :
  aucun de ces champs n'existe dans `Employe.java` pour l'instant. Si tu veux
  les gérer, il faut d'abord les ajouter à l'entité/DTO côté backend.
