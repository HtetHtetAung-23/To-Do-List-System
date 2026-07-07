import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  StickyNote,
  CalendarDays,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Tasks",
    path: "/tasks",
    icon: CheckSquare,
  },
  {
    label: "Notes",
    path: "/notes",
    icon: StickyNote,
  },
  {
    label: "Schedule",
    path: "/schedule",
    icon: CalendarDays,
  },
];

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed left-0 top-0 h-full w-64 border-r border-slate-800 bg-slate-900 p-4">
        <h1 className="mb-8 text-xl font-bold">My Todo App</h1>
          <p className="mt-1 text-sm text-slate-400">Plan your day better</p>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <main className="ml-64 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  );
}