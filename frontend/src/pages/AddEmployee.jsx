import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "../components/TopNav";
import Icon from "../components/Icon";
import { useEmployees } from "../context/EmployeesContext";
import { departments, positions } from "../data/mockData";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  position: "",
  department: "",
};

export default function AddEmployee() {
  const navigate = useNavigate();
  const { addEmployee } = useEmployees();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | saving | success | error
  const [apiError, setApiError] = useState(null);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("saving");
    setApiError(null);
    try {
      // Appel réel : POST /api/employes/create (voir src/api/employeApi.js)
      await addEmployee(form);
      setStatus("success");
      setTimeout(() => {
        setForm(EMPTY_FORM);
        navigate("/employees");
      }, 700);
    } catch (err) {
      setStatus("error");
      setApiError(err?.message || "L'enregistrement a échoué. Vérifie que le backend est démarré.");
    }
  };

  return (
    <>
      <TopNav placeholder="Search employees..." />
      <main className="p-8 min-h-[calc(100vh-64px)]">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex mb-6">
          <ol className="flex items-center gap-2">
            <li>
              <button
                className="text-on-surface-variant hover:text-primary font-label-md text-label-md transition-colors flex items-center"
                onClick={() => navigate("/employees")}
              >
                <Icon name="groups" size={14} className="mr-1" />
                Employees
              </button>
            </li>
            <li>
              <Icon name="chevron_right" size={14} className="text-on-surface-variant" />
            </li>
            <li className="text-primary font-label-md text-label-md font-bold">Add New</li>
          </ol>
        </nav>

        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Add New Employee</h2>
            <p className="text-on-surface-variant font-body-md text-body-md">
              Create a new profile for a newly hired team member to manage their professional data.
            </p>
          </header>

          <div className="bg-surface-container-lowest rounded-xl shadow-[0_0.15rem_1.75rem_0_rgba(33,40,50,0.15)] border border-outline-variant overflow-hidden">
            <div className="p-6 md:p-8">
              <form className="space-y-8" onSubmit={handleSubmit}>
                {/* Infos personnelles */}
                <section>
                  <div className="flex items-center mb-6 gap-2 text-primary">
                    <Icon name="person" />
                    <h3 className="font-headline-sm text-headline-sm">Personal Information</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                    <div className="space-y-2">
                      <label className="font-label-md text-label-md text-on-surface-variant block">First Name</label>
                      <input
                        className="w-full rounded-lg form-input-focus font-body-md text-body-md py-3 px-4"
                        placeholder="e.g. Michael"
                        type="text"
                        required
                        value={form.firstName}
                        onChange={update("firstName")}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-label-md text-label-md text-on-surface-variant block">Last Name</label>
                      <input
                        className="w-full rounded-lg form-input-focus font-body-md text-body-md py-3 px-4"
                        placeholder="e.g. Scott"
                        type="text"
                        required
                        value={form.lastName}
                        onChange={update("lastName")}
                      />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="font-label-md text-label-md text-on-surface-variant block">Email Address</label>
                      <input
                        className="w-full rounded-lg form-input-focus font-body-md text-body-md py-3 px-4"
                        placeholder="m.scott@peoplepulse.com"
                        type="email"
                        required
                        value={form.email}
                        onChange={update("email")}
                      />
                    </div>
                  </div>
                </section>

                <hr className="border-outline-variant" />

                {/* Infos emploi */}
                <section>
                  <div className="flex items-center mb-6 gap-2 text-primary">
                    <Icon name="work" />
                    <h3 className="font-headline-sm text-headline-sm">Employment Details</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                    <div className="space-y-2">
                      <label className="font-label-md text-label-md text-on-surface-variant block">Position</label>
                      <select
                        className="w-full rounded-lg form-input-focus font-body-md text-body-md py-3 px-4 bg-white"
                        required
                        value={form.position}
                        onChange={update("position")}
                      >
                        <option disabled value="">
                          Select a position
                        </option>
                        {positions.map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="font-label-md text-label-md text-on-surface-variant block">Department</label>
                      <select
                        className="w-full rounded-lg form-input-focus font-body-md text-body-md py-3 px-4 bg-white"
                        required
                        value={form.department}
                        onChange={update("department")}
                      >
                        <option disabled value="">
                          Select a department
                        </option>
                        {departments.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </section>

                {/* Erreur API */}
                {status === "error" && apiError && (
                  <div className="flex items-start gap-3 p-4 bg-error-container text-on-error-container rounded-lg">
                    <Icon name="info" size={18} className="mt-0.5 shrink-0" />
                    <p className="font-body-md text-body-md">{apiError}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-end gap-4 pt-4">
                  <button
                    className="px-6 py-3 rounded-lg border border-outline text-secondary font-label-md text-label-md hover:bg-surface-container-high transition-colors active:scale-95"
                    type="button"
                    onClick={() => {
                      setForm(EMPTY_FORM);
                      setStatus("idle");
                      setApiError(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-8 py-3 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center disabled:opacity-70"
                    type="submit"
                    disabled={status === "saving" || status === "success"}
                  >
                    {(status === "idle" || status === "error") && (
                      <>
                        <Icon name="save" size={14} className="mr-2" />
                        Save Employee
                      </>
                    )}
                    {status === "saving" && (
                      <>
                        <Icon name="sync" size={14} className="mr-2" spin />
                        Saving...
                      </>
                    )}
                    {status === "success" && (
                      <>
                        <Icon name="check_circle" size={14} className="mr-2" />
                        Success
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 p-4 bg-surface-container-high rounded-lg text-on-secondary-container">
            <Icon name="info" className="text-primary" />
            <p className="font-body-md text-body-md italic">
              Cet enregistrement appelle réellement <code>POST /api/employes/create</code>. Seuls
              les champs <code>nom, prenom, email, poste, departement</code> existent côté backend
              pour l'instant — le champ « Department » reste une liste statique en attendant un
              endpoint <code>GET /api/departements</code> côté serveur.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
