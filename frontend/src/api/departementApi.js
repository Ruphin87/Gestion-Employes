import { http } from "./httpClient";

// ControllerDepartement.java n'expose pour l'instant QUE la création :
//   POST /api/departements/create -> addDepartement()
// Il n'y a pas encore de GET /api/departements pour lister les départements
// existants. Tant que cet endpoint n'existe pas côté backend, le formulaire
// "Add Employee" continue d'utiliser la liste statique `departments` de
// src/data/mockData.js pour le <select>.

export const departementApi = {
  create: (departementDto) => http.post("/departements/create", departementDto),
  // getAll: () => http.get("/departements"), // à activer dès que l'endpoint existera
};
