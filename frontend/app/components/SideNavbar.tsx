"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart2,
  X
} from "lucide-react";

interface SideNavbarProps {
  onClose?: () => void;
}

export function SideNavbar({ onClose }: SideNavbarProps) {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Today's Tasks", href: "/tasks/today", icon: CheckSquare },
    { name: "Statistics", href: "/statistics", icon: BarChart2 },
  ];

  return (
    <aside className="w-64 bg-white h-screen sticky top-0 flex flex-col pt-6 pb-6 border-r border-gray-200 z-40">
      <div className="px-6 mb-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-gray-500">Menu</span>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href || (pathname.startsWith("/projects") && link.href === "/dashboard");
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-medium ${
                isActive
                  ? "bg-black text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-100 hover:text-black"
              }`}
            >
              <Icon size={20} className={isActive ? "text-white" : "text-gray-400"} />
              {link.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
