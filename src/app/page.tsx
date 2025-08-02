"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  ExternalLink,
  Mail,
  Linkedin,
  Code,
  Palette,
  Smartphone,
  Globe,
  Star,
  ChevronDown,
  Sparkles,
} from "lucide-react";

// Hero Section
const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden hero-bg">
      {/* Floating orbs */}
      <div className="floating-orb orb-1"></div>
      <div className="floating-orb orb-2"></div>
      <div className="floating-orb orb-3"></div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-500/15 to-purple-500/15 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-purple-400 mr-3 animate-pulse" />
            <span className="text-lg text-purple-300 font-medium">
              Welcome to my portfolio
            </span>
            <Sparkles className="w-8 h-8 text-purple-400 ml-3 animate-pulse" />
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-glow">
            <span className="gradient-text">Your Name</span>
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-200 mb-4">
            Frontend Developer
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful, responsive, and user-centric web experiences
            with modern technologies
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="btn-primary flex items-center gap-3 group">
              <span>Hire Me</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary flex items-center gap-3 group">
              <span>View My Work</span>
              <ExternalLink className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-purple-300 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

// About Section
const About = () => {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "TailwindCSS",
    "Node.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Git",
    "Figma",
    "Framer Motion",
  ];

  return (
    <section id="about" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text-primary">
            About Me
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            I'm a passionate frontend developer with a love for creating
            intuitive and visually appealing web experiences. With expertise in
            modern JavaScript frameworks and a keen eye for design, I transform
            ideas into reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="enhanced-card p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-semibold mb-6 gradient-text-secondary">
              My Story
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              I started my journey in web development with a curiosity about how
              websites work. What began as a hobby quickly evolved into a
              passion for creating digital experiences that not only look great
              but also provide seamless user interactions.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today, I specialize in building modern web applications using
              React, Next.js, and other cutting-edge technologies. I believe in
              writing clean, maintainable code and staying up-to-date with the
              latest industry trends.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="enhanced-card p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-semibold mb-6 gradient-text-secondary">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  viewport={{ once: true }}
                  className="skill-tag"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce website with shopping cart, user authentication, and payment integration.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "#",
      live: "#",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates and team features.",
      image: "/api/placeholder/400/250",
      technologies: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
      github: "#",
      live: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website showcasing projects and skills.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "TailwindCSS", "Framer Motion"],
      github: "#",
      live: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather application with location-based forecasts and interactive maps.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "OpenWeather API", "Chart.js"],
      github: "#",
      live: "#",
    },
    {
      title: "Blog Platform",
      description:
        "A content management system for blogs with markdown support and SEO optimization.",
      image: "/api/placeholder/400/250",
      technologies: ["Next.js", "MDX", "Vercel", "TailwindCSS"],
      github: "#",
      live: "#",
    },
    {
      title: "Social Media Dashboard",
      description:
        "Analytics dashboard for social media management with data visualization.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
      github: "#",
      live: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text-primary">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Here are some of my recent projects that showcase my skills and
            passion for web development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="project-card enhanced-card rounded-2xl overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                <Code className="w-16 h-16 text-white relative z-10" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-3 text-white">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Website Development",
      description:
        "Custom websites built with modern frameworks and best practices.",
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "UI/UX Implementation",
      description:
        "Beautiful and intuitive user interfaces that enhance user experience.",
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Landing Page Creation",
      description: "High-converting landing pages designed to drive results.",
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: "Responsive Design",
      description: "Websites that look and work perfectly on all devices.",
    },
  ];

  return (
    <section id="services" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text-primary">
            Services I Offer
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I provide comprehensive web development services to help bring your
            ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="enhanced-card p-8 rounded-2xl text-center group hover:scale-105 transition-transform"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">
                {service.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Marketing Director",
      company: "TechCorp",
      content:
        "Working with this developer was an absolute pleasure. They delivered our project on time and exceeded our expectations.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Startup Founder",
      company: "InnovateLab",
      content:
        "The attention to detail and technical expertise is outstanding. Highly recommended for any web development project.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager",
      company: "DesignStudio",
      content:
        "Professional, responsive, and incredibly skilled. They transformed our vision into a beautiful, functional website.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text-primary">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Here's what my clients have to say about working with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="enhanced-card p-8 rounded-2xl"
            >
              <div className="flex mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic leading-relaxed text-lg">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-semibold text-white text-lg">
                  {testimonial.name}
                </p>
                <p className="text-gray-400">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 section-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 gradient-text-primary">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? Let's discuss how I can help bring
            your ideas to life.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="enhanced-card p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-semibold mb-6 gradient-text-secondary">
              Let's Work Together
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              I'm always interested in new opportunities and exciting projects.
              Whether you have a question or just want to say hi, I'll try my
              best to get back to you!
            </p>

            <div className="space-y-6">
              <a
                href="mailto:your.email@example.com"
                className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg">your.email@example.com</span>
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Linkedin className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg">LinkedIn Profile</span>
              </a>
              <a
                href="https://github.com/yourusername"
                className="flex items-center gap-4 text-gray-300 hover:text-purple-400 transition-colors group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Github className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg">GitHub Profile</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="enhanced-card p-8 rounded-2xl space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium mb-3 text-gray-300"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-800/50 text-white placeholder-gray-400"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-3 text-gray-300"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-800/50 text-white placeholder-gray-400"
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-3 text-gray-300"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-4 border border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-800/50 text-white placeholder-gray-400 resize-none"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-gray-900/80 backdrop-blur-20 border-t border-gray-800 py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center space-x-8 mb-6">
          <a
            href="https://github.com/yourusername"
            className="hover:text-purple-400 transition-colors group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Github className="w-6 h-6" />
            </div>
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            className="hover:text-purple-400 transition-colors group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Linkedin className="w-6 h-6" />
            </div>
          </a>
          <a
            href="mailto:your.email@example.com"
            className="hover:text-purple-400 transition-colors group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="w-6 h-6" />
            </div>
          </a>
        </div>
        <p className="text-gray-400">© 2024 Your Name. All rights reserved.</p>
      </div>
    </footer>
  );
};

// Navigation
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="text-2xl font-bold gradient-text-primary">
            Your Name
          </a>

          <div className="hidden md:flex space-x-8">
            <a
              href="#about"
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Projects
            </a>
            <a
              href="#services"
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Testimonials
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          <button
            className="btn-primary md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            Menu
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-700">
            <div className="flex flex-col space-y-4">
              <a
                href="#about"
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                About
              </a>
              <a
                href="#projects"
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                Projects
              </a>
              <a
                href="#services"
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                Services
              </a>
              <a
                href="#testimonials"
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                Testimonials
              </a>
              <a
                href="#contact"
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
