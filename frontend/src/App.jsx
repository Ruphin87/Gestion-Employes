import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Icon from "./components/Icon";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeProfile from "./pages/EmployeeProfile";
import AddEmployee from "./pages/AddEmployee";
import { EmployeesProvider } from "./context/EmployeesContext";

export default function App() {
  return (
    <EmployeesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/employees/new" element={<AddEmployee />} />
            <Route path="/employees/:id" element={<EmployeeProfile />} />
            {/* Pages liées mais pas encore détaillées dans les maquettes fournies */}
            <Route path="/departments" element={<Placeholder title="Departments" />} />
            <Route path="/reports" element={<Placeholder title="Reports" />} />
            <Route path="/settings" element={<Placeholder title="Settings" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </EmployeesProvider>
  );
}

function Placeholder({ title }) {
  return (
    <main className="flex-1 flex items-center justify-center p-10">
      <div className="text-center">
        <span className="text-outline-variant mb-4 block flex justify-center">
          <Icon name="construction" size={48} />
        </span>
        <h2 className="font-headline-md text-headline-md text-on-surface mb-2">{title}</h2>
        <p className="text-on-surface-variant font-body-md">
          This section isn't part of the provided Stitch mockups yet.
        </p>
      </div>
    </main>
  );
}
