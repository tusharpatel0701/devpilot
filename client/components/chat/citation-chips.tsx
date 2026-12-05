"use client";

import { FileCode2 } from "lucide-react";
import type { citation } from "@/lib/api";

interface CitationChipsProps {
  citations?: citation[];
}

export default function CitationChips({
  citations = [],
}: CitationChipsProps) {
  if (!citations.length) return null;

  return (
    <div className="mt-4">
      <p className="mb-2 text-xs text-muted-foreground">
        Sources ({citations.length})
      </p>

      <div className="flex flex-wrap gap-2">
        {citations.map((item, index) => (
          <div
            key={`${item.filePath}-${item.startLine}-${index}`}
            title={item.filePath}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
          >
            <FileCode2 className="h-3.5 w-3.5 shrink-0" />

            <span className="max-w-[220px] truncate text-foreground">
              {item.filePath}
            </span>

            {item.startLine != null && (
              <span className="shrink-0 tabular-nums">
                L{item.startLine}
                {item.endLine != null &&
                item.endLine !== item.startLine
                  ? `-${item.endLine}`
                  : ""}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
