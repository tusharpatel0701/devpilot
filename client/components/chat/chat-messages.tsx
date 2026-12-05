"use client";

import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";

import type { ChatMessage } from "@/lib/api";
import ChatMarkdown from "./chat-markdown";
import CitationChips from "./citation-chips";

interface ChatMessagesProps {
  messages: ChatMessage[];
  streamText: string;
  streaming: boolean;
  loading?: boolean;
}

const SUGGESTIONS = [
  "Explain the project architecture",
  "How does authentication work?",
  "Find potential bugs in this codebase",
  "Explain the API endpoints",
];

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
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
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!messages.length && !streaming) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          What can I help you build?
        </h2>

        <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
          Ask about your repository. DevPilot searches your indexed code and
          answers with the files it used.
        </p>

        <ul className="mt-10 grid w-full max-w-xl gap-2 sm:grid-cols-2">
          {SUGGESTIONS.map((suggestion) => (
            <li
              key={suggestion}
              className="rounded-xl border border-border px-4 py-3 text-left text-sm text-muted-foreground"
            >
              {suggestion}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8">
      <div className="mx-auto max-w-3xl space-y-10">
        {messages.map((message) => {
          const isUser = message.role === "USER";

          if (isUser) {
            return (
              <div key={message.id} className="flex flex-col items-end gap-1">
                <div className="max-w-[80%] rounded-3xl bg-[#0071e3] px-4 py-2.5 text-white">
                  <p className="whitespace-pre-wrap break-words text-[15px] leading-6">
                    {message.content}
                  </p>
                </div>

                <p className="text-[11px] text-muted-foreground">
                  {formatTime(message.createdAt)}
                </p>
              </div>
            );
          }

          return (
            <div key={message.id} className="min-w-0">
              <ChatMarkdown content={message.content} />

              <CitationChips citations={message.citations} />

              <p className="mt-3 text-[11px] text-muted-foreground">
                {formatTime(message.createdAt)}
              </p>
            </div>
          );
        })}

        {streaming && (
          <div className="min-w-0">
            {streamText ? (
              <ChatMarkdown content={streamText} />
            ) : (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Searching your codebase...
              </div>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}