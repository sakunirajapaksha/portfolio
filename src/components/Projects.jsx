
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiStripe,
  SiSocketdotio,
} from "react-icons/si";
import { DiCss3, DiHtml5 } from "react-icons/di";
import { TbBrandFlutter } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io";
import Image from "next/image";

// =========================
// PROJECT DATA
// =========================
const projects = [
  {
    id: 1,
    title: "DJ Client Web Application",
    description:
      "A booking platform for DJs and event organizers with availability management, secure payments, and booking features.",
    image: "/projects/dj-booking.jpg",
    emoji: "🎧",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Stripe",
      "Socket.io",
    ],
    github:
      "https://github.com/sakunirajapaksha/DJ_CLIENT_WEB_APPLICATION.git",
    features: [
      "Booking management",
      "Availability calendar",
      "Payment integration",
      "DJ portfolio management",
      "Reviews and ratings",
    ],
    category: "fullstack",
  },
  {
    id: 2,
    title: "Seat Reservation Web Application",
    description:
      "A MERN-based reservation system with interactive seat selection, booking management, and user authentication.",
    image: "/projects/seat-reservation.jpg",
    emoji: "💺",
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
      "Socket.io",
    ],
    github:
      "https://github.com/sakunirajapaksha/Seat_Resevation_System.git",
    features: [
      "Interactive seat selection",
      "Real-time availability",
      "User authentication",
      "Booking history",
      "Email confirmation",
    ],
    category: "fullstack",
  },
  {
    id: 3,
    title: "AI Chatbot Assistant",
    description:
      "An AI-powered chatbot application designed to answer questions and support natural conversations.",
    image: "/projects/ai-chatbot.jpg",
    emoji: "🤖",
    tech: [
      "React.js",
      "Node.js",
      "OpenAI API",
      "Express.js",
      "Socket.io",
    ],
    github:
      "https://github.com/sakunirajapaksha/AI_Chatboat.git",
    features: [
      "AI-powered conversations",
      "Conversation history",
      "Typing indicators",
      "Customizable responses",
    ],
    category: "ai",
  },
  {
    id: 4,
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio showcasing development skills, projects, and professional experience.",
    image: "/projects/portfolio.jpg",
    emoji: "💼",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Email.js",
    ],
    github:
      "https://github.com/sakunirajapaksha/portfolio.git",
    features: [
      "Responsive design",
      "Smooth animations",
      "Project showcase",
      "Contact section",
      "SEO setup",
    ],
    category: "frontend",
  },
  {
    id: 5,
    title: "Cafe Website",
    description:
      "A responsive cafe website showcasing menu items, services, gallery, and contact information.",
    image: "/projects/cafe-website.jpg",
    emoji: "☕",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github:
      "https://github.com/sakunirajapaksha/Cafewebsite.git",
    features: [
      "Responsive layout",
      "Interactive menu",
      "Contact section",
      "Location map",
      "Gallery",
    ],
    category: "frontend",
  },
  {
    id: 6,
    title: "Task Manager App",
    description:
      "A Flutter-based task management application for organizing tasks, categories, and due dates.",
    image: "/projects/task-manager.jpg",
    emoji: "✅",
    tech: ["Flutter", "Dart", "SQLite", "Firebase"],
    github:
      "https://github.com/sakunirajapaksha/task_app.git",
    features: [
      "Task creation",
      "Task organization",
      "Due dates",
      "Reminders",
      "Data synchronization",
    ],
    category: "frontend",
  },
];

