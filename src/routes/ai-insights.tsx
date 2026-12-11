import { createFileRoute } from "@tanstack/react-router";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadialBarChart, RadialBar, ScatterChart, Scatter,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, ZAxis, Cell,
} from "recharts";
import { Brain, Activity, Server, Clock, Cpu, GitBranch, Database, Calendar } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, PageHeader } from "@/components/dashboard/Card";
import {
  modelMetrics, confidenceTrend, dailyPredictions, systemHealth, shapFeatures, clusterData, recoveryRates,
} from "@/lib/mock-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/ai-insights")({
  head: () => ({ meta: [{ title: "AI Insights — CarePulse Risk AI" }] }),
  component: AIInsights,
});

const tt = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 };
const clusterColors: Record<string, string> = { A: "var(--chart-1)", B: "var(--chart-2)", C: "var(--chart-4)" };

function AIInsights() {
  return (
    <AppLayout>
      <PageHeader title="AI Insights & Model Monitoring" subtitle="Live performance, explainability and system health" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
        <MetricCard label="Accuracy" value={`${modelMetrics.accuracy}%`} delta="+0.4" />
        <MetricCard label="Precision" value={`${modelMetrics.precision}%`} delta="+0.2" />
        <MetricCard label="Recall" value={`${modelMetrics.recall}%`} delta="−0.1" negative />
        <MetricCard label="F1 Score" value={`${modelMetrics.f1}%`} delta="+0.3" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Confidence Trend" subtitle="14-day rolling model confidence" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={confidenceTrend}>
              <defs>
                <linearGradient id="ic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="day" fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis domain={[80, 100]} fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tt}/>
              <Area type="monotone" dataKey="confidence" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#ic)"/>
              <Line type="monotone" dataKey="baseline" stroke="var(--muted-foreground)" strokeDasharray="4 4" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="AUC Score" subtitle="Area under ROC curve">
          <ResponsiveContainer width="100%" height={260}>
            <RadialBarChart innerRadius="60%" outerRadius="100%" data={[{ name: "auc", value: modelMetrics.auc * 100, fill: "var(--chart-1)" }]} startAngle={90} endAngle={-270}>
              <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "var(--muted)" }} />
            </RadialBarChart>
          </ResponsiveContainer>
          <div className="text-center -mt-40 pointer-events-none">
            <div className="text-4xl font-bold">{modelMetrics.auc}</div>
            <div className="text-xs text-muted-foreground">{modelMetrics.version}</div>
          </div>
          <div className="mt-32" />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title="Feature Importance" subtitle="SHAP-style risk contributors" className="lg:col-span-2">
          <div className="space-y-3">
            {shapFeatures.map(f => (
              <div key={f.feature}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium">{f.feature}</span>
                  <span className={f.direction === "negative" ? "text-destructive" : "text-success"}>
                    {f.direction === "negative" ? "+" : "−"}{Math.round(f.impact * 100)}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(f.impact / 0.34) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: f.direction === "negative" ? "var(--destructive)" : "var(--success)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Model Version">
          <div className="space-y-3">
            <Row icon={GitBranch} label="Version" value={modelMetrics.version} />
            <Row icon={Calendar} label="Trained on" value={modelMetrics.trainedOn} />
            <Row icon={Database} label="Dataset" value={modelMetrics.dataset} />
            <Row icon={Clock} label="Last retrain" value={modelMetrics.lastRetrain} />
            <button className="w-full mt-2 px-4 h-9 rounded-lg bg-primary/10 text-primary text-sm font-semibold hover:bg-primary/20 transition">
              View change log
            </button>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Daily Predictions" subtitle="Volume vs high-risk flags">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={dailyPredictions}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="day" fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tt}/>
              <Bar dataKey="total" fill="var(--chart-1)" radius={[8,8,0,0]}/>
              <Bar dataKey="highRisk" fill="var(--chart-4)" radius={[8,8,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Readmission Trend" subtitle="Recovery vs readmission per month">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={recoveryRates}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="month" fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tt}/>
              <Line type="monotone" dataKey="recovery" stroke="var(--chart-2)" strokeWidth={2.5} dot={false}/>
              <Line type="monotone" dataKey="readmission" stroke="var(--chart-4)" strokeWidth={2.5} dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title="Cluster Segmentation" subtitle="ICU-risk patient cohorts" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)"/>
              <XAxis type="number" dataKey="x" fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis type="number" dataKey="y" fontSize={11} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <ZAxis type="number" dataKey="z" range={[40, 200]}/>
              <Tooltip contentStyle={tt} cursor={{ strokeDasharray: "3 3" }}/>
              <Scatter data={clusterData}>
                {clusterData.map((d, i) => <Cell key={i} fill={clusterColors[d.cluster]}/>)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </Card>

        <Card title="System Health">
          <div className="space-y-3">
            <Health icon={Server} label="API latency" value={`${systemHealth.apiLatency} ms`} ok={systemHealth.apiLatency < 200} />
            <Health icon={Activity} label="ML uptime" value={`${systemHealth.uptime}%`} ok={systemHealth.uptime > 99.9} />
            <Health icon={Cpu} label="Prediction time" value={`${systemHealth.predictionMs} ms`} ok={systemHealth.predictionMs < 150} />
            <Health icon={Brain} label="Queue depth" value={`${systemHealth.queueDepth}`} ok={systemHealth.queueDepth < 10} />
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}

function MetricCard({ label, value, delta, negative }: { label: string; value: string; delta: string; negative?: boolean }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
      <div className={`text-xs font-semibold mt-1 ${negative ? "text-destructive" : "text-success"}`}>{delta} vs last week</div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40">
      <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-4 w-4" /> {label}
      </span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

function Health({ icon: Icon, label, value, ok }: { icon: any; label: string; value: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40">
      <span className="inline-flex items-center gap-2 text-sm">
        <Icon className="h-4 w-4 text-muted-foreground" /> {label}
      </span>
      <span className={`text-sm font-bold ${ok ? "text-success" : "text-destructive"}`}>{value}</span>
    </div>
  );
}
