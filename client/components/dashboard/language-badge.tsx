import { LanguageIcon } from "@/components/icons/language-icon";
import { cn } from "@/lib/utils";

interface LanguageBadgeProps {
  language?: string | null;
  className?: string;
  showIcon?: boolean;
}

export function LanguageBadge({
  language,
  className,
  showIcon = true,
}: LanguageBadgeProps) {
  if (!language?.trim()) {
    return (
      <span className={cn("text-xs text-muted-foreground/70", className)}>
        Not detected
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-muted-foreground",
        className
      )}
    >
      {showIcon && (
        <LanguageIcon
          language={language}
          className="size-3.5 shrink-0"
          aria-hidden="true"
        />
      )}

      <span className="leading-none">{language}</span>
    </span>
  );
}

export default LanguageBadge;
