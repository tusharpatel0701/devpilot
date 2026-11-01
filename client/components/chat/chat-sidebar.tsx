"use client";

import { Plus, MessageSquare, Clock3, Loader2 } from "lucide-react";
import type { ChatSession, Repository } from "@/lib/api";

interface ChatSidebarProps {
  repo?: Repository;
  sessions: ChatSession[];
  activeSessionId: string | null;
  loading?: boolean;
  creating?: boolean;
  onNewChat: () => void;
  onSelectSession: (sessionId: string) => void;
}

export default function ChatSidebar({
  repo,
  sessions,
  activeSessionId,
  loading = false,
  creating = false,
  onNewChat,
  onSelectSession,
}: ChatSidebarProps) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-border bg-card">
      <div className="border-b border-border p-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
            D
          </div>
          <div>
            <h2 className="font-semibold">DevPilot</h2>
            <p className="text-xs text-muted-foreground">
              AI Code Assistant
            </p>
          </div>
        </div>

        <button
          onClick={onNewChat}
          disabled={creating || !repo || repo.indexStatus !== "READY"}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {creating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          New chat
        </button>
      </div>

      <div className="border-b border-border p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Connected repository
        </p>

        <div className="rounded-lg border border-border bg-background p-3">
          <p className="truncate text-sm font-medium">
            {repo?.fullName ?? "Loading repository..."}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {repo?.language ?? "Unknown language"} ·{" "}
            {repo?.defaultBranch ?? "main"}
          </p>
          <p className="mt-2 break-all font-mono text-[10px] text-muted-foreground">
            {repo?.id}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="mb-3 flex items-center gap-2 px-2">
          <Clock3 className="h-3.5 w-3.5 text-muted-foreground" />
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Recent chats
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : sessions.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-muted-foreground">
            No conversations yet. Start a new chat.
          </p>
        ) : (
          <div className="space-y-1">
            {sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition ${
                  activeSessionId === session.id
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                }`}
              >
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {session.title}
                  </span>
                  <span className="mt-1 block text-[11px] opacity-70">
                    {new Date(session.createdAt).toLocaleDateString()}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border p-4">
        <p className="text-xs text-muted-foreground">
          Powered by DevPilot RAG
        </p>
      </div>
    </aside>
  );
}