
"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { AlertCircle, Loader2, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Progress } from "@/components/ui/progress";

import {
  getRepoProgress,
  useStartIndexing,
} from "../../hooks/use-repo";

import type {
  IndexStatusResponse,
  Repository,
} from "@/lib/api";

export function IndexingState({
  repo,
  status,
}: {
  repo: Repository;
  status?: IndexStatusResponse;
}) {
  const router = useRouter();
  const indexMutation = useStartIndexing();

  const filesProcessed =
    status?.filesProcessed ?? repo.filesProcessed;

  const filesTotal =
    status?.filesTotal ?? repo.filesTotal;

  const chunkCount =
    status?.chunkCount ?? repo.chunkCount;

  const indexStatus =
    status?.indexStatus ?? repo.indexStatus;

  const errorMessage =
    status?.errorMessage ?? repo.errorMessage;

  const hasRedirected = useRef(false);

  useEffect(() => {
    if (indexStatus === "READY" && !hasRedirected.current) {
      hasRedirected.current = true;
      router.replace(`/chat/${repo.id}`);
    }
  }, [indexStatus, repo.id, router]);

  const progress = getRepoProgress({
    filesProcessed,
    filesTotal,
  });

  if (indexStatus === "READY") {
    return (
      <Empty className="h-full border-0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Loader2 className="animate-spin" />
          </EmptyMedia>
          <EmptyTitle>Indexing completed</EmptyTitle>
          <EmptyDescription>
            Redirecting you to DevPilot Chat...
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (indexStatus === "FAILED") {
    return (
      <Empty className="h-full border-0">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <AlertCircle className="text-destructive" />
          </EmptyMedia>

          <EmptyTitle>Indexing failed</EmptyTitle>

          <EmptyDescription>
            {errorMessage ||
              "Something went wrong while indexing this repository."}
          </EmptyDescription>
        </EmptyHeader>

        <Button
          onClick={() => indexMutation.mutate(repo.id)}
          disabled={indexMutation.isPending}
        >
          {indexMutation.isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <RotateCcw className="mr-2 h-4 w-4" />
          )}
          Retry indexing
        </Button>
      </Empty>
    );
  }

  return (
    <Empty className="h-full border-0">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Loader2 className="animate-spin" />
        </EmptyMedia>

        <EmptyTitle>Indexing {repo.fullName}</EmptyTitle>

        <EmptyDescription>
          {filesTotal > 0
            ? `${filesProcessed} of ${filesTotal} files · ${chunkCount} chunks embedded`
            : "Fetching repository files and preparing embeddings..."}
        </EmptyDescription>
      </EmptyHeader>

      <div className="w-full max-w-sm space-y-2">
        <Progress
          value={Math.max(progress, filesTotal ? progress : 12)}
        />

        <p className="text-center text-xs text-muted-foreground">
          Chat will open automatically when indexing finishes.
        </p>
      </div>
    </Empty>
  );
}
