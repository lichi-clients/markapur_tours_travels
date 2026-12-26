
import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../../pages/admin/AdminSidebar";
import AdminHeader from "../../pages/admin/AdminHeader";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0">
        <AdminHeader
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-5 sm:p-8 max-w-[1600px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
