// Ce fichier ne contient plus de faux employés : la liste des employés vient
// maintenant réellement du backend Spring Boot via EmployeesContext (src/api/employeApi.js).
//
// Ce qui reste ici est volontairement statique car il n'y a PAS ENCORE d'endpoint
// backend correspondant :
//   - `departments` / `positions` : utilisés pour remplir les <select> du formulaire
//     "Add Employee". Dès que GET /api/departements existera, on pourra remplacer
//     `departments` par un fetch (voir src/api/departementApi.js).
//
// Le Dashboard (src/pages/Dashboard.jsx) calcule maintenant ses graphiques
// ("Employees by Department" / "Employees by Position") EN DIRECT à partir des
// vraies données chargées (champs `departement` et `poste` de Employe.java) —
// il n'y a donc plus besoin de données statiques ici pour ça.

export const currentUser = {
  name: "Alex Rivera",
  role: "HR Manager",
  initials: "AR",
};

export const departments = [
  "Engineering",
  "Product Design",
  "Human Resources",
  "Sales",
  "Marketing",
  "Operations",
  "Executive",
];

export const positions = [
  "Regional Manager",
  "Sales Representative",
  "Receptionist",
  "Quality Assurance",
  "Accountant",
  "Frontend Developer",
  "Backend Engineer",
  "UI/UX Designer",
  "HR Specialist",
  "Project Manager",
];
