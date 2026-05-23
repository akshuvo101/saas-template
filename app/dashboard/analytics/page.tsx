"use client";

import { motion } from "framer-motion";

import {
  TrendingUp,
  DollarSign,
  Users,
  Activity,
  ArrowUpRight,
  ArrowRight,
  BrainCircuit,
  Download,
  Calendar,
  BarChart3,
  Globe,
  Sparkles,
} from "lucide-react";

const analyticsStats = [
  {
    title: "Revenue Growth",
    value: "+28.4%",
    growth: "+12.4%",
    icon: TrendingUp,
  },
  {
    title: "Monthly Revenue",
    value: "$48.2K",
    growth: "+8.2%",
    icon: DollarSign,
  },
  {
    title: "New Users",
    value: "4,892",
    growth: "+18.1%",
    icon: Users,
  },
  {
    title: "Engagement",
    value: "89%",
    growth: "+4.6%",
    icon: Activity,
  },
];

const trafficSources = [
  {
    name: "Organic Search",
    value: "48%",
  },
  {
    name: "Social Media",
    value: "26%",
  },
  {
    name: "Direct Traffic",
    value: "18%",
  },
  {
    name: "Referral",
    value: "8%",
  },
];

const activities = [
  "AI workflow completed successfully",
  "Revenue target exceeded this week",
  "New enterprise customer onboarded",
  "Platform engagement increased by 18%",
];

export default function AnalyticsPage() {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
            Analytics Dashboard
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Track growth, performance and AI business insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex h-11 items-center gap-2 rounded-2xl border border-black/5 bg-white/70 px-4 text-sm font-medium text-gray-700 shadow-sm backdrop-blur-2xl transition-all hover:bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:hover:bg-white/[0.06]">
            <Calendar className="h-4 w-4" />
            Last 30 Days
          </button>

          <button className="flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-5 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.35)]">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {analyticsStats.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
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

            <div className="mt-5 flex items-center justify-between">
              <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-500">
                <ArrowUpRight className="h-4 w-4" />
                {item.growth}
              </div>

              <span className="text-xs text-gray-500 dark:text-gray-400">
                This month
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 xl:grid-cols-3">
        {/* Performance */}
        <div className="xl:col-span-2 rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                Performance Overview
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Revenue and platform analytics performance.
              </p>
            </div>

            <button className="flex items-center gap-2 text-sm font-semibold text-violet-500">
              Full Report
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Fake Chart */}
          <div className="relative mt-8 h-[340px] overflow-hidden rounded-[28px] border border-violet-500/10 bg-gradient-to-br from-violet-500/10 via-fuchsia-500/5 to-cyan-500/10 p-6">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px]" />

            <div className="relative flex h-full items-end justify-between gap-3">
              {[45, 65, 40, 90, 70, 85, 60, 95, 75, 100].map(
                (height, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: index * 0.05 }}
                    className="w-full rounded-t-2xl bg-gradient-to-t from-violet-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_25px_rgba(139,92,246,0.35)]"
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="space-y-6">
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <BrainCircuit className="h-6 w-6 text-violet-500" />
              </div>

              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white">
                  AI Insights
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Smart analytics summary
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {activities.map((item) => (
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

          {/* Traffic Sources */}
          <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                <Globe className="h-5 w-5 text-violet-500" />
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 dark:text-white">
                  Traffic Sources
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  User acquisition channels
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {trafficSources.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.name}
                    </span>

                    <span className="text-sm font-semibold text-violet-500">
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                    <div
                      style={{ width: item.value }}
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Conversion */}
        <div className="rounded-[32px] border border-black/5 bg-white/70 p-6 shadow-sm backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                Conversion Metrics
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Sales and engagement conversion rates.
              </p>
            </div>

            <BarChart3 className="h-6 w-6 text-violet-500" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5">
            {[
              {
                title: "Sales",
                value: "84%",
              },
              {
                title: "Retention",
                value: "91%",
              },
              {
                title: "Growth",
                value: "68%",
              },
              {
                title: "ROI",
                value: "122%",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-black/[0.02] p-5 dark:bg-white/[0.03]"
              >
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.title}
                </p>

                <h4 className="mt-2 text-2xl font-black text-gray-900 dark:text-white">
                  {item.value}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 p-6 text-white shadow-[0_0_60px_rgba(139,92,246,0.35)]">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-xl">
            <Sparkles className="h-6 w-6" />
          </div>

          <h3 className="mt-6 text-2xl font-black">
            AI Recommendation Engine
          </h3>

          <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
            Our AI detected a 24% increase opportunity in customer retention.
            Optimize onboarding workflows to maximize growth.
          </p>

          <button className="mt-8 flex h-12 items-center justify-center rounded-2xl bg-white px-6 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-white/90">
            Optimize Now
          </button>
        </div>
      </div>
    </section>
  );
}