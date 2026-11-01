"use client";

import { FileCode2, ExternalLink } from "lucide-react";
import type { citation } from "@/lib/api";

interface CitationChipsProps {
  citations?: citation[];
}

export default function CitationChips({
  citations = [],
}: CitationChipsProps) {
  if (!citations.length) return null;

  return (
    <div className="mt-3">
      <p className="mb-2 text-xs font-medium text-muted-foreground">
        Sources ({citations.length})
      </p>

      <div className="flex flex-wrap gap-2">
        {citations.map((item, index) => (
          <div
            key={`${item.filePath}-${item.startLine}-${index}`}
            title={item.filePath}
            className="inline-flex max-w-full items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs"
          >
            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-primary" />

            <span className="max-w-[220px] truncate font-mono">
              {item.filePath}
            </span>

            {item.startLine != null && (
              <span className="shrink-0 text-muted-foreground">
                L{item.startLine}
                {item.endLine != null &&
                item.endLine !== item.startLine
                  ? `-${item.endLine}`
                  : ""}
              </span>
            )}

            <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" />
          </div>
        ))}
      </div>
    </div>
  );
}