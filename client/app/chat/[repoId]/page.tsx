
import { Suspense } from "react";

import { RequireAuth } from "@/components/providers/require-auth";
import ChatView from "@/components/chat/chat-view";

async function ChatPageContent({
  params,
}: {
  params: Promise<{ repoId: string }>;
}) {
  const { repoId } = await params;

  return (
    <RequireAuth>
      <ChatView repoId={repoId} />
    </RequireAuth>
  );
}

export default function ChatPage({
  params,
}: {
  params: Promise<{ repoId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-muted-foreground">
          Loading DevPilot Chat...
        </div>
      }
    >
      <ChatPageContent params={params} />
    </Suspense>
  );
}
