import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function AppLayout() {
  return (
    <div className="bg-surface text-on-surface min-h-screen">
      <Sidebar />
      <div className="ml-0 md:ml-64 min-h-screen flex flex-col">
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}