// =========================
// PROJECT CATEGORIES
// =========================
const categories = [
  { id: "all", name: "All Projects" },
  { id: "fullstack", name: "Full Stack" },
  { id: "frontend", name: "Frontend" },
  { id: "ai", name: "AI Projects" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");

  // =========================
  // FILTER PROJECTS
  // =========================
  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  // =========================
  // UNIQUE TECHNOLOGIES
  // =========================
  const uniqueTechnologies = [
    ...new Set(projects.flatMap((project) => project.tech)),
  ];

  // =========================
  // TECHNOLOGY ICONS
  // =========================
  const technologyIcons = {
    MongoDB: SiMongodb,
    "Express.js": SiExpress,
    "React.js": SiReact,
    "Node.js": SiNodedotjs,
    Stripe: SiStripe,
    "Socket.io": SiSocketdotio,
    "Tailwind CSS": SiTailwindcss,
    HTML5: DiHtml5,
    CSS3: DiCss3,
    JavaScript: IoLogoJavascript,
    Flutter: TbBrandFlutter,
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#FAF8F3] px-4 py-24 text-[#292720] sm:px-6 lg:px-8"
    >
      {/* =========================
          BACKGROUND DECORATION
      ========================= */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#E9E0D2]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#E9E0D2]/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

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
              A selection of my work
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#292720] md:text-5xl">
            Featured{" "}
            <span className="text-[#8A8175]">Projects</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B8AEA0]" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#777168]">
            Explore some of the projects I've worked on, the
            technologies I've used, and the solutions I've built.
          </p>
        </motion.div>

        {/* =========================
            PROJECT SUMMARY
        ========================= */}
        <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            {
              value: projects.length,
              label: "Projects Showcased",
            },
            {
              value: uniqueTechnologies.length,
              label: "Technologies Used",
            },
            {
              value: categories.length - 1,
              label: "Project Categories",
            },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-[#E3DBD0] bg-white p-5 text-center shadow-sm"
            >
              <h3 className="text-2xl font-bold text-[#292720] md:text-3xl">
                {stat.value}
              </h3>
              <p className="mt-2 text-xs text-[#8A8175] sm:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* =========================
            CATEGORY FILTERS
        ========================= */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const isActive = filter === category.id;

            const count =
              category.id === "all"
                ? projects.length
                : projects.filter(
                    (project) => project.category === category.id
                  ).length;

            return (
              <motion.button
                key={category.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(category.id)}
                className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-[#292720] bg-[#292720] text-[#FAF8F3]"
                    : "border-[#D9D0C4] bg-white text-[#6F685F] hover:border-[#8A8175] hover:bg-[#E9E0D2]/40"
                }`}
              >
                {category.name}
                <span className="ml-2 opacity-70">
                  ({count})
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* =========================
            PROJECT CARDS
        ========================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -7 }}
                className="group overflow-hidden rounded-2xl border border-[#E3DBD0] bg-white shadow-sm transition-all duration-300 hover:border-[#B8AEA0] hover:shadow-xl"
              >
                {/* PROJECT IMAGE */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#E9E0D2]/60">
                  <span className="absolute text-7xl">
                    {project.emoji}
                  </span>

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#292720]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute right-4 top-4 z-30 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-xs font-medium capitalize text-[#6F685F] backdrop-blur-sm">
                    {project.category === "ai"
                      ? "AI Project"
                      : project.category === "fullstack"
                      ? "Full Stack"
                      : "Frontend"}
                  </span>
                </div>

                {/* PROJECT CONTENT */}
                <div className="p-6">

                  {/* TITLE */}
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold text-[#292720] transition-colors duration-300 group-hover:text-[#8A8175]">
                      {project.title}
                    </h3>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E3DBD0] text-[#6F685F] transition-all hover:border-[#292720] hover:bg-[#292720] hover:text-white"
                    >
                      <FaGithub />
                    </a>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="mb-5 min-h-[72px] text-sm leading-6 text-[#777168]">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div className="mb-5">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8A8175]">
                      Technologies
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => {
                        const TechIcon = technologyIcons[tech];

                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#E3DBD0] bg-[#FAF8F3] px-3 py-1.5 text-xs text-[#6F685F]"
                          >
                            {TechIcon && (
                              <TechIcon className="text-sm" />
                            )}
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* FEATURES */}
                  <div className="mb-6 border-t border-[#EEE8DF] pt-4">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8A8175]">
                      Key Features
                    </p>

                    <ul className="space-y-2">
                      {project.features.slice(0, 3).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-5 text-[#777168]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A8175]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* GITHUB BUTTON */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#292720] px-5 py-3 text-sm font-semibold text-[#FAF8F3] transition-all duration-300 hover:bg-[#4A453D]"
                  >
                    <FaGithub />
                    View Source Code
                    <FaExternalLinkAlt className="ml-1 text-xs" />
                  </a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* =========================
            VIEW MORE ON GITHUB
        ========================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="mb-5 text-sm text-[#777168]">
            Interested in seeing more of my work?
          </p>

          <a
            href="https://github.com/sakunirajapaksha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-[#D9D0C4] bg-white px-7 py-4 font-semibold text-[#292720] transition-all duration-300 hover:-translate-y-1 hover:border-[#8A8175] hover:bg-[#E9E0D2]/40"
          >
            <FaGithub className="text-lg" />
            View More on GitHub
            <FaArrowRight className="text-sm" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
