import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";

function stripMarkdown(text) {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/#{1,6}\s+/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/>\s+/g, "")
    .replace(/\n+/g, " ")
    .trim();
}

function CopyMessageButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(stripMarkdown(text)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy message"
      className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-surface transition-colors"
    >
      {copied ? (
        <svg
          className="w-4 h-4 text-ink"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      )}
    </button>
  );
}

const markdownComponents = {
  // Wide tables scroll inside the message instead of stretching the page
  table({ node, ...props }) {
    return (
      <div className="overflow-x-auto">
        <table {...props} />
      </div>
    );
  },
  // CodeBlock renders its own <pre>, so drop the outer one from react-markdown
  pre({ children }) {
    return <>{children}</>;
  },
  code({ node, inline, className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");
    const language = match ? match[1] : null;

    if (!inline && language) {
      return <CodeBlock language={language}>{children}</CodeBlock>;
    }
    if (!inline && !language && String(children).includes("\n")) {
      return <CodeBlock language="text">{children}</CodeBlock>;
    }
    return <code {...props}>{children}</code>;
  },
};

export function MessageBubble({ message }) {
  const isUser = message.role === "user";
  const isError = message.role === "error";

  if (isError) {
    return (
      <div className="flex justify-center px-4">
        <div className="flex items-start gap-2 max-w-lg bg-danger-surface border border-danger-line rounded-xl px-4 py-3">
          <svg
            className="w-4 h-4 text-danger mt-0.5 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="text-sm text-danger">{message.text}</p>
        </div>
      </div>
    );
  }

  if (isUser) {
    return (
      <div className="flex justify-end px-4">
        <div className="max-w-[85%] sm:max-w-[75%]">
          <div className="bg-bubble rounded-3xl px-4 py-2.5">
            <p className="text-base text-ink leading-relaxed whitespace-pre-wrap break-words">
              {message.text}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group px-4">
      <div className="min-w-0">
        <div className="prose-chat">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {message.text}
          </ReactMarkdown>
        </div>
        <div className="flex items-center gap-1 mt-2 -ml-1.5 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <CopyMessageButton text={message.text} />
        </div>
      </div>
    </div>
  );
}

export function SkeletonLoader() {
  return (
    <div
      className="flex items-center gap-1.5 px-4 py-2"
      role="status"
      aria-label="NexusAI is responding"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-muted typing-dot"></div>
      <div className="w-1.5 h-1.5 rounded-full bg-muted typing-dot"></div>
      <div className="w-1.5 h-1.5 rounded-full bg-muted typing-dot"></div>
    </div>
  );
}
