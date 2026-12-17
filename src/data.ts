import { Project, SkillItem, AcademicMilestone } from "./types";

export const PERSONAL_INFO = {
  name: "Victor F. Marques",
  title: "Desenvolvedor Full-Stack & Estudante de ADS",
  location: "Brasil",
  period: "4º Período",
  currentInstitution: "Faculdade de Tecnologia",
  bio: "Estudante de Análise e Desenvolvimento de Sistemas (ADS) focado no desenvolvimento Full-Stack com experiência em ecossistemas modernos como TypeScript (React/Next.js/Angular), Java (Spring Boot, Security, Data JPA, AI).",
  email: "victorfmarques12@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
};

export const PROJECTS: Project[] = [
  {
    id: "karaq",
    title: "KaraQ - Fila de Gerenciamento de Karaoke",
    image: "/karaq-print.webp",
    description: "Sistema de gerenciamento de filas e sessões de Karaoke em tempo real.",
    longDescription: "O KaraQ é uma plataforma robusta para gestão de filas de Karaoke. O sistema permite a entrada de usuários em sessões, escolha de músicas via API do YouTube e o gerenciamento dinâmico da fila de espera em tempo real através de WebSockets.",
    objectives: "Automatizar o gerenciamento de filas em estabelecimentos de Karaoke, proporcionando uma experiência fluida tanto para os clientes quanto para os operadores.",
    stack: ["Angular", "Spring Boot", "Spring Security", "WebSocket", "JPA", "PostgreSQL", "YouTube API"],
    role: "Desenvolvedor Full-Stack",
    period: "4º Período",
    type: "academic",
    challenges: "Sincronização em tempo real da fila entre múltiplos clientes e o servidor.",
    solutions: "Implementação de WebSockets para comunicação bidirecional e Spring Security para garantir a integridade das sessões.",
    results: "Interface altamente responsiva com atualizações instantâneas, eliminando a necessidade de recarregamento de página.",
    githubUrl: "https://github.com/vic-fmr/karaoke-queue-poo",
    liveUrl: "https://karaq.vercel.app/"
  },
  {
    id: "trail",
    title: "Trail - Trilhas de Aprendizagem",
    image: "/trail-print.webp",
    description: "Plataforma para organizar trilhas de aprendizagem, desafios técnicos e mentorias do Programa Residência Porto Digital.",
    longDescription: "O Trail é uma plataforma em desenvolvimento para apoiar a gestão de trilhas de aprendizagem e desafios técnicos, conectando estudantes, mentores e gestores. O projeto faz parte do Programa Residência Porto Digital, com mentoria técnica da Avanade.",
    objectives: "Estruturar o acompanhamento do aprendizado, desde a organização de desafios até o envio de entregas e o feedback dos mentores.",
    stack: ["ASP.NET Core", ".NET 10", "Entity Framework Core", "SQL Server", "JWT", "Swagger / OpenAPI", "Azure App Service", "Azure SQL"],
    role: "Desenvolvimento Full-Stack",
    period: "Residência Porto Digital",
    type: "academic",
    githubRepositories: [
      { name: "Frontend", url: "https://github.com/mxs2/trail-frontend" },
      { name: "Backend", url: "https://github.com/mxs2/trail-backend" },
    ],
    liveUrl: "https://avanade-trail.vercel.app/ "
  },
  {
    id: "jira-ai-integration",
    title: "Jira IA Generator",
    image: "/jiraai-print.webp",
    description: "Aplicação que transforma documentos de requisitos em épicos, histórias de usuário e tarefas para o Jira com apoio de IA.",
    longDescription: "O Jira IA Generator analisa documentos de requisitos em PDF, DOCX ou TXT e sugere um backlog estruturado. Antes do envio ao Jira Cloud, usuários podem revisar, editar, adicionar ou remover as sugestões e selecionar o projeto de destino.",
    objectives: "Reduzir o trabalho manual na criação do backlog inicial e acelerar o cadastro de novas funcionalidades no Jira.",
    stack: ["Angular", "Spring Boot", "MariaDB", "API REST", "JWT", "Jira Cloud API", "LLM"],
    role: "Desenvolvedor Full-Stack",
    period: "4º Período",
    type: "academic",
    challenges: "Converter requisitos de documentos em sugestões consistentes e organizar a revisão antes da criação de itens no Jira.",
    solutions: "Processamento dos documentos por um agente de IA, com uma etapa de revisão e integração autenticada com a API do Jira Cloud.",
    githubUrl: "https://github.com/vic-fmr/jira-ai-integration",
  },

];

