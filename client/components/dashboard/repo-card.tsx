"use client";

import { useRouter } from "next/navigation";

import {
  ExternalLink,
  GitBranch,
  Lock,
  Play,
  RefreshCw,
} from "lucide-react";

import type { Repository } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

import { LanguageBadge } from "@/components/dashboard/language-badge";
import { RepoStatus } from "@/components/dashboard/repo-status";
import { IndexErrorAlert } from "@/components/dashboard/index-error-alert";

type RepoCardProps = {
  repo: Repository;
  onStartIndexing: (repoId: string) => void;
  isStarting?: boolean;
};

export function RepoCard({
  repo,
  onStartIndexing,
  isStarting = false,
}: RepoCardProps) {
  const router = useRouter();

  const isReady = repo.indexStatus === "READY";
  const isIndexing = repo.indexStatus === "INDEXING";

  function handleOpenChat() {
    router.push(`/chat/${repo.id}`);
  }

  return (
    <Card className="flex h-full min-w-0 flex-col gap-0 py-0 transition-colors hover:border-foreground/30">
      <CardHeader className="min-w-0 space-y-3 px-5 pb-0 pt-5">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2">
            <h3
              title={repo.name}
              className="min-w-0 truncate text-base font-semibold tracking-tight"
            >
              {repo.name}
            </h3>

            {repo.isPrivate && (
              <Lock
                aria-label="Private repository"
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
              />
            )}
          </div>

          <p
            title={repo.fullName ?? `${repo.owner}/${repo.name}`}
            className="mt-0.5 truncate text-sm text-muted-foreground"
          >
            {repo.owner}
          </p>
        </div>

        <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
          {repo.description || "No description provided for this repository."}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <LanguageBadge language={repo.language} />

          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <GitBranch className="h-3.5 w-3.5" />
            {repo.defaultBranch}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4 px-5 pb-5 pt-5">
        <RepoStatus
          indexStatus={repo.indexStatus}
          filesProcessed={repo.filesProcessed}
          filesTotal={repo.filesTotal}
          chunkCount={repo.chunkCount}
        />

        <IndexErrorAlert message={repo.errorMessage} />
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t border-border bg-transparent px-5 py-3">
        {repo.htmlUrl ? (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="text-muted-foreground hover:text-foreground"
            render={
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            GitHub
            <ExternalLink className="ml-2 h-3.5 w-3.5" />
          </Button>
        ) : (
          <span />
        )}

        {isReady ? (
          <Button size="sm" onClick={handleOpenChat}>
            Open chat
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => onStartIndexing(repo.id)}
            disabled={isStarting || isIndexing}
          >
            {isStarting || isIndexing ? (
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}

            {isIndexing
              ? "Indexing..."
              : repo.indexStatus === "FAILED"
                ? "Retry indexing"
                : "Start indexing"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
