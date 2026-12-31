import { useEffect, useRef } from "react";
import { MessageBubble, SkeletonLoader } from "./MessageBubble";
import { EmptyState, PromptSuggestions } from "./EmptyState";
import { ChatInput } from "./ChatInput";

export function ChatWindow({
  activeThread,
  isLoading,
  loadFailed,
  onRetryLoad,
  onSendMessage,
  onSidebarToggle,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeThread?.messages?.length, isLoading]);

  const isFetching = !!activeThread && !activeThread.messages;

  // const isEmpty = !activeThread || activeThread.messages.length === 0;
  const isEmpty =
    !activeThread || (!isFetching && activeThread.messages.length === 0);

  return (
    <div className="relative flex flex-col h-full bg-canvas">
      {/* Header — Show only when chat is active */}
      {!isEmpty && (
        <header className="flex items-center gap-3 h-13 px-4 bg-canvas border-b border-line shrink-0 sticky top-0 z-10">
          <button
            type="button"
            onClick={onSidebarToggle}
            aria-label="Toggle sidebar"
            className="lg:hidden p-2 rounded-lg text-muted hover:text-ink hover:bg-surface transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-medium text-ink truncate">
              {activeThread.title}
            </h2>
          </div>
          <div className="shrink-0 flex items-center">
            <span className="text-xs text-muted tabular-nums">
              {activeThread.messages?.length ?? 0} msg
              {activeThread.messages?.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="text-xs text-muted">GPT-OSS 120B</span>
          </div>
        </header>
      )}

      {/* EMPTY STATE — hero + input centered */}
      {isEmpty ? (
        <div className="flex-1 flex flex-col items-center justify-center px-4">
          {/* Mobile menu */}
          <div className="absolute top-3 left-4 lg:hidden">
            <button
              type="button"
              onClick={onSidebarToggle}
              aria-label="Toggle sidebar"
              className="p-2 rounded-lg text-muted hover:text-ink hover:bg-surface transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          <EmptyState />

          <div className="w-full max-w-3xl mt-6">
            <ChatInput
              onSubmit={onSendMessage}
              isLoading={isLoading}
              disabled={!activeThread}
            />
            <PromptSuggestions
              onSelect={onSendMessage}
              disabled={isLoading || !activeThread}
            />
          </div>
        </div>
      ) : (
        /*  ACTIVE CHAT  */
        <>
          <div className="flex-1 overflow-y-auto chat-scroll">
            <div className="max-w-3xl mx-auto w-full py-6 space-y-6">
              {(activeThread.messages || []).map((message, index) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isLast={index === (activeThread.messages || []).length - 1}
                />
              ))}
              {isFetching && !loadFailed && (
                <p
                  className="px-4 text-center text-sm text-muted"
                  role="status"
                >
                  Loading conversation…
                </p>
              )}
              {loadFailed && (
                <p className="px-4 text-center text-sm text-muted" role="alert">
                  Couldn’t load this conversation.{" "}
                  <button
                    type="button"
                    onClick={onRetryLoad}
                    className="text-ink underline underline-offset-4"
                  >
                    Try again
                  </button>
                </p>
              )}
              {isLoading && !isFetching && <SkeletonLoader />}
              <div ref={bottomRef} className="h-4" />
            </div>
          </div>
          <div className="max-w-3xl mx-auto w-full shrink-0">
            <ChatInput
              onSubmit={onSendMessage}
              isLoading={isLoading}
              disabled={isFetching}
            />
          </div>
        </>
      )}
    </div>
  );
}
