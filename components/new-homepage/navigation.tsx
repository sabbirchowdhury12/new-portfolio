"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center px-4 sm:px-8 py-6 max-w-7xl mx-auto">
        <h1 className="text-white text-xl sm:text-2xl font-['Playfair_Display']">
          Sabbir Chowdhury
        </h1>

        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white hover:opacity-80 transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-white hover:opacity-80 transition lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link
            href="/project"
            className="bg-white text-[#BE5F47] px-4 py-2 rounded-full hover:opacity-90 transition text-sm"
          >
            Projects
          </Link>
          <Link
            href="/automation"
            className="hidden lg:inline-block bg-white/10 text-white px-4 py-2 rounded-full hover:bg-white/20 transition text-sm border border-white/20"
          >
            Automation
          </Link>
          <Link
            href="/blog"
            className="bg-white/10 text-white px-4 py-2 rounded-full hover:bg-white/20 transition text-sm border border-white/20"
          >
            Blog
          </Link>
          <Link
            href="/learn"
            className="bg-white/10 text-white px-4 py-2 rounded-full hover:bg-white/20 transition text-sm border border-white/20"
          >
            Learn
          </Link>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="px-4 sm:px-8 pb-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-white/90 hover:text-white transition text-lg font-['Playfair_Display']"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/project"
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-white transition text-lg font-['Playfair_Display']"
              >
                Projects
              </Link>
              <Link
                href="/automation"
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-white transition text-lg font-['Playfair_Display']"
              >
                Automation
              </Link>
              <Link
                href="/blog"
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-white transition text-lg font-['Playfair_Display']"
              >
                Blog
              </Link>
              <Link
                href="/learn"
                onClick={() => setIsMenuOpen(false)}
                className="text-white/90 hover:text-white transition text-lg font-['Playfair_Display']"
              >
                Learn
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
