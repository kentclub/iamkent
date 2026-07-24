"use client";

import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import { usePostHog } from "posthog-js/react";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "Why should I hire Kent?",
  "What stands out about this guy?",
  "What has he built on his own?",
  "Is he a good fit for my company?",
];

const MAX_EXCHANGES = 5;

const WELCOME_MESSAGE =
  "Hi! I'm Kent's AI assistant. I can answer anything about his career, skills, and projects. Ask me anything \u2014 like \"does he have pricing experience?\" or \"what IoT protocols does he know?\"";

interface ChatWindowProps {
  onClose: () => void;
  messages: Message[];
  setMessages: Dispatch<SetStateAction<Message[]>>;
  isLoading: boolean;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  exchangeCount: number;
  setExchangeCount: Dispatch<SetStateAction<number>>;
  isLimitReached: boolean;
  setIsLimitReached: Dispatch<SetStateAction<boolean>>;
}

export default function ChatWindow({
  onClose,
  messages,
  setMessages,
  isLoading,
  setIsLoading,
  exchangeCount,
  setExchangeCount,
  isLimitReached,
  setIsLimitReached,
}: ChatWindowProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const posthog = usePostHog();
  const hasTrackedFocusRef = useRef(false);
  const hasTrackedTypingRef = useRef(false);

  useEffect(() => {
    // Only auto-focus on non-touch devices to avoid keyboard zoom on mobile
    if (window.matchMedia("(hover: hover)").matches) {
      inputRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(userText: string) {
    if (!userText.trim() || isLoading || isLimitReached) return;

    const newUserMessage: Message = { role: "user", content: userText.trim() };
    const updatedMessages = [...messages, newUserMessage];

    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    const newCount = exchangeCount + 1;
    setExchangeCount(newCount);

    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    posthog?.capture("ai_message_sent", {
      message_length: newUserMessage.content.length,
      exchange_number: newCount,
      source: "chat_input",
    });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (response.status === 429) {
        const body = await response.json();
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: "assistant",
            content: body.error ?? "Rate limit reached. Please try again later.",
          };
          return updated;
        });
        setIsLimitReached(true);
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      if (!reader) throw new Error("No response body");

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n").filter((l) => l.startsWith("data: "));

        for (const line of lines) {
          const data = line.slice(6);
          if (data === "[DONE]") break;
          try {
            const parsed = JSON.parse(data) as { text: string };
            assistantText += parsed.text;
            setMessages((prev) => {
              const updated = [...prev];
              updated[updated.length - 1] = {
                role: "assistant",
                content: assistantText,
              };
              return updated;
            });
          } catch {
            // skip malformed chunk
          }
        }
      }

      if (newCount >= MAX_EXCHANGES) {
        setIsLimitReached(true);
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content:
            "Something went wrong. Please try again or reach out to Kent directly.",
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  const showSuggestions = messages.length === 0;

  return (
    <div
      className="chat-enter fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex flex-col w-full sm:w-[420px] h-full sm:h-[560px] sm:rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255, 255, 255, 0.97)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 8px 32px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 flex-shrink-0"
        style={{
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          background: "rgba(249, 250, 251, 0.95)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "#16211C",
            }}
          >
            <span className="font-heading font-bold text-[11px] text-white">
              KO
            </span>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm text-foreground leading-none">
              Kent&apos;s AI
            </p>
            <p className="font-body text-xs text-foreground-muted mt-1">
              Ask me anything
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-xl text-foreground-muted hover:text-foreground hover:bg-black/5 transition-all duration-150"
          aria-label="Close chat"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3.5">
        {/* Welcome message */}
        <div className="message-enter flex justify-start">
          <div
            className="max-w-[85%] px-4 py-3 rounded-2xl rounded-bl-sm text-sm font-body leading-relaxed text-foreground/90 bg-surface-raised border border-border"
          >
            {WELCOME_MESSAGE}
          </div>
        </div>

        {/* Suggested questions */}
        {showSuggestions && (
          <div className="message-enter flex flex-col gap-2 pt-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => {
                  posthog?.capture("ai_suggested_question_clicked", {
                    question: q,
                  });
                  sendMessage(q);
                }}
                className="text-left text-xs font-body text-accent border-accent/15 bg-accent/[0.03] hover:bg-accent/[0.06] hover:border-accent/25 border px-3.5 py-2.5 rounded-xl transition-all duration-200 w-fit max-w-full"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Conversation messages */}
        {messages.map((msg, i) => (
          <ChatMessage
            key={i}
            role={msg.role}
            content={msg.content}
            isStreaming={
              isLoading && i === messages.length - 1 && msg.role === "assistant"
            }
          />
        ))}


        {/* Limit reached */}
        {isLimitReached && (
          <div
            className="message-enter rounded-2xl p-5 space-y-4 bg-surface-raised border border-border"
          >
            <p className="font-body text-sm text-foreground/70">
              I&apos;ve shared quite a bit! For a deeper conversation, reach out
              to Kent directly.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.linkedin.com/in/kent-albert-ozcelik/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  posthog?.capture("linkedin_clicked", {
                    source: "chat_limit_cta",
                  });
                }}
                className="inline-flex items-center justify-center gap-2 text-white font-heading font-semibold text-xs px-4 py-2.5 rounded-xl transition-all duration-200"
                style={{
                  background: "#16211C",
                }}
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div
        className="flex-shrink-0 px-4 py-4"
        style={{
          borderTop: "1px solid rgba(0,0,0,0.06)",
          background: "rgba(249, 250, 251, 0.9)",
        }}
      >
        <div className="flex gap-2.5 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onFocus={() => {
              if (hasTrackedFocusRef.current) return;
              hasTrackedFocusRef.current = true;
              posthog?.capture("ai_input_focused");
            }}
            onChange={(e) => {
              const next = e.target.value;
              setInput(next);
              if (!hasTrackedTypingRef.current && next.trim().length > 0) {
                hasTrackedTypingRef.current = true;
                posthog?.capture("ai_typing_started");
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              isLimitReached
                ? "Reach out to Kent directly"
                : "Ask something\u2026"
            }
            disabled={isLoading || isLimitReached}
            rows={1}
            className="flex-1 resize-none font-body text-sm bg-white border-border/60 text-foreground placeholder:text-foreground-muted/50 border rounded-xl px-4 py-3 focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ maxHeight: "80px", fontSize: "16px" }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading || isLimitReached}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-white rounded-xl transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: "#16211C",
            }}
            aria-label="Send message"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="-translate-y-px"
            >
              <path
                d="M8 12V4M4 8l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
