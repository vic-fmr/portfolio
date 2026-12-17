import { useEffect, useState } from "react";
import { FileDown, Github, Linkedin, Mail, Pause, Play, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { PERSONAL_INFO, SKILLS } from "../data";
import FluxLines from "./react-bits-components/FluxLines";
import LogoLoop from './react-bits-components/LogoLoop';

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiDocker,
  SiGit,
} from 'react-icons/si';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", hoverColor: "#ffffff" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#339933" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org", hoverColor: "#3776ab" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org", hoverColor: "#4169e1" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com", hoverColor: "#2496ed" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#f05032" },
];


interface HeaderProps {
  onOpenChat: () => void;
}

function formatLocalTime(date: Date): string {
  return date.toLocaleTimeString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const slideUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const hoverUnderlineClass =
  "relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100";

export default function Header({ onOpenChat }: HeaderProps) {
  const [isFluxPaused, setIsFluxPaused] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
  );
  const [localTime, setLocalTime] = useState(() => formatLocalTime(new Date()));

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobileViewport(mobileQuery.matches);

    updateViewport();
    mobileQuery.addEventListener("change", updateViewport);

    return () => mobileQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatLocalTime(new Date()));
    }, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  const navLinks = [
    { href: "#projetos", label: "Projetos" },
    { href: "#github", label: "GitHub" },
    { href: "#stack", label: "Stack" },
    { href: "#formacao", label: "Formação" },
  ];

  const featuredSkills = SKILLS.filter((skill) => skill.isFeatured).slice(0, 4);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      id="portfolio-header"
      className="relative isolate flex min-h-svh w-full flex-col justify-between overflow-hidden border-b border-zinc-800/80"
    >
      {/* Fundo FluxLines com fade-in lento */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.1, ease: "easeOut" }}
        className="hero-flux-background pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        <FluxLines
          className="absolute inset-0"
          colors={["#881337", "#be123c", "#fda4af", "#fff1f2"]}
          speed={0.1}
          turbulence={0.7}
          shimmer={0.7}
          rimWidth={0.15}
          glow={4}
          mouseStrength={0.5}
          mouseInteraction={!isMobileViewport}
          clickSwirl={false}
          intro={true}
          dpr={isMobileViewport ? 0.5 : 0.75}
          paused={isFluxPaused}
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 py-6 sm:px-8 sm:py-8"
      >
        {/* Navegação superior minimalista */}
        <motion.nav
          variants={slideUpVariants}
          aria-label="Navegação principal"
          className="no-print flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-1 sm:justify-between"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:gap-x-10">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                className={`${hoverUnderlineClass} text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 sm:text-xs`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenChat}
            className={`${hoverUnderlineClass} inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-rose-200 transition-colors cursor-pointer hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 sm:text-xs`}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Entrevistar IA</span>
          </button>
        </motion.nav>

        {/* Bloco central inspirado na referência */}
        <div className="my-auto flex flex-col items-center py-10 text-center">
          <motion.p
            variants={slideUpVariants}
            className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-200/90 sm:mb-7 sm:text-xs"
          >
            Desenvolvedor de Software
          </motion.p>

          <motion.h1
            variants={slideUpVariants}
            className="font-display text-[clamp(3.25rem,13vw,9.5rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] text-white select-none"
          >
            <span className="block">VICTOR</span>
            <span className="inline-flex items-start justify-center">
              <span>MARQUES</span>
              <span
                aria-hidden="true"
                className="ml-1.5 mt-1 text-[0.38em] font-bold leading-none"
              >
                ®
              </span>
            </span>
          </motion.h1>
        </div>

        <div className="my-4 sm:my-6 w-full">
          <LogoLoop
            logos={techLogos}
            speed={50}
            gap={36}
            layout="line"
            bend={0.5}
            magnify={0}
            labels="inline"
            muted={0}
            fadeOut
          />
        </div>

        {/* Rodapé do header com metadados e links */}
        <motion.div
          variants={slideUpVariants}
          className="items-center justify-between gap-4 border-t border-white/10 pt-5 text-center sm:flex-row sm:items-end sm:text-left"
        >

          <div className="no-print flex flex-wrap items-center justify-center gap-x-12 gap-y-2 text-xs text-zinc-200">
            <a
              href="/CV-Victor_Ferreira_Marques.pdf"
              download
              className={`${hoverUnderlineClass} inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300`}
            >
              <FileDown size={14} aria-hidden="true" />
              <span>CV</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className={`${hoverUnderlineClass} inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300`}
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className={`${hoverUnderlineClass} inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300`}
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className={`${hoverUnderlineClass} inline-flex items-center gap-1.5 uppercase tracking-[0.14em] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300`}
            >
              <Mail size={14} aria-hidden="true" />
              <span>E-mail</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
