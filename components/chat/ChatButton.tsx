"use client";

import { useState, useEffect } from "react";
import ChatWindow, { Message } from "./ChatWindow";
import { usePostHog } from "posthog-js/react";

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPulsed, setHasPulsed] = useState(false);
  const posthog = usePostHog();

  // Conversation state lives here (mounted for the whole session) so closing and
  // reopening the chat preserves the thread.
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [exchangeCount, setExchangeCount] = useState(0);
  const [isLimitReached, setIsLimitReached] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasPulsed(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handleOpenChat(e: Event) {
      const source =
        (e as CustomEvent<{ source?: string }>).detail?.source ?? "unknown";
      posthog?.capture("ai_chat_opened", { source });
      setIsOpen(true);
    }
    window.addEventListener("open-chat", handleOpenChat);
    return () => window.removeEventListener("open-chat", handleOpenChat);
  }, [posthog]);

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => {
            posthog?.capture("ai_chat_opened", { source: "floating_button" });
            setIsOpen(true);
          }}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 font-heading font-semibold text-sm px-5 py-3.5 rounded-xl transition-all duration-300 group ${
            hasPulsed ? "animate-none" : ""
          }`}
          style={{
            background: "#16211C",
            boxShadow: "0 4px 22px rgba(22,33,28,0.22), 0 2px 8px rgba(0,0,0,0.08)",
            color: "#FCFCFA",
            animation: hasPulsed ? "breathe 3s ease-in-out infinite" : undefined,
          }}
          aria-label="Open chat"
        >
          {/* Sparkle icon */}
          <svg
            className="w-4 h-4 flex-shrink-0"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
          <span className="hidden sm:inline">Ask me anything about Kent</span>
          <span className="sm:hidden">Ask Kent&apos;s AI</span>
          <span className="inline-flex items-center justify-center text-[9px] font-bold bg-white/25 px-1.5 py-0.5 rounded-md">
            AI
          </span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <ChatWindow
          onClose={() => {
            posthog?.capture("ai_chat_closed", { source: "floating_button" });
            setIsOpen(false);
          }}
          messages={messages}
          setMessages={setMessages}
          isLoading={isLoading}
          setIsLoading={setIsLoading}
          exchangeCount={exchangeCount}
          setExchangeCount={setExchangeCount}
          isLimitReached={isLimitReached}
          setIsLimitReached={setIsLimitReached}
        />
      )}
    </>
  );
}
