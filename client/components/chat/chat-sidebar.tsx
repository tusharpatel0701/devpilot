"use client";

import { Plus, Loader2 } from "lucide-react";

import type { ChatSession, Repository } from "@/lib/api";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
    <aside className="flex h-full w-full flex-col border-r border-border bg-muted/30">
      <div className="p-4">
        <h2 className="font-heading text-base font-semibold tracking-tight">
          DevPilot
        </h2>

        <Button
          onClick={onNewChat}
          disabled={creating || !repo || repo.indexStatus !== "READY"}
          className="mt-4 w-full"
        >
          {creating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          New chat
        </Button>
      </div>

      <div className="border-y border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">Repository</p>
        <p className="mt-1 truncate text-sm font-medium">
          {repo?.fullName ?? "Loading repository..."}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {repo?.language ?? "Unknown language"} · {repo?.defaultBranch ?? "main"}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <p className="mb-2 px-2 text-xs text-muted-foreground">Recent chats</p>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : sessions.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-muted-foreground">
            No conversations yet. Start a new chat.
          </p>
        ) : (
          <div className="space-y-0.5">
            {sessions.map((session) => (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={cn(
                  "block w-full rounded-lg px-3 py-2 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  activeSessionId === session.id
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <span className="block truncate text-sm font-medium">
                  {session.title}
                </span>
                <span className="mt-0.5 block text-[11px] opacity-70">
                  {new Date(session.createdAt).toLocaleDateString()}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}