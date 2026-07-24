// Mapping EXACT avec le backend réel (confirmé par Employe.java / EmployeDTO.java) :
//
//   Employe { id, nom, prenom, email, poste, departement }
//
// Remarques importantes :
//   - `departement` est une String libre (PAS une relation vers l'entité Departement).
//     Créer un Departement via POST /api/departements/create ne le lie donc à AUCUN
//     employé pour l'instant : ce sont deux données totalement indépendantes.
//   - Il n'existe PAS de champs téléphone, adresse, statut (actif/en congé) ou date
//     d'embauche côté backend. L'UI ci-dessous ne les affiche donc plus comme des
//     données réelles ; le statut "Active" est une valeur d'affichage par défaut,
//     pas une donnée qui vient du serveur.

const AVATAR_COLORS = [
  "bg-primary",
  "bg-secondary",
  "bg-tertiary",
  "bg-primary-container",
  "bg-tertiary-container",
];

function colorForId(id) {
  const n = typeof id === "number" ? id : 0;
  return AVATAR_COLORS[n % AVATAR_COLORS.length];
}

/**
 * Employe (backend) -> objet utilisé par les composants React.
 */
export function employeFromApi(raw) {
  if (!raw) return null;
  const firstName = raw.prenom || "";
  const lastName = raw.nom || "";

  return {
    id: raw.id,
    firstName,
    lastName,
    name: `${firstName} ${lastName}`.trim() || "(Sans nom)",
    email: raw.email || "",
    position: raw.poste || "",
    department: raw.departement || "",
    // Pas de champ backend pour le statut : valeur d'affichage par défaut uniquement.
    status: "Active",
    color: colorForId(raw.id),
  };
}

export function employesFromApi(list) {
  return Array.isArray(list) ? list.map(employeFromApi) : [];
}

/**
 * Valeurs du formulaire "Add/Edit Employee" -> EmployeDTO attendu par le backend
 * (POST /api/employes/create, PUT /api/employes/update/{id}).
 */
export function employeToApiDto(form) {
  return {
    nom: form.lastName,
    prenom: form.firstName,
    email: form.email,
    poste: form.position,
    departement: form.department,
  };
}

/**
 * DepartementDTO attendu par POST /api/departements/create.
 */
export function departementToApiDto(nom) {
  return { nom };
}
