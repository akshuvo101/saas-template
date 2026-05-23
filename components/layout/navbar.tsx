"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sparkles,
  Moon,
  Sun,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const navLinks = [
  {
    name: "Features",
    href: "/features",
  },
  {
    name: "Pricing",
    href: "/pricing",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  if (!mounted) return null;

  return (
    <>
      <motion.header
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.5,
        }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-black/5 bg-white/75 shadow-[0_10px_50px_rgba(0,0,0,0.06)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#030712]/80"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3"
          >
            <motion.div
              whileHover={{
                rotate: 8,
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
              }}
              className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-500 shadow-[0_0_35px_rgba(139,92,246,0.45)]"
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <Sparkles className="relative z-10 h-5 w-5 text-white" />
            </motion.div>

            <div>
              <h1 className="text-lg font-black tracking-tight text-gray-900 transition-colors duration-300 dark:text-white">
                NeuroFlow
              </h1>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                AI SaaS Platform
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 rounded-full border border-black/5 bg-white/60 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.04] xl:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-500/15 to-cyan-500/15 text-black dark:text-white"
                      : "text-gray-600 hover:bg-black/[0.04] hover:text-black dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {link.name}

                  {isActive && (
                    <motion.div
                      layoutId="navbar-active"
                      className="absolute inset-0 rounded-full border border-violet-500/20"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Theme Toggle */}
            <motion.button
              whileTap={{
                scale: 0.9,
              }}
              whileHover={{
                rotate: darkMode ? 12 : -12,
              }}
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/5 bg-white/60 text-gray-700 shadow-[0_8px_25px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-200 dark:hover:bg-white/10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={darkMode ? "sun" : "moon"}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.5,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.5,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {darkMode ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {/* Sign In */}
            <Link href="/login">
              <Button
                variant="ghost"
                className="h-11 rounded-full border border-black/5 bg-white/60 px-5 text-sm font-medium text-gray-700 shadow-[0_8px_25px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:bg-black/[0.04] hover:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-white"
              >
                Sign In
              </Button>
            </Link>

            {/* CTA */}
            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <Link href="/signup">
                <Button className="group h-11 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 px-6 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)] transition-all duration-300 hover:shadow-[0_0_65px_rgba(34,211,238,0.45)]">
                  Get Started

                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white/60 text-gray-700 shadow-[0_8px_25px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-200 dark:hover:bg-white/10"
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/5 bg-white/60 text-gray-700 shadow-[0_8px_25px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-200 dark:hover:bg-white/10"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={menuOpen ? "close" : "menu"}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.7,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {menuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{
                opacity: 0,
                y: -20,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.25,
              }}
              className="fixed left-4 right-4 top-24 z-50 overflow-hidden rounded-[32px] border border-black/5 bg-white/95 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#030712]/95 md:hidden"
            >
              {/* Mobile Nav */}
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-violet-500/10 to-cyan-500/10 text-black dark:text-white"
                          : "text-gray-700 hover:bg-black/[0.04] hover:text-black dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-white"
                      }`}
                    >
                      {link.name}

                      <ChevronDown className="-rotate-90 h-4 w-4 opacity-60" />
                    </Link>
                  );
                })}
              </nav>

              {/* Divider */}
              <div className="my-6 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/10" />

              {/* Buttons */}
              <div className="flex flex-col gap-3">
               
                  <Button
                    variant="ghost"
                    className="h-12 w-full rounded-2xl border border-black/5 bg-black/[0.03] text-gray-700 hover:bg-black/[0.05] hover:text-black dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-white"
                  >
                  <Link href="/login">Sign In</Link>
                  </Button>
             

               
                  <Button className="group h-12 w-full rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-500 text-sm font-semibold text-white shadow-[0_0_35px_rgba(139,92,246,0.35)]">
                    <Link href="/signup">Get Started</Link>

                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                
              </div>

              {/* Bottom Text */}
              <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
                Build modern AI products faster with NeuroFlow.
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}