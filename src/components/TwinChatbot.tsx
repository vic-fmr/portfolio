import { useState, useRef, useEffect, KeyboardEvent, type ReactNode } from "react";
import { ChatMessage } from "../types";
import { Sparkles, Send, Bot, User, CornerDownLeft, Trash2, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TwinChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TwinChatbot({ isOpen, onClose }: TwinChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Olá! Sou o **Gêmeo Virtual do Victor**, uma IA integrada ao portfólio.\n\nVocê pode perguntar sobre meus **projetos acadêmicos de ADS**, minhas **habilidades técnicas** ou disponibilidade para **vagas e projetos**. Como posso ajudar?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousMessageCount = useRef(messages.length);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const preDefinedPrompts = [
    { label: "O que é o KaraQ?", text: "Me fale detalhes sobre o projeto KaraQ de gerenciamento de Karaoke." },
    { label: "Como funciona o Jira AI?", text: "Explique como você automatizou a criação de HUs no Jira com IA." },
    { label: "O que é o projeto Trail?", text: "Fale sobre a plataforma Trail e como a IA personaliza os cursos." },
    { label: "Quais são suas tecnologias?", text: "Quais são as principais linguagens e frameworks que você domina?" },
  ];

  // Scroll only inside the message container when a new message arrives or loading starts
  useEffect(() => {
    if (!isOpen) return;
    if (messages.length > previousMessageCount.current || isLoading) {
      if (listRef.current) {
        listRef.current.scrollTo({
          top: listRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }
    previousMessageCount.current = messages.length;
  }, [messages.length, isLoading, isOpen]);

  // Accessible modal/drawer behavior: Escape, focus management, body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    try {
      const payloadMessages = [...messages, userMessage].map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      if (!res.ok) {
        throw new Error("Erro de rede no servidor");
      }

      const data = await res.json();

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.text || "Ops! Não consegui formular uma resposta no momento. Pode perguntar novamente?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "Desculpe, ocorreu uma instabilidade de comunicação com o servidor de IA. Mas posso adiantar que trabalho com TypeScript, React, Spring Boot, Java e C#! Você também pode falar por e-mail: victorfmarques12@gmail.com.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyboardSubmit = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage(inputText);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        sender: "bot",
        text: "Memória reiniciada! Pode fazer novas perguntas sobre competências, projetos do 4º período de ADS ou experiências de desenvolvimento.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  const renderBoldText = (txt: string) => {
    const parts = txt.split(/\*\*([\s\S]*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return (
          <strong key={i} className="font-semibold text-white">
            {part}
          </strong>
        );
      }
      return part;
    });
  };

  const parseMarkdownText = (text: string) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements: ReactNode[] = [];
    let inCodeBlock = false;
    let codeLines: string[] = [];

    lines.forEach((line, lineIdx) => {
      const trimmed = line.trim();

      if (trimmed.startsWith("```")) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeLines = [];
        } else {
          inCodeBlock = false;
          elements.push(
            <pre
              key={`code-${lineIdx}`}
              className="my-2 p-3 font-mono text-xs bg-zinc-950 text-indigo-300 rounded-lg overflow-x-auto border border-zinc-800"
            >
              <code>{codeLines.join("\n")}</code>
            </pre>
          );
        }
        return;
      }

      if (inCodeBlock) {
        codeLines.push(line);
        return;
      }

      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const content = trimmed.substring(2);
        elements.push(
          <li key={lineIdx} className="ml-4 list-disc text-sm text-zinc-200 my-1">
            {renderBoldText(content)}
          </li>
        );
        return;
      }

      if (/^\d+\.\s/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s+/, "");
        elements.push(
          <li key={lineIdx} className="ml-4 list-decimal text-sm text-zinc-200 my-1">
            {renderBoldText(content)}
          </li>
        );
        return;
      }

      if (!trimmed) {
        elements.push(<div key={lineIdx} className="h-2" />);
        return;
      }

      elements.push(
        <p key={lineIdx} className="text-sm text-zinc-200 leading-relaxed my-1">
          {renderBoldText(line)}
        </p>
      );
    });

    return elements;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="twin-chatbot-drawer"
          className="fixed inset-0 z-50 flex justify-end no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chatbot-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 48, transition: { duration: 0.15, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col w-full max-w-lg h-full bg-zinc-900 border-l border-zinc-800 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-5 bg-zinc-950 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                    <Bot size={20} aria-hidden="true" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-zinc-950 rounded-full" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 id="chatbot-drawer-title" className="text-sm font-bold text-white leading-tight">
                      Gêmeo Virtual do Victor
                    </h2>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                      IA
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">
                    Entrevista interativa sobre projetos e stack
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={clearChat}
                  aria-label="Limpar conversa"
                  title="Limpar Conversa"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-zinc-400 hover:text-red-400 hover:bg-zinc-850 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar entrevista virtual"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-850 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              aria-live="polite"
              aria-label="Mensagens da entrevista"
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-zinc-900/40 select-text custom-scrollbar"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => {
                  const isBot = msg.sender === "bot";
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex gap-3 max-w-[88%] ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg border shrink-0 flex items-center justify-center ${
                          isBot
                            ? "bg-indigo-500/15 border-indigo-500/25 text-indigo-400"
                            : "bg-zinc-800 border-zinc-700 text-zinc-200"
                        }`}
                      >
                        {isBot ? <Bot size={15} aria-hidden="true" /> : <User size={15} aria-hidden="true" />}
                      </div>

                      <div className="space-y-1">
                        <div
                          className={`p-3.5 rounded-2xl ${
                            isBot
                              ? "bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-tl-sm"
                              : "bg-indigo-600 text-white rounded-tr-sm"
                          }`}
                        >
                          {isBot ? parseMarkdownText(msg.text) : <p className="text-sm leading-relaxed">{msg.text}</p>}
                        </div>

                        <span className={`text-xs font-mono text-zinc-400 block ${!isBot && "text-right"}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3 max-w-[80%] mr-auto"
                  >
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/25 text-indigo-400 flex items-center justify-center">
                      <Bot size={15} aria-hidden="true" />
                    </div>
                    <div
                      className="p-3.5 bg-zinc-950 text-zinc-300 rounded-2xl rounded-tl-sm border border-zinc-800 flex items-center gap-1.5"
                      aria-label="Digitando resposta"
                    >
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Suggested Prompts */}
            <div className="p-3 sm:p-4 bg-zinc-950 border-t border-zinc-800 space-y-2">
              <span className="text-xs font-mono text-zinc-400 flex items-center gap-1.5 px-1">
                <Sparkles size={12} className="text-indigo-400" aria-hidden="true" />
                <span>Sugestões de perguntas</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {preDefinedPrompts.map((prompt) => (
                  <button
                    type="button"
                    key={prompt.label}
                    onClick={() => handleSendMessage(prompt.text)}
                    disabled={isLoading}
                    className="text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-800 hover:border-indigo-500/40 hover:bg-zinc-850 px-3 py-2 min-h-[36px] rounded-lg transition-colors text-left inline-flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <span>{prompt.label}</span>
                    <ArrowRight size={11} className="text-zinc-400 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <div className="p-3 sm:p-4 bg-zinc-950 border-t border-zinc-800 flex items-center gap-2">
              <div className="relative flex-1">
                <label htmlFor="chatbot-input" className="sr-only">
                  Pergunte ao Gêmeo Virtual do Victor
                </label>
                <input
                  ref={inputRef}
                  id="chatbot-input"
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyboardSubmit}
                  placeholder="Pergunte sobre projetos, stack ou vagas..."
                  disabled={isLoading}
                  className="w-full min-h-[44px] bg-zinc-900 text-sm text-white placeholder-zinc-400 pl-3.5 pr-16 py-2.5 rounded-xl border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 items-center gap-1 text-zinc-400 font-mono text-xs pointer-events-none hidden sm:flex">
                  <span>Enter</span>
                  <CornerDownLeft size={11} aria-hidden="true" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSendMessage(inputText)}
                disabled={!inputText.trim() || isLoading}
                aria-label="Enviar mensagem"
                className="min-w-[44px] min-h-[44px] px-3.5 rounded-xl inline-flex justify-center items-center bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-850 text-white disabled:text-zinc-500 transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
