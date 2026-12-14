import { useState, useEffect, useCallback } from "react";
import { Github, Link2, Star, GitFork, ArrowUpRight, AlertCircle, RefreshCw, ExternalLink } from "lucide-react";

interface GithubRepo {
  name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

interface GithubProfile {
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  html_url: string;
}

const GITHUB_USERNAME = "vic-fmr";

const FALLBACK_REPOS: GithubRepo[] = [
  {
    name: "karaq-karaoke-manager",
    description: "Sistema de gerenciamento de filas e sessões de Karaoke em tempo real com Angular e Spring Boot.",
    html_url: `https://github.com/${GITHUB_USERNAME}/karaq`,
    homepage: "https://example.com/karaq-demo",
    stargazers_count: 8,
    forks_count: 2,
    language: "TypeScript",
    updated_at: "2026-05-27T22:30:00Z",
  },
  {
    name: "jira-ai-integration",
    description: "Automatização de criação de Histórias de Usuário no Jira utilizando SpringAI e APIs REST.",
    html_url: `https://github.com/${GITHUB_USERNAME}/jira-ai`,
    homepage: null,
    stargazers_count: 12,
    forks_count: 3,
    language: "Java",
    updated_at: "2026-05-20T10:15:00Z",
  },
  {
    name: "trail-educational-platform",
    description: "Plataforma de cursos personalizada com IA utilizando Next.js e C# para métricas de desenvolvimento.",
    html_url: `https://github.com/${GITHUB_USERNAME}/trail`,
    homepage: "https://example.com/trail-demo",
    stargazers_count: 15,
    forks_count: 4,
    language: "C#",
    updated_at: "2026-04-12T14:40:00Z",
  },
];

export default function GitHubIntegration() {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [profileData, setProfileData] = useState<GithubProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchGithubData = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setErrorMsg(null);

    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { signal }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, { signal }),
      ]);

      if (profileRes.ok) {
        const uData = await profileRes.json();
        setProfileData({
          avatar_url: uData.avatar_url,
          name: uData.name || uData.login,
          bio: uData.bio || "Estudante de Análise e Desenvolvimento de Sistemas",
          public_repos: uData.public_repos,
          followers: uData.followers,
          html_url: uData.html_url,
        });
      }

      if (!reposRes.ok) {
        if (reposRes.status === 403 || reposRes.status === 429) {
          throw new Error("Limite de requisições da API do GitHub atingido. Exibindo dados de referência.");
        }
        if (reposRes.status === 404) {
          throw new Error("Perfil do GitHub não encontrado. Exibindo dados de referência.");
        }
        throw new Error("Não foi possível consultar a API do GitHub no momento.");
      }

      const rawRepos = await reposRes.json();
      if (Array.isArray(rawRepos)) {
        const formatted: GithubRepo[] = rawRepos.map((r: Record<string, unknown>) => ({
          name: String(r.name ?? ""),
          description: String(r.description || "Sem descrição registrada no repositório."),
          html_url: String(r.html_url ?? ""),
          homepage: r.homepage ? String(r.homepage) : null,
          stargazers_count: Number(r.stargazers_count ?? 0),
          forks_count: Number(r.forks_count ?? 0),
          language: String(r.language || "TypeScript"),
          updated_at: String(r.updated_at ?? ""),
        }));
        setRepos(formatted);
      } else {
        throw new Error("Resposta inesperada da API do GitHub.");
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setErrorMsg(err instanceof Error ? err.message : "Conexão com a API externa indisponível.");
      setRepos(FALLBACK_REPOS);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGithubData(controller.signal);
    return () => controller.abort();
  }, [fetchGithubData]);

  return (
    <div id="github-integration" className="space-y-8">
      <div className="border-b border-zinc-800 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2 id="github-heading" className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight flex items-center gap-2.5">
            <Github size={22} className="text-indigo-400" aria-hidden="true" />
            <span>Atividade no GitHub</span>
          </h2>
          <p className="text-sm text-zinc-400">
            Repositórios públicos sincronizados diretamente da API do GitHub.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchGithubData()}
          disabled={loading}
          className="self-start sm:self-auto px-3.5 py-2 min-h-[44px] bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 rounded-xl inline-flex items-center gap-2 text-xs font-mono transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <RefreshCw size={14} className={loading ? "animate-spin text-indigo-400" : ""} aria-hidden="true" />
          <span>Atualizar</span>
        </button>
      </div>

      {/* Profile Strip with skeleton height reservation to avoid CLS */}
      {loading && !profileData ? (
        <div
          aria-hidden="true"
          className="h-[88px] rounded-2xl border border-zinc-800 bg-zinc-900/40 animate-pulse"
        />
      ) : (
        profileData && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-zinc-900/50 rounded-2xl border border-zinc-800">
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={profileData.avatar_url}
                alt={`Avatar de ${profileData.name} no GitHub`}
                width={48}
                height={48}
                loading="lazy"
                className="w-12 h-12 rounded-full border border-indigo-500/30 shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <h3 className="text-base font-semibold text-white truncate">{profileData.name}</h3>
                <p className="text-xs sm:text-sm text-zinc-300 truncate">{profileData.bio}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 shrink-0">
              <div className="flex items-center gap-4 text-xs font-mono text-zinc-300">
                <span>
                  <strong className="text-indigo-300">{profileData.public_repos}</strong> repositórios
                </span>
                <span>
                  <strong className="text-indigo-300">{profileData.followers}</strong> seguidores
                </span>
              </div>

              <a
                href={profileData.html_url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir perfil de ${profileData.name} no GitHub`}
                className="min-w-[44px] min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Ver perfil</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        )
      )}

      {errorMsg && (
        <div
          role="status"
          className="p-4 bg-zinc-900/70 border border-zinc-800 rounded-xl flex items-start gap-3 text-xs sm:text-sm text-zinc-300"
        >
          <AlertCircle size={16} className="text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-semibold text-white block">Aviso da API do GitHub</span>
            <span>{errorMsg}</span>
          </div>
        </div>
      )}

      {/* Full-width Repo Grid */}
      {loading && repos.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" aria-hidden="true">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-44 rounded-2xl border border-zinc-800 bg-zinc-900/40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {repos.map((repo) => (
            <article
              key={repo.name}
              className="p-5 bg-zinc-900/50 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-mono text-sm font-bold text-white tracking-tight break-words">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-indigo-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                    >
                      {repo.name}
                    </a>
                  </h3>

                  <span className="shrink-0 text-xs font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-md">
                    {repo.language}
                  </span>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/70">
                <div className="flex items-center gap-3 text-zinc-400 text-xs font-mono">
                  <span className="inline-flex items-center gap-1" title="Estrelas">
                    <Star size={12} className="text-amber-400 fill-amber-400" aria-hidden="true" />
                    <span>{repo.stargazers_count}</span>
                  </span>
                  <span className="inline-flex items-center gap-1" title="Forks">
                    <GitFork size={12} aria-hidden="true" />
                    <span>{repo.forks_count}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {repo.homepage && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-emerald-300 hover:underline py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                    >
                      <span>Demo</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-indigo-300 hover:underline py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded"
                  >
                    <span>Código</span>
                    <Link2 size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
