import { useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Code2,
  Target,
  UserCheck,
  AlertTriangle,
  Lightbulb,
  Award,
  Layers,
} from "lucide-react";
import { Project } from "../types";

interface ProjectDetailPageProps {
  project: Project;
  onBack: () => void;
}

const TYPE_LABELS: Record<Project["type"], string> = {
  academic: "Projeto Acadêmico",
  personal: "Projeto Pessoal",
  "fictional-example": "Estudo de Caso",
};

export default function ProjectDetailPage({ project, onBack }: ProjectDetailPageProps) {
  const githubRepositories = project.githubRepositories ?? (project.githubUrl
    ? [{ name: "Repositório", url: project.githubUrl }]
    : []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onBack]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="max-w-5xl mx-auto py-8 sm:py-12 space-y-10"
      aria-labelledby="project-detail-title"
    >
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl border border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800 text-zinc-200 hover:text-white text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Voltar ao portfólio</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-indigo-300">
            {TYPE_LABELS[project.type]}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800">
            {project.period}
          </span>
        </div>
      </div>

      <header className="space-y-6">
        <div className="space-y-3">
          <h1
            id="project-detail-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight"
          >
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
            {project.description}
          </p>
        </div>

        {(project.liveUrl || githubRepositories.length > 0) && (
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Acessar Projeto</span>
              </a>
            )}
            {githubRepositories.map((repository) => (
              <a
                key={repository.url}
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Code2 size={16} aria-hidden="true" />
                <span>Ver {repository.name}</span>
              </a>
            ))}
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 aspect-video max-h-[480px] w-full">
          <img
            src={project.image}
            alt={`Preview do projeto ${project.title}`}
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-lg font-display font-semibold text-white">
              Visão Geral
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line">
              {project.longDescription}
            </p>
          </section>

          {project.objectives && (
            <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                <Target size={18} className="text-indigo-400" aria-hidden="true" />
                <span>Objetivos</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.objectives}
              </p>
            </section>
          )}

          {(project.challenges || project.solutions) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.challenges && (
                <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <h2 className="text-base font-display font-semibold text-white flex items-center gap-2">
                    <AlertTriangle size={17} className="text-amber-400" aria-hidden="true" />
                    <span>Desafios</span>
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.challenges}
                  </p>
                </section>
              )}

              {project.solutions && (
                <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <h2 className="text-base font-display font-semibold text-white flex items-center gap-2">
                    <Lightbulb size={17} className="text-emerald-400" aria-hidden="true" />
                    <span>Soluções</span>
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {project.solutions}
                  </p>
                </section>
              )}
            </div>
          )}

          {project.results && (
            <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
              <h2 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                <Award size={18} className="text-indigo-400" aria-hidden="true" />
                <span>Resultados e Aprendizados</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.results}
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-base font-display font-semibold text-white flex items-center gap-2">
              <UserCheck size={17} className="text-indigo-400" aria-hidden="true" />
              <span>Responsabilidades</span>
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">{project.role}</p>
          </section>

          <section className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
            <h2 className="text-base font-display font-semibold text-white flex items-center gap-2">
              <Layers size={17} className="text-indigo-400" aria-hidden="true" />
              <span>Tecnologias Utilizadas</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-zinc-800/80 border border-zinc-700/80 text-xs font-mono text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </motion.article>
  );
}
