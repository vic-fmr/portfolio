import { useEffect, useState } from "react";
import {
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { PERSONAL_INFO, SKILLS } from "../data";
import FluxLines from "./react-bits-components/FluxLines";
import RefineFrame from "./react-bits-components/RefineFrame";

interface HeaderProps {
  onOpenChat: () => void;
}

export default function Header({ onOpenChat }: HeaderProps) {
  const [isFluxPaused, setIsFluxPaused] = useState(false);
  const [canRenderFlux, setCanRenderFlux] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const updateViewport = () => setCanRenderFlux(desktopQuery.matches);

    updateViewport();
    desktopQuery.addEventListener("change", updateViewport);

    return () => desktopQuery.removeEventListener("change", updateViewport);
  }, []);

  const navLinks = [
    { href: "#projetos", label: "Projetos" },
    { href: "#github", label: "GitHub" },
    { href: "#stack", label: "Stack" },
    { href: "#formacao", label: "Formação" },
  ];

  const featuredSkills = SKILLS.filter((skill) => skill.isFeatured).slice(0, 4);

  return (
    <header
      id="portfolio-header"
      className="relative isolate flex min-h-svh w-full flex-col overflow-hidden border-b border-zinc-800/80"
    >
      <div className="hero-flux-background absolute inset-0 z-0" aria-hidden="true">
        {canRenderFlux && (
          <FluxLines
            className="absolute inset-0"
            colors={["#881337", "#be123c", "#fda4af", "#fff1f2"]}
            speed={0.1}
            turbulence={0.55}
            shimmer={1.2}
            glow={1.35}
            opacity={0.58}
            mouseStrength={0.25}
            clickSwirl={false}
            intro={false}
            dpr={0.75}
            paused={isFluxPaused}
          />
        )}
      </div>

      <nav
        aria-label="Navegação principal"
        className="relative z-20 border-b border-white/10 no-print"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-3.5">
          <a
            href="#portfolio-header"
            className="w-fit rounded font-display text-base font-bold tracking-tight text-white transition-colors hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Victor F. Marques
          </a>

          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-zinc-200 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={onOpenChat}
              className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-lg border border-indigo-400/30 bg-indigo-600/20 px-4 py-2 text-sm font-medium text-indigo-200 transition-colors hover:bg-indigo-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>Entrevistar IA</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-6 sm:px-8 sm:py-8 lg:py-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(17rem,0.7fr)] lg:gap-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-zinc-950/40 px-3 py-1 text-xs sm:text-sm text-rose-100 lg:mb-5">
              <GraduationCap size={16} aria-hidden="true" />
              <span>Portfólio · {PERSONAL_INFO.period} em ADS</span>
            </div>

            <h1 className="max-w-[12ch] font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              {PERSONAL_INFO.name}
            </h1>

            <p className="mt-3 max-w-2xl text-lg font-medium leading-snug text-zinc-100 sm:text-xl lg:mt-4">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {PERSONAL_INFO.bio}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 no-print lg:mt-6">
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <Sparkles size={16} aria-hidden="true" />
                <span>Conversar com Gêmeo IA</span>
              </button>

              <a
                href="/CV-Victor_Ferreira_Marques.pdf"
                download
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-zinc-950/35 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Baixar currículo</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-zinc-200 no-print lg:mt-5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Mail size={16} aria-hidden="true" />
                E-mail
              </a>
            </div>
          </div>

          <aside
            aria-label="Retrato e resumo profissional"
            className="border-t border-white/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <RefineFrame
              status="complete"
              aspectRatio="1 / 1"
              width={210}
              radius={20}
              background="#09090b"
              color="#fff1f2"
              stageDuration={180}
              sweep={false}
              showStatus={false}
              labels={{ complete: `Retrato de ${PERSONAL_INFO.name}` }}
              className="hero-portrait-frame mx-auto mb-4 ring-1 ring-rose-100/20 shadow-[0_24px_80px_rgba(136,19,55,0.24)] lg:mx-0 lg:mb-5"
            >
              <img
                src="/profile.webp"
                alt={`Retrato de ${PERSONAL_INFO.name}`}
                width={460}
                height={460}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="object-cover object-center"
              />
            </RefineFrame>

            <div>
              <p className="text-xs text-zinc-300 sm:text-sm">Formação</p>
              <p className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {PERSONAL_INFO.period}
              </p>
              <p className="mt-1 max-w-xs text-sm leading-relaxed text-zinc-300">
                Análise e Desenvolvimento de Sistemas
              </p>
            </div>

            <div className="mt-4 border-t border-white/15 pt-3.5">
              <p className="text-xs text-zinc-300 sm:text-sm">Tecnologias em destaque</p>
              <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5">
                {featuredSkills.map((skill) => (
                  <li key={skill.name} className="text-sm leading-6 text-zinc-100">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-white/15 pt-3.5 text-sm text-zinc-300">
              <MapPin size={16} aria-hidden="true" />
              <span>{PERSONAL_INFO.location} · Remoto / híbrido</span>
            </div>
          </aside>
        </motion.div>
      </div>

      {canRenderFlux && (
        <button
          type="button"
          onClick={() => setIsFluxPaused((paused) => !paused)}
          aria-label={isFluxPaused ? "Retomar animação das linhas" : "Pausar animação das linhas"}
          aria-pressed={isFluxPaused}
          className="absolute bottom-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-zinc-950/70 text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 motion-reduce:hidden sm:bottom-7 sm:right-7"
        >
          {isFluxPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </header>
  );
}
