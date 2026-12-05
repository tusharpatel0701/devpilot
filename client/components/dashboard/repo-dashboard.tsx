"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { AlertCircle, RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { OverviewDashboard } from "@/components/dashboard/overview-dashboard";
import { RepoCard } from "@/components/dashboard/repo-card";

import {
  useRepos,
  useRefreshRepos,
  useStartIndexing,
} from "@/hooks/use-repo";

type StatusFilter =
  | "ALL"
  | "READY"
  | "INDEXING"
  | "FAILED"
  | "PENDING";

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "READY", label: "Indexed" },
  { value: "INDEXING", label: "Indexing" },
  { value: "FAILED", label: "Failed" },
  { value: "PENDING", label: "Not indexed" },
];

/** Convert backend index status into dashboard filter category. */
function getBucket(indexStatus: string): StatusFilter {
  if (
    indexStatus === "READY" ||
    indexStatus === "INDEXING" ||
    indexStatus === "FAILED"
  ) {
    return indexStatus;
  }

  return "PENDING";
}

function RepoCardSkeleton() {
  return (
    <div className="space-y-4 rounded-xl border border-border p-5">
      <Skeleton className="h-5 w-2/3" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
}

export function RepoDashboard() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  // Tracks the repository whose indexing was started by this user.
  const [activeIndexRepoId, setActiveIndexRepoId] =
    useState<string | null>(null);

  const {
    data: repos = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useRepos();

  const refreshMutation = useRefreshRepos();
  const indexMutation = useStartIndexing();

  // Automatically navigate when the selected repository becomes READY.
  useEffect(() => {
    if (!activeIndexRepoId || !indexMutation.isSuccess) {
      return;
    }

    const activeRepo = repos.find(
      (repo) => repo.id === activeIndexRepoId
    );

    if (activeRepo?.indexStatus === "READY") {
      router.replace(`/chat/${activeRepo.id}`);
    }
  }, [
    repos,
    activeIndexRepoId,
    indexMutation.isSuccess,
    router,
  ]);

  // Search repositories.
  const searchedRepos = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return repos;

    return repos.filter((repo) =>
      [
        repo.name,
        repo.fullName,
        repo.owner,
        repo.description,
        repo.language,
      ].some((value) => value?.toLowerCase().includes(term))
    );
  }, [repos, search]);

  // Calculate status counts.
  const counts = useMemo(() => {
    const result: Record<StatusFilter, number> = {
      ALL: searchedRepos.length,
      READY: 0,
      INDEXING: 0,
      FAILED: 0,
      PENDING: 0,
    };

    for (const repo of searchedRepos) {
      result[getBucket(repo.indexStatus)] += 1;
    }

    return result;
  }, [searchedRepos]);

  // Apply status filter.
  const filteredRepos = useMemo(() => {
    if (statusFilter === "ALL") return searchedRepos;

    return searchedRepos.filter(
      (repo) => getBucket(repo.indexStatus) === statusFilter
    );
  }, [searchedRepos, statusFilter]);

  const isFiltering =
    search.trim() !== "" || statusFilter !== "ALL";

  const showContent = !isLoading && !isError;

  function clearFilters() {
    setSearch("");
    setStatusFilter("ALL");
  }

  // Start indexing and remember the selected repository.
  function handleStartIndexing(id: string) {
    setActiveIndexRepoId(id);
    indexMutation.mutate(id);
  }

  return (
    <main className="space-y-12">
      <DashboardHeader
        searchValue={search}
        onSearchChange={setSearch}
        onRefresh={() => refreshMutation.mutate()}
        isRefreshing={refreshMutation.isPending}
      />

      {showContent && <OverviewDashboard repos={repos} />}

      <section className="space-y-6">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Repositories
            </h2>

            <p className="text-sm text-muted-foreground">
              {isFiltering
                ? `Showing ${filteredRepos.length} of ${repos.length} repositories`
                : "Choose a repository to index so DevPilot can understand your code."}
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isLoading || isFetching}
          >
            <RefreshCw
              className={cn(
                "mr-2 h-3.5 w-3.5",
                isFetching && "animate-spin"
              )}
            />
            Refresh list
          </Button>
        </div>

        {/* Status filter: plain text tabs */}
        {showContent && repos.length > 0 && (
          <div
            role="group"
            aria-label="Filter repositories by index status"
            className="flex gap-6 overflow-x-auto border-b border-border"
          >
            {FILTERS.map((filter) => {
              const isActive = statusFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setStatusFilter(filter.value)}
                  className={cn(
                    "-mb-px shrink-0 border-b-2 pb-3 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "border-foreground font-medium text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                >
                  {filter.label}{" "}
                  <span className="tabular-nums text-muted-foreground">
                    {counts[filter.value]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <RepoCardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />

            <AlertTitle>Could not load repositories</AlertTitle>

            <AlertDescription className="flex flex-col items-start gap-3">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred."}

              <Button
                variant="outline"
                size="sm"
                onClick={() => void refetch()}
              >
                Try again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Empty */}
        {showContent && filteredRepos.length === 0 && (
          <div className="py-24 text-center">
            <h3 className="font-heading text-xl font-semibold tracking-tight">
              {isFiltering
                ? "No repositories match your filters"
                : "No repositories yet"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              {isFiltering
                ? "Try another name, owner, description or language, or switch the status filter."
                : "Sync your GitHub account to bring your repositories into DevPilot."}
            </p>

            {isFiltering ? (
              <Button
                variant="outline"
                className="mt-6"
                onClick={clearFilters}
              >
                Clear filters
              </Button>
            ) : (
              <Button
                className="mt-6"
                onClick={() => refreshMutation.mutate()}
                disabled={refreshMutation.isPending}
              >
                <RefreshCw
                  className={cn(
                    "mr-2 h-4 w-4",
                    refreshMutation.isPending && "animate-spin"
                  )}
                />
                Sync GitHub
              </Button>
            )}
          </div>
        )}

        {/* Repository grid */}
        {showContent && filteredRepos.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredRepos.map((repo) => (
              <RepoCard
                key={repo.id}
                repo={repo}
                onStartIndexing={handleStartIndexing}
                isStarting={
                  indexMutation.isPending &&
                  indexMutation.variables === repo.id
                }
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
