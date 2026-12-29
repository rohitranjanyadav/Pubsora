import {
  CalendarDaysIcon,
  LayoutDashboardIcon,
  UsersIcon,
  Wand2Icon,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const Sidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}) => {
  const { logout, user } = {
    logout: () => {
      window.location.href = "/";
    },
    user: { name: "Rohit", email: "rowhit0831@gmail.com" },
  };

  const location = useLocation();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboardIcon, path: "/dashboard" },
    { name: "Accounts", icon: UsersIcon, path: "/accounts" },
    { name: "Scheduler", icon: CalendarDaysIcon, path: "/schedule" },
    { name: "AI Composer", icon: Wand2Icon, path: "/ai-composer" },
  ];

  return (
    <div
      className={`flex h-full min-h-screen flex-col bg-[#f7f7f8] transition-transform duration-200 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Logo */}
      <div className="px-6 pb-4 pt-7">
        <div className="text-[18px] font-semibold tracking-tight text-neutral-900">
          Pubsora
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 pt-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setIsOpen(false)}
              className={`flex items-center rounded-lg px-3 py-2.5 text-[14px] transition-colors ${
                isActive
                  ? "bg-[#e9e9eb] font-medium text-neutral-900"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
              }`}
            >
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="px-6 pb-6 pt-5">
        <div className="min-w-0">
          <div className="truncate text-[14px] font-medium text-neutral-900">
            John Doe
          </div>

          <div className="mt-1 truncate text-[12px] text-neutral-500">
            johndoe@example.com
          </div>
        </div>

        <button
          onClick={logout}
          className="mt-2 text-[13px] text-neutral-500 transition-colors hover:text-neutral-900"
        >
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
