import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/mock-data";

export function RiskBadge({ level, score }: { level: RiskLevel; score?: number }) {
  const styles: Record<RiskLevel, string> = {
    high: "bg-destructive/10 text-destructive ring-destructive/20",
    medium: "bg-warning/15 text-warning ring-warning/30",
    low: "bg-success/10 text-success ring-success/20",
  };
  const label = level === "high" ? "High" : level === "medium" ? "Medium" : "Low";
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1",
      styles[level]
    )}>
      <span className={cn("h-1.5 w-1.5 rounded-full",
        level === "high" ? "bg-destructive animate-pulse" : level === "medium" ? "bg-warning" : "bg-success")} />
      {label}{score !== undefined && ` · ${score}`}
    </span>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    stable: "bg-success/10 text-success",
    monitoring: "bg-info/10 text-info",
    critical: "bg-destructive/10 text-destructive",
    discharged: "bg-muted text-muted-foreground",
  };
  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium capitalize", map[status] ?? map.stable)}>
      {status}
    </span>
  );
}
