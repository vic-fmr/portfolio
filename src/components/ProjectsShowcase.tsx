import { PROJECTS } from "../data";
import { Project } from "../types";
import { Code2, ExternalLink, ArrowUpRight } from "lucide-react";
import AccordionGallery from "./react-bits-components/AccordionGallery";

interface ProjectsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const getGithubRepositories = (project: Project) =>
    project.githubRepositories ?? (project.githubUrl
      ? [{ name: "GitHub", url: project.githubUrl }]
      : []);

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
        <div className="w-full overflow-hidden">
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
      </div>
    </div>
  );
}
