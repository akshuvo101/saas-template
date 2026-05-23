"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  Users,
  CreditCard,
  Settings,
  Sparkles,
  X,
} from "lucide-react";

const sidebarLinks = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    name: "Projects",
    icon: FolderKanban,
    href: "/dashboard/projects",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    href: "/dashboard/analytics",
  },
  {
    name: "Customers",
    icon: Users,
    href: "/dashboard/customer",
  },
  {
    name: "Billing",
    icon: CreditCard,
    href: "/dashboard/billing",
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.3 }}
              className="fixed left-0 top-0 z-50 h-screen w-[280px] border-r border-black/5 bg-white p-6 dark:border-white/10 dark:bg-[#030712] lg:hidden"
            >
              {/* Top */}
              <div className="flex items-center justify-between text-black">
                <Link
                  href="/"
                  className="flex items-center gap-3"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>

                  <div>
                    <h1 className="text-lg font-black dark:text-white">
                      NeuroFlow
                    </h1>

                    <p className="text-xs text-gray-500">
                      AI Dashboard
                    </p>
                  </div>
                </Link>

                <button
                  onClick={() => setSidebarOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/5 dark:bg-white/10"
                >
                  <X className="h-5 w-5 dark:text-white" />
                </button>
              </div>

              {/* Links */}
              <div className="mt-10 space-y-2">
                {sidebarLinks.map((item) => {
                  const active = pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                        active
                          ? "bg-gradient-to-r from-violet-500/15 to-cyan-500/15 text-black dark:text-white"
                          : "text-gray-600 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/10"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[280px] border-r border-black/5 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03] lg:block">
        {/* Logo */}
        <div className="flex h-20 items-center border-b border-black/5 px-6 dark:border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500">
              <Sparkles className="h-5 w-5 text-white" />
            </div>

            <div>
              <h1 className="text-lg font-black dark:text-white">
                NeuroFlow
              </h1>

              <p className="text-xs text-gray-500">
                AI Dashboard
              </p>
            </div>
          </Link>
        </div>

        {/* Links */}
        <div className="space-y-2 p-6">
          {sidebarLinks.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-violet-500/15 to-cyan-500/15 text-black dark:text-white"
                    : "text-gray-600 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/10"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </aside>
    </>
  );
}