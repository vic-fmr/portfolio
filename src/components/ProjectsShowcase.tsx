import { useState, useEffect, useRef } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Code2, FileText, Award, X, ExternalLink, ShieldAlert, Cpu } from "lucide-react";
import AccordionGallery from "./react-bits-components/AccordionGallery";

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const handleOpenProject = (project: Project, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setSelectedProject(project);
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
        <div className="w-screen relative left-1/2 -translate-x-1/2 px-4 sm:px-8">
          <AccordionGallery
            items={PROJECTS.map((project) => ({
              image: (project as Project & { image?: string }).image ?? "/placeholder.png",
              label: project.title,
              // link: project.link
              alt: `Preview do projeto ${project.title}`,
            }))}
            defaultIndex={0}
            height={460}
            gap={12}
            radius={16}
            accentColor="#818cf8"
            overlayColor="#09090b"
            textColor="#ffffff"
            grayscale={false}
            className="w-full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={(e) => handleOpenProject(project, e.currentTarget)}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-800/80 text-xs font-mono text-zinc-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <FileText size={14} className="text-indigo-400" aria-hidden="true" />
              <span>{project.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15, ease: [0.22, 1, 0.36, 1] } }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 4, transition: { duration: 0.15, ease: [0.22, 1, 0.36, 1] } }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-zinc-800 bg-zinc-950">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-zinc-800 px-2.5 py-0.5 rounded text-zinc-200">
                      {selectedProject.period}
                    </span>
                    <span className="text-xs font-mono text-indigo-300 font-medium uppercase tracking-wide">
                      {selectedProject.type === "academic" ? "Projeto Acadêmico" : "Projeto Pessoal"}
                    </span>
                  </div>
                  <h3 id="project-modal-title" className="text-xl font-display font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fechar detalhes do projeto"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 space-y-6 flex-1 text-sm leading-relaxed text-zinc-200 custom-scrollbar">
                <div className="space-y-2">
                  <h4 className="flex items-center gap-1.5 font-mono font-semibold text-xs uppercase tracking-wider text-zinc-400">
                    <FileText size={14} className="text-indigo-400" aria-hidden="true" />
                    <span>Descrição Completa</span>
                  </h4>
                  <p className="text-zinc-200">{selectedProject.longDescription}</p>
                </div>

                {selectedProject.objectives && (
                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 font-mono font-semibold text-xs uppercase tracking-wider text-indigo-300">
                      <Award size={14} aria-hidden="true" />
                      <span>Objetivos do Projeto</span>
                    </h4>
                    <p className="p-3.5 bg-zinc-950/60 rounded-xl border border-zinc-800 text-zinc-300 text-sm">
                      {selectedProject.objectives}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-zinc-950/60 rounded-xl border border-zinc-800">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Papel no Time
                    </span>
                    <span className="font-semibold text-white">{selectedProject.role}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                      Categoria
                    </span>
                    <span className="font-semibold text-indigo-300">
                      {selectedProject.type === "academic" ? "Acadêmico" : "Pessoal"}
                    </span>
                  </div>
                </div>

                {selectedProject.challenges && (
                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 font-mono font-semibold text-xs uppercase tracking-wider text-red-300">
                      <ShieldAlert size={14} aria-hidden="true" />
                      <span>Desafio Técnico</span>
                    </h4>
                    <p className="p-3.5 rounded-xl bg-red-500/5 border border-red-500/15 text-zinc-200 text-sm">
                      {selectedProject.challenges}
                    </p>
                  </div>
                )}

                {selectedProject.solutions && (
                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 font-mono font-semibold text-xs uppercase tracking-wider text-emerald-300">
                      <Cpu size={14} aria-hidden="true" />
                      <span>Solução Arquitetural</span>
                    </h4>
                    <p className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-zinc-200 text-sm">
                      {selectedProject.solutions}
                    </p>
                  </div>
                )}

                {selectedProject.results && (
                  <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/20 flex items-start gap-3">
                    <Award className="text-amber-400 shrink-0 mt-0.5" size={18} aria-hidden="true" />
                    <div className="space-y-1">
                      <h4 className="font-semibold text-xs uppercase tracking-wider text-indigo-300">
                        Resultado Alcançado
                      </h4>
                      <p className="text-zinc-200 text-sm">{selectedProject.results}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Tecnologias Utilizadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-zinc-200 bg-zinc-800 px-3 py-1 rounded-lg border border-zinc-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 sm:px-6 bg-zinc-950 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-zinc-400">Victor F. Marques • ADS</span>

                <div className="flex items-center gap-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 py-2 px-3.5 min-h-[44px] rounded-lg text-xs font-mono font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <Code2 size={14} aria-hidden="true" />
                      <span>Repositório</span>
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 py-2 px-4 min-h-[44px] rounded-lg text-xs font-mono font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Demonstração</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
