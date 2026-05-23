"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Play,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-fuchsia-500/10 blur-3xl dark:bg-fuchsia-500/20" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
          }}
          className="relative overflow-hidden rounded-[40px] border border-gray-200 bg-gradient-to-br from-violet-500/[0.08] via-white to-cyan-500/[0.08] p-10 shadow-[0_20px_80px_rgba(0,0,0,0.08)] backdrop-blur-2xl dark:border-white/10 dark:from-violet-500/[0.12] dark:via-white/[0.03] dark:to-cyan-500/[0.12] lg:p-16"
        >
          {/* Floating Glow */}
          <div className="absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative z-10">
            {/* Top Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
                <Sparkles className="h-4 w-4 text-violet-500" />

                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  Start Building Today
                </span>
              </div>
            </div>

            {/* Heading */}
            <div className="mx-auto mt-8 max-w-4xl text-center">
              <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl md:leading-[1.1]">
                Ready To Build
                <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                  {" "}
                  Smarter AI Products?
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-400">
                Launch production-ready AI SaaS applications faster with
                modern UI, automation workflows, analytics, and scalable
                infrastructure.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button className="group h-14 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-8 text-sm font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_60px_rgba(34,211,238,0.45)]">
                Start Free Trial

                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>

              <Button
                variant="outline"
                className="h-14 rounded-full border-gray-200 bg-white/80 px-8 text-sm font-semibold text-gray-900 backdrop-blur-xl hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <Play className="mr-2 h-4 w-4" />

                Book Demo
              </Button>
            </div>

            {/* Bottom Stats */}
            <div className="mt-14 flex flex-wrap items-center justify-center gap-8">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white/70 px-5 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <div className="flex -space-x-2">
                  <div className="h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-violet-500 to-fuchsia-500" />

                  <div className="h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-cyan-500 to-blue-500" />

                  <div className="h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br from-emerald-500 to-teal-500" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    50,000+ Users
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Growing startups worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white/70 px-5 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    4.9/5 Rating
                  </p>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Trusted by modern teams
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white/70 px-5 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  Enterprise Ready
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Security & scalability built-in
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Blur */}
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}