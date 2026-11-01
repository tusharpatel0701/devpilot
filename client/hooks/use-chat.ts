"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  useCallback,
  useRef,
  useState,
} from "react";

import { api, type ChatMessage } from "@/lib/api";
import { queryKeys } from "@/lib/query-key";
import { streamChatMessage } from "@/lib/stream-chat";
import { toast } from "@/components/ui/toast";

// Fetch all chat sessions for a repository
export function useChatSessions(
  repositoryId: string,
  enabled = true
) {
  return useQuery({
    queryKey: queryKeys.chat.sessions(repositoryId),
    queryFn: () => api.listSessions(repositoryId),
    enabled: Boolean(repositoryId) && enabled,
  });
}

// Fetch messages for a particular chat session
export function useChatMessages(sessionId: string | null) {
  return useQuery({
    queryKey: queryKeys.chat.messages(sessionId ?? ""),
    queryFn: () => api.getMessages(sessionId!),
    enabled: Boolean(sessionId),
  });
}

// Create a new chat session
export function useCreateChatSession(repositoryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title?: string) =>
      api.createSession(repositoryId, title),

    onSuccess: (session) => {
      void queryClient.invalidateQueries({
        queryKey: queryKeys.chat.sessions(repositoryId),
      });

      queryClient.setQueryData(
        queryKeys.chat.messages(session.id),
        []
      );
    },

    onError: (error: Error) => {
      toast.add({
        title: "Could not create chat",
        description: error.message,
        type: "error",
      });
    },
  });
}

// Send a message and stream the AI response
export function useStreamChat(sessionId: string | null) {
  const queryClient = useQueryClient();

  const [streaming, setStreaming] = useState(false);
  const [streamText, setStreamText] = useState("");

  const abortRef = useRef<AbortController | null>(null);

  const send = useCallback(
    async (content: string) => {
      if (!sessionId || !content.trim() || streaming) {
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;

      const optimisticId = `temp-${Date.now()}`;

      const optimistic: ChatMessage = {
        id: optimisticId,
        role: "USER",
        content: content.trim(),
        citations: [],
        createdAt: new Date().toISOString(),
      };

      // Add the user's message immediately
      queryClient.setQueryData<ChatMessage[]>(
        queryKeys.chat.messages(sessionId),
        (prev) => [...(prev ?? []), optimistic]
      );

      setStreaming(true);
      setStreamText("");

      try {
        await streamChatMessage(
          sessionId,
          content.trim(),
          {
            signal: controller.signal,

            // Replace the optimistic message with the saved message
            onUserMessage: (message) => {
              queryClient.setQueryData<ChatMessage[]>(
                queryKeys.chat.messages(sessionId),
                (prev) => [
                  ...(prev ?? []).filter(
                    (m) => m.id !== optimisticId
                  ),
                  message,
                ]
              );
            },

            // Append every incoming token
            onToken: (token) => {
              setStreamText((prev) => prev + token);
            },

            // Save the completed assistant message
            onAssistantMessage: (message) => {
              queryClient.setQueryData<ChatMessage[]>(
                queryKeys.chat.messages(sessionId),
                (prev) => [...(prev ?? []), message]
              );

              setStreamText("");
            },
          }
        );
      } catch (err) {
        if (
          err instanceof Error &&
          err.name !== "AbortError"
        ) {
          toast.add({
            title: "Message failed",
            description: err.message || "Unknown error",
            type: "error",
          });
        }

        // Remove optimistic message if sending failed
        queryClient.setQueryData<ChatMessage[]>(
          queryKeys.chat.messages(sessionId),
          (prev) =>
            (prev ?? []).filter(
              (m) => m.id !== optimisticId
            )
        );

        setStreamText("");
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [sessionId, streaming, queryClient]
  );

  // Stop the current response
  const stop = useCallback(() => {
    abortRef.current?.abort();
    setStreaming(false);
  }, []);

  return {
    send,
    stop,
    streaming,
    streamText,
  };
}