export const SKILLS: SkillItem[] = [
  // Linguagens de Programação
  { name: "Java", level: 90, description: "Especialista no ecossistema Spring (Boot, Security, Data JPA, AI) para APIs robustas e escaláveis.", category: "language", isFeatured: true },
  { name: "TypeScript / JS", level: 88, description: "Desenvolvimento avançado com tipos estritos, ES6+ e integração de ecossistemas modernos.", category: "language", isFeatured: true },
  { name: "C#", level: 65, description: "Desenvolvimento de backends escaláveis com .NET para plataformas de ensino.", category: "language" },

  // Frameworks/Bibliotecas Frontend
  { name: "React / Next.js", level: 90, description: "Construção de interfaces performáticas com Server Components, Hooks e renderização híbrida.", category: "frontend", isFeatured: true },
  { name: "Angular", level: 75, description: "Desenvolvimento de aplicações complexas com injeção de dependência e gerenciamento de estado.", category: "frontend" },
  { name: "Tailwind CSS", level: 92, description: "Estilização responsiva mobile-first com utilities personalizadas.", category: "frontend" },

  // Frameworks/Bibliotecas Backend
  { name: "Spring Boot", level: 85, description: "Domínio completo de Spring Security para autenticação, SpringAI para integrações e JPA para persistência.", category: "backend", isFeatured: true },
  { name: "Node.js / Express", level: 83, description: "Execução assíncrona no servidor e roteamentos modulares.", category: "backend" },
  { name: "Supabase", level: 75, description: "Backend-as-a-Service, autenticação e banco de dados em tempo real.", category: "backend" },

  // Banco de Dados
  { name: "PostgreSQL", level: 80, description: "Modelagem de dados (DER/MER), chaves estrangeiras e otimização de consultas.", category: "database" },

  // Ferramentas
  { name: "Git & GitHub", level: 90, description: "Controle de versão avançado, fluxos de trabalho colaborativos e Git Flow.", category: "tools", isFeatured: true },
  { name: "Docker", level: 80, description: "Conteinerização de aplicações, gerenciamento de imagens e ambientes isolados para portabilidade.", category: "tools", isFeatured: true },
  { name: "WebSocket", level: 70, description: "Comunicação em tempo real para sistemas de fila e sessões interativas.", category: "tools" }
];

export const ACADEMIC_TIMELINE: AcademicMilestone[] = [
  {
    period: "1º Período",
    semesterName: "Programação & Fundamentos",
    status: "completed",
    description: "Introdução à lógica e fundamentos da computação, focando em bases matemáticas e gestão de pessoas.",
    courses: ["Introdução à Computação", "Matemática para Computação", "Sistemas Digitais", "Fundamentos de Programação", "Projeto 1", "FP1: Gestão de Pessoas"]
  },
  {
    period: "2º Período",
    semesterName: "Problemas Computacionais",
    status: "completed",
    description: "Exploração de diferentes paradigmas de programação, lógica avançada e design de interfaces humano-computador.",
    courses: ["Programação Imperativa e Funcional", "Interfaces Humano Computador", "Lógica para Computação", "Fundamentos e Desenvolvimento de Softwares", "Projeto 2", "FP2: Gestão de Projetos"]
  },
  {
    period: "3º Período",
    semesterName: "Infraestruturas Computacionais",
    status: "completed",
    description: "Foco em infraestrutura básica de hardware e rede, algoritmos estruturados e programação orientada a objetos.",
    courses: ["Programação Orientada a Objetos", "Infraestrutura de Software (SO)", "Infraestrutura de Comunicação (RSD)", "Algoritmo e Estrutura de Dados", "Estatística e Probabilidade", "Projeto 3"]
  },
  {
    period: "4º Período",
    semesterName: "Métodos e Técnicas (Atual)",
    status: "current",
    description: "Aprofundamento em bancos de dados, engenharia de software, sistemas distribuídos e desenvolvimento web avançado.",
    courses: ["Modelagem e Projeto de BD", "Requisitos, Projeto de Software e Validação", "Computação Concorrente, Paralela e Distribuída", "Desenvolvimento Web", "Engenharia de Software e IA", "Projeto 4"]
  },
  {
    period: "5º Período",
    semesterName: "Sistemas & Negócios",
    status: "future",
    description: "Consolidação com foco em segurança da informação, desenvolvimento mobile e visão de negócios na internet.",
    courses: ["Segurança da Informação", "Desenvolvimento Mobile", "Eletiva 2", "Eletiva 3", "Negócios na Internet", "Projeto 5"]
  }
];
