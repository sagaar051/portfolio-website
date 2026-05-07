"use client";

import { motion } from "framer-motion";

const navItems = ["home", "about", "skills", "projects", "contact"];
const skills = ["Java", "SQL", "JavaScript", "React", "Spring Boot", "HTML", "CSS", "DSA"];
const projects = [
  {
    title: "PhishCatcher",
    description: "A phishing detection platform built with Spring Boot and ML-driven URL classification.",
  },
  {
    title: "Student Management System",
    description: "A full-featured backend with Spring Boot, Hibernate, and CRUD workflows for campus data.",
  },
  {
    title: "Expense Tracker Pro",
    description: "Responsive finance dashboard built with JavaScript, LocalStorage, and polished UI interactions.",
  },
  {
    title: "Blogging Platform",
    description: "A scalable content engine using Spring Boot, REST APIs, and secure authentication flows.",
  },
  {
    title: "SpringMicroPay API",
    description: "A modular payment API with secure transaction handling, built for extensibility and reliability.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05050d] text-white scroll-smooth">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,70,229,0.16),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.14),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-xl bg-black/40 shadow-black/20">
        <div>
          <span className="text-sm uppercase tracking-[0.4em] text-slate-400">Sagar Gouda</span>
          <h1 className="text-xl font-semibold">Premium Portfolio</h1>
        </div>

        <div className="hidden md:flex items-center gap-4 uppercase text-sm tracking-[0.18em] text-slate-300">
          {navItems.map((item) => (
            <a key={item} href={`#${item}`} className="rounded-full border border-slate-700 px-4 py-2 transition hover:border-slate-300 hover:text-white">
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="relative flex min-h-[90vh] items-center px-6 py-28 md:px-20">
        <div className="grid w-full max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col justify-center gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/5 px-4 py-2 text-sm text-slate-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Premium Full-Stack Engineer
              </p>
            </motion.div>

            <motion.h2 initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }} className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Building elegant software experiences with modern Java, Spring Boot, and polished web interfaces.
            </motion.h2>

            <motion.p initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, duration: 0.75 }} className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              I design and ship premium applications that combine strong architecture with refined user experiences. My work is centered around scalable backend systems, performance-driven frontend interfaces, and clean engineering standards.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase text-black transition hover:shadow-lg">
                Let's collaborate
              </a>
              <a href="/SagarGouda_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-slate-600 bg-white/5 px-8 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-300 hover:text-white">
                Download Resume
              </a>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "5+", label: "Applications" },
                { value: "100+", label: "Problems solved" },
                { value: "3", label: "Production APIs" },
              ].map((stat) => (
                <motion.div key={stat.label} whileHover={{ y: -4 }} className="rounded-3xl border border-slate-700 bg-white/5 px-5 py-4 text-center">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.8 }} className="relative mx-auto flex h-[420px] w-full max-w-md items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-800 shadow-2xl shadow-fuchsia-600/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.16),transparent_20%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.15),transparent_18%)]" />
            <img src="/profilephoto.jpg" alt="Sagar Gouda" className="relative h-full w-full rounded-[2rem] object-cover shadow-2xl shadow-black/50" />
          </motion.div>
        </div>
      </section>

      <section id="about" className="relative border-t border-white/10 bg-white/5 px-6 py-20 backdrop-blur-xl md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">About me</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Engineered for clarity, speed, and craftsmanship.</h2>
            <p className="mt-6 text-slate-300 leading-8">
              I am a Computer Science Engineering student focused on turning ideas into resilient software products. My experience combines backend services with frontend polish, building systems that are easy to maintain and delightful to use.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Backend Architecture", description: "Spring Boot APIs, microservice-ready design, and secure database integrations." },
              { title: "Frontend Experience", description: "Responsive React interfaces with clean UI and seamless interaction patterns." },
              { title: "Problem Solving", description: "Structured DSA skills with data-driven solutions and efficient workflows." },
            ].map((item) => (
              <motion.div key={item.title} whileHover={{ y: -8 }} className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-xl shadow-black/20">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-slate-400 leading-7">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="px-6 py-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Capabilities</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Core skills and strengths</h2>
            </div>
            <p className="max-w-xl text-slate-400">A premium combination of engineering fundamentals, backend expertise, and modern frontend craftsmanship.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <motion.div key={skill} whileHover={{ scale: 1.03 }} className="rounded-3xl border border-slate-700 bg-slate-950/80 p-6 text-center shadow-lg shadow-black/10">
                <p className="text-lg font-semibold text-white">{skill}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="border-t border-white/10 bg-white/5 px-6 py-20 md:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Projects</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Featured work</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <motion.div key={project.title} whileHover={{ y: -6 }} className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/20 transition">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-4 text-slate-400 leading-7">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-slate-700 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">#spring</span>
                  <span className="rounded-full border border-slate-700 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">#api</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-20 md:px-20">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-2xl shadow-black/20 backdrop-blur-xl">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Get in touch</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Let's build something exceptional together.</h2>
            <p className="mt-4 text-slate-400">Send a message and I'll reply within 24 hours. Available for freelance and full-time opportunities.</p>
          </div>

          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a href="mailto:sagargy555@gmail.com" className="rounded-full border border-slate-700 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-300 hover:text-white">
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/sagar051/" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-700 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-300 hover:text-white">
              LinkedIn
            </a>
          </div>

          <form action="https://formspree.io/f/mreyjglj" method="POST" className="grid gap-4">
            <input type="text" name="name" placeholder="Your Name" className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-white outline-none transition focus:border-slate-500" required />
            <input type="email" name="email" placeholder="Your Email" className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-white outline-none transition focus:border-slate-500" required />
            <textarea name="message" placeholder="Your Message" rows={6} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-white outline-none transition focus:border-slate-500" required />
            <button type="submit" className="rounded-3xl bg-white px-6 py-4 text-sm font-semibold uppercase text-black transition hover:shadow-xl">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
