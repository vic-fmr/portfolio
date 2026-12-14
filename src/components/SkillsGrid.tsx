import { useState } from "react";
import { SKILLS } from "../data";
import { Layout, Database, Terminal, Settings, Code2 } from "lucide-react";

export default function SkillsGrid() {
  const [activeTab, setActiveTab] = useState<
    "all" | "language" | "frontend" | "backend" | "database" | "tools"
  >("all");

  const categories = [
    { id: "all", label: "Todos", icon: null },
    { id: "language", label: "Linguagens", icon: Code2 },
    { id: "frontend", label: "Frontend", icon: Layout },
    { id: "backend", label: "Backend", icon: Terminal },
    { id: "database", label: "Banco de Dados", icon: Database },
    { id: "tools", label: "Ferramentas", icon: Settings },
  ] as const;

  const filteredSkills = SKILLS.filter(
    (s) => activeTab === "all" || s.category === activeTab
  );

  return (
    <div id="skills-grid-section" className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between border-b border-zinc-800 pb-5 gap-5">
        <div className="space-y-1.5">
          <h2
            id="stack-heading"
            className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2.5"
          >
            <Terminal size={22} className="text-indigo-400" aria-hidden="true" />
            <span>Stack Tecnológica</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Linguagens, frameworks e ferramentas utilizadas no desenvolvimento full-stack.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar tecnologias por categoria"
          className="flex flex-wrap gap-1 p-1 bg-zinc-905 rounded-xl border border-zinc-800 text-xs font-mono self-start lg:self-auto"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isActive
                    ? "bg-indigo-600 text-white font-medium"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                }`}
              >
                {Icon && <Icon size={13} aria-hidden="true" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((skill) => (
          <article
            key={skill.name}
            className="p-5 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-white text-lg tracking-tight">
                  {skill.name}
                </h3>
                {skill.isFeatured && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                    Core
                  </span>
                )}
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {skill.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
