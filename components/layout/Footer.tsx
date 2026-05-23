"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
   Globe,
  Send,
  Briefcase,
  Palette,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = {
  Product: [
    "Features",
    "Pricing",
    "Integrations",
    "API",
  ],
  Company: [
    "About",
    "Careers",
    "Blog",
    "Contact",
  ],
  Resources: [
    "Documentation",
    "Help Center",
    "Community",
    "Privacy Policy",
  ],
};

const socialLinks = [
  {
    icon: Globe,
    href: "#",
  },
  {
    icon: Send,
    href: "#",
  },
  {
    icon: Briefcase,
    href: "#",
  },
  {
    icon: Palette,
    href: "#",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gray-200 bg-white py-20 dark:border-white/10 dark:bg-[#030712]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-violet-500/10 blur-3xl dark:bg-violet-500/20" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/20" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          {/* Left Side */}
          <div>
            {/* Logo */}
            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_30px_rgba(139,92,246,0.35)]">
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <div>
                <h3 className="text-xl font-black tracking-tight text-gray-900 dark:text-white">
                  NeuroFlow
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  AI SaaS Platform
                </p>
              </div>
            </Link>

            {/* Description */}
            <p className="mt-6 max-w-md text-base leading-8 text-gray-600 dark:text-gray-400">
              Build modern AI-powered SaaS applications with scalable
              infrastructure, automation workflows, analytics, and
              beautiful UI experiences.
            </p>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{
                      y: -4,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-violet-500/20 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)] dark:border-white/10 dark:bg-white/5"
                  >
                    <Icon className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Side */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Footer Links */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                  {title}
                </h4>

                <ul className="mt-5 space-y-4">
                  {links.map((link) => (
                    <li key={link}>
                      <Link
                        href="#"
                        className="text-sm text-gray-600 transition-colors duration-300 hover:text-violet-500 dark:text-gray-400 dark:hover:text-violet-400"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter */}
            <div className="sm:col-span-2 lg:col-span-1">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white">
                Newsletter
              </h4>

              <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-400">
                Subscribe to receive product updates, AI news, and
                exclusive early access.
              </p>

              <div className="mt-5 space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="h-12 rounded-2xl border-gray-200 bg-white/80 text-gray-900 placeholder:text-gray-400 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-gray-500"
                />

                <Button className="group h-12 w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(34,211,238,0.35)]">
                  Subscribe

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-20 flex flex-col items-center justify-between gap-5 border-t border-gray-200 pt-8 dark:border-white/10 md:flex-row">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2026 NeuroFlow. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-sm text-gray-500 transition-colors duration-300 hover:text-violet-500 dark:text-gray-400 dark:hover:text-violet-400"
            >
              Terms
            </Link>

            <Link
              href="#"
              className="text-sm text-gray-500 transition-colors duration-300 hover:text-violet-500 dark:text-gray-400 dark:hover:text-violet-400"
            >
              Privacy
            </Link>

            <Link
              href="#"
              className="text-sm text-gray-500 transition-colors duration-300 hover:text-violet-500 dark:text-gray-400 dark:hover:text-violet-400"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}