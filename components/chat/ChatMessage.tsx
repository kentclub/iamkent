"use client";

import { Fragment } from "react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
}

function renderInline(text: string): React.ReactNode[] {
  // Handle **bold** inline
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function renderMarkdown(content: string): React.ReactNode {
  // Normalise line endings
  const text = content.replace(/\r\n/g, "\n");

  // Split into blocks by double newline
  const blocks = text.split(/\n\n+/);

  return (
    <div className="space-y-2">
      {blocks.map((block, blockIdx) => {
        const lines = block.split("\n");

        // Bullet list block: most lines start with - or *
        const isBulletList = lines.every((l) => /^[\-\*•]\s/.test(l.trim()) || l.trim() === "");
        if (isBulletList && lines.some((l) => /^[\-\*•]\s/.test(l.trim()))) {
          return (
            <ul key={blockIdx} className="space-y-1 pl-1">
              {lines
                .filter((l) => /^[\-\*•]\s/.test(l.trim()))
                .map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-current opacity-50" />
                    <span>{renderInline(line.replace(/^[\-\*•]\s+/, ""))}</span>
                  </li>
                ))}
            </ul>
          );
        }

        // Numbered list block
        const isNumberedList = lines.every((l) => /^\d+\.\s/.test(l.trim()) || l.trim() === "");
        if (isNumberedList && lines.some((l) => /^\d+\.\s/.test(l.trim()))) {
          return (
            <ol key={blockIdx} className="space-y-1 pl-1 list-none">
              {lines
                .filter((l) => /^\d+\.\s/.test(l.trim()))
                .map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="flex-shrink-0 font-heading font-semibold text-xs opacity-50 mt-0.5">
                      {i + 1}.
                    </span>
                    <span>{renderInline(line.replace(/^\d+\.\s+/, ""))}</span>
                  </li>
                ))}
            </ol>
          );
        }

        // Regular paragraph — render lines with <br> between them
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
        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm font-body leading-relaxed ${
          isUser
            ? "bg-accent text-white rounded-br-sm"
            : "bg-white border border-border text-foreground rounded-bl-sm shadow-sm"
        } ${isStreaming && !isUser ? "streaming-cursor" : ""}`}
      >
        {isUser ? (
          content || (isStreaming ? "" : "…")
        ) : (
          content ? renderMarkdown(content) : (isStreaming ? "" : "…")
        )}
      </div>
    </div>
  );
}
