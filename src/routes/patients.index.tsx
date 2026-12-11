import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Plus, Filter, Heart, Activity as ActivityIcon, Eye, Pencil, Trash2, Brain } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "@/components/layout/AppLayout";
import { RiskBadge, StatusBadge } from "@/components/dashboard/Badges";
import { ActionMenu } from "@/components/dashboard/ActionMenu";
import { PageHeader } from "@/components/dashboard/Card";
import { patients as initialPatients, doctors, type Patient, type RiskLevel, type PatientStatus } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/patients/")({
  head: () => ({ meta: [{ title: "Patients — CarePulse Risk AI" }] }),
  component: PatientsPage,
});

function PatientsPage() {
  const [list, setList] = useState<Patient[]>(initialPatients);
  const [q, setQ] = useState("");
  const [risk, setRisk] = useState<"all" | RiskLevel>("all");
  const [status, setStatus] = useState<"all" | PatientStatus>("all");
  const [doctor, setDoctor] = useState<"all" | string>("all");
  const [page, setPage] = useState(1);
  const perPage = 8;
  const navigate = useNavigate();

  const filtered = useMemo(() => list.filter(p =>
    (risk === "all" || p.riskLevel === risk) &&
    (status === "all" || p.status === status) &&
    (doctor === "all" || p.doctor === doctor) &&
    (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.id.toLowerCase().includes(q.toLowerCase()))
  ), [list, q, risk, status, doctor]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  function handleDelete(p: Patient) {
    if (!confirm(`Delete ${p.name}? This cannot be undone.`)) return;
    setList(prev => prev.filter(x => x.id !== p.id));
    toast.success(`${p.name} removed`);
  }

  return (
    <AppLayout>
      <PageHeader
        title="Patient Management"
        subtitle={`${filtered.length} patients · live vitals updating`}
        action={
          <Link to="/patients/new"
            className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition shadow-soft">
            <Plus className="h-4 w-4" /> Add Patient
          </Link>
        }
      />

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-4 flex flex-col lg:flex-row lg:items-center gap-3 border-b border-border">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }}
              placeholder="Search by name or ID…"
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-muted/60 outline-none focus:bg-background border border-transparent focus:border-primary/40 text-sm transition"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterPills label={<Filter className="h-3.5 w-3.5" />} value={risk}
              onChange={(v) => { setRisk(v as any); setPage(1); }}
              options={["all", "high", "medium", "low"]} />
            <select value={status} onChange={e => { setStatus(e.target.value as any); setPage(1); }}
              className="h-9 px-3 rounded-lg bg-muted/60 text-xs font-medium border border-transparent focus:border-primary/40 outline-none">
              <option value="all">All status</option>
              <option value="stable">Stable</option>
              <option value="monitoring">Monitoring</option>
              <option value="critical">Critical</option>
              <option value="discharged">Discharged</option>
            </select>
            <select value={doctor} onChange={e => { setDoctor(e.target.value); setPage(1); }}
              className="h-9 px-3 rounded-lg bg-muted/60 text-xs font-medium border border-transparent focus:border-primary/40 outline-none">
              <option value="all">All doctors</option>
              {doctors.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase tracking-wider bg-muted/30">
                {["ID", "Name", "Doctor", "HR", "SpO2", "BP", "Risk", "Status", ""].map(h =>
                  <th key={h} className="text-left font-medium px-4 py-3">{h}</th>
                )}
              </tr>
            </thead>
            <tbody>
              {slice.map(p => (
                <tr key={p.id} className="border-t border-border hover:bg-accent/40 transition">
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                  <td className="px-4 py-3">
                    <Link to="/patients/$id" params={{ id: p.id }} className="font-semibold hover:text-primary">{p.name}</Link>
                    <div className="text-xs text-muted-foreground">{p.ward} · {p.diagnosis}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{p.doctor}</td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex items-center gap-1 font-medium",
                      p.heartRate > 100 || p.heartRate < 60 ? "text-destructive" : "")}>
                      <Heart className="h-3 w-3" /> {p.heartRate}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn("inline-flex items-center gap-1 font-medium",
                      p.spo2 < 92 ? "text-destructive" : "")}>
                      <ActivityIcon className="h-3 w-3" /> {p.spo2}%
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">{p.bloodPressure}</td>
                  <td className="px-4 py-3"><RiskBadge level={p.riskLevel} score={p.riskScore} /></td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3">
                    <ActionMenu items={[
                      { label: "View patient", icon: Eye, onSelect: () => navigate({ to: "/patients/$id", params: { id: p.id } }) },
                      { label: "Edit patient", icon: Pencil, onSelect: () => navigate({ to: "/patients/$id/edit", params: { id: p.id } }) },
                      { label: "Analyze patient", icon: Brain, onSelect: () => { toast.success(`Running AI analysis for ${p.name}`); } },
                      { label: "Delete patient", icon: Trash2, danger: true, onSelect: () => handleDelete(p) },
                    ]}/>
                  </td>
                </tr>
              ))}
              {slice.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-12 text-center text-sm text-muted-foreground">No patients match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 flex items-center justify-between border-t border-border text-sm flex-wrap gap-3">
          <div className="text-xs text-muted-foreground">
            Showing {slice.length === 0 ? 0 : (page - 1) * perPage + 1}–{(page - 1) * perPage + slice.length} of {filtered.length}
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: pages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={cn("h-8 w-8 rounded-md text-xs font-medium transition",
                  page === i + 1 ? "bg-primary text-primary-foreground" : "hover:bg-accent")}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function FilterPills({ label, value, onChange, options }:
  { label: React.ReactNode; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div className="flex items-center gap-1 rounded-lg bg-muted/60 p-1">
      <span className="text-muted-foreground ml-1.5">{label}</span>
      {options.map(r => (
        <button key={r} onClick={() => onChange(r)}
          className={cn("px-3 h-7 rounded-md text-xs font-medium capitalize transition",
            value === r ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}>
          {r}
        </button>
      ))}
    </div>
  );
}
