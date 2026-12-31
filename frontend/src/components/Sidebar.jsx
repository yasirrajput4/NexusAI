import { useState } from "react";

function ThreadItem({ thread, isActive, onSelect, onDelete, onRename }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(thread.title);
  const [showActions, setShowActions] = useState(false);

  const handleRenameSubmit = (e) => {
    e?.preventDefault();
    if (editValue.trim()) onRename(thread._id, editValue.trim());
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setEditValue(thread.title);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`group relative flex items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-150 ${
        isActive
          ? "bg-surface-hover text-ink"
          : "text-muted hover:bg-surface hover:text-ink"
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {isEditing ? (
        <form
          onSubmit={handleRenameSubmit}
          className="flex-1 min-w-0 flex items-center gap-2"
        >
          <svg
            className="w-4 h-4 shrink-0 opacity-60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <input
            autoFocus
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleRenameSubmit}
            aria-label="Edit conversation title"
            className="w-full bg-canvas text-ink text-sm px-2 py-0.5 rounded-md outline-none border border-line-focus"
          />
        </form>
      ) : (
        <>
          <button
            type="button"
            onClick={() => onSelect(thread._id)}
            className="flex-1 flex items-center gap-2 text-left min-w-0 bg-transparent outline-none cursor-pointer"
          >
            <svg
              className="w-4 h-4 shrink-0 opacity-60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span className="flex-1 min-w-0 truncate text-sm leading-5">
              {thread.title}
            </span>
          </button>

          {(showActions || isActive) && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                title="Rename"
                aria-label="Rename conversation"
                onClick={() => {
                  setEditValue(thread.title);
                  setIsEditing(true);
                }}
                className="p-1 rounded-md text-muted hover:bg-line-strong hover:text-ink transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </button>
              <button
                type="button"
                title="Delete"
                aria-label="Delete conversation"
                onClick={() => onDelete(thread._id)}
                className="p-1 rounded-md text-muted hover:bg-danger-surface hover:text-danger transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function Sidebar({
  threads,
  activeThreadId,
  onNewChat,
  onSelectThread,
  onDeleteThread,
  onClearAll,
  onRenameThread,
  isOpen,
  onClose,
  user,
  onLogout,
}) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 bg-black/60 z-20 lg:hidden border-none cursor-default"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:relative inset-y-0 left-0 z-30 lg:z-auto flex flex-col w-64 bg-sidebar border-r border-line transition-transform duration-200 ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-accent text-accent-ink flex items-center justify-center">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                />
              </svg>
            </div>
            <span className="text-sm font-semibold text-ink tracking-tight">
              NexusAI
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="lg:hidden p-1 rounded-md text-muted hover:bg-line-strong hover:text-ink transition-colors"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* New Chat */}
        <div className="px-3 pt-3 pb-2">
          <button
            type="button"
            onClick={onNewChat}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-line-strong text-ink text-sm font-medium hover:bg-surface active:bg-surface-hover transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Chat
          </button>
        </div>

        {/* Thread list */}
        <div className="flex-1 overflow-y-auto px-3 pb-2">
          {threads.length === 0 ? (
            <div className="text-center py-10">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <p className="text-xs text-muted">No conversations yet</p>
              <p className="text-xs text-muted mt-1">Start a new chat above</p>
            </div>
          ) : (
            <div className="space-y-0.5 mt-1">
              {threads.map((thread) => (
                <ThreadItem
                  key={thread._id}
                  thread={thread}
                  isActive={thread._id === activeThreadId}
                  onSelect={onSelectThread}
                  onDelete={onDeleteThread}
                  onRename={onRenameThread}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="border-t border-line p-3 space-y-2">
          {threads.length > 0 &&
            (showClearConfirm ? (
              <div className="bg-surface border border-line-strong rounded-lg p-3">
                <p className="text-xs text-ink mb-2">
                  Delete all {threads.length} conversation
                  {threads.length > 1 ? "s" : ""}?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClearAll();
                      setShowClearConfirm(false);
                    }}
                    className="flex-1 text-xs py-1.5 bg-danger-surface border border-danger-line text-danger hover:bg-danger-line rounded-lg transition-colors"
                  >
                    Delete all
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(false)}
                    className="flex-1 text-xs py-1.5 border border-line-strong text-ink hover:bg-surface-hover rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowClearConfirm(true)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-muted hover:text-ink hover:bg-surface text-xs transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Clear all history
              </button>
            ))}

          {/* User info + logout */}
          <div className="flex items-center gap-2 px-3 py-1.5">
            <div className="w-6 h-6 rounded-full bg-bubble flex items-center justify-center text-[11px] text-ink font-semibold shrink-0">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <span className="text-xs text-muted truncate flex-1">
              {user?.name || "User"}
            </span>
            <button
              type="button"
              onClick={onLogout}
              title="Logout"
              className="p-1 rounded-md text-muted hover:bg-line-strong hover:text-ink transition-colors shrink-0"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
