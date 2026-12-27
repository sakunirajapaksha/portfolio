
"use client";

import { motion } from "framer-motion";
import { title } from "framer-motion/client";
import {
  FaCode,
  FaLaptopCode,
  FaUsers,
  FaRocket,
  FaHeart,
  FaGraduationCap,
  FaBriefcase,
  FaCalendarAlt,
  FaUniversity,
  FaSchool,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiPostgresql,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiPrisma,
  SiJavascript,
} from "react-icons/si";

export default function About() {
  // =========================
  // ABOUT FEATURES
  // =========================
  const features = [
    {
      icon: FaCode,
      title: "Clean Code",
      description:
        "Writing structured, maintainable, and reliable code.",
    },
    {
      icon: FaRocket,
      title: "Problem Solving",
      description:
        "Building practical solutions for real-world challenges.",
    },
    {
      icon: FaUsers,
      title: "Team Collaboration",
      description:
        "Working collaboratively and communicating effectively.",
    },
    {
      icon: FaHeart,
      title: "Continuous Learning",
      description:
        "Exploring new technologies and improving my skills.",
    },
  ];

  // =========================
  // TECHNOLOGY STACK
  // =========================
  const techStack = [
    { name: "React.js", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "TypeScript", icon: SiTypescript },
    { name: "JavaScript", icon: SiJavascript },
    { name: "MongoDB", icon: SiMongodb },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Prisma", icon: SiPrisma },
    { name: "Tailwind CSS", icon: SiTailwindcss },
  ];

  // =========================
  // EDUCATION
  // =========================
  const education = [
    {
  title: "BIT Top-Up",
  institution: "University of Moratuwa",
  period: "2027 (Planned)",
  status: "Planning to Pursue",
  description:
    "Planning to continue my higher education by pursuing a Bachelor of Information Technology (BIT) Top-Up programme in 2027.",
},

    {
      title: "Higher National Diploma in Information Technology",
      institution:
        "Sri Lanka Institute of Advanced Technological Education (SLIATE), Gampaha",
      period: "2023 – 2026",
      description:
        "Academic coursework completed. Awaiting formal completion and graduation.",
      icon: FaUniversity,
    },
    {
      title: "G.C.E. Advanced Level",
      institution: "Kirillawala National College",
      period: "2022",
      description: "Technology stream",
      icon: FaSchool,
      details: [
        "ICT - C",
        "Science for Technology - C",
        "Bio Technology - S",
      ],
    },
    {
      title: "G.C.E. Ordinary Level",
      institution: "Wedamulla Maha Vidyalaya",
      period: "2017",
      description: "G.C.E. Ordinary Level Examination",
      icon: FaSchool,
      details: ["2 A's", "1 B", "3 C", "3 S"],
    },
  ];

  // =========================
  // PROFESSIONAL EXPERIENCE
  // =========================
  const experience = [
    {
      title: "Full-Stack Developer Intern",
      company: "Sri Lanka Telecom PLC",
      location: "Head Office, Colombo",
      period: "September 2025 – March 2026",
      duration: "6 Months",
      description:
        "Completed a six-month industrial training placement, contributing to backend development for the Doctor App module of the eChanneling project.",
      technologies: [
        "Node.js",
        "TypeScript",
        "Express.js",
        "PostgreSQL",
        "Prisma",
        "REST APIs",
        "JWT",
      ],
      achievements: [
        "Developed and maintained backend services for the Doctor App module.",
        "Worked with PostgreSQL database schemas and Prisma ORM.",
        "Implemented and worked with RESTful API endpoints.",
        "Worked with authentication and authorization using JWT.",
        "Collaborated with team members during Agile development activities.",
      ],
    },
  ];

  return (
    <motion.section
      id="about"
      className="relative overflow-hidden bg-[#FAF8F3] px-4 py-24 text-[#292720] sm:px-6 lg:px-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      {/* =========================
          BACKGROUND DECORATION
      ========================= */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#E9E0D2]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#E9E0D2]/40 blur-3xl" />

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
              Get to know me
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#292720] md:text-5xl">
            About{" "}
            <span className="text-[#8A8175]">Me</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B8AEA0]" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#777168]">
            A little about my background, education, experience, and passion
            for building meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* =========================
              LEFT COLUMN
          ========================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-7"
          >

            {/* WHO AM I */}
            <div className="rounded-2xl border border-[#E3DBD0] bg-white p-6 shadow-sm sm:p-7">
              <h3 className="mb-5 flex items-center gap-3 text-2xl font-semibold">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E0D2]">
                  <FaLaptopCode className="text-xl text-[#6F685F]" />
                </span>
                Who am I?
              </h3>

              <p className="mb-4 leading-8 text-[#6F685F]">
                I'm a passionate{" "}
                <span className="font-semibold text-[#292720]">
                  Full-Stack Developer
                </span>{" "}
                from Sri Lanka 🇱🇰, interested in building modern,
                responsive, and user-friendly web applications.
              </p>

              <p className="leading-8 text-[#6F685F]">
                I enjoy working with technologies across the frontend and
                backend, developing APIs, managing databases, and turning
                ideas into practical digital solutions. I'm always looking
                for opportunities to learn, grow, and improve as a software
                engineer.
              </p>
            </div>

            {/* EXPERIENCE HIGHLIGHT */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-[#E3DBD0] bg-white p-5 text-center shadow-sm"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E0D2]">
                  <FaBriefcase className="text-lg text-[#6F685F]" />
                </div>
                <h4 className="text-2xl font-bold text-[#292720]">
                  6 Months
                </h4>
                <p className="mt-1 text-xs text-[#8A8175] sm:text-sm">
                  Industry Internship
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-[#E3DBD0] bg-white p-5 text-center shadow-sm"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E0D2]">
                  <FaCode className="text-lg text-[#6F685F]" />
                </div>
                <h4 className="text-2xl font-bold text-[#292720]">
                  Full-Stack
                </h4>
                <p className="mt-1 text-xs text-[#8A8175] sm:text-sm">
                  Development Focus
                </p>
              </motion.div>
            </div>

            {/* EDUCATION */}
            <div className="rounded-2xl border border-[#E3DBD0] bg-white p-6 shadow-sm sm:p-7">
              <h3 className="mb-7 flex items-center gap-3 text-xl font-semibold">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9E0D2]">
                  <FaGraduationCap className="text-lg text-[#6F685F]" />
                </span>
                Education
              </h3>

              <div className="space-y-7">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.title}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.12 }}
                    viewport={{ once: true }}
                    className="relative border-l-2 border-[#D9D0C4] pl-5"
                  >
                    <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-[#FAF8F3] bg-[#8A8175]" />

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="max-w-sm font-semibold text-[#292720]">
                        {edu.title}
                      </h4>

                      <span className="flex items-center gap-1 whitespace-nowrap text-xs text-[#8A8175]">
                        <FaCalendarAlt />
                        {edu.period}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium text-[#6F685F]">
                      {edu.institution}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#8A8175]">
                      {edu.description}
                    </p>

                    {edu.details && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {edu.details.map((detail) => (
                          <span
                            key={detail}
                            className="rounded-full border border-[#E3DBD0] bg-[#FAF8F3] px-3 py-1 text-xs text-[#6F685F]"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* =========================
              RIGHT COLUMN
          ========================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="space-y-7"
          >

            {/* PROFESSIONAL EXPERIENCE */}
            <div className="rounded-2xl border border-[#E3DBD0] bg-white p-6 shadow-sm sm:p-7">
              <h3 className="mb-7 flex items-center gap-3 text-2xl font-semibold">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9E0D2]">
                  <FaBriefcase className="text-lg text-[#6F685F]" />
                </span>
                Experience
              </h3>

              {experience.map((exp) => (
                <div key={exp.title}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-[#292720]">
                        {exp.title}
                      </h4>

                      <p className="mt-1 font-medium text-[#8A8175]">
                        {exp.company}
                      </p>

                      <p className="mt-1 text-sm text-[#8A8175]">
                        {exp.location}
                      </p>
                    </div>

                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#E9E0D2] px-3 py-1.5 text-xs font-medium text-[#6F685F]">
                      <FaCalendarAlt />
                      {exp.duration}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#6F685F]">
                    {exp.description}
                  </p>

                  <div className="mt-5">
                    <h5 className="mb-3 text-sm font-semibold text-[#292720]">
                      Technologies Used
                    </h5>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E3DBD0] bg-[#FAF8F3] px-3 py-1.5 text-xs text-[#6F685F]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h5 className="mb-3 text-sm font-semibold text-[#292720]">
                      Key Contributions
                    </h5>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex items-start gap-3 text-sm leading-6 text-[#6F685F]"
                        >
                          <FaCheckCircle className="mt-1 shrink-0 text-[#8A8175]" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* TECHNICAL SKILLS */}
            <div className="rounded-2xl border border-[#E3DBD0] bg-white p-6 shadow-sm sm:p-7">
              <h3 className="mb-2 text-xl font-semibold text-[#292720]">
                Technologies I Work With
              </h3>

              <p className="mb-6 text-sm leading-6 text-[#8A8175]">
                Tools and technologies I use to build modern applications.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#E3DBD0] bg-[#FAF8F3] px-3 py-5 text-center transition-colors hover:border-[#B8AEA0]"
                  >
                    <tech.icon className="text-2xl text-[#6F685F]" />
                    <span className="text-xs font-medium text-[#292720]">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* PERSONAL QUALITIES */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-[#E3DBD0] bg-white p-5 shadow-sm transition-colors hover:border-[#B8AEA0]"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9E0D2]">
                    <feature.icon className="text-lg text-[#6F685F]" />
                  </div>

                  <h4 className="mb-2 font-semibold text-[#292720]">
                    {feature.title}
                  </h4>

                  <p className="text-xs leading-6 text-[#8A8175]">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* QUOTE */}
            <div className="rounded-2xl border border-[#D9D0C4] bg-[#E9E0D2]/50 p-7 text-center">
              <span className="text-4xl font-serif text-[#8A8175]">“</span>

              <p className="mx-auto max-w-md text-base italic leading-8 text-[#6F685F]">
                I believe in writing clean code, embracing continuous learning,
                and creating technology that makes a difference.
              </p>

              <span className="mt-2 block text-4xl font-serif text-[#8A8175]">
                ”
              </span>
            </div>

            {/* CALL TO ACTION */}
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#292720] px-6 py-4 font-semibold text-[#FAF8F3] transition-all duration-300 hover:bg-[#4A453D]"
            >
              Let's Work Together
              <FaArrowRight />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
