"use client";

import { Fragment } from "react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="text-foreground font-semibold">{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function renderMarkdown(content: string): React.ReactNode {
  const text = content.replace(/\r\n/g, "\n");
  const blocks = text.split(/\n\n+/);

  return (
    <div className="space-y-2">
      {blocks.map((block, blockIdx) => {
        const lines = block.split("\n");

        const isBulletList = lines.every((l) => /^[\-\*\u2022]\s/.test(l.trim()) || l.trim() === "");
        if (isBulletList && lines.some((l) => /^[\-\*\u2022]\s/.test(l.trim()))) {
          return (
            <ul key={blockIdx} className="space-y-1 pl-1">
              {lines
                .filter((l) => /^[\-\*\u2022]\s/.test(l.trim()))
                .map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-accent opacity-60" />
                    <span>{renderInline(line.replace(/^[\-\*\u2022]\s+/, ""))}</span>
                  </li>
                ))}
            </ul>
          );
        }

        const isNumberedList = lines.every((l) => /^\d+\.\s/.test(l.trim()) || l.trim() === "");
        if (isNumberedList && lines.some((l) => /^\d+\.\s/.test(l.trim()))) {
          return (
            <ol key={blockIdx} className="space-y-1 pl-1 list-none">
              {lines
                .filter((l) => /^\d+\.\s/.test(l.trim()))
                .map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="flex-shrink-0 font-heading font-semibold text-xs text-accent opacity-60 mt-0.5">
                      {i + 1}.
                    </span>
                    <span>{renderInline(line.replace(/^\d+\.\s+/, ""))}</span>
                  </li>
                ))}
            </ol>
          );
        }

        return (
          <p key={blockIdx}>
            {lines.map((line, lineIdx) => (
              <Fragment key={lineIdx}>
                {renderInline(line)}
                {lineIdx < lines.length - 1 && <br />}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default function ChatMessage({
  role,
  content,
  isStreaming,
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div className={`message-enter flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm font-body leading-relaxed ${
          isStreaming && !isUser ? "streaming-cursor" : ""
        }`}
        style={
          isUser
            ? {
                background: "linear-gradient(135deg, #4F46E5, #6366F1)",
                color: "white",
                borderBottomRightRadius: "4px",
              }
            : {
                background: "#F3F4F6",
                border: "1px solid rgba(0,0,0,0.04)",
                color: "#1c1917",
                borderBottomLeftRadius: "4px",
              }
        }
      >
        {isUser ? (
          content || (isStreaming ? "" : "\u2026")
        ) : content ? (
          renderMarkdown(content)
        ) : isStreaming ? (
          <span className="flex items-center gap-1">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </span>
        ) : (
          "\u2026"
        )}
      </div>
    </div>
  );
}
