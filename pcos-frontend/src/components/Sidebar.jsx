import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  LineChart,
  Dumbbell,
} from "lucide-react";

export default function Sidebar() {
  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Symptoms",
      path: "/symptoms",
      icon: Activity,
    },
    {
      name: "Cycle",
      path: "/cycle",
      icon: LineChart,
    },
    {
      name: "Exercise",
      path: "/exercise",
      icon: Dumbbell,
    },
  ];

  return (
    <aside className="w-64 bg-purple-700 text-white min-h-screen p-6 flex flex-col shadow-xl">
      <h1 className="text-2xl font-black mb-10">
        PCOS <span className="text-purple-300">AI</span>
      </h1>

      <nav className="flex flex-col space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => {
                if (link.path === "/exercise") {
                  localStorage.removeItem("planType"); // clear filter → show all
                }
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive
                  ? "bg-white text-purple-700 shadow-lg"
                  : "hover:bg-purple-600 text-purple-100"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}