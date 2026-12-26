
import {
  LayoutDashboard,
  Package,
  MapPin,
  CalendarCheck,
  MessageSquare,
  Users,
  Star,
  Settings,
  LogOut,
  Plane,
  X
} from "lucide-react";
import { BriefcaseBusiness } from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Tour Packages", path: "/admin/packages", icon: Package },
  { name: "Destinations", path: "/admin/destinations", icon: MapPin },
  { name: "Bookings", path: "/admin/bookings", icon: CalendarCheck },
  { name: "Inquiries", path: "/admin/inquiries", icon: MessageSquare },
  { name: "Customers", path: "/admin/customers", icon: Users },
  { name: "Reviews", path: "/admin/reviews", icon: Star },
  {
  name: "Services",
  path: "/admin/services",
  icon: BriefcaseBusiness
},
  { name: "Settings", path: "/admin/settings", icon: Settings }
];

const AdminSidebar = ({ open, onClose }) => {
  const { logout } = useAuth();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-950 text-white flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2.5 rounded-xl">
              <Plane size={23} />
            </div>
            <div>
              <h2 className="font-bold tracking-wide">MARKAPUR</h2>
              <p className="text-[10px] text-slate-400 tracking-widest">
                TOURS & TRAVEL
              </p>
            </div>
          </div>

          <button className="lg:hidden" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="px-5 pt-7 pb-3">
          <p className="text-xs font-semibold tracking-widest text-slate-500">
            MAIN MENU
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin/dashboard"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                    isActive
                      ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={logout}
            className="flex items-center gap-3 text-slate-400 hover:text-red-400 w-full px-4 py-3 text-sm"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
