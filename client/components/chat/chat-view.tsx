"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, PanelLeftClose, PanelLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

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
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Repository not found or API error
  if (repoQuery.isError || !repo) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-5 text-center">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          Could not load repository
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          {repoQuery.error instanceof Error
            ? repoQuery.error.message
            : "Repository not found."}
        </p>

        <Button className="mt-6" onClick={() => void repoQuery.refetch()}>
          Retry
        </Button>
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
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href="/dashboard" />}
              aria-label="Back to repositories"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Repositories</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="h-5 w-5" />
              ) : (
                <PanelLeft className="h-5 w-5" />
              )}
            </Button>

            <div className="min-w-0">
              <h1 className="truncate text-sm font-medium">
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
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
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
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Start a conversation
            </h2>

            <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
              Create a chat session to ask questions about {repo.fullName}.
            </p>

            <Button
              className="mt-7"
              onClick={handleNewChat}
              disabled={createSession.isPending}
            >
              {createSession.isPending ? "Creating..." : "Start new chat"}
            </Button>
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