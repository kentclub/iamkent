"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED_QUESTIONS = [
  "What's his strongest PM experience?",
  "Does he have IoT expertise?",
  "What has he built on his own?",
  "What languages does he speak?",
  "Tell me about his Soprema work",
];

const MAX_EXCHANGES = 5;

const WELCOME_MESSAGE =
  "Hi! I'm Kent's AI assistant. I can answer anything about his career, skills, and projects. Ask me anything — like \"does he have pricing experience?\" or \"what IoT protocols does he know?\"";

interface ChatWindowProps {
  onClose: () => void;
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [exchangeCount, setExchangeCount] = useState(0);
  const [isLimitReached, setIsLimitReached] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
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

    // Add empty assistant placeholder
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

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
    <div className="chat-enter fixed bottom-6 right-6 z-50 flex flex-col w-[calc(100vw-3rem)] sm:w-[400px] h-[calc(100vh-6rem)] sm:h-[520px] bg-background border border-border rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-white flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-foreground flex items-center justify-center flex-shrink-0">
            <span className="text-background font-heading font-bold text-[10px]">
              KO
            </span>
          </div>
          <div>
            <p className="font-heading font-semibold text-sm text-foreground leading-none">
              Kent&apos;s AI
            </p>
            <p className="font-body text-xs text-muted mt-0.5">
              Ask me anything
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-border/50 transition-colors"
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
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {/* Welcome message */}
        <div className="message-enter flex justify-start">
          <div className="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-bl-sm text-sm font-body leading-relaxed bg-white border border-border text-foreground shadow-sm">
            {WELCOME_MESSAGE}
          </div>
        </div>

        {/* Suggested questions */}
        {showSuggestions && (
          <div className="message-enter flex flex-col gap-2 pt-1">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-left text-xs font-body text-accent border border-accent/30 bg-accent/5 hover:bg-accent/10 px-3 py-2 rounded-xl transition-colors duration-150 w-fit max-w-full"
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

        {/* Typing indicator */}
        {isLoading && messages[messages.length - 1]?.content === "" && (
          <div className="message-enter flex justify-start">
            <div className="bg-white border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        {/* Limit reached */}
        {isLimitReached && (
          <div className="message-enter bg-white border border-border rounded-xl p-4 space-y-3">
            <p className="font-body text-sm text-foreground/80">
              I&apos;ve shared quite a bit! For a deeper conversation, reach out
              to Kent directly.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.linkedin.com/in/kent-albert-ozcelik/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-heading font-semibold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                Connect on LinkedIn
              </a>
              <a
                href="mailto:kentozcelik@gmail.com"
                className="inline-flex items-center justify-center border border-border hover:border-accent hover:text-accent text-foreground font-heading font-semibold text-xs px-4 py-2 rounded-lg transition-colors"
              >
                kentozcelik@gmail.com
              </a>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 border-t border-border bg-white px-3 py-3">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isLimitReached
                ? "Reach out to Kent directly"
                : "Ask something…"
            }
            disabled={isLoading || isLimitReached}
            rows={1}
            className="flex-1 resize-none font-body text-sm text-foreground placeholder-muted bg-background border border-border rounded-xl px-3 py-2.5 focus:outline-none focus:border-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ maxHeight: "80px" }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading || isLimitReached}
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center bg-accent hover:bg-accent-hover text-white rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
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
