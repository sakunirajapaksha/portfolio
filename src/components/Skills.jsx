
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCode,
  FaDatabase,
  FaTools,
  FaMobileAlt,
  FaLayerGroup,
  FaArrowRight,
  FaLightbulb,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiPrisma,
  SiFlutter,
  SiMysql,
  SiGit,
  SiFigma,
} from "react-icons/si";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  // =========================
  // SKILL CATEGORIES
  // =========================
  const categories = [
    { id: "all", name: "All Skills", icon: FaLayerGroup },
    { id: "frontend", name: "Frontend", icon: FaMobileAlt },
    { id: "backend", name: "Backend", icon: FaCode },
    { id: "database", name: "Database", icon: FaDatabase },
    { id: "tools", name: "Tools", icon: FaTools },
  ];

  // =========================
  // TECHNOLOGY DATA
  // =========================
  const skillsData = [
    // Frontend
    {
      name: "JavaScript",
      icon: SiJavascript,
      category: "frontend",
    },
    {
      name: "TypeScript",
      icon: SiTypescript,
      category: "frontend",
    },
    {
      name: "React.js",
      icon: SiReact,
      category: "frontend",
    },
    {
      name: "Next.js",
      icon: SiNextdotjs,
      category: "frontend",
    },
    {
      name: "Tailwind CSS",
      icon: SiTailwindcss,
      category: "frontend",
    },
    {
      name: "Flutter",
      icon: SiFlutter,
      category: "frontend",
    },

    // Backend
    {
      name: "Node.js",
      icon: SiNodedotjs,
      category: "backend",
    },
    {
      name: "Express.js",
      icon: SiExpress,
      category: "backend",
    },

    // Database
    {
      name: "MongoDB",
      icon: SiMongodb,
      category: "database",
    },
    {
      name: "PostgreSQL",
      icon: SiPostgresql,
      category: "database",
    },
    {
      name: "MySQL",
      icon: SiMysql,
      category: "database",
    },
    {
      name: "Prisma ORM",
      icon: SiPrisma,
      category: "database",
    },

    // Tools
    {
      name: "Git",
      icon: SiGit,
      category: "tools",
    },
    {
      name: "Figma",
      icon: SiFigma,
      category: "tools",
    },
  ];

  // =========================
  // FILTER SKILLS
  // =========================
  const filteredSkills =
    activeCategory === "all"
      ? skillsData
      : skillsData.filter(
          (skill) => skill.category === activeCategory
        );

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#FAF8F3] px-4 py-24 text-[#292720] sm:px-6 lg:px-8"
    >
      {/* =========================
          BACKGROUND DECORATION
      ========================= */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#E9E0D2]/50 blur-3xl" />

      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#E9E0D2]/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* =========================
            SECTION HEADER
        ========================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9D0C4] bg-white/70 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#8A8175]" />

            <span className="text-sm font-medium text-[#6F685F]">
              What I work with
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#292720] md:text-5xl">
            Technical{" "}
            <span className="text-[#8A8175]">Skills</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B8AEA0]" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#777168]">
            Technologies, frameworks, and tools I use to build
            modern web applications and digital solutions.
          </p>
        </motion.div>

        {/* =========================
            SKILL SUMMARY
        ========================= */}
        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">

          {[
            {
              value: skillsData.length,
              label: "Technologies",
              icon: FaCode,
            },
            {
              value: "Frontend",
              label: "Development",
              icon: FaMobileAlt,
            },
            {
              value: "Backend",
              label: "Development",
              icon: FaDatabase,
            },
            {
              value: "Full-Stack",
              label: "Focus",
              icon: FaLayerGroup,
            },
          ].map((item, index) => (
            <motion.div
              key={item.label + index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-[#E3DBD0] bg-white p-5 text-center shadow-sm"
            >
              <item.icon className="mx-auto mb-3 text-xl text-[#8A8175]" />

              <h3 className="text-xl font-bold text-[#292720] sm:text-2xl">
                {item.value}
              </h3>

              <p className="mt-1 text-xs text-[#8A8175] sm:text-sm">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* =========================
            CATEGORY FILTERS
        ========================= */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <motion.button
                key={category.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-[#292720] bg-[#292720] text-[#FAF8F3]"
                    : "border-[#D9D0C4] bg-white text-[#6F685F] hover:border-[#8A8175] hover:bg-[#E9E0D2]/40"
                }`}
              >
                <Icon className="text-sm" />
                {category.name}
              </motion.button>
            );
          })}
        </div>

        {/* =========================
            SKILLS GRID
        ========================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-[#E3DBD0] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#B8AEA0] hover:shadow-md sm:p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9E0D2]/70 transition-colors duration-300 group-hover:bg-[#E9E0D2]">
                  <skill.icon className="text-2xl text-[#6F685F] transition-transform duration-300 group-hover:scale-110" />
                </div>

                <h3 className="font-semibold text-[#292720]">
                  {skill.name}
                </h3>

                <p className="mt-2 text-xs capitalize text-[#8A8175]">
                  {skill.category}
                </p>

                <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[#E9E0D2]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{
                      duration: 0.7,
                      delay: index * 0.05,
                    }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-[#8A8175]"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* =========================
            ALWAYS LEARNING
        ========================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 rounded-2xl border border-[#D9D0C4] bg-[#E9E0D2]/50 p-7 sm:p-8"
        >
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white">
                <FaLightbulb className="text-2xl text-[#8A8175]" />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#292720]">
                  Always Learning
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-6 text-[#6F685F]">
                  Technology never stops evolving. I'm always
                  exploring new tools, improving my skills, and
                  looking for better ways to build solutions.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-full border border-[#D9D0C4] bg-white px-5 py-3 text-sm font-medium text-[#6F685F]">
              Keep Growing
              <FaArrowRight />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
