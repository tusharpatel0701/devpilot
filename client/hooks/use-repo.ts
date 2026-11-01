"use client";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { api, type Repository } from "@/lib/api";
import { queryKeys } from "@/lib/query-key";
import { toast } from "@/components/ui/toast";

const INDEXING_POLL_MS = 2000;

// Check whether any repository is currently indexing
function hasIndexingRepos(repos: Repository[] | undefined) {
    return repos?.some(
        (repo) => repo.indexStatus === "INDEXING" ||
            repo.indexStatus === "PENDING"
    ) ?? false;
}

// Update a repository in the list cache
function updateRepoInListCache(
    queryClient: ReturnType<typeof useQueryClient>,
    repo: Repository
) {
    queryClient.setQueryData<Repository[]>(
        queryKeys.repos.list(),
        (current) => {
            if (!current) return current;

            return current.map((item) =>
                item.id === repo.id ? repo : item
            );
        }
    );
}

// Fetch repositories
export function useRepos() {
    return useQuery({
        queryKey: queryKeys.repos.list(),

        queryFn: async () => {
            const repos = await api.listRepos(false);

            if (repos.length === 0) {
                return api.listRepos(true);
            }

            return repos;
        },

        staleTime: 30_000,

        refetchInterval: (query) =>
            hasIndexingRepos(query.state.data)
                ? INDEXING_POLL_MS
                : false,
    });
}

// Fetch a single repository
export function useRepo(id: string) {
    return useQuery({
        queryKey: queryKeys.repos.detail(id),

        queryFn: () => api.getRepo(id),

        enabled: Boolean(id),

        refetchInterval: (query) =>
            query.state.data?.indexStatus === "INDEXING"
                ? INDEXING_POLL_MS
                : false,
    });
}

// Fetch repository indexing status
export function useIndexStatus(
    repoId: string,
    enabled = false
) {
    return useQuery({
        queryKey: queryKeys.repos.status(repoId),

        queryFn: () => api.indexStatus(repoId),

        enabled: Boolean(repoId) && enabled,

        refetchInterval: (query) => {
            const status = query.state.data?.indexStatus;

            return status === "INDEXING" || status === "PENDING"
                ? 1500
                : false;
        },
    });
}

// Start repository indexing
export function useStartIndexing() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (repoId: string) =>
            api.startIndex(repoId),

        onSuccess: (repo) => {
            queryClient.setQueryData(
                queryKeys.repos.detail(repo.id),
                repo
            );

            updateRepoInListCache(queryClient, repo);

            void queryClient.invalidateQueries({
                queryKey: queryKeys.repos.status(repo.id),
            });

            toast.add({
                title: "Indexing started",
                description: `Indexing ${repo.fullName}...`,
                type: "loading",
            });
        },

        onError: (error: Error) => {
            toast.add({
                title: "Could not start indexing",
                description: error.message,
                type: "error",
            });
        },
    });
}

// Manually refresh GitHub repositories
export function useRefreshRepos() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () =>
            toast.promise(api.listRepos(true), {
                loading: {
                    title: "Syncing repositories",
                    description: "Fetching the latest repos from GitHub...",
                    type: "loading",
                },

                success: (repos) => ({
                    title: "Sync successful",
                    description: `${repos.length} repositories loaded`,
                    type: "success",
                }),

                error: (error: Error) => ({
                    title: "Sync failed",
                    description:
                        error instanceof Error
                            ? error.message
                            : "Could not sync repositories",
                    type: "error",
                }),
            }),

        onSuccess: (repos) => {
            queryClient.setQueryData(
                queryKeys.repos.list(),
                repos
            );
        },
    });
}

// Calculate repository indexing progress
export function getRepoProgress(
    repo: Pick<Repository, "filesProcessed" | "filesTotal">
) {
    if (!repo.filesTotal) return 0;

    return Math.min(
        100,
        Math.round(
            (repo.filesProcessed / repo.filesTotal) * 100
        )
    );
}