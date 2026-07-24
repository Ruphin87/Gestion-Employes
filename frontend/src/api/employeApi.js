import { http } from "./httpClient";

// Mappe exactement les endpoints exposés par ControllerEmploye.java :
//   GET    /api/employes            -> getAllEmployes()
//   GET    /api/employes/{id}       -> getEmployeById()
//   POST   /api/employes/create     -> addEmploye()
//   DELETE /api/employes/{id}       -> deleteEmployeById()
//   PUT    /api/employes/update/{id} -> updateEmploye()
//          (⚠ le contrôleur actuel déclare @PutMapping("/update") SANS {id} dans le
//           chemin alors que la méthode attend @PathVariable long id. Il faut corriger
//           le contrôleur en @PutMapping("/update/{id}") pour que l'appel ci-dessous
//           fonctionne réellement — voir remarque dans le message.)

export const employeApi = {
  getAll: () => http.get("/employes"),
  getById: (id) => http.get(`/employes/${id}`),
  create: (employeDto) => http.post("/employes/create", employeDto),
  update: (id, employeDto) => http.put(`/employes/update/${id}`, employeDto),
  remove: (id) => http.del(`/employes/${id}`),
};
