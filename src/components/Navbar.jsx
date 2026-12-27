
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";

// ================================
// NAVIGATION LINKS
// ================================

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // ================================
  // HANDLE SCROLL & ACTIVE SECTION
  // ================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = document.querySelectorAll("section");
      let current = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionBottom
        ) {
          current = section.getAttribute("id") || "";
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ================================
  // HANDLE NAVIGATION CLICK
  // ================================

  const handleLinkClick = (href) => {
    setMenuOpen(false);

    const element = document.querySelector(href);

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ================================
          MAIN NAVBAR
      ================================= */}

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 100,
        }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF8F3]/95 backdrop-blur-xl border-b border-[#E9E0D2] shadow-sm"
            : "bg-[#FAF8F3]/85 backdrop-blur-lg border-b border-[#E9E0D2]/70"
        }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3 md:px-6 md:py-4">

          {/* LOGO & NAME */}

          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleLinkClick("#home")}
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-[#E9E0D2] group-hover:border-[#8A8175] transition-all duration-300">
              <Image
                src="/logo.jpg"
                alt="Sakuni Logo"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            <h1 className="text-xl md:text-2xl font-bold text-[#292720] tracking-tight">
              Sakuni
              <span className="text-[#8A8175]">.dev</span>
            </h1>
          </motion.div>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === link.href.slice(1)
                    ? "text-[#292720] bg-[#E9E0D2]/70"
                    : "text-[#8A8175] hover:text-[#292720] hover:bg-[#E9E0D2]/40"
                }`}
              >
                {link.name}

                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-4 right-4 h-0.5 bg-[#8A8175] rounded-full"
                    transition={{
                      type: "spring",
                      duration: 0.5,
                    }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* MOBILE MENU BUTTON */}

          <div className="flex md:hidden items-center">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2.5 rounded-full bg-[#E9E0D2]/60 text-[#292720] hover:bg-[#E9E0D2] transition-all"
            >
              {menuOpen ? (
                <FaTimes size={18} />
              ) : (
                <FaBars size={18} />
              )}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* ================================
          MOBILE MENU
      ================================= */}

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* BACKDROP */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#292720]/30 backdrop-blur-sm z-40 md:hidden"
            />

            {/* MOBILE MENU PANEL */}

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 20,
              }}
              className="fixed right-0 top-0 h-full w-72 max-w-[85vw] bg-[#FAF8F3] border-l border-[#E9E0D2] z-50 md:hidden shadow-xl"
            >
              <div className="flex flex-col h-full">

                {/* MOBILE HEADER */}

                <div className="flex flex-col items-center p-6 border-b border-[#E9E0D2]">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#E9E0D2] mb-3">
                    <Image
                      src="/logo.jpg"
                      alt="Sakuni Logo"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <h2 className="text-xl font-bold text-[#292720]">
                    Sakuni
                  </h2>

                  <p className="text-xs text-[#8A8175] mt-1">
                    Full Stack Developer
                  </p>
                </div>

                {/* MOBILE LINKS */}

                <div className="flex-1 flex flex-col p-6 gap-2">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className={`px-4 py-3 rounded-lg text-lg font-medium transition-all duration-300 ${
                        activeSection === link.href.slice(1)
                          ? "bg-[#E9E0D2] text-[#292720] border-l-4 border-[#8A8175]"
                          : "text-[#8A8175] hover:bg-[#E9E0D2]/60 hover:text-[#292720] hover:pl-6"
                      }`}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>

                {/* MOBILE FOOTER */}

                <div className="p-6 border-t border-[#E9E0D2]">
                  <p className="text-xs text-center text-[#8A8175]">
                    © {new Date().getFullYear()} Sakuni.dev
                  </p>
                </div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
