const SUGGESTIONS = [
  "Explain how JWT authentication works",
  "Show me how to write a custom React hook",
  "Draft a polite follow-up email",
  "Help me plan my week",
];

export function EmptyState() {
  return (
    <div className="text-center">
      <h1 className="text-2xl sm:text-3xl font-medium text-ink tracking-tight">
        How can I help?
      </h1>
      <p className="mt-2 text-sm text-muted">GPT-OSS 120B via Groq</p>
    </div>
  );
}

export function PromptSuggestions({ onSelect, disabled }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 px-4">
      {SUGGESTIONS.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          disabled={disabled}
          className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-muted hover:bg-surface hover:text-ink transition-colors disabled:opacity-50"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
