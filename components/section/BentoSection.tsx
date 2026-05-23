"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  Sparkles,
  Workflow,
  ShieldCheck,
  Globe,
  ArrowUpRight,
} from "lucide-react";

export default function BentoSection() {
  return (
    <section
      className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]"
      id="solutions"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />

        <div className="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/20" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
            <Sparkles className="h-4 w-4 text-violet-500" />

            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Smart AI Workspace
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Built For Modern
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              AI Teams
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Everything you need to automate workflows, analyze
            performance, collaborate with teams, and scale AI products.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {/* Large Analytics Card */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03] lg:col-span-2"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10">
                    <BarChart3 className="h-7 w-7 text-violet-500" />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Real-time Analytics
                  </h3>

                  <p className="mt-3 max-w-lg text-gray-600 dark:text-gray-400">
                    Track AI performance, engagement, revenue, and
                    workflow efficiency with advanced insights.
                  </p>
                </div>

                <ArrowUpRight className="hidden h-8 w-8 text-gray-400 lg:block" />
              </div>

              {/* Fake Chart */}
              <div className="mt-10 rounded-3xl border border-gray-200 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-6 dark:border-white/10">
                <div className="flex h-56 items-end gap-4">
                  <div className="h-[35%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-fuchsia-500" />

                  <div className="h-[55%] w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-blue-500" />

                  <div className="h-[45%] w-full rounded-t-2xl bg-gradient-to-t from-fuchsia-500 to-pink-500" />

                  <div className="h-[80%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-cyan-500" />

                  <div className="h-[65%] w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-emerald-500" />

                  <div className="h-[90%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-fuchsia-500" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Assistant */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10">
                <Bot className="h-7 w-7 text-cyan-500" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                AI Assistant
              </h3>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Smart chatbot automation with instant responses and AI
                generated suggestions.
              </p>

              {/* Chat UI */}
              <div className="mt-8 space-y-4">
                <div className="rounded-2xl bg-gray-100 p-4 text-sm text-gray-700 dark:bg-white/5 dark:text-gray-300">
                  Generate marketing report
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 p-4 text-sm text-white">
                  Report generated successfully ✨
                </div>
              </div>
            </div>
          </motion.div>

          {/* Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                <Workflow className="h-7 w-7 text-emerald-500" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Workflow Builder
              </h3>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Build scalable automations visually using drag-and-drop
                pipelines.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                  Trigger Event
                </div>

                <div className="ml-8 h-8 w-[2px] bg-gradient-to-b from-violet-500 to-cyan-500" />

                <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                  AI Processing
                </div>
              </div>
            </div>
          </motion.div>

          {/* Integrations */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10">
                <Globe className="h-7 w-7 text-fuchsia-500" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Integrations
              </h3>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                Connect with your favorite platforms and AI tools.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "OpenAI",
                  "GitHub",
                  "Slack",
                  "Stripe",
                  "Vercel",
                ].map((tool) => (
                  <div
                    key={tool}
                    className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-8 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.03] lg:col-span-2"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10">
                  <ShieldCheck className="h-7 w-7 text-violet-500" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Enterprise Security
                </h3>

                <p className="mt-4 max-w-xl text-gray-600 dark:text-gray-400">
                  Built with advanced encryption, role management,
                  secure APIs, and enterprise-grade monitoring systems.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/5">
                  <h4 className="text-3xl font-black text-gray-900 dark:text-white">
                    99.9%
                  </h4>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Uptime
                  </p>
                </div>

                <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/5">
                  <h4 className="text-3xl font-black text-gray-900 dark:text-white">
                    256-bit
                  </h4>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Encryption
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}