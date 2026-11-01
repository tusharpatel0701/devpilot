"use client";

import { useEffect, useRef } from "react";
import { Bot, User, Loader2 } from "lucide-react";

import type { ChatMessage } from "@/lib/api";
import ChatMarkdown from "./chat-markdown";
import CitationChips from "./citation-chips";

interface ChatMessagesProps {
  messages: ChatMessage[];
  streamText: string;
  streaming: boolean;
  loading?: boolean;
}

export default function ChatMessages({
  messages,
  streamText,
  streaming,
  loading = false,
}: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, streamText, streaming]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!messages.length && !streaming) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card">
          <Bot className="h-8 w-8 text-primary" />
        </div>

        <h2 className="mt-5 text-xl font-semibold">
          What can I help you build?
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Ask questions about your repository. DevPilot will
          search your indexed code and provide answers with
          relevant file references.
        </p>

        <div className="mt-6 grid w-full max-w-xl gap-2 sm:grid-cols-2">
          {[
            "Explain the project architecture",
            "How does authentication work?",
            "Find potential bugs in this codebase",
            "Explain the API endpoints",
          ].map((suggestion) => (
            <div
              key={suggestion}
              className="rounded-xl border border-border bg-card p-3 text-left text-xs text-muted-foreground"
            >
              {suggestion}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-4xl space-y-8">
        {messages.map((message) => {
          const isUser = message.role === "USER";

          return (
            <div
              key={message.id}
              className={`flex gap-3 ${
                isUser ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isUser
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-card text-primary"
                }`}
              >
                {isUser ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-5 w-5" />
                )}
              </div>

              <div
                className={`min-w-0 max-w-[85%] ${
                  isUser ? "text-right" : "text-left"
                }`}
              >
                <div className="mb-1 text-xs font-semibold text-muted-foreground">
                  {isUser ? "You" : "DevPilot"}
                </div>

                <div
                  className={`rounded-2xl px-4 py-3 text-left ${
                    isUser
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap break-words text-sm leading-7">
                      {message.content}
                    </p>
                  ) : (
                    <ChatMarkdown content={message.content} />
                  )}
                </div>

                {!isUser && (
                  <CitationChips citations={message.citations} />
                )}

                <p className="mt-1 text-[10px] text-muted-foreground">
                  {new Date(message.createdAt).toLocaleTimeString(
                    [],
                    { hour: "2-digit", minute: "2-digit" }
                  )}
                </p>
              </div>
            </div>
          );
        })}

        {streaming && (
          <div className="flex gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary">
              <Bot className="h-5 w-5" />
            </div>

            <div className="min-w-0 max-w-[85%] flex-1">
              <p className="mb-1 text-xs font-semibold text-muted-foreground">
                DevPilot
              </p>

              <div className="rounded-2xl border border-border bg-card px-4 py-3">
                {streamText ? (
                  <ChatMarkdown content={streamText} />
                ) : (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Searching your codebase...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}