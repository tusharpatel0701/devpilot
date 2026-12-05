import type { Repository } from "@/lib/api";

type OverviewDashboardProps = {
  repos: Repository[];
};

export function OverviewDashboard({ repos }: OverviewDashboardProps) {
  const total = repos.length;
  const indexed = repos.filter((repo) => repo.indexStatus === "READY").length;
  const indexing = repos.filter((repo) => repo.indexStatus === "INDEXING").length;
  const languages = new Set(repos.map((repo) => repo.language).filter(Boolean)).size;

  const stats = [
    { label: "Repositories", value: total },
    { label: "Indexed", value: indexed },
    { label: "Indexing", value: indexing },
    { label: "Languages", value: languages },
  ];

  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-background p-6">
          <p className="text-sm text-muted-foreground">{stat.label}</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
            {stat.value}
          </p>
        </div>
      ))}
    </section>
  );
}
