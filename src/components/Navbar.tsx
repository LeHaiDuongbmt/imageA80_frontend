"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Results", href: "#results" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-strong py-3 shadow-2xl shadow-purple-500/5" : "py-5 bg-transparent"}`}
      data-design-id="navbar"
    >
      <div className="container mx-auto flex items-center justify-between px-6" data-design-id="navbar-content">
        <a href="/" className="flex items-center gap-2.5 group" data-design-id="navbar-logo">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-shadow" data-design-id="navbar-logo-icon">
            A
          </div>
          <span className="text-lg font-semibold tracking-tight" data-design-id="navbar-logo-text">
            Model <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">A80</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8" data-design-id="navbar-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors duration-300 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gradient-to-r after:from-purple-400 after:to-cyan-400 hover:after:w-full after:transition-all after:duration-300"
              data-design-id={`navbar-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm px-5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
            data-design-id="navbar-cta"
          >
            Get in Touch
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          data-design-id="navbar-mobile-toggle"
        >
          <span className={`block w-5 h-[2px] bg-white/80 transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
          <span className={`block w-5 h-[2px] bg-white/80 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-[2px] bg-white/80 transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong mt-2 mx-4 rounded-xl overflow-hidden"
            data-design-id="navbar-mobile-menu"
          >
            <div className="flex flex-col p-4 gap-3" data-design-id="navbar-mobile-links">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-white/70 hover:text-white py-2 px-3 rounded-lg hover:bg-white/5 transition-all"
                  data-design-id={`navbar-mobile-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </a>
              ))}
              {/* biome-ignore lint/a11y/useValidAnchor: anchor with hash navigation */}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-center px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-purple-500 text-white mt-1"
                data-design-id="navbar-mobile-cta"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}