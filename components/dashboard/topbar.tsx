"use client";

import {
  Bell,
  Menu,
  Plus,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface TopbarProps {
  setSidebarOpen: (open: boolean) => void;
}

export default function Topbar({
  setSidebarOpen,
}: TopbarProps) {
  return (
    <header className="text-black sticky top-0 z-30 border-b border-black/5 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-[#030712]/70">
      <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white/60 dark:border-white/10 dark:bg-white/[0.04] lg:hidden"
          >
            <Menu className="h-5 w-5 dark:text-white" />
          </button>

          <div>
            <h1 className="text-2xl font-black dark:text-white">
              Dashboard
            </h1>

            <p className="hidden text-sm text-gray-500 sm:block">
              Welcome back 👋
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden items-center gap-2 rounded-2xl border border-black/5 bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/[0.04] md:flex">
            <Search className="h-4 w-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm outline-none placeholder:text-gray-400 dark:text-white"
            />
          </div>

          {/* Notification */}
          <button className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white/60 dark:border-white/10 dark:bg-white/[0.04]">
            <Bell className="h-5 w-5 dark:text-white" />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-cyan-500" />
          </button>

          {/* Button */}
          <Button className="hidden h-11 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white sm:flex">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </div>
    </header>
  );
}