
"use client";

import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaEye,
  FaDownload,
} from "react-icons/fa";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

// ================================
// HERO SECTION
// ================================

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isHovering, setIsHovering] = useState(false);

  // ================================
  // 3D PROFILE IMAGE EFFECT
  // ================================

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 400,
    damping: 30,
  });

  const springY = useSpring(y, {
    stiffness: 400,
    damping: 30,
  });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) / 100);
    y.set((e.clientY - centerY) / 100);
  };

  // ================================
  // PARTICLE INITIALIZATION
  // ================================

  useEffect(() => {
    setMounted(true);

    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 5,
    }));

    setParticles(generatedParticles);
  }, []);

  // ================================
  // NAVIGATION FUNCTIONS
  // ================================

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  // ================================
  // CV FUNCTIONS
  // ================================

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Sakuni_Rajapaksha_CV.pdf";
    link.click();
  };

  const handleViewCV = () => {
    window.open("/cv.pdf", "_blank", "noopener,noreferrer");
  };

  // ================================
  // HERO SECTION UI
  // ================================

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAF8F3] px-5 pt-28 pb-20"
    >
      {/* ================================
          BACKGROUND DECORATIONS
      ================================= */}

      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Soft Background Circle */}

        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#E9E0D2]/50 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-[#E9E0D2]/40 blur-3xl" />

        {/* Floating Particles */}

        {mounted &&
          particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-[#B8AEA0]/40"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.left}%`,
                top: "-5%",
              }}
              animate={{
                y: ["0vh", "110vh"],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "linear",
              }}
            />
          ))}
      </div>

      {/* ================================
          MAIN CONTENT
      ================================= */}

      <div className="relative z-10 max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* ================================
            LEFT CONTENT
        ================================= */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >

          {/* Availability Badge */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E9E0D2] shadow-sm mb-7"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600" />
            </span>

            <span className="text-sm font-medium text-[#6F685F]">
              Available for opportunities
            </span>
          </motion.div>

          {/* Main Heading */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-[#292720]"
          >
            Hello, I&apos;m

            <span className="block mt-2 text-[#8A8175]">
              Sakuni Nisansala.
            </span>
          </motion.h1>

          {/* Typing Animation */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-xl md:text-2xl text-[#6F685F] font-medium"
          >
            I'm a{" "}

            <span className="font-bold text-[#292720]">
              {mounted && (
                <TypeAnimation
                  sequence={[
                    "Full Stack Developer",
                    2000,
                    "MERN Stack Developer",
                    2000,
                    "Web Developer",
                    2000,
                    "Problem Solver",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                  wrapper="span"
                />
              )}
            </span>
          </motion.div>

          {/* Description */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 max-w-xl mx-auto md:mx-0 text-base md:text-lg leading-8 text-[#777168]"
          >
            I enjoy turning ideas into meaningful digital experiences.
            I build modern, responsive web applications with a focus
            on clean code, thoughtful design, and user-friendly solutions.
          </motion.p>

          {/* ================================
              ACTION BUTTONS
          ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-8 flex flex-wrap justify-center md:justify-start gap-3"
          >

            {/* Hire Me */}

            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToContact}
              className="px-7 py-3.5 rounded-xl bg-[#292720] text-white font-semibold shadow-lg shadow-[#292720]/10 hover:bg-[#454038] transition-all"
            >
              Hire Me
            </motion.button>

            {/* View Projects */}

            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToProjects}
              className="px-7 py-3.5 rounded-xl border border-[#C9C0B4] text-[#292720] font-semibold bg-white hover:bg-[#E9E0D2]/60 transition-all"
            >
              View Projects
            </motion.button>

            {/* Download CV */}

            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleDownloadCV}
              className="px-6 py-3.5 rounded-xl border border-[#E9E0D2] text-[#6F685F] font-semibold bg-transparent hover:bg-[#E9E0D2]/50 transition-all flex items-center gap-2"
            >
              <FaDownload size={14} />
              Download CV
            </motion.button>

            {/* View CV */}

            <motion.button
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleViewCV}
              className="px-6 py-3.5 rounded-xl border border-[#E9E0D2] text-[#6F685F] font-semibold bg-transparent hover:bg-[#E9E0D2]/50 transition-all flex items-center gap-2"
            >
              <FaEye size={15} />
              View CV
            </motion.button>

          </motion.div>

          {/* ================================
              SOCIAL LINKS
          ================================= */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 flex items-center justify-center md:justify-start gap-5"
          >

            {[
              {
                icon: FaGithub,
                href: "https://github.com/sakunirajapaksha",
                label: "GitHub",
              },
              {
                icon: FaLinkedin,
                href: "https://www.linkedin.com/in/sakuni-rajapaksha-964a29264",
                label: "LinkedIn",
              },
              {
                icon: FaEnvelope,
                href: "mailto:sakunirajapaksha007@gmail.com",
                label: "Email",
              },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 flex items-center justify-center rounded-full border border-[#E9E0D2] bg-white text-[#6F685F] hover:bg-[#292720] hover:text-white hover:border-[#292720] transition-all duration-300"
              >
                <social.icon size={19} />
              </motion.a>
            ))}

            <div className="h-8 w-px bg-[#D9D0C4]" />

            <span className="text-sm text-[#8A8175]">
              Let's connect
            </span>

          </motion.div>

        </motion.div>

        {/* ================================
            RIGHT PROFILE IMAGE
        ================================= */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, type: "spring" }}
          className="flex justify-center items-center relative"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            x.set(0);
            y.set(0);
          }}
        >

          <motion.div
            style={{
              rotateX: isHovering ? rotateX : 0,
              rotateY: isHovering ? rotateY : 0,
            }}
            className="relative"
          >

            {/* Decorative Rings */}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute rounded-full border border-dashed border-[#B8AEA0]/70"
              style={{
                width: "350px",
                height: "350px",
                top: "-25px",
                left: "-25px",
              }}
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute rounded-full border border-[#E9E0D2]"
              style={{
                width: "380px",
                height: "380px",
                top: "-40px",
                left: "-40px",
              }}
            />

            {/* Profile Image */}

            <div className="relative group">

              <div className="absolute -inset-3 rounded-full bg-[#E9E0D2] blur-xl opacity-70 group-hover:opacity-100 transition-all duration-500" />

              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-[8px] border-white shadow-2xl shadow-[#292720]/10">

                <img
                  src="/profile.jpg"
                  alt="Sakuni Nisansala - Full Stack Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#292720]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

              </div>

            </div>

            {/* Open to Work Badge */}

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, type: "spring" }}
              className="absolute bottom-5 right-0 bg-white px-4 py-3 rounded-xl shadow-lg border border-[#E9E0D2]"
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />

                <span className="text-xs font-semibold text-[#292720]">
                  Open to Work
                </span>
              </div>
            </motion.div>

          </motion.div>

        </motion.div>

      </div>

      {/* ================================
          SCROLL INDICATOR
      ================================= */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToProjects}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 text-[#A49A8D]"
      >
        <span className="text-xs uppercase tracking-[3px]">
          Scroll
        </span>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <FaArrowDown size={15} />
        </motion.div>
      </motion.div>

    </section>
  );
}
