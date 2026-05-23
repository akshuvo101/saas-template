"use client";

import { motion } from "framer-motion";
import {
  Bot,
  ShieldCheck,
  Zap,
  BarChart3,
  Sparkles,
  Workflow,
  Database,
  Globe,
} from "lucide-react";

const features = [
  {
    title: "AI Automation",
    description:
      "Automate repetitive workflows using advanced AI-powered task management.",
    icon: Bot,
    gradient:
      "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    iconColor: "text-violet-500",
  },
  {
    title: "Smart Analytics",
    description:
      "Track performance with real-time insights and advanced reporting tools.",
    icon: BarChart3,
    gradient:
      "from-cyan-500/20 via-blue-500/10 to-transparent",
    iconColor: "text-cyan-500",
  },
  {
    title: "Enterprise Security",
    description:
      "Protect your business with enterprise-grade encryption and monitoring.",
    icon: ShieldCheck,
    gradient:
      "from-fuchsia-500/20 via-pink-500/10 to-transparent",
    iconColor: "text-fuchsia-500",
  },
  {
    title: "Lightning Performance",
    description:
      "Built for speed with optimized infrastructure and modern architecture.",
    icon: Zap,
    gradient:
      "from-yellow-500/20 via-orange-500/10 to-transparent",
    iconColor: "text-yellow-500",
  },
  {
    title: "Global Integrations",
    description:
      "Connect seamlessly with OpenAI, Slack, Stripe, GitHub, and more.",
    icon: Globe,
    gradient:
      "from-emerald-500/20 via-teal-500/10 to-transparent",
    iconColor: "text-emerald-500",
  },
  {
    title: "Workflow Builder",
    description:
      "Create scalable workflows visually with drag-and-drop automation.",
    icon: Workflow,
    gradient:
      "from-indigo-500/20 via-violet-500/10 to-transparent",
    iconColor: "text-indigo-500",
  },
  {
    title: "Cloud Database",
    description:
      "Secure cloud storage with real-time sync and ultra-fast data access.",
    icon: Database,
    gradient:
      "from-sky-500/20 via-cyan-500/10 to-transparent",
    iconColor: "text-sky-500",
  },
  {
    title: "AI Recommendations",
    description:
      "Get personalized AI suggestions to improve productivity and growth.",
    icon: Sparkles,
    gradient:
      "from-pink-500/20 via-rose-500/10 to-transparent",
    iconColor: "text-pink-500",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]"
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
              Powerful AI Features
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Everything You Need To Build
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Modern SaaS Apps
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Launch scalable AI products faster with premium UI,
            automation tools, real-time analytics, and enterprise-ready
            infrastructure.
          </p>
        </motion.div>

        {/* Features */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="group relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white/80 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl transition-all duration-500 hover:border-violet-500/20 hover:shadow-[0_20px_70px_rgba(139,92,246,0.18)] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
              >
                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${feature.gradient}`}
                />

                {/* Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 dark:bg-white/[0.02]" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 shadow-sm transition-all duration-300 group-hover:scale-110 dark:border-white/10 dark:bg-white/5">
                    <Icon
                      className={`h-7 w-7 transition-transform duration-300 group-hover:rotate-3 ${feature.iconColor}`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-3xl border border-transparent transition-all duration-500 group-hover:border-violet-500/20" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}