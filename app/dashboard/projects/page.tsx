"use client";

import {
  Search,
  Plus,
  ArrowRight,
  MoreHorizontal,
  FolderKanban,
  Clock3,
  Users,
  Sparkles,
  Cpu,
  BrainCircuit,
  Layers3,
} from "lucide-react";

const projects = [
  {
    name: "AI Chatbot",
    progress: "82%",
    status: "In Progress",
    due: "12 May 2026",
    team: "8 Members",
    category: "Automation",
    icon: BrainCircuit,
  },
  {
    name: "Smart Analytics",
    progress: "64%",
    status: "Review",
    due: "18 May 2026",
    team: "5 Members",
    category: "Analytics",
    icon: Cpu,
  },
  {
    name: "Voice Assistant",
    progress: "91%",
    status: "Completed",
    due: "25 May 2026",
    team: "12 Members",
    category: "AI Assistant",
    icon: Sparkles,
  },
];

const stats = [
  {
    title: "Total Projects",
    value: "148",
    icon: FolderKanban,
  },
  {
    title: "Active Projects",
    value: "86",
    icon: Layers3,
  },
  {
    title: "Team Members",
    value: "42",
    icon: Users,
  },
  {
    title: "Completed",
    value: "91%",
    icon: Sparkles,
  },
];

const recentActivities = [
  "AI Chatbot deployment updated",
  "New team member added",
  "Analytics workflow optimized",
  "Voice assistant released",
];

export default function ProjectsPage() {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Projects
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage AI products, workflows and development progress.
          </p>
        </div>

        <button className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]">
          <Plus className="h-4 w-4" />
          New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="group rounded-[28px] border border-black/5 bg-white/70 p-5 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.title}
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-gray-900 dark:text-white">
                  {item.value}
                </h2>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <item.icon className="h-6 w-6 text-violet-500" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

          <input
            type="text"
            placeholder="Search projects..."
            className="h-12 w-full rounded-2xl border border-black/5 bg-white/70 pl-12 pr-4 text-sm text-gray-900 shadow-sm outline-none backdrop-blur-2xl placeholder:text-gray-400 focus:border-violet-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-gray-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded-2xl bg-violet-500/10 px-4 py-3 text-sm font-medium text-violet-500">
            All Projects
          </button>

          <button className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300">
            In Progress
          </button>

          <button className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm font-medium text-gray-700 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300">
            Completed
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Projects */}
        <div className="xl:col-span-2 space-y-5">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
            >
              {/* Top */}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                    <project.icon className="h-6 w-6 text-violet-500" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-black text-gray-900 dark:text-white">
                        {project.name}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          project.status === "Completed"
                            ? "bg-emerald-500/15 text-emerald-500"
                            : project.status === "Review"
                            ? "bg-yellow-500/15 text-yellow-500"
                            : "bg-violet-500/15 text-violet-500"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        {project.team}
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock3 className="h-4 w-4" />
                        {project.due}
                      </div>
                    </div>
                  </div>
                </div>

                <button className="rounded-2xl p-2 text-gray-500 transition-all duration-300 hover:bg-black/[0.05] hover:text-black dark:text-gray-400 dark:hover:bg-white/[0.08] dark:hover:text-white">
                  <MoreHorizontal className="h-5 w-5" />
                </button>
              </div>

              {/* Category */}
              <div className="mt-6 inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-500">
                {project.category}
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Progress
                  </span>

                  <span className="text-sm font-bold text-violet-500">
                    {project.progress}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                  <div
                    style={{ width: project.progress }}
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                  />
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Updated 2 hours ago
                </p>

                <button className="flex items-center gap-2 text-sm font-semibold text-violet-500 transition-all duration-300 hover:gap-3">
                  View Project
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-xl font-black text-gray-900 dark:text-white">
              Recent Activity
            </h3>

            <div className="mt-6 space-y-4">
              {recentActivities.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-black/5 bg-black/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-500" />

                    <p className="text-sm leading-6 text-gray-700 dark:text-gray-300">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Workspace */}
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 p-6 text-white shadow-[0_0_60px_rgba(139,92,246,0.35)]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-xl">
              <Sparkles className="h-6 w-6" />
            </div>

            <h3 className="mt-6 text-2xl font-black">
              AI Workspace
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/80">
              Build scalable AI products with intelligent automation
              and modern workflow management.
            </p>

            <button className="mt-8 flex h-12 items-center justify-center rounded-2xl bg-white px-6 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-white/90">
              Explore Workspace
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}