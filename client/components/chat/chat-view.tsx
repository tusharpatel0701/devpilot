"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, PanelLeftClose, PanelLeft } from "lucide-react";

import {
  useChatSessions,
  useChatMessages,
  useCreateChatSession,
  useStreamChat,
} from "@/hooks/use-chat";

import { useRepo } from "@/hooks/use-repo";

import ChatSidebar from "./chat-sidebar";
import ChatMessages from "./chat-messages";
import ChatComposer from "./chat-composer";
import { IndexingState } from "./indexing-state";

interface ChatViewProps {
  repoId: string;
}

export default function ChatView({ repoId }: ChatViewProps) {
  const [activeSessionId, setActiveSessionId] =
    useState<string | null>(null);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Fetch repository
  const repoQuery = useRepo(repoId);
  const repo = repoQuery.data;

  // Fetch chat sessions only after repository is READY
  const sessionsQuery = useChatSessions(
    repoId,
    repo?.indexStatus === "READY"
  );

  const sessions = sessionsQuery.data ?? [];

  // Create a new session
  const createSession = useCreateChatSession(repoId);

  // Fetch messages for selected session
  const messagesQuery = useChatMessages(activeSessionId);
  const messages = messagesQuery.data ?? [];

  // Stream AI response
  const {
    send,
    stop,
    streaming,
    streamText,
  } = useStreamChat(activeSessionId);

  // Select first available session when history loads
  useEffect(() => {
    if (
      !activeSessionId &&
      sessions.length > 0
    ) {
      setActiveSessionId(sessions[0].id);
    }
  }, [sessions, activeSessionId]);

  // Create a new conversation
  const handleNewChat = useCallback(async () => {
    try {
      const session = await createSession.mutateAsync();

      setActiveSessionId(session.id);
    } catch {
      // Error toast is handled by the mutation hook
    }
  }, [createSession]);

  // Switch between conversations
  const handleSelectSession = useCallback(
    (sessionId: string) => {
      if (streaming) {
        stop();
      }

      setActiveSessionId(sessionId);
    },
    [streaming, stop]
  );

  // Send a message
  const handleSend = useCallback(
    (content: string) => {
      void send(content);
    },
    [send]
  );

  // Repository loading
  if (repoQuery.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Repository not found or API error
  if (repoQuery.isError || !repo) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-5 text-center">
        <h2 className="text-xl font-semibold">
          Could not load repository
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {repoQuery.error instanceof Error
            ? repoQuery.error.message
            : "Repository not found."}
        </p>

        <button
          onClick={() => void repoQuery.refetch()}
          className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          Retry
        </button>
      </div>
    );
  }

  // Repository indexing state
  if (repo.indexStatus !== "READY") {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <IndexingState repo={repo} />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-[280px] shrink-0">
          <ChatSidebar
            repo={repo}
            sessions={sessions}
            activeSessionId={activeSessionId}
            loading={sessionsQuery.isLoading}
            creating={createSession.isPending}
            onNewChat={handleNewChat}
            onSelectSession={handleSelectSession}
          />
        </div>
      )}

      {/* Main chat area */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-5 w-5" />
              ) : (
                <PanelLeft className="h-5 w-5" />
              )}
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold">
                {sessions.find(
                  (session) => session.id === activeSessionId
                )?.title ?? "New conversation"}
              </h1>

              <p className="truncate text-xs text-muted-foreground">
                {repo.fullName}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Repository connected
            </span>
          </div>
        </header>

        {/* Messages */}
        {activeSessionId ? (
          <ChatMessages
            messages={messages}
            streamText={streamText}
            streaming={streaming}
            loading={messagesQuery.isLoading}
          />
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
            <h2 className="text-xl font-semibold">
              Start a conversation
            </h2>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Create a chat session to ask questions about{" "}
              {repo.fullName}.
            </p>

            <button
              onClick={handleNewChat}
              disabled={createSession.isPending}
              className="mt-5 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
            >
              {createSession.isPending
                ? "Creating..."
                : "Start new chat"}
            </button>
          </div>
        )}

        {/* Composer */}
        <ChatComposer
          onSend={handleSend}
          onStop={stop}
          streaming={streaming}
          disabled={!activeSessionId}
        />
      </main>
    </div>
  );
}