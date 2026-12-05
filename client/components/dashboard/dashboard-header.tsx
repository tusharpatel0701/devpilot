"use client";

import { useEffect, useRef } from "react";
import { RefreshCw, Search } from "lucide-react";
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
    <header className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-xl text-base text-muted-foreground">
          {description}
        </p>
      </div>

      <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
        {onSearchChange && (
          <div className="relative min-w-0 flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search repositories"
              className="h-10 pl-9 pr-9"
              aria-label="Search repositories"
            />
            {!searchValue && (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-border px-1.5 text-[11px] text-muted-foreground sm:inline-block">
                /
              </kbd>
            )}
          </div>
        )}

        {onRefresh && (
          <Button onClick={onRefresh} disabled={isRefreshing} className="h-10">
            <RefreshCw
              className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
            />
            {isRefreshing ? "Syncing..." : "Sync GitHub"}
          </Button>
        )}
      </div>
    </header>
  );
}
