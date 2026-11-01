"use client";

import { useEffect, useRef } from "react";
import { RefreshCw, Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type DashboardHeaderProps = {
  title?: string;
  description?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
};

export function DashboardHeader({
  title = "Your workspace",
  description = "Monitor, index, and explore your GitHub repositories.",
  searchValue = "",
  onSearchChange,
  onRefresh,
  isRefreshing = false,
}: DashboardHeaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Press "/" anywhere to focus search (like GitHub)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 sm:p-8">
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 text-foreground opacity-[0.05] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)] bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:36px_36px]"
      />
      {/* Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 h-64 w-96 rounded-full bg-indigo-500/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <Sparkles className="h-3.5 w-3.5" />
            DevPilot workspace
          </div>

          <div className="space-y-2">
            <h1 className="bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
              {title}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
          {onSearchChange && (
            <div className="group relative min-w-0 flex-1 sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                ref={inputRef}
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search repositories..."
                className="h-10 bg-background/60 pl-9 pr-10 backdrop-blur transition-shadow focus-visible:shadow-[0_0_0_3px] focus-visible:shadow-primary/15"
                aria-label="Search repositories"
              />
              {!searchValue && (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden h-5 -translate-y-1/2 select-none items-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
                  /
                </kbd>
              )}
            </div>
          )}

          {onRefresh && (
            <Button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="h-10 shadow-md shadow-primary/25"
            >
              <RefreshCw
                className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              {isRefreshing ? "Syncing..." : "Sync GitHub"}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}