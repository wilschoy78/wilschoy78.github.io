import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Trash2, ArrowUpRight, Loader2 } from 'lucide-react';
import {
  STARTER_QUESTIONS,
  buildLocalFallbackAnswer,
  ALLOWED_ROUTES,
  type RouteLink,
} from '../../data/knowledgeBase';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  links?: RouteLink[];
  source?: 'ai' | 'local';
  note?: string;
  createdAt: number;
}

const STORAGE_KEY = 'wilson_portfolio_chat_v1';
const MAX_STORED_MESSAGES = 30;
const REQUEST_TIMEOUT_MS = 12_000;

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is ChatMessage => {
        if (!item || typeof item !== 'object') return false;
        return (
          typeof item.id === 'string' &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.text === 'string'
        );
      })
      .slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

export const PortfolioAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSavedMessages());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_STORED_MESSAGES)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed.slice(0, 600),
      createdAt: Date.now(),
    };

    const nextHistory = [...messages, userMsg].slice(-MAX_STORED_MESSAGES);
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text.slice(0, 600),
    }));

    let assistantMsg: ChatMessage | null = null;
    let fallbackNote: string | undefined;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: historyPayload,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const data = (await response.json()) as {
          text?: string;
          links?: RouteLink[];
          source?: 'ai' | 'local';
        };
        if (typeof data.text === 'string' && data.text.trim()) {
          const safeLinks = Array.isArray(data.links)
            ? data.links.filter(
                (l): l is RouteLink =>
                  Boolean(l) &&
                  typeof l.label === 'string' &&
                  typeof l.to === 'string' &&
                  ALLOWED_ROUTES.has(l.to)
              )
            : [];
          assistantMsg = {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.text.trim(),
            links: safeLinks,
            source: 'ai',
            createdAt: Date.now(),
          };
        } else {
          fallbackNote = 'AI response was empty; showing local portfolio search.';
        }
      } else if (contentType.includes('application/json')) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        fallbackNote =
          errData.error || 'AI service unavailable right now; showing local portfolio search.';
      }
    } catch {
      // Network error or static hosting (no /api/chat backend) — fall back silently to labeled local search
    } finally {
      window.clearTimeout(timeoutId);
    }

    if (!assistantMsg) {
      const local = buildLocalFallbackAnswer(userMsg.text);
      assistantMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: local.text,
        links: local.links,
        source: 'local',
        note: fallbackNote,
        createdAt: Date.now(),
      };
    }

    setMessages((prev) => [...prev, assistantMsg].slice(-MAX_STORED_MESSAGES));
    setIsLoading(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleLinkClick = () => {
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 print:hidden">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            aria-label="Portfolio Assistant"
            className="mb-3 w-[calc(100vw-2rem)] sm:w-96 h-[min(34rem,calc(100vh-6.5rem))] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <header className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                  Portfolio Assistant
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  Answers from Wilson's website data
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-200/70 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
                    aria-label="Clear conversation"
                    title="Clear conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-200/70 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
                  aria-label="Close assistant"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Hi! How can I help?
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      Ask about Wilson's services, projects, 20+ years of experience, 27 IBM &
                      Credly certificates, the AI Personal Tutor plugin, or contact details.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                      Suggested questions
                    </p>
                    <div className="flex flex-col gap-2">
                      {STARTER_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => void sendMessage(question)}
                          className="text-left text-xs font-medium px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1.5`}
                      >
                        <div
                          className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                            isUser
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200/80 dark:border-gray-700/80'
                          }`}
                        >
                          {msg.text}
                        </div>

                        {!isUser && msg.links && msg.links.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 max-w-[92%]">
                            {msg.links.map((link) => (
                              <Link
                                key={`${msg.id}-${link.to}`}
                                to={link.to}
                                onClick={handleLinkClick}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-blue-600 dark:text-blue-400 hover:border-blue-500 transition-colors whitespace-nowrap"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            ))}
                          </div>
                        )}

                        {!isUser && msg.source && (
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 px-1">
                            {msg.source === 'ai' ? 'AI assistant' : 'Local search'}
                            {msg.note ? ` · ${msg.note}` : ''}
                          </p>
                        )}
                      </div>
                    );
                  })}

                  {isLoading && (
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Finding an answer...</span>
                    </div>
                  )}
                </>
              )}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder="Ask about projects, services, skills..."
                aria-label="Ask the portfolio assistant"
                className="flex-1 min-w-0 px-3.5 py-2 text-sm bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 text-white transition-colors shrink-0 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close portfolio assistant' : 'Open portfolio assistant'}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm shadow-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950 whitespace-nowrap"
        >
          {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
          <span className="hidden sm:inline">{isOpen ? 'Close' : 'Ask Assistant'}</span>
        </button>
      </div>
    </div>
  );
};
