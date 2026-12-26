
import { Menu, Bell, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminHeader = ({ onMenuClick }) => {
  const { admin } = useAuth();

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-5 sm:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-600"
          aria-label="Open menu"
        >
          <Menu size={25} />
        </button>

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            Admin Dashboard
          </h2>
          <p className="text-xs text-slate-500">
            Manage your travel business
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          className="relative text-slate-500 hover:text-orange-500"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        <div className="flex items-center gap-2 border-l pl-4 border-slate-200">
          <UserCircle size={34} className="text-orange-500" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {admin?.name || "Admin"}
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
