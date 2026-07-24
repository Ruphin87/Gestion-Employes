import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import TopNav from "../components/TopNav";
import Icon from "../components/Icon";
import Avatar from "../components/Avatar";
import { useEmployees } from "../context/EmployeesContext";

const PAGE_SIZE = 5;

function MiniStat({ icon, iconBg, iconColor, label, value }) {
  return (
    <div className="bg-surface-container-lowest p-5 rounded-xl table-shadow flex items-center gap-4">
      <div className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center ${iconColor}`}>
        <Icon name={icon} />
      </div>
      <div>
        <p className="text-on-surface-variant font-label-sm">{label}</p>
        <h4 className="text-headline-sm font-bold">{value}</h4>
      </div>
    </div>
  );
}

export default function Employees() {
  const navigate = useNavigate();
  const { employees, loading, error, refetch, removeEmployee } = useEmployees();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer définitivement cet employé ?")) return;
    setDeletingId(id);
    try {
      await removeEmployee(id);
    } catch (err) {
      window.alert(err?.message || "La suppression a échoué.");
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter(
      (e) =>
        e.name?.toLowerCase().includes(q) ||
        e.department?.toLowerCase().includes(q) ||
        e.position?.toLowerCase().includes(q) ||
        String(e.id).toLowerCase().includes(q)
    );
  }, [employees, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const stats = {
    total: employees.length,
    departments: new Set(employees.map((e) => e.department).filter(Boolean)).size,
    positions: new Set(employees.map((e) => e.position).filter(Boolean)).size,
    filtered: filtered.length,
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <>
      <TopNav search={search} onSearchChange={handleSearchChange} placeholder="Search employee, department or ID..." />
      <section className="flex-1 p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Employee Directory</h2>
            <p className="text-on-surface-variant font-body-md">
              Manage your organization's talent and organizational structure.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-4 py-2 bg-surface-container-highest text-on-surface-variant rounded-lg hover:bg-surface-container-high transition-colors font-label-md"
              onClick={() => {
                setSearch("");
                refetch();
              }}
            >
              <Icon name="refresh" size={20} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-highest text-on-surface-variant rounded-lg hover:bg-surface-container-high transition-colors font-label-md">
              <Icon name="filter_list" size={20} />
              <span>Filters</span>
            </button>
            <button
              className="flex items-center gap-2 px-6 py-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container shadow-md hover:-translate-y-0.5 transition-all font-label-md"
              onClick={() => navigate("/employees/new")}
            >
              <Icon name="add" size={20} />
              <span>Add Employee</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MiniStat icon="groups" iconBg="bg-primary/10" iconColor="text-primary" label="Total Employees" value={stats.total} />
          <MiniStat icon="domain" iconBg="bg-secondary-container/40" iconColor="text-secondary" label="Departments" value={stats.departments} />
          <MiniStat icon="work_history" iconBg="bg-purple-100" iconColor="text-purple-600" label="Distinct Positions" value={stats.positions} />
          <MiniStat icon="filter_list" iconBg="bg-tertiary-container/20" iconColor="text-tertiary" label="Matching Search" value={stats.filtered} />
        </div>

        {/* Table */}
        <div className="bg-surface-container-lowest rounded-xl table-shadow overflow-hidden border border-outline-variant">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-md border-b border-outline-variant">
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">ID</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Position</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider">Department</th>
                  <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      Chargement des employés depuis le backend…
                    </td>
                  </tr>
                )}
                {!loading && error && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-error font-body-md">
                      {error}{" "}
                      <button className="underline font-label-md ml-2" onClick={refetch}>
                        Réessayer
                      </button>
                    </td>
                  </tr>
                )}
                {!loading && !error && pageItems.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-on-surface-variant font-body-md">
                      No employees match your search.
                    </td>
                  </tr>
                )}
                {!loading && !error && pageItems.map((emp) => (
                  <tr key={emp.id} className="hover:bg-surface-container/30 transition-colors group">
                    <td className="px-6 py-4 font-label-md text-on-surface-variant">{emp.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={emp.name} color={emp.color} size="md" />
                        <div>
                          <p className="font-body-md font-semibold text-on-surface">{emp.name}</p>
                          <p className="font-label-sm text-on-surface-variant">{emp.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-body-md text-on-surface">{emp.position}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary-container/50 text-on-secondary-container rounded-full text-label-sm font-medium">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors"
                          title="View"
                          onClick={() => navigate(`/employees/${encodeURIComponent(emp.id)}`)}
                        >
                          <Icon name="visibility" size={20} />
                        </button>
                        <button
                          className="p-2 hover:bg-secondary/10 text-secondary rounded-lg transition-colors"
                          title="Edit"
                          onClick={() => navigate(`/employees/${encodeURIComponent(emp.id)}`)}
                        >
                          <Icon name="edit" size={20} />
                        </button>
                        <button
                          className="p-2 hover:bg-error/10 text-error rounded-lg transition-colors disabled:opacity-40"
                          title="Delete"
                          disabled={deletingId === emp.id}
                          onClick={() => handleDelete(emp.id)}
                        >
                          <Icon name={deletingId === emp.id ? "sync" : "delete"} size={20} spin={deletingId === emp.id} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-label-sm text-on-surface-variant">
              Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1} to{" "}
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} entries
            </p>
            <nav className="flex items-center gap-1">
              <button
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant disabled:opacity-30"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <Icon name="chevron_left" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  className={`w-10 h-10 flex items-center justify-center rounded-lg font-label-md transition-colors ${
                    n === currentPage
                      ? "bg-primary text-on-primary"
                      : "hover:bg-surface-container-high text-on-surface-variant"
                  }`}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
              <button
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant disabled:opacity-30"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <Icon name="chevron_right" />
              </button>
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
