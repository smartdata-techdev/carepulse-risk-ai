import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Users, AlertTriangle, Activity, Brain, Gauge, ArrowRight, AlertCircle,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { RiskBadge } from "@/components/dashboard/Badges";
import {
  patients, alerts, riskDistribution, patientTrend,
  predictionAccuracy, weeklyMonitoring,
} from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — CarePulse Risk AI" }] }),
  component: Dashboard,
});

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  fontSize: 12,
  boxShadow: "var(--shadow-elegant)",
};

function Dashboard() {
  const total = patients.length;
  const high = patients.filter(p => p.riskLevel === "high").length;
  const icu = patients.filter(p => p.ward === "ICU").length;
  const avgRisk = Math.round(patients.reduce((s, p) => s + p.riskScore, 0) / total);
  const highAlerts = alerts.filter(a => !a.resolved && (a.severity === "high" || a.severity === "critical"));

  return (
    <AppLayout>
      <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Good morning, Dr. Reyes</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's the live picture across your wards.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          Live · synced 12 seconds ago
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total Patients" value={total} delta={4} icon={Users} tone="info" index={0} />
        <StatCard label="High Risk" value={high} delta={12} icon={AlertTriangle} tone="danger" index={1} />
        <StatCard label="ICU Alerts" value={icu} delta={-3} icon={Activity} tone="warning" index={2} />
        <StatCard label="Predictions Today" value="1,284" delta={8} icon={Brain} tone="default" index={3} />
        <StatCard label="Avg Risk Score" value={avgRisk} delta={-2} icon={Gauge} tone="success" index={4} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <ChartCard title="Patient Trend Analysis" subtitle="Admissions vs discharges (12 mo)" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={patientTrend}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4}/>
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.35}/>
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="admitted" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#g1)" />
              <Area type="monotone" dataKey="discharged" stroke="var(--chart-2)" strokeWidth={2.5} fill="url(#g2)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risk Distribution" subtitle="Across all monitored patients">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
                {riskDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <ChartCard title="Prediction Accuracy" subtitle="Model performance this week">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={predictionAccuracy}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis domain={[80, 100]} stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="baseline" stroke="var(--muted-foreground)" strokeDasharray="4 4" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="accuracy" stroke="var(--chart-1)" strokeWidth={3} dot={{ r: 4, fill: "var(--chart-1)" }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weekly Monitoring" subtitle="Patients vs alerts" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyMonitoring}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="patients" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="alerts" fill="var(--chart-4)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center animate-pulse-risk">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold">High-Risk Alerts</h3>
              <p className="text-xs text-muted-foreground">Patients requiring immediate attention</p>
            </div>
          </div>
          <Link to="/alerts" className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="space-y-2">
          {highAlerts.slice(0, 5).map((a, i) => {
            const p = patients.find(x => x.id === a.patientId)!;
            return (
              <motion.div key={a.id}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between gap-4 p-3 rounded-xl bg-destructive/5 border border-destructive/15 hover:bg-destructive/10 transition">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 rounded-full bg-destructive/15 text-destructive flex items-center justify-center text-xs font-bold shrink-0">
                    {p.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">{p.name} <span className="text-muted-foreground font-normal">· {p.id}</span></div>
                    <div className="text-xs text-muted-foreground truncate">{a.message}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right hidden sm:block">
                    <div className="text-[10px] text-muted-foreground uppercase">Risk</div>
                    <div className="font-bold text-destructive">{p.riskScore}</div>
                  </div>
                  <RiskBadge level="high" />
                  <div className="text-xs text-muted-foreground hidden md:block">{a.timestamp}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}

function ChartCard({ title, subtitle, children, className = "" }: { title: string; subtitle?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass-card rounded-2xl p-5 ${className}`}>
      <div className="mb-3">
        <h3 className="font-bold">{title}</h3>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
