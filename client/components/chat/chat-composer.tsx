"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Square, Paperclip } from "lucide-react";

interface ChatComposerProps {
  onSend: (message: string) => void;
  onStop: () => void;
  streaming: boolean;
  disabled?: boolean;
}

export default function ChatComposer({
  onSend,
  onStop,
  streaming,
  disabled = false,
}: ChatComposerProps) {
  const [message, setMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!message.trim() || streaming || disabled) return;

    onSend(message.trim());
    setMessage("");
  };

  return (
    <div className="border-t border-border bg-background p-4">
      <form
        onSubmit={submit}
        className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-3 shadow-sm focus-within:border-primary/50"
      >
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder={
            disabled
              ? "Create a chat session to start..."
              : "Ask anything about your codebase..."
          }
          disabled={disabled || streaming}
          rows={2}
          className="max-h-40 min-h-14 w-full resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
        />

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Paperclip className="h-4 w-4" />
            <span>Ask questions about your repository</span>
          </div>

          {streaming ? (
            <button
              type="button"
              onClick={onStop}
              className="flex h-9 items-center gap-2 rounded-lg bg-destructive px-3 text-sm text-white hover:opacity-90"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="submit"
              disabled={!message.trim() || disabled}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}
        </div>
      </form>

      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        DevPilot can make mistakes. Verify important code suggestions.
      </p>
    </div>
  );
}