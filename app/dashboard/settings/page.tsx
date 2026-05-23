"use client";

import { useEffect, useState } from "react";

import {
  Moon,
  Sun,
  Bell,
  ShieldCheck,
  User,
  Globe,
  CreditCard,
  ChevronRight,
  Lock,
  Smartphone,
  Mail,
  Sparkles,
} from "lucide-react";

const settingsCards = [
  {
    title: "Profile Settings",
    description: "Manage your personal information and profile.",
    icon: User,
  },
  {
    title: "Security",
    description: "Password, authentication and account protection.",
    icon: ShieldCheck,
  },
  {
    title: "Notifications",
    description: "Control alerts, updates and email preferences.",
    icon: Bell,
  },
  {
    title: "Billing",
    description: "Manage subscription plans and payment methods.",
    icon: CreditCard,
  },
];

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Settings
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage your account preferences, security and appearance.
          </p>
        </div>

        <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]">
          <Sparkles className="h-4 w-4" />
          Save Changes
        </button>
      </div>

      {/* Account Overview */}
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 p-6 text-white shadow-[0_0_60px_rgba(139,92,246,0.35)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-2xl font-black backdrop-blur-xl">
              AK
            </div>

            <div>
              <h2 className="text-2xl font-black">
                AK Shuvo
              </h2>

              <p className="mt-1 text-white/80">
                AI SaaS Platform Administrator
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-xl">
                  Pro Plan
                </span>

                <span className="rounded-full bg-emerald-500/20 px-4 py-2 text-sm text-emerald-100">
                  Active Account
                </span>
              </div>
            </div>
          </div>

          <button className="flex h-12 items-center justify-center rounded-2xl bg-white px-6 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-white/90">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Left Side */}
        <div className="xl:col-span-2 space-y-6">
          {/* Theme */}
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                  {darkMode ? (
                    <Moon className="h-6 w-6 text-violet-500" />
                  ) : (
                    <Sun className="h-6 w-6 text-yellow-500" />
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-black text-gray-900 dark:text-white">
                    Appearance
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                    Switch between light and dark interface appearance.
                  </p>
                </div>
              </div>

              {/* Toggle */}
              <button
                onClick={toggleTheme}
                className={`relative flex h-14 w-28 items-center rounded-full p-1 transition-all duration-300 ${
                  darkMode
                    ? "bg-gradient-to-r from-violet-500 to-cyan-500"
                    : "bg-gray-300 dark:bg-white/10"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg transition-all duration-300 ${
                    darkMode ? "translate-x-14" : "translate-x-0"
                  }`}
                >
                  {darkMode ? (
                    <Moon className="h-5 w-5 text-violet-500" />
                  ) : (
                    <Sun className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Settings Cards */}
          <div className="grid gap-5 md:grid-cols-2">
            {settingsCards.map((item) => (
              <div
                key={item.title}
                className="group rounded-[28px] border border-black/5 bg-white/70 p-5 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                      <item.icon className="h-6 w-6 text-violet-500" />
                    </div>

                    <h3 className="mt-5 text-lg font-black text-gray-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>

                  <button className="rounded-2xl p-2 text-gray-500 transition-all duration-300 hover:bg-black/[0.05] hover:text-black dark:hover:bg-white/[0.08] dark:hover:text-white">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Security Card */}
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <Lock className="h-6 w-6 text-violet-500" />
              </div>

              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">
                  Security
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Advanced protection enabled.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  label: "Two-Factor Authentication",
                  icon: Smartphone,
                },
                {
                  label: "Email Verification",
                  icon: Mail,
                },
                {
                  label: "Secure Login Alerts",
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-black/5 bg-black/[0.02] px-4 py-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-violet-500" />

                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.label}
                    </span>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                    Enabled
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Region */}
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <Globe className="h-6 w-6 text-violet-500" />
              </div>

              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">
                  Region & Language
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  English (US)
                </p>
              </div>
            </div>

            <button className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl border border-black/5 bg-black/[0.03] text-sm font-semibold text-gray-800 transition-all duration-300 hover:bg-black/[0.05] dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.08]">
              Change Preferences
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}