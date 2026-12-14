import { useState } from "react";
import { ACADEMIC_TIMELINE } from "../data";
import { GraduationCap, CheckCircle, Clock, BookOpen } from "lucide-react";

export default function AcademicTimeline() {
  const defaultOpenPeriod = ACADEMIC_TIMELINE.find((m) => m.status === "current")?.period;
  const [openPeriods, setOpenPeriods] = useState<string[]>(
    defaultOpenPeriod ? [defaultOpenPeriod] : []
  );

  const togglePeriod = (period: string) => {
    setOpenPeriods((prev) =>
      prev.includes(period) ? prev.filter((p) => p !== period) : [...prev, period]
    );
  };

  return (
    <div id="academic-timeline" className="space-y-8">
      <div className="border-b border-zinc-800 pb-5 space-y-1.5">
        <h2
          id="formacao-heading"
          className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2.5"
        >
          <GraduationCap size={22} className="text-indigo-400" aria-hidden="true" />
          <span>Formação em ADS</span>
        </h2>
        <p className="text-sm text-zinc-400">
          Acompanhamento semestral da graduação em Análise e Desenvolvimento de Sistemas. Clique em um período para expandir as disciplinas.
        </p>
      </div>

      <div className="space-y-3">
        {ACADEMIC_TIMELINE.map((milestone, idx) => {
          const isCompleted = milestone.status === "completed";
          const isCurrent = milestone.status === "current";
          const isOpen = openPeriods.includes(milestone.period);
          const btnId = `timeline-btn-${idx}`;
          const panelId = `timeline-panel-${idx}`;

          return (
            <div
              key={milestone.period}
              data-open={isOpen ? "true" : "false"}
              className="t-acc rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-colors hover:border-zinc-700"
            >
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => togglePeriod(milestone.period)}
                  className="t-acc-head w-full flex items-center justify-between gap-4 p-5 min-h-[60px] text-left cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <div className="flex flex-wrap items-center gap-3 min-w-0">
                    {isCompleted ? (
                      <span
                        className="w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <CheckCircle size={13} />
                      </span>
                    ) : isCurrent ? (
                      <span
                        className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Clock size={13} />
                      </span>
                    ) : (
                      <span
                        className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <span className="w-2 h-2 rounded-full bg-zinc-500" />
                      </span>
                    )}

                    <span className="text-xs font-mono font-semibold text-indigo-300 shrink-0">
                      {milestone.period}
                    </span>

                    <span className="text-base font-display font-semibold text-white">
                      {milestone.semesterName}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`hidden sm:inline-flex text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                          : isCurrent
                          ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/25"
                          : "bg-zinc-850 text-zinc-400 border-zinc-800"
                      }`}
                    >
                      {isCompleted ? "Concluído" : isCurrent ? "Cursando" : "Planejado"}
                    </span>

                    <span className="t-acc-chevron text-zinc-400" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 6.5L8 10.5L12 6.5" />
                      </svg>
                    </span>
                  </div>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="t-acc-panel"
              >
                <div className="t-acc-panel-inner">
                  <div className="px-5 pb-5 pt-1 border-t border-zinc-800/70 space-y-4">
                    <p className="text-sm text-zinc-300 leading-relaxed pt-3">
                      {milestone.description}
                    </p>

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                        <BookOpen size={13} aria-hidden="true" />
                        <span>Disciplinas ({milestone.courses.length})</span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {milestone.courses.map((course) => (
                          <span
                            key={course}
                            className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-950 text-zinc-200 border border-zinc-800"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
