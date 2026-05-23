"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Activity,
  FolderKanban,
  TrendingUp,
  Cpu,
  Rocket,
  Clock3,
  CircleDollarSign,
  Users,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Revenue",
    value: "$24.8K",
    growth: "+12.5%",
    icon: CircleDollarSign,
  },
  {
    title: "Active Users",
    value: "12.4K",
    growth: "+8.2%",
    icon: Users,
  },
  {
    title: "AI Workflows",
    value: "148",
    growth: "+18.4%",
    icon: Cpu,
  },
  {
    title: "Conversion Rate",
    value: "8.24%",
    growth: "+4.1%",
    icon: TrendingUp,
  },
];

const activities = [
  {
    title: "New AI workflow generated",
    time: "2 minutes ago",
  },
  {
    title: "Team member invited",
    time: "18 minutes ago",
  },
  {
    title: "Analytics report updated",
    time: "1 hour ago",
  },
  {
    title: "Payment completed",
    time: "3 hours ago",
  },
];

const projects = [
  {
    name: "AI Content Generator",
    progress: "78%",
    status: "In Progress",
  },
  {
    name: "Smart Analytics",
    progress: "92%",
    status: "Completed",
  },
  {
    name: "Voice Assistant",
    progress: "64%",
    status: "Processing",
  },
];

export default function DashboardPage() {
  return (
    <section className="relative">
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <main>
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 p-6 text-white shadow-lg sm:p-8"
          >
            <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm backdrop-blur-xl">
                <BrainCircuit className="h-4 w-4" />
                AI Powered Workspace
              </div>

              <h2 className="mt-6 text-2xl font-black leading-tight sm:text-4xl">
                Build modern AI products beautifully.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">
                Minimal, elegant and scalable AI dashboard experience for SaaS
                teams and modern products.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="h-11 rounded-2xl bg-white px-5 font-semibold text-black hover:bg-white/90">
                  Explore Platform
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-white/20 bg-white/10 px-5 text-white backdrop-blur-xl hover:bg-white/20"
                >
                  View Analytics
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-black/5 bg-white/70 p-4 shadow-sm backdrop-blur-2xl transition-transform duration-200 hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>

                    <h3 className="mt-3 text-2xl font-black">{item.value}</h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                    <item.icon className="h-5 w-5 text-violet-500" />
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                  <ArrowUpRight className="h-4 w-4" />
                  {item.growth}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            {/* Projects */}
            <div className="xl:col-span-2 rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">Active Projects</h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Latest AI workflows and products.</p>
                </div>

                <button className="text-sm font-medium text-violet-500">View All</button>
              </div>

              <div className="mt-6 space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-3xl border border-black/5 bg-black/[0.02] p-5 transition-all duration-300 hover:border-violet-500/20 hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                            <FolderKanban className="h-5 w-5 text-violet-500" />
                          </div>

                          <div>
                            <h4 className="font-semibold">{project.name}</h4>

                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{project.status}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-sm font-semibold text-violet-500">{project.progress}</div>

                        <button className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/[0.04] transition-all duration-300 hover:bg-black/[0.08] dark:bg-white/[0.05] dark:hover:bg-white/[0.08]">
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" style={{ width: project.progress }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black">Recent Activity</h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Live platform updates.</p>
                </div>

                <Clock3 className="h-5 w-5 text-violet-500" />
              </div>

              <div className="mt-6 space-y-5">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                      <Activity className="h-4 w-4 text-violet-500" />
                    </div>

                    <div className="flex-1">
                      <p className="font-medium">{activity.title}</p>

                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Card */}
              <div className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                    <Rocket className="h-5 w-5" />
                  </div>

                  <div>
                    <h4 className="font-bold">Scale Faster</h4>

                    <p className="text-sm text-white/70">Grow your AI business.</p>
                  </div>
                </div>

                <Button className="mt-4 h-11 w-full rounded-2xl bg-white text-black hover:bg-white/90">Explore Features</Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}