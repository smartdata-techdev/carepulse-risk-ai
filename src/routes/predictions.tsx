import { createFileRoute } from "@tanstack/react-router";
import { Brain, TrendingUp, Search, Inbox } from "lucide-react";
import { useMemo, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { RiskBadge } from "@/components/dashboard/Badges";
import { PageHeader, EmptyState } from "@/components/dashboard/Card";
import { patients, type RiskLevel } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/predictions")({
  head: () => ({ meta: [{ title: "Predictions — CarePulse Risk AI" }] }),
  component: Predictions,
});

const types = ["all", "Deterioration", "Readmission", "Sepsis"] as const;

function Predictions() {
  const [q, setQ] = useState("");
  const [risk, setRisk] = useState<"all" | RiskLevel>("all");
  const [type, setType] = useState<(typeof types)[number]>("all");
  const [days, setDays] = useState<"7" | "30" | "90">("30");
  const [page, setPage] = useState(1);
  const perPage = 9;

  const filtered = useMemo(() => {
    return [...patients].sort((a, b) => b.riskScore - a.riskScore).filter(p =>
      (risk === "all" || p.riskLevel === risk) &&
      (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()))
    );
  }, [q, risk]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <AppLayout>
      <PageHeader title="AI Predictions" subtitle="Real-time risk forecasts ranked by score" />

      <div className="glass-card rounded-2xl p-4 mb-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }}
            placeholder="Search by patient name or ID…"
            className="w-full h-10 pl-10 pr-3 rounded-lg bg-muted/60 outline-none focus:bg-background border border-transparent focus:border-primary/40 text-sm transition"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Pills value={risk} onChange={(v) => { setRisk(v as any); setPage(1); }}
            options={["all", "high", "medium", "low"]} />
          <select value={type} onChange={e => setType(e.target.value as any)}
            className="h-9 px-3 rounded-lg bg-muted/60 text-xs font-medium outline-none">
            {types.map(t => <option key={t} value={t}>{t === "all" ? "All types" : t}</option>)}
          </select>
          <select value={days} onChange={e => setDays(e.target.value as any)}
            className="h-9 px-3 rounded-lg bg-muted/60 text-xs font-medium outline-none">
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </select>
        </div>
      </div>

      {slice.length === 0 ? (
        <EmptyState icon={Inbox} title="No predictions found" desc="Try adjusting your search or filters." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((p, i) => {
            const trend = p.riskScore > 70 ? "Deteriorating" : p.riskScore > 40 ? "Stable" : "Improving";
            const trendColor = trend === "Deteriorating" ? "text-destructive" : trend === "Stable" ? "text-info" : "text-success";
            return (
              <motion.div key={p.id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="glass-card rounded-2xl p-5 hover:shadow-elegant transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs font-mono text-muted-foreground">PRED-{4000 + i} · {p.id}</div>
                    <div className="font-bold">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.diagnosis}</div>
                  </div>
                  <RiskBadge level={p.riskLevel} />
                </div>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Risk Score</div>
                    <div className="text-3xl font-bold" style={{
                      color: p.riskLevel === "high" ? "var(--destructive)" : p.riskLevel === "medium" ? "var(--warning)" : "var(--success)"
                    }}>{p.riskScore}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Confidence</div>
                    <div className="text-lg font-semibold">{Math.min(99, 75 + (p.riskScore % 20))}%</div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className={`inline-flex items-center gap-1 font-semibold ${trendColor}`}>
                    <TrendingUp className="h-3 w-3" /> {trend}
                  </span>
                  <span className="text-muted-foreground inline-flex items-center gap-1">
                    <Brain className="h-3 w-3" /> {p.lastUpdated}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {pages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-1">
          {Array.from({ length: pages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i + 1)}
              className={cn("h-8 w-8 rounded-md text-xs font-medium transition",
                page === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </AppLayout>
  );
}

function Pills({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-muted/60 p-1">
      {options.map(o => (
        <button key={o} onClick={() => onChange(o)}
          className={cn("px-3 h-7 rounded-md text-xs font-medium capitalize transition",
            value === o ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}>{o}</button>
      ))}
    </div>
  );
}
