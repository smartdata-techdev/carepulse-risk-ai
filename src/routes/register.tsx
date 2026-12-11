import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Mail, Lock, User as UserIcon, Stethoscope, ShieldCheck, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AuthShell, Field } from "./login";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — CarePulse Risk AI" }] }),
  component: Register,
});

function Register() {
  const nav = useNavigate();
  const [role, setRole] = useState<"doctor" | "admin">("doctor");
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell title="Create your account" subtitle="Join the clinicians using CarePulse">
      <form onSubmit={(e) => {
        e.preventDefault(); setLoading(true);
        setTimeout(() => { toast.success("Account created"); nav({ to: "/dashboard" }); }, 700);
      }} className="space-y-4">
        <Field icon={UserIcon} label="Full name" placeholder="Dr. Elena Reyes" required />
        <Field icon={Mail} type="email" label="Email" placeholder="elena@hospital.com" required />
        <Field icon={Lock} type="password" label="Password" placeholder="••••••••" required />
        <div>
          <label className="text-xs font-semibold">Role</label>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {[
              { v: "doctor" as const, label: "Doctor", icon: Stethoscope },
              { v: "admin" as const, label: "Admin", icon: ShieldCheck },
            ].map(r => (
              <button key={r.v} type="button" onClick={() => setRole(r.v)}
                className={cn("flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition",
                  role === r.v ? "border-primary bg-primary/5 text-primary" : "border-border hover:bg-accent")}>
                <r.icon className="h-4 w-4" /> {r.label}
              </button>
            ))}
          </div>
        </div>
        <button disabled={loading} className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-60">
          {loading ? "Creating…" : <>Create account <ArrowRight className="h-4 w-4" /></>}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already registered? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
}
