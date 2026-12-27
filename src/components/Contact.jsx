
"use client";

import { motion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaCheckCircle,
  FaSpinner,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const ref = useRef(null);

  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulated submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Contact Information
  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "sakunirajapaksha007@gmail.com",
      link: "mailto:sakunirajapaksha007@gmail.com",
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+94 75 082 5613",
      link: "tel:+94750825613",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: "Yakkala, Sri Lanka",
      link: "https://maps.app.goo.gl/JaHVfxKq15BNbZCp8",
    },
  ];

  // Social Links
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
      icon: FaWhatsapp,
      name: "WhatsApp",
      url: "https://wa.me/94750825613",
    },
  ];

  const inputStyle =
    "w-full px-4 py-3.5 rounded-xl bg-[#FAF8F3] border border-[#D9D0C4] text-[#292720] placeholder:text-[#A39A8E] focus:border-[#8A8175] focus:ring-2 focus:ring-[#8A8175]/10 outline-none transition-all duration-300";

  if (!mounted) {
    return (
      <section
        id="contact"
        className="py-24 px-4 bg-[#FAF8F3]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="h-10 w-64 bg-[#E9E0D2] rounded-lg mx-auto animate-pulse" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-24 bg-[#E9E0D2]/60 rounded-2xl animate-pulse"
                />
              ))}
            </div>

            <div className="h-[450px] bg-[#E9E0D2]/60 rounded-2xl animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="contact"
      className="relative overflow-hidden py-24 px-4 bg-[#FAF8F3]"
    >
      {/* Background Decoration */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-[#E9E0D2]/40 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-[#E9E0D2]/30 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E9E0D2]/60 border border-[#D9D0C4] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#8A8175] animate-pulse" />
            <span className="text-sm font-medium text-[#6F685F]">
              Get in Touch
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-[#292720] mb-5">
            Let's{" "}
            <span className="text-[#8A8175]">
              Connect
            </span>
          </h2>

          <div className="w-20 h-1 bg-[#8A8175] mx-auto rounded-full" />

          <p className="text-[#777168] mt-6 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or just want to say hello?
            I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">

          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  target={
                    info.title === "Location" ? "_blank" : "_self"
                  }
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-[#E3DCD1] shadow-sm hover:shadow-md hover:border-[#B8AEA0] transition-all duration-300 group"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-[#E9E0D2] flex items-center justify-center group-hover:bg-[#292720] transition-colors duration-300">
                    <info.icon className="text-[#6F685F] text-xl group-hover:text-white transition-colors" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm text-[#8A8175] mb-1">
                      {info.title}
                    </h3>

                    <p className="text-[#292720] font-semibold text-sm break-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-2xl bg-white border border-[#E3DCD1] shadow-sm">
              <h3 className="text-lg font-bold text-[#292720] mb-5 flex items-center gap-3">
                <span className="w-7 h-0.5 bg-[#8A8175] rounded-full" />
                Connect with me
              </h3>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#E3DCD1] hover:bg-[#E9E0D2] hover:border-[#B8AEA0] transition-all duration-300"
                  >
                    <social.icon className="text-xl text-[#6F685F]" />

                    <span className="text-sm font-medium text-[#292720]">
                      {social.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-[#E9E0D2]/50 border border-[#D9D0C4]"
            >
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#71866D] animate-pulse" />

                <span className="text-sm font-semibold text-[#53664F]">
                  Available for work
                </span>
              </div>

              <p className="text-sm text-[#777168] mt-3 leading-relaxed">
                Currently accepting new projects and opportunities.
                Feel free to get in touch!
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN - FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl bg-white border border-[#E3DCD1] shadow-sm"
          >
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-[#292720]">
                Send a Message
              </h3>

              <p className="text-sm text-[#8A8175] mt-2">
                Let's discuss your next idea.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Success Message */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#EDF3EA] border border-[#C9D9C3] text-[#53664F]"
                >
                  <FaCheckCircle />

                  <span className="text-sm">
                    Message submitted successfully!
                  </span>
                </motion.div>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-[#514B43] mb-2">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${inputStyle} ${
                    errors.name ? "border-red-400" : ""
                  }`}
                  placeholder="John Doe"
                />

                {errors.name && (
                  <p className="text-red-500 text-xs mt-2">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-[#514B43] mb-2">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputStyle} ${
                    errors.email ? "border-red-400" : ""
                  }`}
                  placeholder="john@example.com"
                />

                {errors.email && (
                  <p className="text-red-500 text-xs mt-2">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-[#514B43] mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="Project Inquiry"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-[#514B43] mb-2">
                  Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`${inputStyle} resize-none ${
                    errors.message ? "border-red-400" : ""
                  }`}
                  placeholder="Tell me about your project..."
                />

                {errors.message && (
                  <p className="text-red-500 text-xs mt-2">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className="w-full py-4 rounded-xl bg-[#292720] text-white font-semibold flex items-center justify-center gap-3 hover:bg-[#514B43] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-xs text-[#A39A8E] text-center">
                * Required fields. I'll respond within 24-48 hours.
              </p>
            </form>
          </motion.div>
        </div>

        {/* Bottom Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-14 p-7 rounded-2xl bg-[#E9E0D2]/50 border border-[#D9D0C4]"
        >
          <div className="grid md:grid-cols-3 gap-6">

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                <FaEnvelope className="text-[#8A8175]" />
              </div>

              <div>
                <p className="text-xs text-[#8A8175]">
                  Prefer email?
                </p>

                <p className="text-sm font-semibold text-[#292720] break-all">
                  sakunirajapaksha007@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                <FaPhone className="text-[#8A8175]" />
              </div>

              <div>
                <p className="text-xs text-[#8A8175]">
                  Quick call?
                </p>

                <p className="text-sm font-semibold text-[#292720]">
                  +94 75 082 5613
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center">
                <FaMapMarkerAlt className="text-[#8A8175]" />
              </div>

              <div>
                <p className="text-xs text-[#8A8175]">
                  Location
                </p>

                <p className="text-sm font-semibold text-[#292720]">
                  Yakkala, Sri Lanka (Remote)
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
