import { Link, useLocation } from "react-router-dom";
import { Home, Search, PlusCircle, Bell, User } from "lucide-react";
import { LayoutDashboard } from "lucide-react";



export default function MobileBottomNav() {
  const location = useLocation();

  const items = [
    { path: "/feed", icon: Home, label: "Feed" },
    { path: "/search", icon: Search, label: "Search" },
    { path: "/create", icon: PlusCircle, label: "Create" },
    { path: "/notifications", icon: Bell, label: "Alerts" },
    { path: "/profile/me", icon: User, label: "Profile" },
    { path: "/dashboard", icon: LayoutDashboard, label: "Host" },

  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-[#020617]/90 via-[#0b1220]/90 to-[#020617]/90 backdrop-blur-xl border-t border-white/10 md:hidden">
      <div className="flex justify-around items-center py-3 text-white">
        {items.map(({ path, icon: Icon, label }) => {
          const active = location.pathname === path;

          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 text-xs ${
                active ? "text-accent" : "text-textSecondary"
              }`}
            >
              <Icon
                size={22}
                className={active ? "scale-110" : ""}
              />
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
