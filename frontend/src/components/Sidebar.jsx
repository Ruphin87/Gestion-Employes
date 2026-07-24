import { NavLink, useNavigate } from "react-router-dom";
import Avatar from "./Avatar";
import Icon from "./Icon";
import { currentUser } from "../data/mockData";

const NAV_ITEMS = [
  { to: "/dashboard", icon: "dashboard", label: "Dashboard" },
  { to: "/employees", icon: "groups", label: "Employees" },
  { to: "/departments", icon: "domain", label: "Departments" },
  { to: "/reports", icon: "assessment", label: "Reports" },
  { to: "/settings", icon: "settings", label: "Settings" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="flex flex-col h-screen w-64 fixed left-0 top-0 py-4 bg-surface-container-lowest shadow-[0_0.15rem_1.75rem_0_rgba(33,40,50,0.15)] border-r border-outline-variant z-50 hidden md:flex">
      <div className="px-6 mb-8">
        <h1 className="font-headline-sm text-headline-sm font-bold text-primary">PeoplePulse</h1>
        <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-1">
          Enterprise HRM
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                "flex items-center gap-3 px-4 py-3 rounded-r-lg transition-all duration-200",
                isActive
                  ? "text-primary font-bold border-l-4 border-primary bg-surface-container-high translate-x-1"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container-high",
              ].join(" ")
            }
          >
            <Icon name={item.icon} />
            <span className="font-body-md text-body-md">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="px-4 mt-4">
        <button
          onClick={() => navigate("/employees/new")}
          className="w-full bg-primary text-on-primary py-3 px-4 rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-sm"
        >
          <Icon name="add" size={16} />
          Add Employee
        </button>
      </div>

      <div className="px-4 border-t border-outline-variant pt-4 mt-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 px-4 py-3 w-full text-on-surface-variant hover:text-error transition-all duration-200"
        >
          <Icon name="logout" />
          <span className="font-body-md text-body-md">Logout</span>
        </button>

        <div className="mt-2 flex items-center px-4 py-3 gap-3">
          <Avatar name={currentUser.name} color="bg-primary" size="md" status="online" ring />
          <div className="overflow-hidden">
            <p className="font-label-md text-label-md text-on-surface font-bold truncate">
              {currentUser.name}
            </p>
            <p className="font-label-sm text-label-sm text-on-surface-variant truncate">
              {currentUser.role}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
