import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { ChevronLeft, ChevronRight, Code2, ExternalLink, ArrowUpRight } from "lucide-react";
import AccordionGallery from "./react-bits-components/AccordionGallery";

interface ProjectsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isWideScreen, setIsWideScreen] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  );
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

  const getGithubRepositories = (project: Project) =>
    project.githubRepositories ?? (project.githubUrl
      ? [{ name: "GitHub", url: project.githubUrl }]
      : []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateViewport = () => setIsWideScreen(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  const scrollToProject = (index: number) => {
    const carousel = mobileCarouselRef.current;
    const slide = carousel?.querySelector<HTMLElement>(`[data-project-slide="${index}"]`);
    if (!carousel || !slide) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    slide.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "nearest",
      inline: "start",
    });
    setActiveProjectIndex(index);
  };

  const updateActiveProject = () => {
    const carousel = mobileCarouselRef.current;
    if (!carousel) return;

    const trackLeft = carousel.getBoundingClientRect().left;
    const slides = Array.from(carousel.querySelectorAll<HTMLElement>("[data-project-slide]"));
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });

    setActiveProjectIndex(closestIndex);
  };

  return (
    <div id="projects-showcase" className="space-y-8">
      <div className="space-y-1.5 border-b border-zinc-800 pb-5">
        <h2 id="projetos-heading" className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2.5">
          <Code2 size={22} className="text-indigo-400" aria-hidden="true" />
          <span>Projetos em Destaque</span>
        </h2>
        <p className="text-sm text-zinc-400">
          Sistemas acadêmicos e pessoais com foco em arquitetura limpa e tempo real.
        </p>
      </div>

      <div className="space-y-6">
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Projetos em destaque"
          className="space-y-4 md:hidden"
        >
          <div
            id="mobile-project-carousel"
            ref={mobileCarouselRef}
            onScroll={updateActiveProject}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                data-project-slide={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`Projeto ${index + 1} de ${PROJECTS.length}: ${project.title}`}
                className="relative h-[440px] min-w-[calc(100%_-_1.25rem)] snap-start overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:h-[460px]"
              >
                <img
                  src={project.image}
                  alt={`Preview do projeto ${project.title}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-zinc-950/10"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/15 bg-black/35 px-2 py-1 text-[10px] font-mono text-zinc-200 backdrop-blur-sm"
                      >
                        {technology}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="rounded-md border border-white/15 bg-black/35 px-2 py-1 text-[10px] font-mono text-zinc-300 backdrop-blur-sm">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-display font-semibold leading-tight text-white">
                      {project.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white shadow-lg transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Ver detalhes</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                    )}
                    {getGithubRepositories(project).map((repository) => (
                      <a
                        key={repository.url}
                        href={repository.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900/90 px-3 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Code2 size={14} aria-hidden="true" />
                        <span>{repository.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => scrollToProject(activeProjectIndex - 1)}
              disabled={activeProjectIndex === 0}
              aria-label="Ver projeto anterior"
              aria-controls="mobile-project-carousel"
              className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <span className="text-xs font-medium text-zinc-400" aria-live="polite" aria-atomic="true">
              Projeto {activeProjectIndex + 1} de {PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => scrollToProject(activeProjectIndex + 1)}
              disabled={activeProjectIndex === PROJECTS.length - 1}
              aria-label="Ver próximo projeto"
              aria-controls="mobile-project-carousel"
              className="inline-flex size-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {isWideScreen && (
        <div className="hidden w-full overflow-hidden md:block">
            <AccordionGallery
              items={PROJECTS.map((project) => ({
                image: project.image,
                label: project.title,
                alt: `Preview do projeto ${project.title}`,
                actions: (
                  <div className="flex w-full flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-medium shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                      <span>Ver detalhes</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                      {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 text-xs sm:text-sm font-medium shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                      )}
                      {getGithubRepositories(project).map((repository) => (
                      <a
                        key={repository.url}
                        href={repository.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-zinc-100 text-xs sm:text-sm font-medium shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Code2 size={14} aria-hidden="true" />
                        <span>{repository.name}</span>
                      </a>
                      ))}
                    </div>
                  </div>
                ),
              }))}
              defaultIndex={0}
              height={460}
              gap={12}
              radius={8}
              accentColor="#9f1239"
              overlayColor="#09090b"
              textColor="#ffffff"
              grayscale={true}
              parallax={1.5}
              className="w-full"
              duration={0.4}
            />
        </div>
        )}
      </div>
    </div>
  );
}
