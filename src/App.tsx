/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "motion/react";
import { Sparkles, Cpu } from "lucide-react";
import Header from "./components/Header";
import ProjectsShowcase from "./components/ProjectsShowcase";
import ProjectDetailPage from "./components/ProjectDetailPage";
import AcademicTimeline from "./components/AcademicTimeline";
import TwinChatbot from "./components/TwinChatbot";
import { PERSONAL_INFO } from "./data";
import { Project } from "./types";

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased selection:bg-indigo-500 selection:text-white">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-indigo-600 focus:text-white focus:text-sm focus:font-medium focus:outline-none focus:ring-2 focus:ring-white"
        >
          Pular para o conteúdo principal
        </a>

        <Header onOpenChat={() => setIsChatOpen(true)} />

        <div className="mx-auto px-5 sm:px-8">
          <main id="conteudo-principal" className="py-12 sm:py-16">
            <AnimatePresence mode="wait">
              {selectedProject ? (
                <ProjectDetailPage
                  key={selectedProject.id}
                  project={selectedProject}
                  onBack={() => setSelectedProject(null)}
                />
              ) : (
                <motion.div
                  key="portfolio-home"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="space-y-24"
                >
                  <section id="projetos" aria-labelledby="projetos-heading" className="scroll-mt-24">
                    <ProjectsShowcase onSelectProject={setSelectedProject} />
                  </section>

                  <section id="formacao" aria-labelledby="formacao-heading" className="scroll-mt-24">
                    <AcademicTimeline />
                  </section>

                  {/* Closing CTA for the AI Interview Drawer */}
                  <section
                    aria-labelledby="entrevista-heading"
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 no-print"
                  >
                    <div className="space-y-2 max-w-xl">
                      <h2 id="entrevista-heading" className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                        Quer saber mais sobre algum projeto ou experiência?
                      </h2>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        Converse com meu Gêmeo Virtual treinado com os detalhes da minha trajetória em ADS, stack e entregas técnicas.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsChatOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                    >
                      <Sparkles size={16} aria-hidden="true" />
                      <span>Abrir Entrevista IA</span>
                    </button>
                  </section>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <footer className="py-10 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-zinc-400 font-mono">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-zinc-400" aria-hidden="true" />
              <span>{PERSONAL_INFO.name} • {PERSONAL_INFO.period} de ADS</span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hover:text-white transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
              >
                {PERSONAL_INFO.email}
              </a>
              <span>© {new Date().getFullYear()}</span>
            </div>
          </footer>
        </div>

        <TwinChatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </MotionConfig>
  );
}
