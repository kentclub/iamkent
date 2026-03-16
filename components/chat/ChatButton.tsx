"use client";

import { useState, useEffect } from "react";
import ChatWindow from "./ChatWindow";

export default function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPulsed, setHasPulsed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasPulsed(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    function handleOpenChat() {
      setIsOpen(true);
    }
    window.addEventListener("open-chat", handleOpenChat);
    return () => window.removeEventListener("open-chat", handleOpenChat);
  }, []);

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-white font-heading font-semibold text-sm px-4 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 group ${
            hasPulsed ? "animate-none" : ""
          }`}
          style={
            hasPulsed
              ? {}
              : {
                  animation: "pulseOnce 2s ease-out 1.5s 1",
                }
          }
          aria-label="Open chat"
        >
          {/* Chat icon */}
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
        </button>
      )}

      {/* Chat window */}
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}
    </>
  );
}
