import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Heart, Activity, Thermometer, Wind, Brain, TrendingUp, TrendingDown, Minus, Pencil, Sparkles, Download, Bell, Stethoscope, FileText, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/AppLayout";
import { RiskBadge, StatusBadge } from "@/components/dashboard/Badges";
import { Card } from "@/components/dashboard/Card";
import { patients, vitalsHistory, shapFeatures, alerts as allAlerts, patientTimeline } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/patients/$id")({
  loader: ({ params }) => {
    const patient = patients.find(p => p.id === params.id);
    if (!patient) throw notFound();
    return { patient };
  },
  head: ({ params }) => ({ meta: [{ title: `Patient ${params.id} — CarePulse Risk AI` }] }),
  notFoundComponent: () => (
    <AppLayout><div className="text-center py-16"><h2 className="text-xl font-bold">Patient not found</h2></div></AppLayout>
  ),
  errorComponent: ({ error }) => (
    <AppLayout><div className="text-center py-16"><h2 className="text-xl font-bold">Error</h2><p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : "An unexpected error occurred."}</p></div></AppLayout>
  ),
  component: PatientDetail,
});

const tt = { background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 };

function PatientDetail() {
  const { patient: p } = Route.useLoaderData();
  const navigate = useNavigate();
  const trend = p.riskScore > 70 ? "deteriorating" : p.riskScore > 40 ? "stable" : "improving";
  const TrendIcon = trend === "improving" ? TrendingDown : trend === "deteriorating" ? TrendingUp : Minus;
  const patientAlerts = allAlerts.filter(a => a.patientId === p.id);

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <Link to="/patients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to patients
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={() => toast.success("Report exported")}
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-border text-sm font-medium hover:bg-accent transition">
            <Download className="h-4 w-4" /> Export
          </button>
          <button onClick={() => toast.success(`Running AI analysis for ${p.name}`)}
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-accent text-sm font-medium hover:bg-accent/80 transition">
            <Sparkles className="h-4 w-4" /> Analyze
          </button>
          <button onClick={() => navigate({ to: "/patients/$id/edit", params: { id: p.id } })}
            className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition">
            <Pencil className="h-4 w-4" /> Edit
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-start gap-5">
            <div className="h-16 w-16 rounded-2xl gradient-hero flex items-center justify-center text-white text-xl font-bold shadow-glow shrink-0">
              {p.name.split(" ").map((n: string) => n[0]).join("")}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h1 className="text-2xl font-bold">{p.name}</h1>
                  <p className="text-sm text-muted-foreground">{p.id} · {p.age}y · {p.gender === "F" ? "Female" : "Male"} · {p.ward}</p>
                </div>
                <div className="flex items-center gap-2">
                  <RiskBadge level={p.riskLevel} score={p.riskScore} />
                  <StatusBadge status={p.status} />
                </div>
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-2 text-xs">
                <Info label="Diagnosis" value={p.diagnosis} />
                <Info label="Doctor" value={p.doctor} />
                <Info label="Allergies" value={p.allergies} />
                <Info label="Medications" value={p.medications} />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="h-5 w-5 text-primary" />
            <h3 className="font-bold">AI Prediction</h3>
          </div>
          <div className="text-center py-2">
            <div className="text-5xl font-bold tracking-tight" style={{
              color: p.riskLevel === "high" ? "var(--destructive)" : p.riskLevel === "medium" ? "var(--warning)" : "var(--success)"
            }}>{p.riskScore}</div>
            <div className="text-xs text-muted-foreground mt-1">Risk score / 100</div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="p-3 rounded-xl bg-muted/40">
              <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Confidence</div>
              <div className="text-lg font-bold mt-0.5">{Math.min(99, 75 + (p.riskScore % 20))}%</div>
            </div>
            <div className="p-3 rounded-xl bg-muted/40">
              <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Trend</div>
              <div className={`text-sm font-bold mt-0.5 capitalize inline-flex items-center gap-1 ${
                trend === "improving" ? "text-success" : trend === "deteriorating" ? "text-destructive" : "text-info"
              }`}>
                <TrendIcon className="h-3.5 w-3.5" /> {trend}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Vital icon={Heart} label="Heart Rate" value={p.heartRate} unit="bpm" tone="danger" />
        <Vital icon={Activity} label="SpO2" value={p.spo2} unit="%" tone="info" />
        <Vital icon={Wind} label="Blood Pressure" value={p.bloodPressure} unit="mmHg" tone="warning" />
        <Vital icon={Thermometer} label="Temperature" value={p.temperature} unit="°C" tone="default" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Heart Rate (24h)">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={vitalsHistory}>
              <defs>
                <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--destructive)" stopOpacity={0.3}/>
                  <stop offset="100%" stopColor="var(--destructive)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="time" fontSize={10} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis fontSize={10} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tt}/>
              <Area type="monotone" dataKey="heartRate" stroke="var(--destructive)" strokeWidth={2} fill="url(#hr)"/>
            </AreaChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Blood Pressure (24h)">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={vitalsHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false}/>
              <XAxis dataKey="time" fontSize={10} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <YAxis fontSize={10} stroke="var(--muted-foreground)" tickLine={false} axisLine={false}/>
              <Tooltip contentStyle={tt}/>
              <Line type="monotone" dataKey="systolic" stroke="var(--chart-4)" strokeWidth={2.5} dot={false}/>
              <Line type="monotone" dataKey="diastolic" stroke="var(--chart-3)" strokeWidth={2.5} dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="SHAP Explainability" subtitle="Feature contribution to risk score">
          <div className="space-y-3">
            {shapFeatures.map(f => (
              <div key={f.feature}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium">{f.feature}</span>
                  <span className={f.direction === "negative" ? "text-destructive" : "text-success"}>
                    {f.direction === "negative" ? "+" : "−"}{Math.round(f.impact * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.impact * 100 / 0.34 * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: f.direction === "negative" ? "var(--destructive)" : "var(--success)" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Alert History" subtitle={`${patientAlerts.length} alerts on record`}>
          {patientAlerts.length === 0 ? (
            <p className="text-sm text-muted-foreground py-6 text-center">No alerts for this patient</p>
          ) : (
            <div className="space-y-2">
              {patientAlerts.map(a => (
                <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl bg-muted/40">
                  <Bell className={cn("h-4 w-4 mt-0.5 shrink-0",
                    a.severity === "critical" || a.severity === "high" ? "text-destructive" :
                    a.severity === "medium" ? "text-warning" : "text-success")} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{a.message}</div>
                    <div className="text-xs text-muted-foreground">{a.timestamp}</div>
                  </div>
                  {a.resolved && <CheckCircle2 className="h-4 w-4 text-success" />}
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title="Activity Timeline" subtitle="Recent clinical events" className="lg:col-span-2">
          <ol className="relative border-l border-border ml-2 space-y-4 pt-1">
            {patientTimeline.map((t, i) => (
              <li key={i} className="ml-4">
                <span className={cn("absolute -left-1.5 h-3 w-3 rounded-full ring-4 ring-background",
                  t.type === "alert" ? "bg-destructive" :
                  t.type === "ai" ? "bg-primary" :
                  t.type === "resolved" ? "bg-success" :
                  t.type === "note" ? "bg-info" : "bg-muted-foreground")} />
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-xs font-mono text-muted-foreground">{t.time}</span>
                  <span className="text-sm font-semibold">{t.title}</span>
                </div>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </li>
            ))}
          </ol>
        </Card>

        <Card title="Doctor Notes" action={<FileText className="h-4 w-4 text-muted-foreground" />}>
          <textarea
            defaultValue={`${new Date().toLocaleDateString()} — Patient stable on current regimen. Continue monitoring vitals q2h. Reassess if SpO2 trends below 92%.`}
            className="w-full min-h-32 p-3 rounded-xl bg-muted/40 border border-border outline-none focus:border-primary/50 text-sm resize-none"
          />
          <div className="mt-3 flex justify-end">
            <button onClick={() => toast.success("Note saved")}
              className="px-4 h-9 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition inline-flex items-center gap-1.5">
              <Stethoscope className="h-4 w-4" /> Save note
            </button>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 py-2 rounded-lg bg-muted/40">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  );
}

function Vital({ icon: Icon, label, value, unit, tone }: { icon: any; label: string; value: any; unit: string; tone: string }) {
  const colors: Record<string, string> = {
    danger: "text-destructive bg-destructive/10",
    info: "text-info bg-info/10",
    warning: "text-warning bg-warning/10",
    default: "text-primary bg-primary/10",
  };
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${colors[tone]}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}
