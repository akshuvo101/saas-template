"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Sparkles,
  BarChart3,
  Bot,
  ShieldCheck,
  Zap,
  Activity,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-24 pt-36 transition-colors duration-300 dark:bg-[#020617] lg:px-8">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.12),transparent_35%)] dark:bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.18),transparent_35%)]" />

      <div className="absolute left-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

      <div className="absolute bottom-0 right-0 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/20" />

      <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <div>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 shadow-sm dark:border-white/10 dark:bg-white/5"
          >
            <Sparkles className="h-4 w-4 text-violet-500" />

            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
              Next Generation AI SaaS Platform
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl text-5xl font-black leading-tight tracking-tight text-gray-900 dark:text-white md:text-6xl xl:text-7xl"
          >
            Automate Your
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              AI Workflow
            </span>
            <br />
            With Smart Insights
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-7 max-w-xl text-lg leading-8 text-gray-600 dark:text-gray-400"
          >
            Launch faster with AI-powered automation, intelligent
            analytics, and seamless collaboration tools designed for
            startups, agencies, and modern SaaS businesses.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button className="group h-12 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-8 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(139,92,246,0.35)] transition-all duration-300 hover:scale-[1.03]">
              Start Building

              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              className="h-12 rounded-full border-gray-200 bg-white px-8 text-sm font-medium text-gray-800 shadow-sm hover:bg-gray-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              <Play className="mr-2 h-4 w-4" />
              Live Preview
            </Button>
          </motion.div>

          {/* User Stats */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-14 flex flex-wrap gap-10"
          >
            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                120K+
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Global Users
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                98%
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Automation Accuracy
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                24/7
              </h3>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                AI Monitoring
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Main Dashboard */}
          <div className="relative overflow-hidden rounded-[36px] border border-gray-200 bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  AI Dashboard
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Smart automation overview
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
                <Activity className="h-4 w-4" />
                Active
              </div>
            </div>

            {/* Mock Analytics */}
            <div className="mb-6 rounded-3xl border border-gray-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 dark:border-white/10 dark:from-violet-500/10 dark:via-transparent dark:to-cyan-500/10">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Revenue Growth
                  </p>

                  <h2 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
                    +245%
                  </h2>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 p-3 text-white shadow-lg">
                  <Zap className="h-5 w-5" />
                </div>
              </div>

              {/* Graph */}
              <div className="flex h-44 items-end gap-3">
                <div className="h-[35%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-fuchsia-500" />

                <div className="h-[55%] w-full rounded-t-2xl bg-gradient-to-t from-fuchsia-500 to-cyan-500" />

                <div className="h-[48%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-cyan-500" />

                <div className="h-[80%] w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-violet-500" />

                <div className="h-[65%] w-full rounded-t-2xl bg-gradient-to-t from-violet-500 to-fuchsia-500" />

                <div className="h-[92%] w-full rounded-t-2xl bg-gradient-to-t from-cyan-500 to-fuchsia-500" />
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                <Bot className="mb-3 h-6 w-6 text-violet-500" />

                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                  AI Assistant
                </h4>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Smart business automation
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                <BarChart3 className="mb-3 h-6 w-6 text-cyan-500" />

                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Analytics
                </h4>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Deep real-time insights
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5">
                <ShieldCheck className="mb-3 h-6 w-6 text-fuchsia-500" />

                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Security
                </h4>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enterprise-grade safety
                </p>
              </div>
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="absolute -left-10 top-10 hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-[#111827]/90 lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-green-500" />

              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  AI Task Completed
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  2 sec ago
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Floating Card */}
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="absolute -bottom-8 right-0 hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-xl dark:border-white/10 dark:bg-[#111827]/90 lg:block"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Monthly Growth
            </p>

            <h3 className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
              +32.8%
            </h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}