
"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaHeart,
  FaArrowUp,
  FaEnvelope,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [mounted, setMounted] = useState(false);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);
      setEmail("");

      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      name: "GitHub",
      url: "https://github.com/sakunirajapaksha",
    },
    {
      icon: FaLinkedin,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sakuni-rajapaksha-964a29264",
    },
    {
      icon: FaEnvelope,
      name: "Email",
      url: "mailto:sakunirajapaksha007@gmail.com",
    },
  ];

  const services = [
    "Web Development",
    "UI/UX Design",
    "API Integration",
  ];

  if (!mounted) {
    return (
      <footer className="bg-[#E9E0D2]/40 border-t border-[#D9D0C4]">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-[#8A8175] text-sm">Loading...</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative overflow-hidden bg-[#FAF8F3] border-t border-[#D9D0C4]">

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#E9E0D2]/40 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-16">

        {/* Main Footer */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* BRAND SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3">

              {/* Logo */}
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#D9D0C4] bg-[#E9E0D2]">
                <Image
                  src="/logo.jpg"
                  alt="Sakuni Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#292720]">
                  Sakuni
                </h3>

                <p className="text-xs text-[#8A8175]">
                  Full Stack Developer
                </p>
              </div>
            </div>

            <p className="text-[#777168] text-sm leading-relaxed">
              Full Stack Developer passionate about building
              modern web experiences that solve real-world problems.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#E9E0D2]/70 border border-[#D9D0C4] flex items-center justify-center hover:bg-[#292720] transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <social.icon className="text-[#6F685F] text-sm group-hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h4 className="text-[#292720] font-bold text-lg relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-[#8A8175] rounded-full" />
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <a
                    href={link.href}
                    className="text-[#777168] hover:text-[#292720] text-sm transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B8AEA0]" />
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h4 className="text-[#292720] font-bold text-lg relative inline-block">
              Services
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-[#8A8175] rounded-full" />
            </h4>

            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-[#777168] text-sm flex items-center gap-3"
                >
                  <FaLaptopCode className="text-[#8A8175] text-sm" />
                  {service}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* NEWSLETTER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h4 className="text-[#292720] font-bold text-lg relative inline-block">
              Newsletter
              <span className="absolute -bottom-2 left-0 w-10 h-0.5 bg-[#8A8175] rounded-full" />
            </h4>

            <p className="text-[#777168] text-sm leading-relaxed">
              Get updates about my latest projects and development journey.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-white border border-[#D9D0C4] focus:border-[#8A8175] focus:ring-2 focus:ring-[#8A8175]/10 outline-none text-[#292720] placeholder:text-[#A39A8E] text-sm transition-all"
                  required
                />

                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#292720] hover:bg-[#514B43] transition-colors"
                >
                  <FaRocket className="text-white text-xs" />
                </button>
              </div>

              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[#53664F] text-xs"
                >
                  Thanks for subscribing!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#D9D0C4] my-8" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-2 text-[#8A8175] text-xs sm:text-sm"
          >
            <span>© {currentYear} Sakuni Rajapaksha.</span>
            <span>All rights reserved.</span>

            <span className="hidden sm:inline">•</span>

            <span className="flex items-center gap-1">
              Made with
              <FaHeart className="text-[#9B7770] text-xs animate-pulse" />
              in Sri Lanka
            </span>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-5 text-xs text-[#8A8175]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#71866D] animate-pulse" />
              <span>Available for work</span>
            </div>

            <div className="flex items-center gap-2">
              <FaLaptopCode className="text-[#8A8175]" />
              <span>Software Development</span>
            </div>
          </motion.div>

          {/* Back To Top */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="flex items-center gap-3 px-5 py-3 rounded-xl bg-[#292720] hover:bg-[#514B43] text-white transition-all duration-300"
          >
            <FaArrowUp className="text-sm" />
            <span className="text-sm font-medium">
              Back to Top
            </span>
          </motion.button>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-xs text-[#A39A8E]">
            Built with{" "}
            <span className="text-[#9B7770]">♥</span>
            {" "}using Next.js, Tailwind CSS, and Framer Motion.
            Deployed on Vercel.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
