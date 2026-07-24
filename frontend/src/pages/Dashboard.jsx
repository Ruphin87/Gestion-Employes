import { useNavigate } from "react-router-dom";
import TopNav from "../components/TopNav";
import Icon from "../components/Icon";
import Avatar from "../components/Avatar";
import { useEmployees } from "../context/EmployeesContext";

const PALETTE = ["#004bbf", "#5b5f62", "#4e555e", "#7c3aed", "#f59e0b", "#0d9488", "#dc2626"];

function groupCounts(employees, field) {
  const counts = new Map();
  employees.forEach((e) => {
    const key = e[field] || "—";
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

function StatCard({ icon, iconBg, iconColor, label, value, trend }) {
  return (
    <div className="ambient-card p-6 rounded-xl border border-outline-variant/30">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 ${iconBg} rounded-lg`}>
          <Icon name={icon} className={iconColor} />
        </div>
        {trend && (
          <span className={`${trend.color} font-label-md text-label-md flex items-center gap-1`}>
            {trend.icon && <Icon name={trend.icon} size={14} />}
            {trend.label}
          </span>
        )}
      </div>
      <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">
        {label}
      </h3>
      <p className="font-headline-md text-headline-md text-on-surface">{value}</p>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { employees, loading, error, refetch } = useEmployees();

  // Toutes les stats et graphiques ci-dessous sont calculés à partir des VRAIES
  // données renvoyées par GET /api/employes (champs `departement` et `poste`
  // de Employe.java). Il n'y a pas d'endpoint d'agrégation côté backend : tout
  // est recalculé côté client à partir de la liste complète.
  const totalEmployees = employees.length;
  const departmentCounts = groupCounts(employees, "department");
  const positionCounts = groupCounts(employees, "position");
  const totalDepartments = departmentCounts.length;
  const totalPositions = positionCounts.length;
  const recent = [...employees].reverse().slice(0, 3);

  // Regrouper les départements au-delà des 5 premiers sous "Autres" pour la légende.
  const topDepartments = departmentCounts.slice(0, 5);
  const otherDeptCount = departmentCounts.slice(5).reduce((sum, d) => sum + d.count, 0);
  const departmentSlices = otherDeptCount > 0 ? [...topDepartments, { label: "Autres", count: otherDeptCount }] : topDepartments;

  const donutGradient =
    totalEmployees > 0
      ? (() => {
          let acc = 0;
          const stops = departmentSlices.map((d, i) => {
            const start = acc;
            acc += (d.count / totalEmployees) * 100;
            return `${PALETTE[i % PALETTE.length]} ${start}% ${acc}%`;
          });
          return `conic-gradient(${stops.join(", ")})`;
        })()
      : "conic-gradient(#e2e8f6 0% 100%)";

  const maxPositionCount = Math.max(1, ...positionCounts.map((p) => p.count));

  return (
    <>
      <TopNav placeholder="Search for employees, documents..." />
      <main className="p-6 min-h-screen">
        <div className="max-w-max-width mx-auto">
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-error-container text-on-error-container flex items-center justify-between gap-4">
              <p className="font-body-md text-body-md">{error}</p>
              <button
                className="font-label-md text-label-md underline shrink-0"
                onClick={refetch}
              >
                Réessayer
              </button>
            </div>
          )}

          <div className="mb-8">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-1">Dashboard</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              System performance and workforce overview for PeoplePulse HRM.
            </p>
          </div>

          {/* Cartes résumé */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard
              icon="groups"
              iconBg="bg-primary-container/10"
              iconColor="text-primary"
              label="Total Employees"
              value={loading ? "…" : totalEmployees.toLocaleString("en-US")}
            />
            <StatCard
              icon="domain"
              iconBg="bg-secondary-container/30"
              iconColor="text-secondary"
              label="Departments Represented"
              value={loading ? "…" : totalDepartments}
            />
            <StatCard
              icon="work_history"
              iconBg="bg-tertiary-container/10"
              iconColor="text-tertiary"
              label="Distinct Positions"
              value={loading ? "…" : totalPositions}
            />
          </div>

          {/* Graphiques */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
            {/* Répartition par département */}
            <div className="lg:col-span-2 ambient-card p-6 rounded-xl border border-outline-variant/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline-sm text-headline-sm">Employees by Department</h3>
                <Icon name="more_vert" className="text-on-surface-variant" />
              </div>
              <div className="h-64 flex items-center justify-center relative">
                <div
                  className="relative w-48 h-48 rounded-full flex items-center justify-center"
                  style={{ background: donutGradient }}
                >
                  <div className="w-32 h-32 rounded-full bg-surface-container-lowest flex items-center justify-center flex-col">
                    <p className="font-headline-md text-headline-md">
                      {totalEmployees.toLocaleString("en-US")}
                    </p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Total</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {totalEmployees === 0 && (
                  <p className="col-span-2 text-on-surface-variant font-body-md text-center">
                    Aucune donnée pour le moment.
                  </p>
                )}
                {departmentSlices.map((d, i) => (
                  <div key={d.label} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant truncate">
                      {d.label} ({Math.round((d.count / totalEmployees) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Répartition par poste */}
            <div className="lg:col-span-3 ambient-card p-6 rounded-xl border border-outline-variant/30">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline-sm text-headline-sm">Employees by Position</h3>
              </div>
              {positionCounts.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-on-surface-variant font-body-md">
                  Aucune donnée pour le moment.
                </div>
              ) : (
                <div className="h-64 flex items-end justify-between gap-3 px-2 pb-4 border-b border-outline-variant/30 overflow-x-auto">
                  {positionCounts.slice(0, 8).map((bar, i) => (
                    <div key={bar.label} className="flex-1 min-w-[48px] flex flex-col items-center gap-2 h-full justify-end">
                      <span className="font-label-sm text-label-sm text-on-surface-variant">{bar.count}</span>
                      <div
                        className="w-full rounded-t-lg transition-all duration-500"
                        style={{
                          height: `${(bar.count / maxPositionCount) * 100}%`,
                          backgroundColor: PALETTE[i % PALETTE.length],
                        }}
                      />
                      <span
                        className="font-label-sm text-label-sm text-on-surface-variant text-center leading-tight"
                        title={bar.label}
                      >
                        {bar.label.length > 14 ? `${bar.label.slice(0, 13)}…` : bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-4 font-body-md text-body-md text-on-surface-variant italic">
                Calculé en direct à partir des {totalEmployees} employé(s) chargé(s).
              </p>
            </div>
          </div>

          {/* Employés récents */}
          <div className="ambient-card rounded-xl overflow-hidden border border-outline-variant/30">
            <div className="p-6 border-b border-outline-variant/30 flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm">Recent Employees</h3>
              <button
                className="text-primary font-label-md text-label-md hover:underline"
                onClick={() => navigate("/employees")}
              >
                View All Directory
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low">
                  <tr>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                      Employee
                    </th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {loading && (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                        Chargement des employés…
                      </td>
                    </tr>
                  )}
                  {!loading && recent.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                        Aucun employé pour le moment.
                      </td>
                    </tr>
                  )}
                  {recent.map((emp) => (
                    <tr key={emp.id} className="hover:bg-surface-container/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar name={emp.name} color={emp.color} size="md" />
                          <div>
                            <p className="font-body-lg text-body-lg font-semibold text-on-surface">
                              {emp.name}
                            </p>
                            <p className="font-label-sm text-label-sm text-on-surface-variant">
                              {emp.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                        {emp.department}
                      </td>
                      <td className="px-6 py-4 font-body-md text-body-md text-on-surface-variant">
                        {emp.position}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          className="text-outline hover:text-primary transition-colors"
                          onClick={() => navigate(`/employees/${encodeURIComponent(emp.id)}`)}
                        >
                          <Icon name="edit" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
