"use client";

import { useRouter } from "next/navigation";

import {
  ArrowRight,
  ExternalLink,
  FolderGit2,
  GitBranch,
  LockKeyhole,
  Play,
  RefreshCw,
} from "lucide-react";

import type { Repository } from "@/lib/api";
import { cn } from "@/lib/utils";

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

/** Accent colors per index status. */
const ACCENTS: Record<string, { bar: string; glow: string }> = {
  READY: {
    bar: "from-emerald-500 via-emerald-500/40 to-transparent",
    glow: "hover:shadow-emerald-500/10 hover:border-emerald-500/30",
  },
  INDEXING: {
    bar: "from-indigo-500 via-indigo-500/40 to-transparent",
    glow: "hover:shadow-indigo-500/10 hover:border-indigo-500/30",
  },
  FAILED: {
    bar: "from-red-500 via-red-500/40 to-transparent",
    glow: "hover:shadow-red-500/10 hover:border-red-500/30",
  },
};

const DEFAULT_ACCENT = {
  bar: "from-muted-foreground/40 via-muted-foreground/10 to-transparent",
  glow: "hover:shadow-primary/5 hover:border-primary/30",
};

export function RepoCard({
  repo,
  onStartIndexing,
  isStarting = false,
}: RepoCardProps) {
  const router = useRouter();

  const isReady = repo.indexStatus === "READY";
  const isIndexing = repo.indexStatus === "INDEXING";
  const accent = ACCENTS[repo.indexStatus] ?? DEFAULT_ACCENT;

  function handleOpenChat() {
    router.push(`/chat/${repo.id}`);
  }

  return (
    <Card
      className={cn(
        "group relative flex h-full min-w-0 flex-col gap-0 overflow-hidden border-border/60 bg-card/60 py-0 transition-all duration-300",
        "hover:-translate-y-1 hover:shadow-xl",
        accent.glow
      )}
    >
      {/* Status accent line */}
      <div className={cn("h-0.5 w-full bg-gradient-to-r", accent.bar)} />

      {/* Hover spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
<CardHeader className="relative min-w-0 space-y-3 px-5 pb-0 pt-5">
  <div className="flex min-w-0 items-start gap-3">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary ring-1 ring-inset ring-primary/20 transition-transform duration-300 group-hover:scale-105">
      <FolderGit2 className="h-5 w-5" />
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex min-w-0 items-center gap-2">
        <h3
          title={repo.name}
          className="min-w-0 truncate text-base font-semibold leading-tight tracking-tight"
        >
          {repo.name}
        </h3>

        {repo.isPrivate && (
          <span
            title="Private repository"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-500"
          >
            <LockKeyhole className="h-3 w-3" />
            Private
          </span>
        )}
      </div>

      <p
        title={repo.fullName ?? `${repo.owner}/${repo.name}`}
        className="mt-0.5 truncate font-mono text-xs text-muted-foreground"
      >
        {repo.owner}
      </p>
    </div>
  </div>

  <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
    {repo.description || "No description provided for this repository."}
  </p>

  <div className="flex flex-wrap items-center gap-2">
    <LanguageBadge language={repo.language} />

    <span className="inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-muted/40 px-2 py-1 font-mono text-[11px] text-muted-foreground">
      <GitBranch className="h-3 w-3" />
      {repo.defaultBranch}
    </span>
  </div>
</CardHeader>

      <CardContent className="relative flex-1 space-y-4 px-5 pb-5 pt-4">
        <RepoStatus
          indexStatus={repo.indexStatus}
          filesProcessed={repo.filesProcessed}
          filesTotal={repo.filesTotal}
          chunkCount={repo.chunkCount}
        />

        <IndexErrorAlert message={repo.errorMessage} />
      </CardContent>

      <CardFooter className="relative flex items-center justify-between gap-2 border-t border-border/60 bg-muted/20 px-5 py-3">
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
          <Button
            size="sm"
            onClick={handleOpenChat}
            className="shadow-md shadow-primary/25"
          >
            Chat
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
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