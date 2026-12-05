"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Square } from "lucide-react";

import { Button } from "@/components/ui/button";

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
    <div className="bg-background px-4 pb-4 pt-2">
      <form
        onSubmit={submit}
        className="mx-auto flex max-w-3xl items-end gap-2 rounded-3xl border border-border bg-background p-2 pl-5 transition-colors focus-within:border-foreground/40"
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
              : "Ask anything about your codebase"
          }
          disabled={disabled || streaming}
          rows={1}
          className="max-h-40 min-h-9 flex-1 resize-none bg-transparent py-2 text-[15px] leading-5 outline-none placeholder:text-muted-foreground disabled:opacity-50"
        />

        {streaming ? (
          <Button
            type="button"
            variant="outline"
            onClick={onStop}
            className="h-9 rounded-full px-4"
          >
            <Square className="h-3.5 w-3.5 fill-current" />
            Stop
          </Button>
        ) : (
          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || disabled}
            className="rounded-full"
            aria-label="Send message"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>
        )}
      </form>

      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        DevPilot can make mistakes. Verify important code suggestions.
      </p>
    </div>
  );
}
