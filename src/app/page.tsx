"use client";

import { useEffect, useState } from "react";

const PROFILE = {
  name: "Kenneth Ybañez Padilla",
  username: "Izakiii",
  role: "BSIT STUDENT · WEB DEVELOPER · CREATIVE BUILDER",
  location: "Davao City · Philippines",
  email: "padillakenneth440@gmail.com",
  discord: "izakiiii",
  github: "https://github.com/Izaki25",
  facebook:
    "https://www.facebook.com/profile.php?id=61586178275928",
};

const projects = [
  {
    id: "studyflow",
    name: "StudyFlow",
    category: "Frontend Development",
    status: "COMPLETED",
    description:
      "A student productivity dashboard designed to make academic life easier. Organize tasks, manage deadlines, and keep track of progress through a clean, focused interface.",
    features: [
      "Create, edit, complete, and delete tasks",
      "LocalStorage persistence without a database",
      "Dark mode interface",
      "Responsive layout",
      "Date-based task organization",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    architecture:
      "The application uses client-side state management and browser localStorage to preserve task information between sessions. No external database or backend is required.",
    github: "https://github.com/Izaki25/studyflow",
    live: "",
  },
  {
    id: "inventory",
    name: "Shopping Cart & Inventory System",
    category: "Full-Stack Development",
    status: "COMPLETED",
    description:
      "A shopping cart and inventory management application demonstrating how database triggers can automatically maintain accurate product stock levels.",
    features: [
      "Automatically deducts stock when products are added to the cart",
      "Updates inventory when cart quantities change",
      "Restores stock when cart items are removed",
      "Database-level inventory management",
      "SQL INSERT, UPDATE, and DELETE triggers",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "JavaScript",
      "MS SQL Server",
      "ODBC Driver 18",
    ],
    architecture:
      "An Express.js backend connects to Microsoft SQL Server through mssql / msnodesqlv8. Database triggers handle inventory changes when cart records are inserted, updated, or deleted.",
    github: "https://github.com/Izaki25/Shopping-Cart-System-Triggers",
    live: "",
  },
];

const skillGroups = [
  {
    title: "Frontend",
    description: "Building interfaces and user experiences.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & Database",
    description: "Application logic and data management.",
    skills: ["Node.js", "Express.js", "MS SQL Server", "SQL", "Database Triggers"],
  },
  {
    title: "Creative & Tools",
    description: "Visual work and development workflow.",
    skills: ["Concept Art", "3D Modeling", "Texture Painting", "Git", "GitHub", "Vercel"],
  },
];

const experiences = [
  {
    date: "PRESENT",
    title: "Bachelor of Science in Information Technology",
    organization: "Holy Cross of Davao College",
    description:
      "Currently studying information technology with an interest in web development, database systems, and practical software applications.",
  },
  {
    date: "PREVIOUS EXPERIENCE",
    title: "Minecraft Concept Art & 3D Asset Creator",
    organization: "Game Design / Creative Work",
    description:
      "Worked on Minecraft-related creative projects involving concept art, gameplay mechanics, custom textures, and 3D geometry models.",
  },
];

const navigation = [
  ["About", "about"],
  ["Projects", "projects"],
  ["Background", "background"],
  ["Stack", "stack"],
  ["Contact", "contact"],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7299C7]">
      <span className="h-px w-8 bg-[#385779]" />
      <span>{children}</span>
    </div>
  );
}

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative isolate overflow-hidden bg-[#121A2B] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#121A2B]">
          <span className="font-mono text-xs tracking-[0.2em] text-[#7299C7]">
            IMAGE NOT FOUND
          </span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C14]/80 via-transparent to-transparent" />

      <div className="absolute bottom-3 left-3 z-10 border-l-2 border-[#38BDF8] bg-[#080C14]/85 px-3 py-2 backdrop-blur-sm">
        <p className="font-mono text-[10px] tracking-wider text-[#E5EDF7]">
          {PROFILE.location}
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [copied, setCopied] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", updateProgress);
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  async function copyText(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  }

  const filters = [
    "All",
    "Next.js",
    "React",
    "JavaScript",
    "Node.js",
    "MS SQL Server",
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.stack.includes(activeFilter));

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080C14] text-[#E5EDF7] selection:bg-[#38BDF8]/30 selection:text-white">
      {/* SCROLL PROGRESS */}
      <div className="fixed left-0 top-0 z-[100] h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#38BDF8] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#26364B] bg-[#080C14]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center border border-[#385779] font-mono text-sm font-bold text-[#38BDF8] transition-colors group-hover:bg-[#38BDF8] group-hover:text-[#080C14]">
              I.
            </div>
            <div>
              <p className="text-sm font-bold tracking-[0.12em]">
                IZAKIII<span className="text-[#38BDF8]">.</span>
              </p>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#8998AC]">
                DEVELOPER PORTFOLIO
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="group relative py-2 text-xs text-[#8998AC] transition-colors hover:text-[#E5EDF7]"
              >
                {label}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#38BDF8] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden border border-[#385779] px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] transition-all hover:bg-[#38BDF8] hover:text-[#080C14] sm:block"
          >
            Let's Talk <ArrowIcon />
          </a>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center border border-[#26364B] text-lg text-[#E5EDF7] md:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-[#26364B] bg-[#0B1120] px-5 py-4 md:hidden">
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-[#26364B] py-4 text-sm text-[#8998AC] transition-colors hover:text-[#38BDF8]"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pb-32 lg:pt-28"
      >
        <div className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8998AC]">
                Personal Portfolio / 2026
              </span>
            </div>

            <p className="mb-4 font-mono text-sm tracking-wider text-[#7299C7]">
              Hello, I'm
            </p>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Kenneth
              <br />
              <span className="text-[#7299C7]">Ybañez Padilla.</span>
            </h1>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#38BDF8]" />
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#8998AC]">
                {PROFILE.role}
              </p>
            </div>

            <p className="mt-8 max-w-xl text-sm leading-8 text-[#AAB8CA] sm:text-base">
              I enjoy building digital experiences, developing practical
              systems, and exploring the creative side of technology. I believe
              good work comes from curiosity, consistency, and attention to
              detail.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-4 bg-[#38BDF8] px-6 py-3.5 text-xs font-bold tracking-wide text-[#080C14] transition-all hover:bg-[#7DD3FC]"
              >
                EXPLORE MY WORK
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 border border-[#344760] px-6 py-3.5 text-xs text-[#E5EDF7] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
              >
                GET IN TOUCH <ArrowIcon />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 font-mono text-[10px] tracking-wider text-[#8998AC]">
              <span>BASED IN {PROFILE.location.toUpperCase()}</span>
              <span>BSIT / HCDC</span>
            </div>
          </div>

          {/* HERO PHOTOS */}
          <div className="relative mx-auto w-full max-w-[440px] lg:ml-auto">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#385779]/70" />

            <Photo
              src="/profile.jpg"
              alt="Portrait of Kenneth"
              className="relative aspect-[4/5] w-full"
            />

            <div className="absolute -bottom-7 -left-5 z-20 w-[44%] border border-[#385779] bg-[#0B1120] p-2 shadow-2xl sm:-left-8">
              <Photo
                src="/2nd.jpg"
                alt="Second portrait of Kenneth"
                className="aspect-[4/3] w-full"
              />
              <p className="px-1 pb-1 pt-2 font-mono text-[9px] tracking-wider text-[#8998AC]">
                KENNETH / IZAKIII
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK INTRO STRIP */}
      <div className="border-y border-[#26364B] bg-[#0B1120]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#26364B] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          {[
            ["CURRENTLY", "BS Information Technology"],
            ["INTERESTED IN", "Web Development & Systems"],
            ["ALSO INTO", "Gaming, Music & 3D Art"],
          ].map(([label, value]) => (
            <div key={label} className="py-6 sm:px-6 lg:px-8">
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#8998AC]">
                {label}
              </p>
              <p className="mt-2 text-sm text-[#E5EDF7]">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-12 lg:py-32"
      >
        <div>
          <SectionLabel>About Me</SectionLabel>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Beyond
            <br />
            the screen<span className="text-[#38BDF8]">.</span>
          </h2>
        </div>

        <div>
          <p className="text-lg leading-9 text-[#E5EDF7] sm:text-xl">
            I'm a student, a developer in progress, and someone who enjoys
            figuring out how things work.
          </p>

          <p className="mt-6 text-sm leading-8 text-[#8998AC]">
            Currently taking Bachelor of Science in Information Technology at
            Holy Cross of Davao College. My interests revolve around web
            development, application logic, database systems, and creating
            useful digital products.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#8998AC]">
            Before focusing on software development, I also explored creative
            work through Minecraft concept art, custom textures, gameplay
            mechanics, and 3D geometry modeling. That experience helped me
            appreciate the relationship between technical functionality and
            visual presentation.
          </p>

          <div className="mt-9 grid gap-4 border-t border-[#26364B] pt-7 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[#7299C7]">
                APPROACH
              </p>
              <p className="mt-2 text-sm text-[#E5EDF7]">
                Learn by building. Improve through iteration.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[#7299C7]">
                PERSONALITY
              </p>
              <p className="mt-2 text-sm text-[#E5EDF7]">
                Curious, independent, and detail-oriented.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 border-y border-[#26364B] bg-[#0B1120] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <SectionLabel>Selected Work</SectionLabel>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Things I've built<span className="text-[#38BDF8]">.</span>
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#8998AC]">
                A selection of academic and personal projects focused on
                practical applications, software development, and database
                systems.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                  className={`border px-3 py-2 font-mono text-[10px] transition-all duration-200 ${
                    activeFilter === filter
                      ? "border-[#38BDF8] bg-[#38BDF8] text-[#080C14]"
                      : "border-[#344760] text-[#8998AC] hover:border-[#7299C7] hover:text-[#E5EDF7]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5">
            {filteredProjects.length === 0 && (
              <p className="border border-[#26364B] p-8 text-sm text-[#8998AC]">
                No projects found for this technology.
              </p>
            )}

            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group grid gap-7 border border-[#26364B] bg-[#101A2A] p-6 transition-all duration-200 hover:border-[#527BA5] sm:p-8 lg:grid-cols-[1fr_auto] lg:gap-10"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7299C7]">
                      {project.category}
                    </p>
                    <span className="border border-[#385779] px-2 py-0.5 font-mono text-[9px] tracking-widest text-[#7299C7]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#E5EDF7] sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#8998AC]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#26364B] bg-[#080C14]/50 px-3 py-1.5 font-mono text-[10px] text-[#AAB8CA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 lg:flex-col lg:items-end lg:justify-center">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="border border-[#385779] px-5 py-3 font-mono text-[10px] tracking-widest text-[#38BDF8] transition-all hover:bg-[#38BDF8] hover:text-[#080C14]"
                  >
                    VIEW DETAILS <ArrowIcon />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] text-[#8998AC] underline decoration-[#385779] underline-offset-4 transition-colors hover:text-[#E5EDF7]"
                    >
                      SOURCE CODE
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#385779] bg-[#0B1120] p-6 shadow-2xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-[#38BDF8]">
                  {selectedProject.category}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold"
                >
                  {selectedProject.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#385779] text-xl text-[#8998AC] hover:text-white"
              >
                ×
              </button>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#AAB8CA]">
              {selectedProject.description}
            </p>

            <div className="mt-8">
              <h3 className="font-mono text-[10px] tracking-widest text-[#38BDF8]">
                KEY FEATURES
              </h3>
              <ul className="mt-4 space-y-3">
                {selectedProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 text-sm text-[#AAB8CA]"
                  >
                    <span className="text-[#38BDF8]">+</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#26364B] pt-7">
              <h3 className="font-mono text-[10px] tracking-widest text-[#38BDF8]">
                TECHNICAL OVERVIEW
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#8998AC]">
                {selectedProject.architecture}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#385779] px-3 py-2 font-mono text-[10px] text-[#7299C7]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {selectedProject.github && (
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex border border-[#385779] px-5 py-3 font-mono text-[10px] tracking-widest text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#080C14]"
              >
                VIEW SOURCE CODE <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      )}

      {/* BACKGROUND */}
      <section
        id="background"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <SectionLabel>Background</SectionLabel>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              The journey
              <br />
              so far<span className="text-[#38BDF8]">.</span>
            </h2>
          </div>

          <div className="relative space-y-10 border-l border-[#385779] pl-7 sm:pl-10">
            {experiences.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[33px] top-1 h-3 w-3 border-2 border-[#38BDF8] bg-[#080C14] sm:-left-[45px]" />

                <p className="font-mono text-[10px] tracking-[0.2em] text-[#7299C7]">
                  {item.date}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[#E5EDF7]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[#38BDF8]">
                  {item.organization}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#8998AC]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="stack"
        className="scroll-mt-24 border-y border-[#26364B] bg-[#0B1120] py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionLabel>Capabilities</SectionLabel>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Tools of the trade<span className="text-[#38BDF8]">.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[#8998AC]">
              Technologies and creative tools I've explored through
              coursework, projects, and personal interests.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="border border-[#26364B] bg-[#101A2A] p-6 transition-colors hover:border-[#527BA5] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                  <span className="text-[#38BDF8]">✳</span>
                </div>

                <p className="mt-2 text-xs leading-6 text-[#8998AC]">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="border border-[#344760] px-3 py-2 font-mono text-[10px] text-[#AAB8CA]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <SectionLabel>Contact</SectionLabel>

        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <h2 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
              Have something
              <br />
              in mind<span className="text-[#38BDF8]">?</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#8998AC]">
              Whether it's a project, collaboration, or just a conversation
              about technology, feel free to reach out.
            </p>

            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-9 inline-flex items-center gap-5 border-b border-[#38BDF8] pb-3 text-lg text-[#E5EDF7] transition-colors hover:text-[#38BDF8] sm:text-2xl"
            >
              {PROFILE.email} <ArrowIcon />
            </a>
          </div>

          <div className="border border-[#26364B] bg-[#101A2A] p-6 sm:p-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#7299C7]">
              FIND ME ONLINE
            </p>

            <div className="mt-6 divide-y divide-[#26364B]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 text-sm text-[#AAB8CA] transition-colors hover:text-[#38BDF8]"
              >
                GitHub
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 text-sm text-[#AAB8CA] transition-colors hover:text-[#38BDF8]"
              >
                Facebook
                <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <button
                type="button"
                onClick={() => copyText("discord", PROFILE.discord)}
                className="flex w-full items-center justify-between py-5 text-left text-sm text-[#AAB8CA] transition-colors hover:text-[#38BDF8]"
              >
                Discord
                <span className="font-mono text-[10px] text-[#7299C7]">
                  {copied === "discord"
                    ? `COPIED (${PROFILE.discord})`
                    : PROFILE.discord}
                </span>
              </button>

              <button
                type="button"
                onClick={() => copyText("email", PROFILE.email)}
                className="flex w-full items-center justify-between py-5 text-left text-sm text-[#AAB8CA] transition-colors hover:text-[#38BDF8]"
              >
                Copy Email Address
                <span className="font-mono text-[10px] text-[#7299C7]">
                  {copied === "email" ? "COPIED" : "COPY"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#26364B] bg-[#080C14]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-8 font-mono text-[11px] text-[#8998AC] sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.username})
          </p>
          <a
            href="#home"
            className="text-[#7299C7] transition-colors hover:text-[#38BDF8]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}