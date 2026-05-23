"use client";

import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Designer",
    company: "Nova Labs",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    review:
      "This AI SaaS template completely transformed our product launch workflow. Beautiful UI and incredibly scalable.",
  },
  {
    name: "Michael Chen",
    role: "Founder",
    company: "Pixel AI",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    review:
      "The design quality feels premium. The Bento sections and animations helped us impress investors instantly.",
  },
  {
    name: "Emily Carter",
    role: "Marketing Lead",
    company: "Flowstack",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
    review:
      "Super clean architecture with amazing responsiveness. Dark mode looks absolutely stunning.",
  },
  {
    name: "Daniel Lee",
    role: "Frontend Engineer",
    company: "CloudSync",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    review:
      "This template saved us weeks of development time. Modern, fast, and production-ready.",
  },
  {
    name: "Sophia Martinez",
    role: "Startup Founder",
    company: "NextEdge",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
    review:
      "One of the best SaaS templates I’ve ever used. The UI polish is on another level.",
  },
  {
    name: "James Walker",
    role: "Creative Director",
    company: "Visionary Studio",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=400",
    review:
      "Animations are smooth, layout feels modern, and the light/dark mode support is excellent.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white py-24 dark:bg-[#030712]"
    >
      {/* Background Glow */}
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
              Trusted By Modern Teams
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white md:text-6xl">
            Loved By
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Developers & Startups
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Thousands of teams use our AI SaaS platform to build,
            automate, and scale modern digital experiences.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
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
              className="group relative overflow-hidden rounded-[32px] border border-gray-200 bg-white/80 p-7 shadow-[0_10px_50px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 hover:border-violet-500/20 hover:shadow-[0_20px_70px_rgba(139,92,246,0.18)] dark:border-white/10 dark:bg-white/[0.03]"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative z-10">
                {/* Top */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-14 w-14 rounded-full object-cover ring-2 ring-violet-500/20"
                    />

                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h3>

                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.role}
                      </p>

                      <p className="text-sm font-medium text-violet-500">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <Quote className="h-8 w-8 text-violet-500/20" />
                </div>

                {/* Stars */}
                <div className="mt-6 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
                  “{testimonial.review}”
                </p>
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 rounded-[32px] border border-transparent transition-all duration-500 group-hover:border-violet-500/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}