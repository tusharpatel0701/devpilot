import { cn } from "@/lib/utils";

type RepoStatusProps = {
  indexStatus: string;
  filesProcessed?: number;
  filesTotal?: number;
  chunkCount?: number;
  compact?: boolean;
};

const statusConfig: Record<string, { label: string; dot: string }> = {
  PENDING: { label: "Not indexed", dot: "bg-muted-foreground/40" },
  INDEXING: { label: "Indexing", dot: "bg-foreground animate-pulse" },
  READY: { label: "Indexed", dot: "bg-emerald-500" },
  FAILED: { label: "Failed", dot: "bg-red-500" },
};

export function RepoStatus({
  indexStatus,
  filesProcessed = 0,
  filesTotal = 0,
  chunkCount = 0,
  compact = false,
}: RepoStatusProps) {
  const status = statusConfig[indexStatus] ?? {
    label: indexStatus || "Unknown",
    dot: "bg-muted-foreground/40",
  };

  const progress =
    indexStatus === "READY"
      ? 100
      : filesTotal > 0
        ? Math.min(100, Math.round((filesProcessed / filesTotal) * 100))
        : 0;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="inline-flex items-center gap-2 font-medium">
          <span className={cn("size-2 rounded-full", status.dot)} />
          {status.label}
          {indexStatus === "INDEXING" && (
            <span className="font-normal tabular-nums text-muted-foreground">
              {progress}%
            </span>
          )}
        </span>

        {!compact && (
          <span className="text-xs tabular-nums text-muted-foreground">
            {filesProcessed.toLocaleString()} / {filesTotal.toLocaleString()} files,{" "}
            {chunkCount.toLocaleString()} chunks
          </span>
        )}
      </div>

      {!compact && (
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              indexStatus === "FAILED" ? "bg-red-500" : "bg-foreground"
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
