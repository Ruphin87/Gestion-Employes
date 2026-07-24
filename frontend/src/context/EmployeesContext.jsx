import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { employeApi } from "../api/employeApi";
import { ApiError } from "../api/httpClient";
import { employeFromApi, employesFromApi, employeToApiDto } from "../adapters/employeAdapter";

const EmployeesContext = createContext(null);

export function EmployeesProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeApi.getAll();
      setEmployees(employesFromApi(data));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Erreur inconnue lors du chargement des employés.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const addEmployee = useCallback(async (form) => {
    const dto = employeToApiDto(form);
    const created = await employeApi.create(dto); // laisse l'erreur remonter à l'appelant (formulaire)
    const employee = employeFromApi(created);
    setEmployees((prev) => [employee, ...prev]);
    return employee;
  }, []);

  const removeEmployee = useCallback(async (id) => {
    await employeApi.remove(id);
    setEmployees((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const updateEmployee = useCallback(async (id, form) => {
    const dto = employeToApiDto(form);
    const updated = await employeApi.update(id, dto);
    const employee = employeFromApi(updated);
    setEmployees((prev) => prev.map((e) => (e.id === id ? employee : e)));
    return employee;
  }, []);

  // Pour l'instant recherche dans la liste déjà chargée en mémoire ; si l'employé
  // n'y est pas encore (ex: arrivée directe sur /employees/:id via une URL), on va
  // le chercher individuellement via GET /api/employes/{id}.
  const getEmployee = useCallback(
    (id) => employees.find((e) => String(e.id) === String(id)),
    [employees]
  );

  const fetchEmployeeById = useCallback(async (id) => {
    const data = await employeApi.getById(id);
    return employeFromApi(data);
  }, []);

  const value = useMemo(
    () => ({
      employees,
      loading,
      error,
      refetch: fetchEmployees,
      addEmployee,
      removeEmployee,
      updateEmployee,
      getEmployee,
      fetchEmployeeById,
    }),
    [employees, loading, error, fetchEmployees, addEmployee, removeEmployee, updateEmployee, getEmployee, fetchEmployeeById]
  );

  return <EmployeesContext.Provider value={value}>{children}</EmployeesContext.Provider>;
}

export function useEmployees() {
  const ctx = useContext(EmployeesContext);
  if (!ctx) throw new Error("useEmployees must be used within EmployeesProvider");
  return ctx;
}
