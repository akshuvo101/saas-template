
import Footer from "@/components/layout/Footer";

import Link from "next/link";

import {
  Calendar,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";

const blogs = [
  {
    title: "How AI Automation Is Transforming SaaS Products",
    description:
      "Discover how modern startups are using AI to improve productivity and growth.",
    date: "May 20, 2026",
    category: "AI",
  },
  {
    title: "Building Scalable AI Workflows With Next.js",
    description:
      "Learn how to create high-performance SaaS platforms using Next.js and AI.",
    date: "May 15, 2026",
    category: "Development",
  },
  {
    title: "The Future Of AI SaaS Templates",
    description:
      "Why premium AI templates are becoming one of the fastest-growing digital products.",
    date: "May 10, 2026",
    category: "Business",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white transition-colors duration-300 dark:bg-[#030712]">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-24 pt-36 lg:px-8">
        {/* Background Glow */}
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 dark:border-white/10 dark:bg-white/5">
              <Sparkles className="h-4 w-4 text-violet-500" />

              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                Latest Articles
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
              Insights & AI
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                {" "}
                Trends
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
              Explore modern SaaS design, AI automation, startup growth,
              and Next.js development insights.
            </p>
          </div>

          {/* Blog Grid */}
          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {blogs.map((blog) => (
              <div
                key={blog.title}
                className="group overflow-hidden rounded-[32px] border border-gray-200 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)] dark:border-white/10 dark:bg-white/5"
              >
                {/* Category */}
                <div className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300">
                  {blog.category}
                </div>

                {/* Date */}
                <div className="mt-5 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4" />

                  {blog.date}
                </div>

                {/* Title */}
                <h2 className="mt-5 text-2xl font-bold leading-tight text-gray-900 transition-colors duration-300 group-hover:text-violet-500 dark:text-white">
                  {blog.title}
                </h2>

                {/* Description */}
                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
                  {blog.description}
                </p>

                {/* Button */}
                <Link
                  href="#"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-500 transition-all duration-300 hover:gap-3"
                >
                  Read Article

                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}