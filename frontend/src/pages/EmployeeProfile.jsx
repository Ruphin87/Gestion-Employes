import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TopNav from "../components/TopNav";
import Avatar from "../components/Avatar";
import Icon from "../components/Icon";
import { useEmployees } from "../context/EmployeesContext";

export default function EmployeeProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getEmployee, removeEmployee, fetchEmployeeById, loading: listLoading } = useEmployees();
  const [showAlert, setShowAlert] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const [fallbackEmployee, setFallbackEmployee] = useState(null);
  const [fallbackLoading, setFallbackLoading] = useState(false);
  const [fallbackError, setFallbackError] = useState(null);

  const employee = getEmployee(decodeURIComponent(id)) || fallbackEmployee;

  // Si la liste globale est déjà chargée mais que cet employé n'y figure pas
  // (ex: arrivée directe sur /employees/42 par URL), on va le chercher
  // individuellement via GET /api/employes/{id}.
  useEffect(() => {
    if (listLoading) return;
    if (getEmployee(decodeURIComponent(id))) return;
    let cancelled = false;
    setFallbackLoading(true);
    setFallbackError(null);
    fetchEmployeeById(decodeURIComponent(id))
      .then((emp) => {
        if (!cancelled) setFallbackEmployee(emp);
      })
      .catch((err) => {
        if (!cancelled) setFallbackError(err?.message || "Employé introuvable.");
      })
      .finally(() => {
        if (!cancelled) setFallbackLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, listLoading]);

  useEffect(() => {
    if (!showAlert) return;
    const t = setTimeout(() => setShowAlert(false), 4000);
    return () => clearTimeout(t);
  }, [showAlert]);

  if (listLoading || fallbackLoading) {
    return (
      <>
        <TopNav placeholder="Search employees..." />
        <main className="flex-1 p-10 text-center text-on-surface-variant font-body-md">
          Chargement de la fiche employé…
        </main>
      </>
    );
  }

  if (!employee) {
    return (
      <>
        <TopNav placeholder="Search employees..." />
        <main className="flex-1 p-10 text-center">
          <p className="font-headline-sm text-headline-sm text-on-surface mb-4">
            {fallbackError || "Employee not found."}
          </p>
          <button
            className="text-primary font-label-md hover:underline"
            onClick={() => navigate("/employees")}
          >
            Back to Directory
          </button>
        </main>
      </>
    );
  }

  const handleDelete = async () => {
    if (!window.confirm("Supprimer définitivement cet employé ?")) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await removeEmployee(employee.id);
      navigate("/employees");
    } catch (err) {
      setDeleteError(err?.message || "La suppression a échoué.");
      setDeleting(false);
    }
  };

  return (
    <>
      {showAlert && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 bg-white shadow-lg rounded-full border border-outline-variant transition-all">
          <Icon name="check_circle" className="text-primary" />
          <p className="font-body-md text-body-md text-on-surface">Employee data loaded successfully</p>
          <button
            className="ml-2 hover:bg-surface-container rounded-full p-1 transition-colors"
            onClick={() => setShowAlert(false)}
          >
            <Icon name="close" size={14} className="text-on-surface-variant" />
          </button>
        </div>
      )}

      <TopNav placeholder="Search employees..." />

      <div className="flex-1 p-6 lg:p-10 space-y-8 max-w-max-width mx-auto w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-on-surface-variant">
          <button className="font-label-sm text-label-sm hover:text-primary" onClick={() => navigate("/employees")}>
            Employees
          </button>
          <Icon name="chevron_right" size={14} />
          <span className="font-label-sm text-label-sm text-primary font-bold">Profile Details</span>
        </nav>

        {/* Header profil */}
        <section className="bg-white rounded-xl shadow-[0_0.15rem_1.75rem_0_rgba(33,40,50,0.15)] overflow-hidden border border-outline-variant">
          <div className="h-32 bg-gradient-to-r from-primary to-primary-fixed w-full relative">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>
          <div className="px-8 pb-8 flex flex-col md:flex-row items-center md:items-end gap-6 -mt-12">
            <Avatar name={employee.name} color={employee.color} size="xxl" square status="online" />
            <div className="flex-1 pb-2 text-center md:text-left">
              <h2 className="font-headline-md text-headline-md text-on-surface">{employee.name}</h2>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-1">
                <span className="font-body-lg text-body-lg text-primary font-medium">{employee.position}</span>
                <span className="w-1 h-1 bg-outline-variant rounded-full hidden md:block" />
                <span className="font-body-md text-body-md text-on-surface-variant italic">{employee.department}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 pb-2">
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md">
                {employee.status}
              </span>
              <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-md text-label-md">
                ID: {employee.id}
              </span>
            </div>
          </div>
        </section>

        {/* Grille d'informations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-white rounded-xl shadow-[0_0.15rem_1.75rem_0_rgba(33,40,50,0.15)] p-8 border border-outline-variant">
              <h3 className="font-headline-sm text-headline-sm mb-6 flex items-center gap-2">
                <Icon name="contact_page" className="text-primary" />
                Employee Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                    Email Address
                  </label>
                  <p className="font-body-lg text-body-lg text-on-surface flex items-center gap-2">
                    {employee.email}
                    <Icon
                      name="content_copy"
                      size={14}
                      className="text-primary cursor-pointer hover:scale-110 transition-transform"
                      onClick={() => navigator.clipboard?.writeText(employee.email)}
                      title="Copy"
                    />
                  </p>
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                    Department
                  </label>
                  <div className="flex items-center gap-2">
                    <Icon name="domain" className="text-on-tertiary-fixed-variant" />
                    <p className="font-body-lg text-body-lg text-on-surface">
                      {employee.department || "—"}
                    </p>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                    Position
                  </label>
                  <p className="font-body-lg text-body-lg text-on-surface">{employee.position || "—"}</p>
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                    Employee ID
                  </label>
                  <p className="font-body-lg text-body-lg text-on-surface">#{employee.id}</p>
                </div>
              </div>
            </section>
          </div>

          {/* Colonne latérale */}
          <div className="space-y-6">
            <div className="bg-surface-container rounded-xl p-6 border border-outline-variant">
              <h4 className="font-label-md text-label-md text-on-surface-variant mb-4">STATUS</h4>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md">Current Status</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
                  {employee.status}
                </span>
              </div>
              <p className="mt-3 text-xs text-on-surface-variant italic">
                Valeur d'affichage par défaut — le backend n'a pas encore de champ statut.
              </p>
            </div>
          </div>
        </div>

        {/* Barre d'actions */}
        <section className="sticky bottom-6 bg-white shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] border border-outline-variant rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <button
            className="flex items-center gap-2 px-6 py-2 rounded-lg text-on-surface-variant font-label-md text-label-md hover:bg-surface-container transition-colors group"
            onClick={() => navigate("/employees")}
          >
            <Icon name="arrow_back" className="group-hover:-translate-x-1 transition-transform" />
            Back to List
          </button>
          <div className="flex items-center gap-3 w-full md:w-auto">
            {deleteError && (
              <p className="font-label-sm text-label-sm text-error mr-2">{deleteError}</p>
            )}
            <button
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-lg border-2 border-error text-error hover:bg-error-container hover:border-error transition-all font-label-md text-label-md disabled:opacity-50"
              onClick={handleDelete}
              disabled={deleting}
            >
              <Icon name={deleting ? "sync" : "delete"} spin={deleting} />
              {deleting ? "Deleting…" : "Delete"}
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-10 py-3 rounded-lg bg-primary text-white hover:bg-primary-container hover:shadow-lg transition-all font-label-md text-label-md">
              <Icon name="edit" />
              Edit Profile
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
