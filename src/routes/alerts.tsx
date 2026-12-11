import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Clock, Eye, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader, EmptyState } from "@/components/dashboard/Card";
import { alerts as initialAlerts, type Alert } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [{ title: "Alerts — CarePulse Risk AI" }] }),
  component: AlertsPage,
});

const severityConfig: Record<string, { color: string; bg: string; icon: any; label: string }> = {
  critical: { color: "text-destructive", bg: "bg-destructive/10 border-destructive/30", icon: AlertCircle, label: "Critical" },
  high: { color: "text-destructive", bg: "bg-destructive/10 border-destructive/20", icon: AlertTriangle, label: "High" },
  medium: { color: "text-warning", bg: "bg-warning/10 border-warning/30", icon: AlertTriangle, label: "Medium" },
  low: { color: "text-success", bg: "bg-success/10 border-success/20", icon: Info, label: "Low" },
};

function AlertsPage() {
  const [list, setList] = useState<Alert[]>(initialAlerts);
  const [tab, setTab] = useState<"active" | "resolved">("active");
  const [sev, setSev] = useState<"all" | "critical" | "high" | "medium" | "low">("all");
  const navigate = useNavigate();

  const visible = useMemo(() => list.filter(a =>
    (tab === "active" ? !a.resolved : a.resolved) &&
    (sev === "all" || a.severity === sev)
  ), [list, tab, sev]);

  function resolve(a: Alert) {
    setList(prev => prev.map(x => x.id === a.id ? { ...x, resolved: true } : x));
    toast.success(`Alert resolved for ${a.patientName}`);
  }

  return (
    <AppLayout>
      <PageHeader title="Alert Management" subtitle="Hospital-wide clinical alert system" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div className="inline-flex p-1 rounded-xl bg-muted/60 self-start">
          {(["active", "resolved"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={cn("px-4 h-9 rounded-lg text-sm font-medium capitalize transition",
                tab === t ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}>
              {t} ({list.filter(a => t === "active" ? !a.resolved : a.resolved).length})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-muted/60 p-1 overflow-x-auto">
          {(["all", "critical", "high", "medium", "low"] as const).map(s => (
            <button key={s} onClick={() => setSev(s)}
              className={cn("px-3 h-7 rounded-md text-xs font-medium capitalize transition whitespace-nowrap",
                sev === s ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {visible.map((a, i) => {
            const c = severityConfig[a.severity];
            return (
              <motion.div key={a.id}
                layout
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
                transition={{ delay: i * 0.03 }}
                className={cn("glass-card rounded-2xl p-4 border-l-4 flex items-center gap-4 flex-wrap md:flex-nowrap",
                  a.resolved ? "opacity-70 border-l-success bg-success/5" : c.bg + " " + c.color.replace("text-", "border-l-"))}
              >
                <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                  a.resolved ? "bg-success/10 text-success" : c.bg + " " + c.color,
                  a.severity === "critical" && !a.resolved && "animate-pulse-risk")}>
                  {a.resolved ? <CheckCircle2 className="h-5 w-5" /> : <c.icon className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                      a.resolved ? "bg-success/10 text-success" : c.bg + " " + c.color)}>
                      {a.resolved ? "Resolved" : c.label}
                    </span>
                    <span className="font-semibold text-sm">{a.patientName}</span>
                    <span className="text-xs text-muted-foreground">· {a.patientId}</span>
                  </div>
                  <div className="text-sm text-foreground/80 mt-0.5">{a.message}</div>
                  <div className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {a.timestamp}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <button onClick={() => navigate({ to: "/patients/$id", params: { id: a.patientId } })}
                    className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg border border-border text-xs font-medium hover:bg-accent transition">
                    <Eye className="h-3.5 w-3.5" /> View
                  </button>
                  {!a.resolved && (
                    <button onClick={() => resolve(a)}
                      className="inline-flex items-center gap-1.5 px-3 h-8 rounded-lg bg-success text-success-foreground text-xs font-semibold hover:opacity-90 transition">
                      <Check className="h-3.5 w-3.5" /> Resolve
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {visible.length === 0 && (
          <EmptyState icon={CheckCircle2} title="No alerts in this view" desc="Looks like everything is under control." />
        )}
      </div>
    </AppLayout>
  );
}
